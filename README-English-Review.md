# Phone-ST English Fork — v2.59.0

This is an independently maintained English-only modification of the Phone-ST SillyTavern extension. The original license and attribution are retained.

## English translation changes

- English is now the only phone UI language; an existing Russian-language preference is normalized to English.
- New shopping, order merging, payer, delivery, courier, Instagram, OnlyFans, and feed-journal events use English.
- Phone activity journals from Twitch, Discord, Tinder, anonymous/community channels, notes, phone calls, and calendar actions use English.
- Built-in shopping category names and the anonymous channel name/description are English. The anonymous channel keeps its stable ID and historical posts.
- Several banking transaction names, social-event labels, generation messages, and errors are translated to English.
- Core phone instructions explicitly ask the roleplay model for English output. Other app-specific generators already use the English phone-language directive.
- Existing i18n dictionary and DOM translation remain in place for user interface elements.

## Compatibility

The original Russian parsing patterns, legacy journal header recognition, aliases, and stored category IDs are retained where necessary so existing chats continue to work. **Previously saved Russian journal entries, user-written text, and AI-generated content are not automatically rewritten.** This avoids modifying RP history or losing details.

## Verification

Static source/syntax checks were run for changed JavaScript modules. The repository includes a regression check:

```bash
node --test tests/english-fork.test.mjs
```

A live SillyTavern session is still needed to verify the complete English experience across every app, screen, and existing saved chat.
