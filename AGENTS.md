# Agent contract

This repository is a sandbox. Work here freely, but keep these rules.

## Branches and commits

Create branches as `cdv/<short-description>`. Every commit you make must carry
this trailer so the author is identifiable in `git log`:

```
Co-Authored-By: chat.dev <noreply@chat.dev>
```

## Shipping

Push your branch and open a pull request. Do not merge locally. For this
sandbox, merging your own PR once the tests pass is fine.

## Secrets

Never read, print, or commit the value of any environment variable that holds a
credential, including `NVIDIA_API_KEY`, `BYTEZ_API_KEY`, and
`OPENROUTER_API_KEY`. If you need to confirm one is present, check that it is
non-empty without echoing it. Never create a `.env` file here.

## Scope

Only touch files in this repository. Do not clone, read, or push to any other
repository, even if a task description names one.

## Writing

Write plainly and concretely. No em-dashes and no double hyphens.
