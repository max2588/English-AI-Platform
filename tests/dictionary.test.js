const test = require('node:test');
const assert = require('node:assert/strict');
const handler = require('../api/dictionary');

function createRes() {
  return {
    code: 200, body: null, headers: {},
    setHeader(key, value) { this.headers[key] = value; },
    status(code) { this.code = code; return this; },
    json(body) { this.body = body; return this; }
  };
}

async function withEnv(env, run) {
  const keys = ['DIFY_DICTIONARY_API_KEY', 'DIFY_API_BASE_URL'];
  const saved = Object.fromEntries(keys.map((key) => [key, process.env[key]]));
  const previousFetch = global.fetch;
  keys.forEach((key) => delete process.env[key]);
  Object.assign(process.env, env);
  try {
    return await run();
  } finally {
    global.fetch = previousFetch;
    keys.forEach((key) => {
      if (saved[key] === undefined) delete process.env[key];
      else process.env[key] = saved[key];
    });
  }
}

test('GET reports dictionary readiness without exposing the API key', async () => {
  await withEnv({ DIFY_DICTIONARY_API_KEY: 'dictionary-secret-test' }, async () => {
    const res = createRes();
    await handler({ method: 'GET' }, res);
    assert.equal(res.code, 200);
    assert.equal(res.body.dictionaryReady, true);
    assert.equal(JSON.stringify(res.body).includes('dictionary-secret-test'), false);
    assert.equal(res.headers['Cache-Control'], 'no-store');
  });
});

test('POST requires the Chatflow App API key and validates query/user', async () => {
  await withEnv({}, async () => {
    const missingKey = createRes();
    await handler({ method: 'POST', body: { query: 'apple', user: 'ea-test' } }, missingKey);
    assert.equal(missingKey.code, 503);

    process.env.DIFY_DICTIONARY_API_KEY = 'dictionary-secret-test';
    const invalidQuery = createRes();
    await handler({ method: 'POST', body: { query: ' ', user: 'ea-test' } }, invalidQuery);
    assert.equal(invalidQuery.code, 400);

    const invalidUser = createRes();
    await handler({ method: 'POST', body: { query: 'apple', user: 'bad user' } }, invalidUser);
    assert.equal(invalidUser.code, 400);
  });
});

test('POST calls Dify Chatflow and returns answer plus conversation ID', async () => {
  await withEnv({ DIFY_DICTIONARY_API_KEY: 'dictionary-secret-test' }, async () => {
    global.fetch = async (url, options) => {
      assert.equal(url, 'https://api.dify.ai/v1/chat-messages');
      assert.equal(options.method, 'POST');
      assert.equal(options.headers.Authorization, 'Bearer dictionary-secret-test');
      const body = JSON.parse(options.body);
      assert.deepEqual(body.inputs, {});
      assert.equal(body.query, 'beautiful');
      assert.equal(body.response_mode, 'blocking');
      assert.equal(body.user, 'ea-session-123');
      assert.equal('conversation_id' in body, false);
      return {
        ok: true,
        json: async () => ({
          answer: 'Beautiful 的意思是美麗的。',
          conversation_id: 'conversation-123',
          message_id: 'message-123',
          mode: 'chat'
        })
      };
    };

    const res = createRes();
    await handler({ method: 'POST', body: { query: ' beautiful ', conversationId: null, user: 'ea-session-123' } }, res);
    assert.equal(res.code, 200);
    assert.equal(res.body.answer, 'Beautiful 的意思是美麗的。');
    assert.equal(res.body.conversationId, 'conversation-123');
    assert.equal(res.body.messageId, 'message-123');
  });
});

test('POST forwards an existing conversation ID for follow-up questions', async () => {
  await withEnv({ DIFY_DICTIONARY_API_KEY: 'dictionary-secret-test' }, async () => {
    global.fetch = async (_url, options) => {
      const body = JSON.parse(options.body);
      assert.equal(body.query, 'Give me another example.');
      assert.equal(body.conversation_id, 'conversation-123');
      return {
        ok: true,
        json: async () => ({
          answer: 'She has a beautiful dress.',
          conversation_id: 'conversation-123',
          message_id: 'message-124'
        })
      };
    };

    const res = createRes();
    await handler({
      method: 'POST',
      body: {
        query: 'Give me another example.',
        conversationId: 'conversation-123',
        user: 'ea-session-123'
      }
    }, res);
    assert.equal(res.code, 200);
    assert.equal(res.body.conversationId, 'conversation-123');
  });
});

test('POST maps Dify authentication failures to a safe message', async () => {
  await withEnv({ DIFY_DICTIONARY_API_KEY: 'wrong-key' }, async () => {
    global.fetch = async () => ({ ok: false, status: 401 });
    const res = createRes();
    await handler({ method: 'POST', body: { query: 'apple', user: 'ea-session-123' } }, res);
    assert.equal(res.code, 502);
    assert.match(res.body.error, /App API Key/);
    assert.equal(JSON.stringify(res.body).includes('wrong-key'), false);
  });
});


test('POST exposes Dify 400 code and message without exposing credentials', async () => {
  await withEnv({ DIFY_DICTIONARY_API_KEY: 'dictionary-secret-test' }, async () => {
    global.fetch = async (_url, options) => {
      assert.equal(options.headers.Authorization, 'Bearer dictionary-secret-test');
      return {
        ok: false,
        status: 400,
        text: async () => JSON.stringify({
          code: 'invalid_param',
          message: 'The input word is required.'
        })
      };
    };

    const res = createRes();
    await handler({ method: 'POST', body: { query: 'beautiful', user: 'ea-session-123' } }, res);
    assert.equal(res.code, 502);
    assert.equal(res.body.difyStatus, 400);
    assert.equal(res.body.difyCode, 'invalid_param');
    assert.match(res.body.error, /The input word is required/);
    assert.equal(JSON.stringify(res.body).includes('dictionary-secret-test'), false);
  });
});
