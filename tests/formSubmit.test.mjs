import assert from 'node:assert/strict';
import test from 'node:test';
import { endpoint, formBody, submissionResult } from '../src/formSubmit.ts';

// No network calls. Use the same URL serialization and response parsing as the browser.
const fields = { name: 'Test', email: 'test+form@example.org', message: 'A & B\n100% 🚀' };

test('the form identifies the actual contact page without forwarding private URL parameters', () => {
  assert.equal(endpoint, 'https://formsubmit.co/ajax/abhimanyuajudiya@gmail.com');
  for (const page of ['http://127.0.0.1:4177/contact', 'https://portfolio.example/contact']) {
    const body = formBody(fields, new URL(page + '?private=value#fragment'));
    assert.deepEqual(Object.fromEntries(new URLSearchParams(body.toString())), {
      ...fields, _url: page, _subject: 'Portfolio contact from Test', _template: 'table', _captcha: 'false',
    });
  }
});

test('activation requests take precedence over HTTP and JSON success flags', async () => {
  for (const message of ['This form needs Activation.', 'We sent a confirmation email.', 'Please verify your email address.']) {
    for (const success of ['false', false, true, 'true']) {
      assert.equal(await submissionResult(Response.json({ success, message })), 'activation');
    }
  }
});

test('only an explicit positive acknowledgement from a successful request clears the draft', async () => {
  for (const success of ['true', true]) {
    assert.equal(await submissionResult(Response.json({ success })), 'success');
    assert.equal(await submissionResult(Response.json({ success }, { status: 400 })), 'rejected');
  }
  for (const success of ['false', false]) {
    assert.equal(await submissionResult(Response.json({ success })), 'rejected');
  }
  assert.equal(await submissionResult(Response.json({})), 'unconfirmed');
  assert.equal(await submissionResult(new Response('<html>Unexpected response</html>')), 'unconfirmed');
  assert.equal(await submissionResult(new Response(null, { status: 429 })), 'busy');
  assert.equal(await submissionResult(new Response(null, { status: 503 })), 'unavailable');
});
