import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';
import { parseHTML } from 'linkedom';

const script = readFileSync(new URL('../public/assets/analytics.js', import.meta.url), 'utf8');
const booking = 'https://gtmhelix.com/book/';
const calendly = 'https://calendly.com/example/meeting';

function page(choice) {
  const { document, Event } = parseHTML('<html><head></head><body><a><span>Book</span></a></body></html>');
  const events = [], timers = [], visits = [], storage = new Map();
  const window = {
    dataLayer: [],
    location: {
      pathname: '/connect/',
      get href() { return 'https://example.org/connect/?source=test'; },
      set href(url) { visits.push(url); },
    },
    localStorage: {
      getItem: key => storage.get(key),
      setItem: (key, value) => storage.set(key, value),
    },
    AhrefsAnalytics: { sendEvent: (...args) => events.push(args) },
    addEventListener() {},
    removeEventListener() {},
  };
  runInNewContext(script, { window, document, URL, setTimeout: (fn, ms) => timers.push({ fn, ms }) });
  if (choice) document.querySelector(choice).click();

  function click(url, target = '', modifiers = {}) {
    const link = document.querySelector('a');
    link.href = url;
    link.target = target;
    const event = new Event('click', { bubbles: true, cancelable: true });
    Object.assign(event, { button: 0 }, modifiers);
    link.firstChild.dispatchEvent(event);
    return event.defaultPrevented;
  }

  function checkLead(method) {
    const leads = window.dataLayer.filter(args => args[0] === 'event');
    assert.equal(leads.length, 1);
    const [, name, fields] = leads[0];
    assert.equal(leads[0].length, 3);
    assert.equal(name, 'generate_lead');
    const { event_callback, ...payload } = fields;
    assert.equal(typeof event_callback, 'function');
    assert.deepEqual(payload, { method, lead_page: '/connect/', transport_type: 'beacon' });
    assert.deepEqual(events, [['lead_' + method]]);
    return event_callback;
  }

  return { click, checkLead, events, timers, visits, storage, data: window.dataLayer };
}

test('A booking in this tab waits for the callback or 600 ms and navigates once', () => {
  for (const callbackFirst of [true, false]) {
    const p = page('.hx-a');
    assert.equal(p.click(booking, callbackFirst ? '' : '_self'), true);
    const done = p.checkLead('booking');
    assert.deepEqual(p.timers.map(t => t.ms), [600]);
    assert.deepEqual(p.visits, []);
    const timeout = p.timers[0].fn;
    (callbackFirst ? done : timeout)();
    assert.deepEqual(p.visits, [booking]);
    (callbackFirst ? timeout : done)();
    assert.deepEqual(p.visits, [booking]);
  }
});

test('New tab and modified booking clicks send a lead without delaying navigation', () => {
  for (const modifiers of [null, { ctrlKey: true }, { metaKey: true }, { shiftKey: true }]) {
    const p = page();
    assert.equal(p.click(booking, modifiers ? '' : '_blank', modifiers), false);
    p.checkLead('booking')();
    assert.deepEqual(p.timers, []);
    assert.deepEqual(p.visits, []);
  }
});

test('Booking queries stay in the destination and out of both lead events', () => {
  const url = 'https://www.gtmhelix.com/book?source=test&topic=demo';
  const p = page();
  assert.equal(p.click(url), true);
  p.checkLead('booking')();
  assert.deepEqual(p.visits, [url]);
});

test('Only the exact HTTPS booking page counts', () => {
  const p = page();
  for (const url of [
    'https://gtmhelix.com/book/other', 'https://gtmhelix.com/books', 'https://gtmhelix.com/Book',
    'http://gtmhelix.com/book/', 'https://gtmhelix.com.example.org/book/', 'https://fakegtmhelix.com/book',
    'https://tools.gtmhelix.com/book/', 'https://gtmhelix.com:8443/book/', 'https://gtmhelix.com@example.org/book/',
  ]) assert.equal(p.click(url), false, url);
  assert.equal(p.data.some(args => args[0] === 'event'), false);
  assert.deepEqual(p.events, []);
  assert.deepEqual(p.timers, []);
  assert.equal(p.click('https://gtmhelix.com/book'), true);
  p.checkLead('booking');
});

for (const choice of [null, '.hx-d']) {
  test('Booking matches Calendly ' + (choice ? 'after rejection' : 'before a choice'), () => {
    for (const [url, method] of [[calendly, 'calendly'], [booking, 'booking']]) {
      const p = page(choice);
      assert.equal(p.click(url), true);
      p.checkLead(method);
      assert.equal(p.storage.get('helix-consent'), choice ? 'denied' : undefined);
      const consent = p.data.filter(args => args[0] === 'consent').map(args => [args[1], args[2].analytics_storage]);
      assert.deepEqual(consent, choice ? [['default', 'denied'], ['update', 'denied']] : [['default', 'denied']]);
      assert.deepEqual(p.timers.map(t => t.ms), [600]);
    }
  });
}
