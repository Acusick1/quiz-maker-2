import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

const cli = (...args) =>
  spawnSync(process.execPath, [new URL('../src/cli.js', import.meta.url).pathname, ...args], {
    encoding: 'utf8',
  });

test('--shuffle gives the same sheet every time, and defaults to 1', () => {
  const sheet = cli('--count', '5', '--shuffle', '3');
  assert.equal(sheet.status, 0, sheet.stderr);
  assert.equal(cli('--count', '5', '--shuffle', '3').stdout, sheet.stdout);
  assert.notEqual(cli('--count', '5', '--shuffle', '4').stdout, sheet.stdout);
  assert.equal(cli('--count', '5').stdout, cli('--count', '5', '--shuffle', '1').stdout);
});

test('--shuffle must be a whole number', () => {
  for (const value of ['abc', '', '0x10', '1.5']) {
    const result = cli('--shuffle', value);
    assert.equal(result.status, 1, value);
    assert.match(result.stderr, /Shuffle must be a whole number/);
  }
});

test('--title prints a heading above the quiz and on the answer sheet', () => {
  for (const extra of [[], ['--answers'], ['--rounds', '2'], ['--sheet']]) {
    const plain = cli('--count', '4', ...extra);
    const titled = cli('--count', '4', ...extra, '--title', 'Friday Quiz');
    assert.equal(titled.status, 0, titled.stderr);
    assert.equal(titled.stdout, `Friday Quiz\n\n${plain.stdout}`, extra.join(' '));
  }
});
