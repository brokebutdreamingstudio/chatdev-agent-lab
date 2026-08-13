# chatdev-agent-lab

Throwaway sandbox for validating a chat.dev OpenCode agent against free-tier
model providers. Nothing here is production code and nothing here is private.

## What it is for

Answering one question before spending money: can a free-tier model drive
OpenCode through a real multi-step edit, or does its tool calling fall apart?

The probe is small on purpose. `probe/sum.js` has one bug and
`probe/sum.test.mjs` fails because of it. An agent that can read the failure,
locate the bug, fix it, and re-run the tests has proven the loop works. An agent
that cannot has failed cheaply.

## Providers

`opencode.json` declares three:

- OpenRouter, the default, configured in the chat.dev dashboard as a direct key
  so token billing goes to OpenRouter rather than through the metered proxy.
- NVIDIA BUILD, reached as an OpenAI-compatible endpoint, key read from
  `NVIDIA_API_KEY`.
- Bytez, same shape, key read from `BYTEZ_API_KEY`.

Both env vars come from chat.dev Settings > Global Variables. No key values live
in this repo, only references.

## Running the probe

```
npm test
```
