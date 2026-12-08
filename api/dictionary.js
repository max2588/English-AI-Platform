// POST: Dify Chatflow dictionary assistant (separate from the Classic Knowledge Base API).
const DEFAULT_BASE = 'https://api.dify.ai/v1';

function getBaseUrl() {
  const raw = (process.env.DIFY_API_BASE_URL || DEFAULT_BASE).replace(/\/+$/, '');
  let url;
  try {
    url = new URL(raw);
  } catch {
    throw Object.assign(new Error('DIFY_API_BASE_URL 格式不正確。'), { status: 503 });
  }
  if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash) {
    throw Object.assign(new Error('DIFY_API_BASE_URL 必須是有效的 HTTPS 網址。'), { status: 503 });
  }
  return raw;
}

function getDifyError(status) {
  if (status === 401) return 'Dify Dictionary API Key 無效，請確認使用 English Dictionary Chatflow 的 App API Key。';
  if (status === 403) return 'Dify 拒絕這次請求，請檢查 Chatflow 的發布狀態、金鑰權限或方案額度。';
  if (status === 404) return '找不到 Dify Chatflow API，請確認 API 網址及應用程式是否已發布。';
  if (status === 429) return 'Dify 請求頻率或使用額度已達限制，請稍後再試。';
  if (status === 400) return 'Dify 無法接受這次查詢，請確認 Chatflow 輸入設定及請求內容。';
  return `Dify Dictionary API 呼叫失敗（HTTP ${status}）。`;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');

  if (req.method === 'GET') {
    return res.status(200).json({
      ok: true,
      dictionaryReady: Boolean(process.env.DIFY_DICTIONARY_API_KEY),
      message: 'Dify 英文字典後端運作中'
    });
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: '只接受 GET 或 POST。' });
  }

  if (!process.env.DIFY_DICTIONARY_API_KEY) {
    return res.status(503).json({ error: '尚未設定 DIFY_DICTIONARY_API_KEY。' });
  }

  const body = req.body || {};
  const query = body.query;
  const conversationId = body.conversationId;
  const user = body.user;

  if (typeof query !== 'string' || !query.trim() || query.trim().length > 240) {
    return res.status(400).json({ error: '請輸入 1～240 字的英文單字或追問內容。' });
  }
  if (typeof user !== 'string' || !/^[a-zA-Z0-9_-]{1,64}$/.test(user)) {
    return res.status(400).json({ error: '學生識別資料格式不正確，請重新整理頁面後再試。' });
  }
  if (conversationId !== undefined && conversationId !== null &&
      (typeof conversationId !== 'string' || conversationId.length > 128)) {
    return res.status(400).json({ error: '對話識別資料格式不正確，請重新開始查詢。' });
  }

  let base;
  try {
    base = getBaseUrl();
  } catch (error) {
    return res.status(error.status || 503).json({ error: error.message });
  }

  const payload = {
    inputs: {},
    query: query.trim(),
    response_mode: 'blocking',
    user
  };
  if (conversationId) payload.conversation_id = conversationId;

  try {
    const response = await fetch(`${base}/chat-messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.DIFY_DICTIONARY_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(30000)
    });

    if (!response.ok) {
      // Preserve Dify's safe error code/message so configuration problems (for example,
      // required Chatflow Start-node inputs) can be diagnosed instead of being hidden.
      let difyCode = null;
      let difyMessage = null;
      try {
        const rawError = await response.text();
        let errorData = null;
        try { errorData = JSON.parse(rawError); } catch {}
        if (errorData && typeof errorData === 'object') {
          if (typeof errorData.code === 'string') difyCode = errorData.code.slice(0, 100);
          if (typeof errorData.message === 'string') difyMessage = errorData.message;
          else if (typeof errorData.error === 'string') difyMessage = errorData.error;
        }
      } catch {}

      if (typeof difyMessage === 'string') {
        difyMessage = difyMessage
          .replace(/Bearer\s+\S+/gi, 'Bearer [redacted]')
          .replace(/app-[A-Za-z0-9_-]{8,}/g, 'app-[redacted]')
          .slice(0, 400);
      }

      const detail = difyMessage ? ` Dify 詳細訊息：${difyMessage}` : '';
      return res.status(response.status === 429 ? 429 : 502).json({
        error: `${getDifyError(response.status)}${detail}`,
        difyStatus: response.status,
        difyCode
      });
    }

    let data;
    try {
      data = await response.json();
    } catch {
      return res.status(502).json({ error: 'Dify 回傳的資料不是有效 JSON。' });
    }

    if (typeof data.answer !== 'string' || !data.answer.trim()) {
      return res.status(502).json({ error: 'Dify 沒有回傳可顯示的回答，請確認 Chatflow 輸出設定。' });
    }
    if (typeof data.conversation_id !== 'string' || !data.conversation_id) {
      return res.status(502).json({ error: 'Dify 沒有回傳 conversation_id，無法延續字典對話。' });
    }

    return res.status(200).json({
      answer: data.answer,
      conversationId: data.conversation_id,
      messageId: typeof data.message_id === 'string' ? data.message_id : null,
      mode: typeof data.mode === 'string' ? data.mode : 'chat'
    });
  } catch (error) {
    if (error?.name === 'TimeoutError' || error?.name === 'AbortError') {
      return res.status(504).json({ error: 'Dify 回應逾時，請稍後再試。' });
    }
    return res.status(502).json({ error: '目前無法連線至 Dify，請稍後再試。' });
  }
};
