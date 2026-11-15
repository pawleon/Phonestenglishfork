// Run: node --test tests/english-fork.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const src = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('manifest and runtime versions agree', () => {
    const manifest = JSON.parse(src('manifest.json'));
    assert.equal(manifest.version, '2.59.0');
    assert.match(src('state.js'), /GP_VERSION = '2\.59\.0'/);
});

test('English is the only available phone interface language', () => {
    assert.match(src('i18n.js'), /return 'en'; \/\/ This fork is English-only/);
    assert.match(src('state.js'), /s\.lang = 'en'/);
    assert.doesNotMatch(src('index.js'), /<option value="ru"/);
});

test('new world events use an English heading', () => {
    assert.match(src('social.js'), /\[World event — social media\/phone\]/);
});

test('new shopping events are narrated in English', () => {
    const shop = src('shop.js');
    assert.match(shop, /adds “/);
    assert.match(shop, /Paid from the phone owner/);
    assert.match(shop, /Food delivery/);
});

test('English roleplay events cover major phone applications', () => {
    const expectations = {
        'channels.js': 'anonymously posts',
        'discord.js': 'creates a Discord server',
        'twitch.js': 'starts streaming',
        'tinder.js': 'matches on Tinder',
        'plans.js': 'adds a phone calendar entry',
        'notes.js': 'a note on their phone',
        'calls.js': 'Call ended',
        'instagram.js': 'on Instagram Direct',
        'social-events.js': 'Sponsored promotion'
    };
    for (const [file, phrase] of Object.entries(expectations)) {
        assert.ok(src(file).toLowerCase().includes(phrase.toLowerCase()), `${file} lacks ${phrase}`);
    }
});

test('legacy Russian event tags remain recognized', () => {
    assert.match(src('social.js'), /Событие мира/);
    assert.match(src('prompts.js'), /СМС/);
});
