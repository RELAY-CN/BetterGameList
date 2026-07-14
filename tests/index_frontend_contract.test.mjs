import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('首页只展示现有 API 地址，不发起业务 API 请求', () => {
  for (const endpoint of [
    'https://list.rw.der.kim/masterserver/1.4/interface',
    'https://list.rw.der.kim/masterserver/1.4/adinterface?action=list',
    'https://list.rw.der.kim/masterserver/1.4/interface?action=list&amp;game_version=176&amp;game_version_beta=false'
  ]) {
    assert.match(html, new RegExp(endpoint.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
  }
  assert.doesNotMatch(html, /\b(?:fetch|XMLHttpRequest|EventSource|WebSocket)\s*\(/);
});

test('首页提供键盘跳转、焦点和减动效保护', () => {
  assert.match(html, /class="skip-link"/);
  assert.match(html, /:focus-visible/);
  assert.match(html, /\.hero::after\s*\{\s*animation:\s*none\s*!important;/s);
});

test('首页复制降级路径检查结果并清理临时控件', () => {
  assert.match(html, /const copied = document\.execCommand\("copy"\);/);
  assert.match(html, /if \(!copied\)/);
  assert.match(html, /finally\s*\{/);
});
