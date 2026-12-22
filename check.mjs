import assert from 'node:assert/strict'
import fs from 'node:fs'
import { models, benchmarks, sources, checked, released } from './dist/data.js'
import {
  score,
  defaults,
  validWeights,
  capabilities,
  defaultSelections,
  validSelections,
  migratePreferences,
  awards,
  topics,
  standings,
  topicScores,
  topicLens,
  topicDefaults,
  awardScore,
} from './dist/scoring.js'
const astraRefusals = () => models.find((m) => m.name === 'GPT-6 Astra').evidence.cyber.refusals
const example = {
  evidence: {
    livebench2: { value: 40 },
    qna: { value: 60 },
    tests: { value: 30 },
    refactor: { value: 0 },
  },
}
assert.equal(score(example, defaults).value, 40)
assert.equal(
  score({ evidence: { qna: { value: 60 }, tests: { value: 30 } } }, defaults).value,
  null,
)
assert.equal(score(example, { qna: 75, tests: 25 }).value, 52.5)
assert.equal(score(example, { terminal: 1 }).value, null)
assert.equal(score(example, { qna: 1, terminal: 1 }).value, null)
assert.equal(score(example, { qna: 0 }).value, null)
assert.equal(score(example, { refactor: 1 }).value, 0)
assert.equal(score(example, { qna: 1, terminal: 1 }).coverage, 0.5)
assert.equal(
  validWeights(
    defaults,
    capabilities.map((b) => b.id),
  ),
  true,
)
assert.equal(
  validWeights(
    { ...defaults, qna: -1 },
    capabilities.map((b) => b.id),
  ),
  false,
)
assert.equal(models.length, 36)
assert.equal(benchmarks.length, 35)
assert.equal(models.filter((model) => model.evidence.longtail).length, 5)
assert.equal(defaultSelections.verified, 'multimodal')
const longtailSelection = { ...defaultSelections, verified: 'longtail' }
assert.ok(validSelections(longtailSelection))
assert.equal(
  score(
    models.find((model) => model.name === 'Claude Opus 5.5'),
    { verified: 1 },
    longtailSelection,
  ).value,
  82,
)
assert.equal(
  score(
    models.find((model) => model.name === 'Claude Opus 5.6'),
    { verified: 1 },
    longtailSelection,
  ).value,
  null,
)
assert.equal(new Set(benchmarks.map((b) => b.id)).size, benchmarks.length)
assert.equal(models.filter((m) => m.evidence.vibecode).length, 21)
assert.equal(models.filter((m) => m.evidence.vibecodeold).length, 26)
assert.equal(
  benchmarks.find((b) => b.id === 'vibecode').version,
  'v1.1.1 · 50 apps · updated 2026-12-21',
)
assert.equal(
  benchmarks.find((b) => b.id === 'vibecodeold').name,
  'Vibe Code Bench v1.1 · historical',
)
assert.equal(models.filter((m) => m.evidence.frontierswe).length, 12)
assert.equal(
  benchmarks.find((benchmark) => benchmark.id === 'rebench').version,
  'Window 2026-07-01 → 2026-11-01 · 100 tasks · 91 repositories',
)
assert.deepEqual(
  models
    .filter((model) => model.evidence.rebench)
    .map(({ name, evidence: { rebench } }) => [name, rebench.value, rebench.uncertainty])
    .sort((left, right) => right[1] - left[1]),
  [
    ['Gemini 4 Neon', 82.7, 0.33],
    ['GPT-6.3 Astra', 79.3, 0.88],
    ['GPT-6.2 Astra', 78.3, 2.33],
    ['Claude Fable 5.2', 78, 0.58],
    ['GPT-6.2 Sol', 72.7, 1.2],
    ['Claude Opus 5.5', 68.3, 0.67],
    ['Kimi K3.1 Pro', 43.8, 1.17],
  ],
)
assert.equal(models.filter((m) => m.evidence.frontiercode).length, 24)
assert.equal(models.filter((m) => m.evidence.mirrorcode).length, 21)
for (const benchmark of benchmarks.filter((b) => b.checked)) {
  assert.match(benchmark.checked, /^\d{4}-\d{2}-\d{2}$/, benchmark.id)
  assert.ok(benchmark.checked <= checked, benchmark.id)
}
assert.equal(
  models.find((m) => m.name === 'Claude Sonnet 5.5').evidence.mirrorcode.uncertainty,
  1.5,
)
{
  const neon = models.find((m) => m.name === 'Gemini 4 Neon')
  assert.deepEqual(Object.keys(neon.evidence).sort(), [
    'frontiercode',
    'frontierswe',
    'lbagentic',
    'livebench2',
    'livebench2nov',
    'mirrorcode',
    'rebench',
    'terminal41',
    'vcb100',
    'vibecode',
    'vibecodeold',
  ])
  assert.equal(neon.evidence.vibecode.value, 80.23)
  assert.equal(neon.evidence.vibecodeold.value, 93.7)
  assert.equal(neon.evidence.frontiercode.agent, 'Stirrup · xhigh')
  assert.equal(neon.evidence.frontierswe.value, 62.4)
  assert.equal(neon.evidence.frontierswe.uncertainty, 8.4)
  assert.equal(neon.evidence.livebench2.value, 79)
  assert.equal(neon.evidence.lbagentic.value, 82.6)
  assert.deepEqual(neon.evidence.terminal41, {
    value: 61.2,
    agent: 'Antigravity CLI · xhigh',
    date: null,
    source: sources.terminal41,
    uncertainty: 2.8,
  })
  assert.deepEqual(neon.evidence.mirrorcode, {
    value: 61.1,
    agent: 'Inspect ReAct · xhigh · 3 runs',
    date: null,
    source: sources.mirrorcode,
    uncertainty: 11.8,
  })
  assert.equal(neon.evidence.vcb100.value, 42.3)
  assert.equal(neon.evidence.vcb100.uncertainty, 4.99)
  assert.equal(neon.evidence.vcb100.agent, 'OpenHands · Vals harness · high')
  assert.equal(neon.price.input, 3)
}
{
  const fable = models.find((m) => m.name === 'Claude Fable 5.2')
  assert.equal(fable.evidence.frontierswe.value, 69.9)
  assert.equal(fable.evidence.frontierswe.uncertainty, 8.6)
  assert.equal(fable.evidence.frontierswe.date, null)
  assert.equal(fable.evidence.frontiercode.value, 48.8)
  assert.equal(fable.evidence.frontiercode.agent, 'Stirrup · max · default fallback')
  assert.ok(fable.alternatives.some((a) => a.benchmark === 'frontiercode' && a.value === 49.1))
  for (const name of ['MAI Code 2', 'MAI Code 2 Flash'])
    assert.equal(Object.keys(models.find((m) => m.name === name).evidence).length, 0)
}
assert.equal(models.filter((m) => Object.keys(m.evidence).length).length, 32)
assert.equal(models.filter((m) => score(m, defaults).value !== null).length, 16)
assert.equal(benchmarks.find((b) => b.id === 'migration').name, 'Code Migration v1.1')
assert.equal(benchmarks.find((b) => b.id === 'migrationold').name, 'Code Migration v1.0')
assert.equal(sources.migration, 'https://www.vals.ai/benchmarks/code-migration-v1-1')
assert.equal(sources.migrationold, 'https://www.vals.ai/benchmarks/code-migration')
assert.equal(benchmarks.find((b) => b.id === 'vcb100').name, 'Vibe Code Bench 1-100 v1.1')
assert.equal(benchmarks.find((b) => b.id === 'vcb100old').name, 'Vibe Code Bench 1-100 v1.0')
assert.equal(sources.vcb100, 'https://www.vals.ai/benchmarks/vcb-1-100-v1-1')
assert.equal(sources.vcb100old, 'https://www.vals.ai/benchmarks/vcb-1-100')
for (const [name, mainValue, alternativeValue, setting] of [
  ['Claude Haiku 5.5', 76.4, 77.9, 'Max Effort'],
  ['Claude Sonnet 5.5', 88.9, 91.4, 'Max Effort'],
  ['Claude Opus 5.5', 89.3, 89.3, 'Thinking xHigh Effort'],
  ['GPT-6.1 Sol', 80.4, 80.7, 'xHigh Effort'],
]) {
  const model = models.find((m) => m.name === name)
  assert.equal(model.evidence.coding.value, mainValue)
  const alternative = model.alternatives.find(
    (a) => a.benchmark === 'coding' && a.agent === 'LiveBench evaluation · ' + setting,
  )
  assert.equal(alternative.value, alternativeValue)
  assert.equal(alternative.source, sources.coding)
  assert.equal(alternative.date, null)
}
assert.equal(Math.round(astraRefusals() * 10000), 5259)
assert.equal(models.find((m) => m.name === 'GPT-6 Sol').evidence.cyber.refusals, undefined)
const byName = (name) => models.find((m) => m.name === name)
const astra63 = byName('GPT-6.3 Astra')
assert.equal(astra63.utility, false)
assert.deepEqual(astra63.price, { input: 8, cached: 0.4, write: 10, output: 40 })
assert.deepEqual(astra63.long, { threshold: 272000, input: 16, cached: 0.8, write: 20, output: 60 })
for (const [id, value, uncertainty, agent] of [
  ['terminal41', 68.2, 2.1, 'Codex · max'],
  ['livebench2', 88.6, undefined, 'LiveBench 2.0 · single run · max effort'],
  ['lbagentic', 74.4, undefined, 'LiveBench 2.0 · single run · max effort'],
  ['frontiercode', 48.1, undefined, 'Stirrup · persistent'],
  ['vibecode', 85.22, 2.62, 'OpenHands · Vals harness · max'],
  ['vcb100', 49.28, 5.3, 'OpenHands · Vals harness · max'],
  ['migration', 91.83, 0.98, 'Pi agent · Vals harness · max'],
  ['ioi', 94.44, 5.56, 'OpenCode · Vals harness · max'],
  ['multimodal', 43.13, 2.26, 'mini-SWE-agent · no network · Vals harness · max'],
]) {
  const result = astra63.evidence[id]
  assert.deepEqual(
    [result.value, result.uncertainty, result.agent, result.date],
    [value, uncertainty, agent, null],
    id,
  )
}
assert.ok(
  astra63.alternatives.some(
    (a) => a.benchmark === 'frontiercode' && a.value === 48.4 && a.agent.includes('Stirrup · max'),
  ),
)
assert.equal(astra63.evidence.livebench2old, undefined)
assert.equal(astra63.evidence.terminal4, undefined)
assert.equal(byName('GPT-5.6 Terra'), undefined)
assert.equal(byName('Claude Opus 5'), undefined)
assert.equal(byName('Claude Opus 4.8 (fast mode)'), undefined)
assert.ok(byName('Claude Opus 4.8').notes.some((n) => n.includes('annual Copilot plans')))
assert.equal(byName('Claude Haiku 4.5').evidence.frontiercode.agent, 'Stirrup · reasoning')
assert.ok(byName('Claude Haiku 4.5').notes.some((n) => n.includes('annual Copilot plans')))
for (const name of ['Claude Fable 5', 'Gemini 3.8 Flash', 'Gemini 4 Argon', 'Grok 4.6'])
  assert.equal(byName(name), undefined, name)
assert.ok(!models.some((model) => ['Kimi K3', 'MAI-Code-1.1-Flash'].includes(model.name)))
const helium = byName('Gemini Helium')
assert.deepEqual(helium.price, { input: 1.5, cached: 0.075, write: null, output: 7.5 })
assert.equal(helium.long, null)
assert.equal(score(helium, defaults).value, 73.8)
assert.equal(helium.evidence.livebench2nov, undefined)
assert.equal(helium.evidence.lbagentic.value, 72)
assert.equal(helium.evidence.vibecode.value, 74.88)
assert.equal(helium.evidence.vibecode.uncertainty, 3.9)
assert.equal(helium.evidence.vibecode.refusals, 0.02)
assert.equal(helium.evidence.frontierswe.value, 55.2)
assert.equal(helium.evidence.frontierswe.uncertainty, 8.6)
assert.equal(helium.evidence.frontiercode.value, 40.2)
const opus56 = byName('Claude Opus 5.6')
const sonnet56 = byName('Claude Sonnet 5.6')
for (const [model, price, coding, agentic, frontier] of [
  [opus56, { input: 4, cached: 0.2, write: 5, output: 20 }, 88.5, 80, 50.9],
  [sonnet56, { input: 2, cached: 0.1, write: 2.5, output: 10 }, 88.1, 75.5, 48.9],
]) {
  assert.equal(model.utility, false)
  assert.deepEqual(model.price, price)
  assert.equal(score(model, defaults).value, coding)
  assert.equal(model.evidence.livebench2nov, undefined)
  assert.equal(model.evidence.terminal41, undefined)
  assert.equal(model.evidence.lbagentic.value, agentic)
  assert.ok(model.evidence.lbagentic.context.includes('an earlier model'))
  assert.equal(model.evidence.frontiercode.value, frontier)
  assert.equal(model.evidence.frontiercode.agent, 'Stirrup · max · default fallback')
}
assert.ok(opus56.alternatives.some((a) => a.benchmark === 'frontiercode' && a.value === 54.3))
assert.ok(sonnet56.alternatives.some((a) => a.benchmark === 'frontiercode' && a.value === 52.4))
assert.equal(opus56.evidence.vcb100.refusals, 0.04)
for (const [model, id, value, uncertainty] of [
  [opus56, 'vibecode', 80.47, 3.67],
  [opus56, 'vcb100', 39.65, 4.5],
  [opus56, 'ioi', 94.44, 5.56],
  [opus56, 'multimodal', 61.67, 2.22],
  [sonnet56, 'vibecode', 83.29, 2.8],
  [sonnet56, 'vcb100', 49.1, 5.63],
  [sonnet56, 'ioi', 89.5, 10.5],
  [sonnet56, 'multimodal', 50, 2.29],
]) {
  assert.equal(model.evidence[id].value, value, `${model.name} ${id}`)
  assert.equal(model.evidence[id].uncertainty, uncertainty, `${model.name} ${id}`)
}
const kimiPro = byName('Kimi K3.1 Pro')
assert.deepEqual(kimiPro.price, { input: 2, cached: 0.2, write: null, output: 10 })
assert.equal(score(kimiPro, defaults).value, 51)
for (const [id, value, uncertainty, agent] of [
  ['terminal4', 60.9, 4.1, 'Claude Code · max'],
  ['terminal41', 59.7, 4.2, 'Claude Code · max'],
  ['livebench2old', 81.8, undefined, 'LiveBench 2.0 · single run · highest supported effort'],
  ['lbagenticold', 49.5, undefined, 'LiveBench 2.0 · single run · highest supported effort'],
  ['vibecode', 71.46, 4.31, 'OpenHands · Vals harness · max'],
  ['vibecodeold', 84.89, 2.95, 'OpenHands · Vals harness · max'],
  ['ioi', 81.89, 9.19, 'OpenCode · Vals harness · max'],
  ['frontiercode', 25.5, undefined, 'Stirrup · max'],
  ['mirrorcode', 43.3, 10.4, 'Inspect ReAct · max · 3 runs'],
]) {
  const result = kimiPro.evidence[id]
  assert.deepEqual(
    [result.value, result.uncertainty, result.agent, result.date, result.source],
    [value, uncertainty, agent, null, sources[id]],
    id,
  )
}
assert.deepEqual(
  kimiPro.alternatives.map(({ benchmark, value }) => [benchmark, value]),
  [
    ['livebench2old', 81.8],
    ['lbagenticold', 39.1],
  ],
)
assert.equal(kimiPro.evidence.features, undefined)
assert.deepEqual(byName('Claude Fable 5.2').evidence.mirrorcode, {
  value: 98.9,
  uncertainty: 1.1,
  agent: 'Inspect ReAct · max · 3 runs',
  date: null,
  source: sources.mirrorcode,
})
assert.equal(byName('GPT-6.2 Sol').evidence.mirrorcode.value, 70)
assert.equal(byName('GPT-6.2 Sol').evidence.mirrorcode.uncertainty, 11.1)
assert.equal(byName('GPT-6.2 Sol').evidence.mirrorcode.date, null)
const sol56 = byName('GPT-5.6 Sol')
assert.equal(sol56.evidence.mirrorcode.value, 55.6)
assert.equal(sol56.evidence.mirrorcode.uncertainty, 11)
assert.ok(
  sol56.alternatives.some(
    (run) => run.benchmark === 'mirrorcode' && run.value === 20 && run.agent.includes('high'),
  ),
)
for (const [name, value] of [
  ['Claude Opus 5.5', 46.9],
  ['GPT-6.1 Terra', 42.1],
  ['Claude Sonnet 5.5', 41.9],
  ['Claude Fable 5.1', 31.4],
  ['Grok 4.7', 28.9],
  ['Claude Sonnet 5', 17.6],
])
  assert.equal(byName(name).evidence.frontiercode.value, value, name)
assert.ok(
  byName('Claude Fable 5.1').alternatives.some(
    (a) => a.benchmark === 'frontiercode' && a.value === 35.5 && a.agent.includes('xhigh'),
  ),
)
for (const [setting, value] of [
  ['high', 47.1],
  ['medium', 46.6],
]) {
  const astra = byName('GPT-6.2 Astra')
  assert.ok(
    astra.alternatives.some(
      (a) =>
        a.benchmark === 'frontiercode' &&
        a.agent === `Stirrup · ${setting}` &&
        a.value === value &&
        a.value > astra.evidence.frontiercode.value,
    ),
  )
}
for (const [name, coding, agentic] of [
  ['Claude Fable 5.1', 89.7, 74.2],
  ['Claude Fable 5.2', 79.2, 82.9],
  ['Claude Haiku 5.5', 77.6, 47.9],
  ['Claude Opus 5.5', 87.1, 72.8],
  ['Claude Sonnet 5.5', 77.2, 62.5],
  ['Gemini 4 Carbon', 91, 71.8],
  ['Gemini 4 Hydrogen', 78.5, 61.8],
  ['Gemini 4 Neon', 89.7, 82.6],
  ['GPT-6 Astra', 87.5, 74.7],
  ['GPT-6 Luna', 70.8, 24.7],
  ['GPT-6.1 Sol', 82.1, 64.7],
  ['GPT-6.1 Terra', 89.2, 55.3],
  ['GPT-6.2 Astra', 91.9, 70.8],
  ['GPT-6.2 Sol', 83.7, 63.6],
  ['GPT-6.3 Astra', 89.1, 74.4],
  ['Grok 4.7', 73.1, 45.3],
  ['Kimi K3.1 Pro', 67.8, 38.7],
]) {
  assert.equal(byName(name).evidence.livebench2nov.value, coding, name)
  assert.equal(byName(name).evidence.lbagentic.value, agentic, name)
}
for (const [id, edition, count] of [
  ['livebench2', '20261216', 16],
  ['livebench2nov', '20261106', 17],
  ['lbagentic', '20261106', 20],
]) {
  assert.equal(sources[id], `https://livebench.ai/data/${edition}/table.csv`)
  assert.equal(models.filter((m) => m.evidence[id]).length, count)
}
assert.equal(byName('GPT-6.2 Astra').evidence.livebench2, undefined)
assert.equal(score(byName('GPT-6.2 Astra'), defaults).value, null)
for (const id of ['livebench2old', 'lbagenticold']) {
  assert.equal(models.filter((m) => m.evidence[id]).length, 18)
  const alternatives = models.flatMap((m) => m.alternatives.filter((a) => a.benchmark === id))
  assert.equal(alternatives.length, 10)
  for (const a of alternatives) {
    assert.ok(a.version.includes('2026-10-25'))
    assert.equal(a.source, 'https://livebench.ai/data/20261025/table.csv')
  }
}
assert.equal(byName('GPT-6 Sol').evidence.livebench2, undefined)
assert.ok(byName('GPT-6 Sol').evidence.livebench2old)
assert.ok(byName('Claude Fable 5.2').evidence.livebench2.agent.includes('xhigh'))
for (const [name, value, uncertainty] of [
  ['Claude Opus 5.5', 65.8, 3.1],
  ['Claude Fable 5.2', 65.8, 2.8],
  ['Gemini 4 Carbon', 64.5, 3.2],
  ['Claude Sonnet 5.5', 63.9, 3.0],
  ['GPT-6.2 Astra', 62.1, 2.3],
  ['GPT-6.2 Sol', 61.5, 2.8],
  ['Gemini 4 Neon', 61.2, 2.8],
  ['Gemini Helium', 60.6, 3.4],
  ['GPT-6.1 Sol', 60.9, 3.0],
  ['GPT-6 Astra', 60.3, 2.8],
  ['Claude Fable 5.1', 57.6, 3.3],
  ['Gemini 4 Hydrogen', 56.4, 3.0],
  ['GPT-6.1 Terra', 53.3, 3.1],
  ['GPT-6 Sol', 50.3, 3.2],
  ['Claude Haiku 5.5', 40, 3.6],
  ['Grok 4.7', 38.8, 3.6],
  ['GPT-5.6 Sol', 38.5, 3.8],
  ['Claude Opus 4.8', 23.6, 3.6],
  ['GPT-5.6 Luna', 17.6, 2.9],
  ['GPT-6 Luna', 15.2, 2.7],
  ['Grok 4.5', 12.4, 2.6],
  ['Claude Sonnet 5', 12.1, 3.0],
]) {
  assert.equal(byName(name).evidence.terminal41.value, value, name)
  assert.equal(byName(name).evidence.terminal41.uncertainty, uncertainty, name)
  assert.equal(byName(name).evidence.terminal41.date, null, name)
}
assert.equal(models.filter((m) => m.evidence.terminal41).length, 24)
assert.equal(models.filter((m) => m.evidence.terminal4).length, 16)
assert.ok(byName('Claude Fable 5.1').evidence.terminal41.agent.includes('xhigh'))
assert.equal(
  models.flatMap((m) => m.alternatives.filter((a) => a.benchmark === 'terminal41')).length,
  8,
)
assert.deepEqual(byName('Claude Fable 5.2').price, { input: 8, cached: 0.2, write: 10, output: 40 })
assert.deepEqual(byName('Gemini 4 Carbon').price, {
  input: 4,
  cached: 0.2,
  write: null,
  output: 20,
})
assert.deepEqual(byName('Gemini 4 Hydrogen').price, {
  input: 1.5,
  cached: 0.075,
  write: null,
  output: 7.5,
})
assert.equal(byName('Gemini 4 Hydrogen').evidence.vibecode.value, 76.16)
assert.equal(byName('Gemini 4 Hydrogen').evidence.mirrorcode.value, 58.9)
assert.equal(byName('Gemini 4 Hydrogen').evidence.mirrorcode.uncertainty, 11.5)
assert.equal(byName('Gemini 4 Hydrogen').evidence.vibecode.uncertainty, 3.76)
assert.equal(byName('Gemini 4 Hydrogen').evidence.vibecode.date, null)
assert.equal(byName('Gemini 4 Hydrogen').evidence.vibecodeold.value, 87.78)
assert.equal(byName('Gemini 4 Hydrogen').evidence.vibecodeold.uncertainty, 2.29)
assert.equal(byName('Gemini 4 Hydrogen').evidence.vibecodeold.date, null)
assert.ok(byName('Gemini 4 Hydrogen').evidence.terminal41.agent.includes('Antigravity CLI'))
assert.equal(byName('Claude Fable 5.2').evidence.vibecode.value, 83.52)
assert.equal(byName('Claude Fable 5.2').evidence.vibecode.uncertainty, 3.25)
assert.equal(byName('Claude Fable 5.2').evidence.vibecode.date, '2026-11-08')
assert.equal(byName('Claude Fable 5.2').evidence.vibecodeold.value, 93.77)
assert.equal(byName('Claude Fable 5.2').evidence.vibecodeold.uncertainty, 1.15)
assert.equal(byName('Claude Fable 5.2').evidence.vibecodeold.date, '2026-11-08')
assert.equal(byName('Claude Fable 5.2').evidence.multimodal.value, 62.29)
assert.equal(byName('Claude Fable 5.2').evidence.migration.value, 83.27)
assert.equal(byName('Claude Fable 5.2').evidence.migration.uncertainty, 3.12)
assert.equal(byName('Claude Fable 5.2').evidence.migration.date, '2026-11-07')
assert.ok(byName('Claude Fable 5.2').evidence.migration.context.includes('26 fallbacks'))
assert.deepEqual(byName('MAI Code 2').price, {
  input: 0.5,
  cached: 0.025,
  write: null,
  output: 2.5,
})
assert.deepEqual(byName('MAI Code 2 Flash').price, {
  input: 0.05,
  cached: 0.005,
  write: null,
  output: 0.25,
})
assert.deepEqual(Object.keys(byName('MAI Code 2').evidence), [])
assert.equal(byName('GPT-6.2 Astra').long.output, 60)
assert.equal(byName('GPT-6.2 Astra').evidence.vcb100.value, 55.16)
assert.equal(sources.vibecodeold, 'https://www.vals.ai/benchmarks/vibe-code-v1-1')
assert.equal(byName('GPT-6.2 Sol').evidence.vibecodeold.uncertainty, 2.19)
for (const [name, value, uncertainty] of [
  ['GPT-6 Astra', 77.53, 3.81],
  ['GPT-6 Sol', 71.6, 4.14],
]) {
  assert.equal(byName(name).evidence.vibecode.value, value, name)
  assert.equal(byName(name).evidence.vibecode.uncertainty, uncertainty, name)
}
assert.equal(byName('Claude Fable 5.2').evidence.migrationold, undefined)
assert.equal(models.filter((m) => m.evidence.migration).length, 9)
assert.equal(models.filter((m) => m.evidence.migrationold).length, 17)
assert.equal(byName('Claude Sonnet 5').evidence.migration, undefined)
assert.equal(byName('Claude Sonnet 5').evidence.migrationold.value, 44.39)
assert.equal(byName('GPT-6 Astra').evidence.ioi.date, '2026-09-09')
assert.equal(models.filter((m) => m.evidence.ioi).length, 18)
assert.equal(models.filter((m) => m.evidence.ioiold).length, 5)
assert.equal(defaultSelections.algorithmic, 'ioi')
assert.ok(byName('GPT-5.6 Sol').evidence.ioi.agent.startsWith('OpenCode'))
assert.deepEqual(byName('GPT-5.6 Sol').evidence.ioiold, {
  value: 86.67,
  uncertainty: 1.67,
  agent: 'Vals harness · interactive grading · max',
  date: null,
  source: 'https://www.vals.ai/benchmarks/ioi-v1',
})
assert.equal(score(byName('Claude Fable 5.2'), { algorithmic: 1 }).value, null)
assert.equal(byName('Claude Opus 5.5').evidence.vcb100.value, 30.95)
assert.equal(byName('Claude Opus 5.5').evidence.vcb100.uncertainty, 3.59)
assert.equal(byName('Claude Opus 5.5').evidence.vcb100.date, null)
assert.ok(byName('Claude Opus 5.5').evidence.vcb100.context.includes('12 tasks with fallback'))
assert.equal(byName('Claude Opus 5.5').evidence.vcb100old.value, 30.36)
assert.equal(byName('Claude Opus 5.5').evidence.vcb100old.date, '2026-09-21')
assert.equal(byName('Gemini 4 Carbon').evidence.vcb100.value, 49.73)
assert.equal(byName('Gemini 4 Carbon').evidence.vcb100old, undefined)
assert.equal(models.filter((m) => m.evidence.vcb100).length, 9)
assert.equal(models.filter((m) => m.evidence.vcb100old).length, 7)
assert.equal(byName('GPT-6 Astra').evidence.multimodal.uncertainty, 2.26)
assert.equal(byName('Claude Opus 5.5').evidence.multimodal.uncertainty, 2.09)
assert.equal(byName('Claude Fable 5.2').evidence.multimodal.uncertainty, 2.21)
assert.equal(byName('Grok 4.5').evidence.vibecodeold.date, null)
assert.equal(byName('Claude Sonnet 5.5').evidence.migration.value, 86.88)
assert.equal(byName('Claude Sonnet 5.5').evidence.migration.source, sources.migration)
assert.ok(byName('Claude Sonnet 5.5').evidence.migration.agent.includes('Pi agent'))
assert.equal(byName('Claude Sonnet 5.5').evidence.migrationold.value, 69.83)
assert.equal(byName('Gemini 4 Carbon').evidence.vibecode.value, 75.77)
assert.equal(byName('Gemini 4 Carbon').evidence.vibecode.date, '2026-10-24')
assert.equal(byName('Gemini 4 Carbon').evidence.vibecodeold.value, 89.06)
assert.equal(byName('Gemini 4 Carbon').evidence.vibecodeold.date, '2026-10-24')
assert.equal(byName('Claude Fable 5.1').evidence.vcb100old.refusals, undefined)
assert.deepEqual(
  models.filter((m) => m.evidence.features).map((m) => [m.name, m.evidence.features.value]),
  [['GPT-5.6 Sol', 12]],
)
for (const m of models)
  for (const id of ['terminal4', 'terminal41'])
    for (const a of m.alternatives.filter((x) => x.benchmark === id))
      assert.notEqual(a.agent, m.evidence[id].agent, m.name)
for (const c of capabilities)
  for (const id of c.benchmarks)
    assert.ok(
      benchmarks.some((b) => b.id === id),
      id,
    )
for (const t of topics)
  for (const id of t.benchmarks)
    assert.ok(
      benchmarks.some((b) => b.id === id),
      id,
    )
const stale = migratePreferences({
  weights: { coding: 100, polyglot: 10, verified: 5 },
  selections: { polyglot: 'polyglot', features: 'features', security: 'nope' },
})
assert.equal('polyglot' in stale.weights, false)
assert.equal(stale.weights.verified, 5)
assert.equal(stale.selections.verified, 'multimodal')
assert.equal('polyglot' in stale.selections, false)
assert.equal(stale.selections.features, 'features')
assert.equal(stale.selections.security, 'cyber')
assert.equal(capabilities.length, 15)
assert.deepEqual(
  topicLens({ a: { value: 80 }, b: { value: null }, c: { value: 40 } }, { a: 1, b: 1, c: 2 }),
  { value: 160 / 3, coverage: 0.75, active: 3, present: 2 },
)
assert.equal(topicLens({ a: { value: 80 }, b: { value: null } }, { a: 1, b: 2 }).value, null)
assert.equal(topicLens({ a: { value: 80 } }, { a: 0 }).value, null)
const old = migratePreferences({
  weights: {
    coding: 100,
    architecture: 0,
    qna: 100,
    tests: 0,
    refactor: 0,
    terminal: 20,
    verified: 0,
    pro: 20,
  },
  weighted: true,
})
assert.equal(old.weights.features, 0)
assert.equal('architecture' in old.weights, false)
assert.equal(old.selections.terminal, 'terminal41')
assert.equal(old.selections.pro, 'pro2')
assert.equal(old.selections.coding, 'livebench2')
assert.equal(old.weights.coding, 100)
const priorTerminal = migratePreferences({
  weights: { ...defaults, terminal: 42 },
  selections: { ...defaultSelections, terminal: 'terminal4' },
})
assert.equal(priorTerminal.selections.terminal, 'terminal41')
assert.equal(priorTerminal.weights.terminal, 42)
const choice = {
  evidence: { livebench2: { value: 80 }, algorithmic: { value: 20 }, qna: { value: 60 } },
}
assert.equal(score(choice, { coding: 50, qna: 50 }).value, 70)
assert.equal(
  score(choice, { coding: 50, qna: 50 }, { ...defaultSelections, coding: 'algorithmic' }).value,
  40,
)
assert.equal(
  score(choice, { coding: 1 }, { ...defaultSelections, coding: 'libraries' }).value,
  null,
)
const astra = models.find((m) => m.name === 'GPT-6 Astra')
assert.equal(score(astra, { terminal: 1 }).value, 60.3)
assert.equal(
  score(astra, { terminal: 1 }, { ...defaultSelections, terminal: 'terminal' }).value,
  null,
)
assert.equal(
  score(
    models.find((m) => m.name === 'Claude Opus 4.8'),
    { optimization: 1 },
  ).value,
  47.1,
)
assert.equal(
  score(
    models.find((m) => m.name === 'GPT-5.6 Sol'),
    { program: 1 },
  ).value,
  1,
)
assert.ok(
  models
    .find((m) => m.name === 'GPT-5.6 Sol')
    .alternatives.some(
      (a) => a.benchmark === 'program' && a.value === 0.5 && a.agent.includes('default effort'),
    ),
)
const terra = models.find((m) => m.name === 'GPT-6.1 Terra')
assert.equal(score(terra, defaults).value, 77.7)
assert.equal(score(terra, { vibecode: 1 }).value, 75.52)
assert.equal(score(terra, { vibecodeold: 1 }).value, 84)
assert.equal(score(terra, { agentic: 1 }).value, 55.3)
assert.ok(
  terra.alternatives.some(
    (a) => a.benchmark === 'livebench2old' && a.value === 94.3 && a.agent.includes('2026-10-25'),
  ),
)
const flare = models.find((m) => m.name === 'GPT Image 2.5 Flare')
assert.equal(flare.utility, true)
assert.deepEqual(flare.price, { input: 5, cached: 1.25, write: null, output: 30 })
assert.equal(
  score(
    models.find((m) => m.name === 'GPT-4o'),
    { optimization: 1 },
  ).value,
  0,
)
assert.equal(score(astra, { completion: 1 }).value, null)
const carbon = byName('Gemini 4 Carbon')
assert.equal(score(carbon, defaults).value, 83.3)
assert.equal(score(carbon, { coding: 1 }, { ...defaultSelections, coding: 'coding' }).value, null)
assert.deepEqual(awards(models, { terminal: 1 }).best, ['gpt-6-3-astra'])
// Topic standings: rank-based, ties share the midpoint, utility models and missing results excluded.
const fake = [10, 20, 20, 30, 40, 50, 60, 70].map((v, i) => ({
  id: 'm' + i,
  evidence: { x: { value: v } },
}))
const st = standings(
  [...fake, { id: 'u', utility: true, evidence: { x: { value: 99 } } }, { id: 'n', evidence: {} }],
  'x',
)
assert.equal(st.get('m0').standing, 0)
assert.equal(st.get('m7').standing, 100)
assert.equal(st.get('m1').standing, st.get('m2').standing)
assert.equal(st.get('m1').rank, 6)
assert.equal(st.get('u'), undefined)
assert.equal(st.get('n'), undefined)
assert.equal(standings(fake.slice(1), 'x'), null)
const topicTable = topicScores(models)
assert.equal(topicTable.get('gpt-4o').writing.value, null)
assert.equal(topicTable.get('mai-code-2-flash').writing.value, null)
for (const t of topics)
  for (const [, r] of topicTable)
    if (r[t.id].value !== null) {
      assert.ok(r[t.id].value >= 0 && r[t.id].value <= 100)
      assert.ok(r[t.id].present * 2 >= r[t.id].eligible.length - 1)
    }
assert.ok(!topicTable.get(helium.id).agents.eligible.includes('pro2'))
assert.equal(topicLens(topicTable.get(helium.id), topicDefaults).coverage, 0.8)
assert.equal(topicTable.get('gpt-6-2-astra').agents.present, 2)
assert.ok(topicTable.get('gpt-6-2-astra').agents.value !== null)
assert.deepEqual(topicTable.get('gpt-6-2-astra').codebase.eligible, ['frontiercode'])
assert.equal(topicTable.get('mai-code-2').agents.value, null)
assert.ok(!topicTable.get('gpt-5-6-sol').agents.eligible.includes('rebench'))
assert.deepEqual(topicTable.get('gemini-4-carbon').building.eligible, [
  'vibecode',
  'mirrorcode',
  'vcb100',
])
assert.ok(topicTable.get('gemini-4-carbon').building.value !== null)
assert.equal(topicTable.get('claude-sonnet-5-5').building.parts[0].rank, 4)
assert.equal(topicTable.get('gemini-4-neon').building.parts[0].rank, 6)
const lensBest = awards(models, {}, defaultSelections, (m) =>
  awardScore(topicLens(topicTable.get(m.id), topicDefaults)),
).best
assert.deepEqual(lensBest, ['claude-fable-5-2'])
assert.ok(!lensBest.includes('gpt-6-sol'))
assert.equal(awardScore({ value: 90, coverage: 0.6 }), null)
assert.equal(awardScore({ value: 90, coverage: 0.8 }), 90)
assert.equal(new Set(models.map((m) => m.id)).size, models.length)
for (const m of models) {
  for (const [id, e] of Object.entries(m.evidence)) {
    assert.ok(benchmarks.some((b) => b.id === id))
    assert.ok(e.value >= 0 && e.value <= 100)
    assert.equal(
      e.source,
      id === 'lbagentic' && [helium, opus56, sonnet56].includes(m)
        ? sources.livebench2
        : sources[id],
    )
    assert.ok(e.agent)
    if (e.date !== null) assert.match(e.date, /^\d{4}-\d{2}-\d{2}$/, `${m.name} ${id}`)
    if (e.uncertainty !== undefined) assert.ok(e.uncertainty >= 0)
  }
  for (const a of m.alternatives) {
    assert.ok(benchmarks.some((b) => b.id === a.benchmark))
    assert.ok(a.source && a.agent)
    if (a.date !== null) assert.match(a.date, /^\d{4}-\d{2}-\d{2}$/, m.name)
  }
  for (const price of Object.values(m.price)) assert.ok(price === null || price >= 0)
}
// Release protocol: checked is a date, released is an ISO date-time, and both the
// version.json stamp and the footer stay in sync with dist/data.js.
assert.ok(/^\d{4}-\d{2}-\d{2}$/.test(checked), 'checked must be YYYY-MM-DD')
assert.ok(
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(released),
  'released must be an ISO date-time with Z suffix',
)
const versionJson = JSON.parse(fs.readFileSync('dist/version.json', 'utf8'))
assert.equal(
  versionJson.released,
  released,
  'dist/version.json must match the data.js release stamp',
)
assert.match(versionJson.checked, /^\d{4}-\d{2}-\d{2}$/)
for (const field of ['models', 'withEvidence', 'defaultScored', 'benchmarks'])
  assert.ok(Number.isSafeInteger(versionJson[field]) && versionJson[field] >= 0, field)
assert.ok(versionJson.withEvidence <= versionJson.models)
assert.ok(versionJson.defaultScored <= versionJson.models)
const pendingRelease = process.argv.includes('--pending-release')
assert.ok(versionJson.checked <= checked, 'last release cannot have a later source-check date')
assert.ok(released >= versionJson.checked + 'T00:00:00Z', 'last release must not predate its check')
if (!pendingRelease) {
  assert.equal(
    versionJson.checked,
    checked,
    'dist/version.json must match the data.js checked date',
  )
  assert.ok(released >= checked + 'T00:00:00Z', 'released must not predate checked')
  assert.equal(versionJson.models, models.length)
  assert.equal(
    versionJson.withEvidence,
    models.filter((m) => Object.keys(m.evidence).length).length,
  )
  assert.equal(
    versionJson.defaultScored,
    models.filter((m) => score(m, defaults).value !== null).length,
  )
  assert.equal(versionJson.benchmarks, benchmarks.length)
}
assert.ok(/^[0-9a-f]{40}$/.test(versionJson.commit), 'dist/version.json must carry a commit hash')
const footer = fs.readFileSync('dist/index.html', 'utf8')
const footerChecked = pendingRelease ? versionJson.checked : checked
const footerReleased = pendingRelease ? versionJson.released : released
const checkedAt = new Date(`${footerChecked}T00:00:00Z`)
const dateFormat = (month) =>
  checkedAt.toLocaleDateString('en-GB', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' })
assert.ok(footer.includes(`id="snapshotDate">${dateFormat('short')}`))
assert.ok(
  footer.includes(
    `sources checked ${dateFormat('long')} · released ${footerReleased.slice(11, 16)} UTC`,
  ),
  'dist/index.html footer must match the checked date and release time',
)
for (const asset of ['style.css', 'app.js', './data.js', './scoring.js', './expanded.js'])
  assert.ok(footer.includes(`${asset}?v=`), `index.html must version ${asset} (cache busting)`)
console.log(
  JSON.stringify({
    models: models.length,
    withEvidence: models.filter((m) => Object.keys(m.evidence).length).length,
    defaultScored: models.filter((m) => score(m, defaults).value !== null).length,
    benchmarks: benchmarks.length,
    checks: 'passed',
    ...(pendingRelease ? { release: 'pending' } : {}),
  }),
)
