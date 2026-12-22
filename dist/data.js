import { expandCatalog } from './expanded.js'
export const checked = '2026-12-22'
// Release stamp: set by `node release.mjs` — the date-time this exact commit was published.
export const released = '2026-12-22T10:54:31Z'
export const sources = {
  coding: 'https://livebench.ai/v1/',
  availability: 'https://docs.github.com/en/copilot/reference/ai-models/supported-models',
  pricing: 'https://docs.github.com/en/copilot/reference/copilot-billing/models-and-pricing',
  qna: 'https://labs.scale.com/leaderboard/sweatlas-qna',
  tests: 'https://labs.scale.com/leaderboard/sweatlas-tw',
  refactor: 'https://labs.scale.com/leaderboard/sweatlas-refactoring',
  terminal: 'https://www.tbench.ai/news/terminal-bench-2-1',
  verified: 'https://www.swebench.com/',
  pro: 'https://labs.scale.com/leaderboard/swe_bench_pro',
}
export const benchmarks = [
  {
    id: 'coding',
    short: 'General coding',
    name: 'LiveBench 1.0 · Coding',
    unit: '/100',
    subtitle: 'LiveBench 1.0 · Coding',
    description:
      'Historical edition: writing new code and completing existing code. Uses the LiveBench 1.0 Coding category average.',
    version: 'LiveBench-2026-06-25',
    note: 'Published coding category average on a 0–100 scale. Reasoning settings are retained per model. LiveBench 1.0 moved to livebench.ai/v1/ when LiveBench 2.0 launched on 2026-10-13 and no longer receives new models; General coding now uses the LiveBench 2.0 Coding suite, which is not comparable.',
  },
  {
    id: 'qna',
    short: 'Codebase Q&A',
    name: 'SWE Atlas · Codebase QnA',
    subtitle: 'SWE Atlas',
    description: 'Deep understanding of production codebases. Task resolve rate.',
    version: 'Published leaderboard snapshot',
    note: 'Agent and reasoning settings vary. July 28 update increased mini-SWE-agent steps for newer models. Some entries have refusal-related failures.',
  },
  {
    id: 'tests',
    short: 'Test writing',
    name: 'SWE Atlas · Test Writing',
    subtitle: 'SWE Atlas',
    description: 'Tests that pass execution, mutation checks and mandatory rubrics.',
    version: 'Published leaderboard snapshot',
    note: 'Dataset was updated July 28 to reduce solution lookup; budgets differ by entry. Results average three trials.',
  },
  {
    id: 'refactor',
    short: 'Refactoring',
    name: 'SWE Atlas · Refactoring',
    subtitle: 'SWE Atlas',
    description: 'Behavior-preserving code restructuring with tests and rubric checks.',
    version: 'Published leaderboard snapshot',
    note: 'Published agent-model results, with varying reasoning settings. Not a Copilot evaluation.',
  },
  {
    id: 'terminal',
    short: 'Terminal',
    name: 'Terminal-Bench 2.1',
    subtitle: 'TB 2.1 · Terminus 2',
    description: 'End-to-end tasks in a terminal environment.',
    version: '2.1',
    note: 'Fixed version 2.1 comparison, not the latest Terminal-Bench edition. Main table uses Terminus 2; native CLI results are shown in evidence.',
  },
  {
    id: 'verified',
    short: 'Fixing bugs',
    name: 'SWE-bench Verified · Bash Only',
    subtitle: 'SWE-bench Verified',
    description: 'Resolution of real repository issues.',
    version: 'Verified / mini-SWE-agent 2.0.0',
    note: 'Only the verified common-agent results captured in this snapshot are included. Vendor headline scores are not substituted.',
  },
  {
    id: 'pro',
    short: 'Complex code changes',
    name: 'SWE-Bench Pro · Public',
    subtitle: 'SWE-Bench Pro · original',
    description: 'Challenging software issue resolution on the public dataset.',
    version: 'Original public leaderboard (not V2)',
    note: 'Original public split (superseded by SWE-Bench Pro V2). GPT-5.4 (59.1%) left the catalog when GitHub retired it on 2026-10-19.',
  },
]
// Prices: USD / 1M tokens. No inferred API-to-Copilot price mapping.
const utilityModels = ['GPT-5.4 nano', 'GPT Image 2.5 Flare', 'GPT-4o', 'GPT-4o mini', 'GPT-4.1']
const rows = [
  ['GPT-5.3-Codex', 'OpenAI', 1.75, 0.175, null, 14],
  ['GPT-5.4 nano', 'OpenAI', 0.2, 0.02, null, 1.25],
  ['GPT-5.6 Luna', 'OpenAI', 0.2, 0.02, 0.25, 1.2, 200, 0.4, 0.04, 0.5, 1.8],
  ['GPT-5.6 Sol', 'OpenAI', 4, 0.4, 5, 20, 272, 8, 0.8, 10, 30],
  ['GPT-6 Astra', 'OpenAI', 10, 1, 12.5, 50, 272, 20, 2, 25, 75],
  ['GPT-6 Luna', 'OpenAI', 0.1, 0.01, 0.125, 0.5, 272, 0.2, 0.02, 0.25, 0.75],
  ['GPT-6 Sol', 'OpenAI', 2, 0.2, 2.5, 10, 272, 4, 0.4, 5, 15],
  ['GPT-6.1 Sol', 'OpenAI', 2, 0.1, 2.5, 10, 272, 4, 0.2, 5, 15],
  ['GPT-6.1 Terra', 'OpenAI', 1, 0.05, 1.25, 5, 272, 2, 0.1, 2.5, 7.5],
  ['GPT-6.2 Astra', 'OpenAI', 8, 0.4, 10, 40, 272, 16, 0.8, 20, 60],
  ['GPT-6.2 Sol', 'OpenAI', 2, 0.1, 2.5, 10, 272, 4, 0.2, 5, 15],
  ['GPT-6.3 Astra', 'OpenAI', 8, 0.4, 10, 40, 272, 16, 0.8, 20, 60],
  ['GPT Image 2.5 Flare', 'OpenAI', 5, 1.25, null, 30],
  ['Claude Haiku 4.5', 'Anthropic', 1, 0.1, 1.25, 5],
  ['Claude Haiku 5.5', 'Anthropic', 0.1, 0.01, 0.125, 0.5, 100, 0.5, 0.05, 0.625, 2.5],
  ['Claude Sonnet 4.6', 'Anthropic', 3, 0.3, 3.75, 15],
  ['Claude Sonnet 5', 'Anthropic', 2, 0.2, 2.5, 10],
  ['Claude Sonnet 5.5', 'Anthropic', 2, 0.1, 2.5, 10],
  ['Claude Sonnet 5.6', 'Anthropic', 2, 0.1, 2.5, 10],
  ['Claude Opus 4.8', 'Anthropic', 5, 0.5, 6.25, 25],
  ['Claude Opus 5.5', 'Anthropic', 4, 0.2, 5, 20],
  ['Claude Opus 5.6', 'Anthropic', 4, 0.2, 5, 20],
  ['Claude Fable 5.1', 'Anthropic', 10, 0.25, 12.5, 50],
  ['Claude Fable 5.2', 'Anthropic', 8, 0.2, 10, 40],
  ['Gemini 4 Carbon', 'Google', 4, 0.2, null, 20],
  ['Gemini 4 Hydrogen', 'Google', 1.5, 0.075, null, 7.5],
  ['Gemini Helium', 'Google', 1.5, 0.075, null, 7.5],
  ['Gemini 4 Neon', 'Google', 3, 0.15, null, 15],
  ['MAI Code 2', 'Microsoft', 0.5, 0.025, null, 2.5],
  ['MAI Code 2 Flash', 'Microsoft', 0.05, 0.005, null, 0.25],
  ['Kimi K3.1 Pro', 'Moonshot AI', 2, 0.2, null, 10],
  ['Grok 4.5', 'xAI', 2, 0.5, null, 6, 200, 4, 1, null, 12],
  ['Grok 4.7', 'xAI', 2, 0.5, null, 6, 200, 4, 1, null, 12],
  ['GPT-4o', 'OpenAI', null, null, null, null],
  ['GPT-4o mini', 'OpenAI', null, null, null, null],
  ['GPT-4.1', 'OpenAI', null, null, null, null],
]
export const models = rows.map(
  ([name, provider, input, cached, write, output, threshold, li, lc, lw, lo]) => ({
    id: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    name,
    provider,
    price: { input, cached, write, output },
    long: threshold
      ? { threshold: threshold * 1000, input: li, cached: lc, write: lw, output: lo }
      : null,
    utility: utilityModels.includes(name),
    evidence: {},
    alternatives: [],
    notes: [],
  }),
)
const get = (name) => models.find((m) => m.name === name)
for (const [name, value, setting] of [
  ['GPT-6 Astra', 80.4, 'Max Effort'],
  ['Claude Fable 5.1', 86.4, 'Max Effort'],
  ['Claude Opus 5.5', 89.3, 'Thinking Max Effort'],
  ['Claude Sonnet 5.5', 88.9, 'xHigh Effort'],
  ['GPT-5.6 Luna', 82.9, 'Max Effort'],
  ['GPT-5.6 Sol', 83.9, 'Max Effort'],
  ['Claude Opus 4.8', 81.8, 'Thinking Max Effort'],
  ['GPT-6 Sol', 81.8, 'Max Effort'],
  ['GPT-6.1 Sol', 80.4, 'Max Effort'],
  ['Claude Sonnet 5', 80.7, 'xHigh Effort'],
  ['GPT-6 Luna', 79, 'Max Effort'],
  ['Claude Sonnet 4.6', 79.3, 'Thinking Medium Effort'],
  ['Claude Haiku 5.5', 76.4, 'xHigh Effort'],
  ['Grok 4.7', 77.2, 'xHigh'],
  ['GPT-5.4 nano', 70.8, 'xHigh'],
  ['Grok 4.5', 68.6, 'not specified'],
])
  get(name).evidence.coding = {
    value,
    agent: 'LiveBench evaluation · ' + setting,
    date: null,
    source: sources.coding,
  }
for (const [name, value, setting] of [
  ['Claude Haiku 5.5', 77.9, 'Max Effort'],
  ['Claude Sonnet 5.5', 91.4, 'Max Effort'],
  ['Claude Opus 5.5', 89.3, 'Thinking xHigh Effort'],
  ['GPT-6.1 Sol', 80.7, 'xHigh Effort'],
])
  get(name).alternatives.push({
    benchmark: 'coding',
    value,
    agent: 'LiveBench evaluation · ' + setting,
    date: null,
    source: sources.coding,
    context: 'LiveBench-2026-06-25 · alternative reasoning setting; main result unchanged.',
  })
const atlasIds = ['qna', 'tests', 'refactor']
const atlas = [
  ['GPT-6 Astra', 'Codex · xHigh', [59.14, 4.88], [50.74, 5.91], [59.05, 6.43]],
  ['Claude Fable 5.1', 'Claude Code · xHigh', [59.95, 4.85], [67.04, 5.33], [56.67, 6.52]],
  [
    'Claude Opus 4.8',
    'Claude Code · xHigh where specified',
    [57.26, 4.93],
    [49.63, 5.93],
    [46.67, 6.75],
  ],
  ['GPT-5.6 Sol', 'Codex · xHigh', [46, 5], [45.9, 6], null],
  ['GPT-5.3-Codex', 'Codex · xHigh', [32.6, 4.9], [38.98, 6.12], [42.38, 6.76]],
  [
    'Claude Sonnet 4.6',
    'Claude Code · effort not specified',
    [31.2, 5],
    [31.76, 6.24],
    [32.21, 6.77],
  ],
]
for (const [name, agent, ...values] of atlas)
  values.forEach((v, i) => {
    if (v)
      get(name).evidence[atlasIds[i]] = {
        value: v[0],
        uncertainty: v[1],
        agent,
        date: null,
        source: sources[atlasIds[i]],
      }
  })
for (const [name, value, native, agent] of [
  ['GPT-5.3-Codex', 68.5, 79.1, 'Codex CLI'],
  ['Claude Sonnet 4.6', 51.5, 58.5, 'Claude Code'],
]) {
  get(name).evidence.terminal = { value, agent: 'Terminus 2', date: null, source: sources.terminal }
  get(name).alternatives.push({
    benchmark: 'terminal',
    value: native,
    agent,
    date: null,
    source: sources.terminal,
  })
}
get('Claude Haiku 4.5').evidence.verified = {
  value: 66.6,
  agent: 'mini-SWE-agent 2.0.0 · high',
  date: '2026-02-17',
  source: sources.verified,
}
get('Claude Haiku 4.5').evidence.pro = {
  value: 39.45,
  uncertainty: 3.55,
  agent: 'SWE-agent · see source for budget',
  date: null,
  source: sources.pro,
}
for (const m of models) {
  if (m.name === 'Gemini 4 Neon')
    m.notes.push(
      'GitHub lists it as GA (Versatile), available on Copilot Pro+, Max, Business and Enterprise (not Copilot Pro). Google positions it as close to Gemini 4 Carbon quality at a lower token cost per task.',
    )
  if (m.name === 'GPT-6.3 Astra')
    m.notes.push(
      'GitHub lists it as GA (Powerful), rolling out to Copilot Pro+, Max, Business and Enterprise since December 11, 2026.',
      'OpenAI’s launch post (openai.com/index/introducing-gpt-6-3-astra) reports Terminal-Bench 4.1 67.3%, FrontierCode-AA 2.0 48.4% and Vals Code Migration v1.1 89.6%. Not scored; the publishers’ own results (Terminal-Bench 4.1 68.2% ± 2.1, Vals 91.83% ± 0.98) are listed separately.',
    )
  if (m.name === 'GPT-6.1 Terra')
    m.notes.push(
      'OpenAI’s launch post (openai.com/index/introducing-gpt-6-1-terra) reports 50.3% on Terminal-Bench 4.0 at max reasoning effort and Vals AI’s mini-SWE-agent rerun reports 49.49% ± 1.82%; the official Terminal-Bench 4.0 (51.8%) and 4.1 Codex results are listed separately.',
    )
  if (m.name === 'GPT Image 2.5 Flare')
    m.notes.push(
      'Dedicated model for Copilot image generation, generally available since December 10, 2026. Invoked by the session’s reasoning model (not selectable in the chat picker, but managed via organization/enterprise model policy). Billed in AI credits at $5 text input ($1.25 cached), $8 image input ($2 cached) and $30 image output per 1M tokens; no text output price.',
    )
  else if (m.utility)
    m.notes.push('Utility model: powers background features; not a selectable model in the picker.')
  if (['Claude Fable 5.1', 'GPT-5.6 Sol'].includes(m.name))
    m.notes.push(
      'Scale reports elevated refusal-related failures for this model on parts of SWE Atlas; included in published scores.',
    )
  if (['Claude Fable 5.1', 'Claude Fable 5.2'].includes(m.name))
    m.notes.push(
      'GitHub says Anthropic retains prompts and outputs by default for safety monitoring. Eligible enterprises can request zero data retention through 2026; administrator enablement is still required.',
    )
  if (m.name === 'GPT-5.3-Codex') m.notes.push('Scale abbreviates this entry as “GPT 5.3 (Codex)”.')
  if (m.name === 'Claude Sonnet 4.6')
    m.notes.push(
      'GitHub lists retirement on September 1, 2026; the model remains available to individual subscribers on annual Copilot Pro and Pro+ plans.',
    )
  if (m.name === 'Claude Opus 4.8')
    m.notes.push(
      'GitHub retired this model on November 16, 2026; it remains available to individual subscribers on annual Copilot plans.',
    )
  if (m.name === 'Claude Opus 5.6')
    m.notes.push(
      'GitHub lists it as GA (Powerful), rolling out to Copilot Pro+, Max, Business and Enterprise. Organizations without approved zero data retention must review the retention notice and opt in; Anthropic retains prompts and outputs by default to operate safety classifiers, not for training.',
      'Anthropic reports 73.0% on Terminal-Bench 4.1. This is a vendor result and is not scored; the official leaderboard has no matching row in this snapshot.',
    )
  if (m.name === 'Claude Sonnet 5.6')
    m.notes.push(
      'Generally available in Copilot’s Versatile category, rolling out to Pro, Pro+, Max, Business and Enterprise. Sonnet 5.6 is enabled by default unless an administrator disables automatic model access or this model specifically.',
      'Anthropic reports 67.9% on Terminal-Bench 4.1. This is a vendor result and is not scored; the official leaderboard has no matching row in this snapshot.',
    )
  if (m.name === 'MAI Code 2')
    m.notes.push(
      'Promotional Copilot pricing until May 17, 2027; thereafter GitHub lists $1 input, $0.05 cached input and $5 output per 1M tokens.',
      'Microsoft’s launch post (microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash) reports vendor-run results at max effort through Copilot CLI: DeepSWE 1.1 73.2, Terminal-Bench 2.1 84.6, SWE Atlas 43.1. Not independently published; not scored.',
    )
  if (m.name === 'MAI Code 2 Flash')
    m.notes.push(
      'Promotional Copilot pricing until May 17, 2027; thereafter GitHub lists $0.10 input, $0.01 cached input and $0.50 output per 1M tokens.',
      'Microsoft’s launch post (microsoft.ai/news/introducing-mai-code-2-and-mai-code-2-flash) reports vendor-run results at max effort through Copilot CLI: DeepSWE 1.1 59.9, Terminal-Bench 2.1 78.3, SWE Atlas 44.8. Not independently published; not scored.',
    )
  if (m.name === 'Claude Haiku 4.5')
    m.notes.push(
      'GitHub deprecated this model on December 14, 2026; it remains available to individual subscribers on annual Copilot plans.',
    )
  if (m.name === 'Gemini Helium')
    m.notes.push(
      'Generally available in Copilot’s Versatile category at the same rates as Gemini 4 Hydrogen.',
    )
  if (m.name === 'Kimi K3.1 Pro')
    m.notes.push(
      'Generally available in Copilot’s Powerful category since December 15, 2026, hosted by GitHub on Fireworks AI. Rolling out to Pro, Pro+, Max, Business and Enterprise on usage-based billing; off by default for Business and Enterprise. Annual plans still using premium requests are excluded.',
    )
  if (m.provider === 'Microsoft')
    m.notes.push(
      'GitHub describes MAI models as continuously improving: behavior and performance may change as new checkpoints are released.',
    )
}
expandCatalog(benchmarks, sources, models)
