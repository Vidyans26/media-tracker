const test = require('node:test');
const assert = require('node:assert/strict');
const { getHealth } = require('../src/controllers/healthController');

test('getHealth returns success payload', () => {
  const response = {
    statusCode: null,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(payload) {
      this.body = payload;
      return this;
    },
  };

  getHealth({}, response);

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.status, 'ok');
  assert.equal(response.body.message, 'Media Tracker API is running');
  assert.equal(typeof response.body.timestamp, 'string');
});
