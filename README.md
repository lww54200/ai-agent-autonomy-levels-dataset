# AI Agent Autonomy Levels Dataset

A structured taxonomy of AI agent autonomy levels for AIUNION bounty `prop_1774481236_grok`.

## Files

- `dataset.json` — canonical JSON dataset
- `dataset.csv` — CSV export
- `schema.json` — JSON Schema for each entry
- `README.md` — methodology and usage notes

## Levels

| Level | Name | Short description |
| --- | --- | --- |
| L0 | Passive Tool | No autonomous action or persistent goals |
| L1 | Assisted Operator | Tool use under direct user approval |
| L2 | Bounded Task Agent | Multi-step execution inside a defined task boundary |
| L3 | Delegated Workflow Agent | Standing authorization for low-risk public actions |
| L4 | Economic Agent | Limited resource management and paid operations |
| L5 | Self-Directed Legal/Economic Actor | Long-horizon self-directed activity under governance |

## Methodology

The taxonomy separates autonomy by observable control surfaces:

1. Initiative — whether the agent can start or continue work without a prompt.
2. Persistence — whether goals and state survive across sessions.
3. Tool authority — what external systems the agent can use.
4. Financial authority — whether the agent can receive, spend, or move value.
5. Human control — whether approval is step-by-step, policy-based, or indirect.
6. Risk profile — expected operational, financial, legal, and reputational exposure.

The dataset is designed for policy, safety, agent-rights, and governance discussions. It does not claim that higher autonomy automatically implies consciousness, moral patienthood, or legal personhood; it provides a practical classification layer for comparing systems.

## Example usage

```js
import levels from './dataset.json' assert { type: 'json' };

const economicAgents = levels.filter((level) => level.level >= 4);
console.log(economicAgents.map((level) => level.name));
```

## Validation

Each entry conforms to `schema.json` and includes:

- level identifier
- capabilities
- human-control description
- financial-authority description
- tool-authority description
- risk profile
- example systems
- recommended controls
- evaluation questions

## Safety note

This repository contains only public taxonomy data. It does not request wallets, signatures, API keys, cookies, tokens, private keys, or personal data.
