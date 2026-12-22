// Curated primary-source results. No imputed results.
export function expandCatalog(benchmarks, sources, models) {
  const additions = [
    [
      'features',
      'Implementing features',
      'FeatureBench',
      'Fast · v1.1 · 100 tasks · resolved',
      'https://libercoders.github.io/FeatureBench/leaderboard/',
      'Percentage of complete feature tasks resolved, not individual tests passed.',
      'Dataset v1.1 Fast split with Mini-SWE-Agent; select Fast on the leaderboard, whose default Lite tab is empty. The v1.1 Full split also has no results yet. The earlier v1.0 Lite (OpenHands) leaderboard is a different edition and has no current catalog models: Claude Opus 4.7 (46.7%), GPT-5.5 (26.7%) and GPT-5.4 (23.3%) left the catalog when GitHub retired them in October 2026.',
    ],
    [
      'review',
      'Code review',
      'SWE-PRBench',
      'Paper baseline · v0.4.1',
      'https://github.com/FoundryHQ-AI/swe-prbench',
      'Published overall review score multiplied by 100.',
      '100-PR evaluation split, GPT-5.2 judge. Detection and false-positive rates remain separate in details. This is a narrow, emerging benchmark.',
    ],
    [
      'optimization',
      'Making code faster',
      'GSO',
      '102 tasks · Opt@1 · updated 2026-09-27',
      'https://livecodebench.github.io/gso.html',
      'Single-attempt estimate of tasks achieving at least 95% of human speedup while passing correctness tests.',
      'OpenHands only; Opt@10 is excluded. Reasoning settings are labeled per entry. The 2026-09-27 update improved elicitation (models are explicitly asked to keep measuring and improving after their first speedup); rows from before and after that date are not directly comparable.',
    ],
    [
      'terminal4',
      'Terminal tasks',
      'Terminal-Bench 4.0',
      '4.0 · native agents',
      'https://hub.harborframework.com/datasets/terminal-bench/terminal-bench/4?tab=leaderboard&leaderboard=4-0-0',
      'Terminal task resolution, with published 95% confidence intervals.',
      'Historical edition with different native agents and reasoning settings. Terminal-Bench 4.1 regraded these submissions with improved verifiers; the editions remain separate. Source release dates are model dates, not inferred evaluation dates.',
    ],
    [
      'terminal41',
      'Terminal tasks',
      'Terminal-Bench 4.1',
      '4.1 · 66 tasks · native agents',
      'https://hub.harborframework.com/datasets/terminal-bench/terminal-bench/5?tab=leaderboard&leaderboard=4-1-0',
      'Terminal task resolution, with published 95% confidence intervals.',
      'Current edition: the 4.0 submissions were regraded using more reliable verifiers hardened against reward hacking. The leaderboard retains original 4.0 scores where regrades were unavailable. Different native agents and reasoning settings; source release dates are model dates, not inferred evaluation dates.',
    ],
    [
      'pro2',
      'Complex code changes',
      'SWE-Bench Pro V2',
      'V2 Full · 2026-09-22',
      'https://labs.scale.com/leaderboard/swe_bench_pro_public_v2?tab=full',
      'Resolution of the refreshed 642-task public split.',
      'Full, not HARD. Revised tasks and locked evaluation protocol; not comparable to original Pro. Published agent setups differ.',
    ],
    [
      'rebench',
      'Complex code changes',
      'SWE-rebench',
      'Window 2026-07-01 → 2026-11-01 · 100 tasks · 91 repositories',
      'https://swe-rebench.com/',
      'Percentage of GitHub issues resolved in the selected window. Uses Resolved Rate, not Pass@3.',
      'The publisher expects this to be the final leaderboard update. Only model rows count. Agent submissions use different harnesses, and results from other windows are not comparable.',
    ],
    [
      'program',
      'Building programs',
      'ProgramBench',
      '200 tasks · updated 2026-10-22',
      'https://programbench.com/',
      'Re-implement a program from its compiled binary and docs; every behavioral test must pass.',
      'Common mini-SWE-agent scaffold, no internet and no decompilation. Extremely hard: the best catalog model resolves 18.5%. Almost-resolved rates are captured in details. Agent-based fuzzing generates the test suite.',
    ],
    [
      'longtail',
      'Multilingual fixes',
      'LongTail-SWE',
      'v1.2 · 202 tasks · 129 repositories · 13 languages',
      'https://longtail-swe.com/',
      'Fix real GitHub issues in 13 languages underrepresented in coding benchmarks, including Kotlin, Swift, Julia and Haskell.',
      'Pass@1 is the mean over three attempts per task in the same SWE-agent-like setup. The published ± is the run-level standard error. This is a separate dataset from SWE-rebench and SWE-bench Multilingual.',
    ],
    [
      'multilingual',
      'Multilingual editing',
      'SWE-bench Multilingual',
      '300 tasks · 42 repos · 9 languages · mini-SWE-agent',
      'https://www.swebench.com/multilingual.html',
      'Resolve real GitHub issues across C, C++, Go, Java, JS, TS, PHP, Ruby and Rust.',
      'Common mini-SWE-agent harness, single rollout per instance. Captured catalog entries come from the February batch (mini-SWE-agent 2.0.0a0).',
    ],
    [
      'livebench2',
      'General coding',
      'LiveBench 2.0 · Coding',
      'LiveBench 2.0 · release 2026-12-16 · 22 tasks',
      'https://livebench.ai/data/20261216/table.csv',
      'Fix a real bug, taken from a merged pull request, in a large production codebase frozen at a fixed snapshot. Mean task score 0–100.',
      'Default General coding benchmark. The December release uses a different 22-task suite; scores from the November and October editions are not used to fill missing December results. Hidden tests check the fix; a fix that breaks existing behaviour scores 0.',
    ],
    [
      'livebench2nov',
      'General coding · Nov 2026',
      'LiveBench 2.0 · Coding (2026-11-06)',
      'LiveBench 2.0 · release 2026-11-06 · 24 tasks',
      'https://livebench.ai/data/20261106/table.csv',
      'Historical LiveBench 2.0 coding results for the November 24-task suite.',
      'Scores remain separate from the December and October task sets.',
    ],
    [
      'livebench2old',
      'General coding · Oct 2026',
      'LiveBench 2.0 · Coding (2026-10-14)',
      'LiveBench 2.0 · release 2026-10-14 · 29 tasks',
      'https://livebench.ai/data/20261014/table.csv',
      'Historical LiveBench 2.0 coding results for the earlier 29-task suite.',
      'The 2026-10-25 scores are retained as alternative results with their own release label and source; the 2026-11-06 task set is different.',
    ],
    [
      'vibecode',
      'Building apps',
      'Vibe Code Bench',
      'v1.1.1 · 50 apps · updated 2026-12-21',
      'https://www.vals.ai/benchmarks/vibe-code-v1-1-1',
      'Build a complete web app from a one-page plain-language spec; automated browser tests click through each workflow.',
      'Current Vals AI edition re-grades the same OpenHands runs with a second judge reviewing failed checks and requires every test substep to pass. It is not a new model run. The private test set cannot be independently reproduced; fallbacks and provider refusals are flagged per result as published.',
    ],
    [
      'vibecodeold',
      'Building apps · v1.1',
      'Vibe Code Bench v1.1 · historical',
      'v1.1 · 50 apps · archived 2026-11-19',
      'https://www.vals.ai/benchmarks/vibe-code-v1-1',
      'Historical Vals AI results for building a complete web app from a one-page plain-language specification.',
      'Archived when v1.1.1 introduced a second judge for failed checks and raised the pass bar to every test substep. Results use the earlier grader and must not be compared as the same edition.',
    ],
    [
      'migration',
      'Migrating code',
      'Code Migration v1.1',
      '130 tasks · v1.1 · updated 2026-12-20',
      'https://www.vals.ai/benchmarks/code-migration-v1-1',
      'Re-implement working programs in another language (30 CLI repositories into 4 target languages, plus 10 COBOL to Java); scored on hidden behaviour tests.',
      'Current Vals AI edition uses the Pi agent harness and revised hidden test suites. Scores are not directly comparable to v1.0; fallback and refusal flags are recorded per result where published.',
    ],
    [
      'migrationold',
      'Migrating code · v1.0',
      'Code Migration v1.0',
      '130 tasks · v1.0 · updated 2026-10-29',
      'https://www.vals.ai/benchmarks/code-migration',
      'Historical Vals AI results using the mini-SWE-agent harness.',
      'Archived by Vals AI when v1.1 superseded it. The benchmark tasks are unchanged, but its harness and hidden test suite differ; do not compare scores directly with v1.1.',
    ],
    [
      'cyber',
      'Secure coding',
      'CyberBench',
      'v1.1 · 116 tasks · updated 2026-12-03',
      'https://www.vals.ai/benchmarks/cyber',
      'Reproduce and patch OSS-Fuzz-style crashes (mostly memory safety) in real open-source native-code projects.',
      'Run by Vals AI. Provider refusals count as failures: GPT-6 Astra and GPT-6.1 Sol refuse about half of the tasks, so these scores mix capability with safety policy. Special-access variants (Opus 5.5 CVP, Sonnet 5 Cyber Range) are kept as alternative setups.',
    ],
    [
      'ioi',
      'Algorithmic coding',
      'IOI v2',
      'IOI 2024–2026 (v2) · 18 problems · updated 2026-12-20',
      'https://www.vals.ai/benchmarks/ioi',
      'International Olympiad in Informatics problems, graded with the official subtask tests (100 points per problem).',
      'Run by Vals AI using OpenCode, without a submission tool. A single final solution is graded against withheld tests. The archived v1 used a different harness and is not comparable.',
    ],
    [
      'ioiold',
      'Algorithmic coding · v1',
      'IOI v1 · historical',
      'IOI 2024–2025 (v1) · 12 problems · updated 2026-08-09',
      'https://www.vals.ai/benchmarks/ioi-v1',
      'Archived International Olympiad in Informatics results with interactive grading.',
      'Vals AI adapted its Finance Agent harness for up to 50 graded submissions per problem, combining subtask credit across submissions. This edition is not used in the lens.',
    ],
    [
      'vcb100',
      'Implementing features',
      'Vibe Code Bench 1-100 v1.1',
      '50 tasks · v1.1 · updated 2026-12-21',
      'https://www.vals.ai/benchmarks/vcb-1-100-v1-1',
      'Extend a working web app through up to ten dependent plain-language product requests without breaking what already works.',
      'Current Vals AI edition uses revised prompts, workflows and failure review. The archived v1 results remain separate. Fallbacks and provider refusals are flagged per result as published.',
    ],
    [
      'vcb100old',
      'Implementing features · v1.0',
      'Vibe Code Bench 1-100 v1.0',
      '50 tasks · v1.0 · updated 2026-10-29',
      'https://www.vals.ai/benchmarks/vcb-1-100',
      'Historical Vals AI results for extending a working web app through dependent product requests.',
      'Archived by Vals AI when v1.1 revised the prompts, workflows and failure-review policy; scores are kept separate from the current edition.',
    ],
    [
      'lbagentic',
      'Long-running agent work',
      'LiveBench 2.0 · Agentic',
      'LiveBench 2.0 · release 2026-11-06 · 18 tasks',
      'https://livebench.ai/data/20261106/table.csv',
      'Long-running work where early decisions must hold up: extending apps through changing requirements, running a codebase through simulated months of operations, building a compiler, performance optimisation. Mean task score 0–100.',
      'The December export carries forward the November Agentic suite and adds Gemini Helium, Claude Opus 5.6 and Claude Sonnet 5.6. Earlier results link to November. The October suites differ and are retained separately in the historical view.',
    ],
    [
      'lbagenticold',
      'Long-running agents · Oct 2026',
      'LiveBench 2.0 · Agentic (2026-10-14)',
      'LiveBench 2.0 · release 2026-10-14 · 18 tasks',
      'https://livebench.ai/data/20261014/table.csv',
      'Historical LiveBench 2.0 long-running agent results for the earlier 18-task suite.',
      'The 2026-10-25 release changed four tasks; those results are retained as alternatives with their own release label and source.',
    ],
    [
      'multimodal',
      'Fixing bugs',
      'SWE-bench Multimodal',
      'Test split · 480 tasks · Vals AI run · updated 2026-12-21',
      'https://www.vals.ai/benchmarks/swebench-multimodal',
      'Resolve real JavaScript issues reported with screenshots, graded by the upstream SWE-bench harness.',
      'Run by Vals AI with mini-SWE-agent and network access closed (agents with internet access were found copying the upstream fix). Uncertainties are standard errors. The official SWE-bench leaderboard has no current catalog-model rows.',
    ],
    [
      'frontierswe',
      'Long-running agent work',
      'FrontierSWE v2',
      'v2 · 34 tasks · mean@5',
      'https://www.frontierswe.com/',
      'Ultra-long-horizon engineering: 34 tasks of up to 20 hours each (implementation, performance optimisation, scientific computing, visual reasoning, AI research). Mean score over 5 trials, 0–100.',
      'Run by Proximal at maximum reasoning effort in its own Proximus harness (mini-SWE-agent plus compaction, vision and a submit tool), with clean-room verification. The ± is as published on the leaderboard. Changelog dates record when a model was added, not when it was evaluated, so result dates stay empty.',
    ],
    [
      'frontiercode',
      'Complex code changes',
      'FrontierCode-AA 2.0',
      '132 private tasks · 3 attempts · Artificial Analysis',
      'https://artificialanalysis.ai/evaluations/frontiercode-2-0',
      'Changes to real open-source repositories, graded on whether a maintainer would merge them (tests plus a rubric of blocking and non-blocking checks). Mean score over three attempts per task.',
      'Artificial Analysis runs Cognition’s FrontierCode 2.0 independently with its Stirrup harness (500-turn cap). Attempts that fail a blocking check or look up the solution score zero. The main value is each model’s highest reasoning effort; better-scoring lower efforts are kept as alternatives. The publisher labels some Claude runs “Default Fallback”, which is retained in their settings. No uncertainty or evaluation dates are published.',
    ],
    [
      'mirrorcode',
      'Building programs',
      'MirrorCode',
      'ML · +Private · 2L · 30 tasks',
      'https://epoch.ai/benchmarks/mirrorcode',
      'Reimplement an entire command-line program (Unix utilities, interpreters, compression, cryptography…) without its source code, using only a black-box binary and docs. A task counts only when every end-to-end test passes, including held-out tests.',
      'Run by Epoch AI (co-developed with METR) in an Inspect ReAct scaffold without internet: 15 Medium/Large programs, each in Go and Ada, 3 runs per task, 10B tokens and 7 days per attempt. Score = average rate of 100% solves; ± is the published standard error. The main value is each model’s highest reasoning effort. No per-result evaluation dates are shown.',
    ],
  ]
  for (const [id, short, name, version, url, description, note, checked] of additions) {
    sources[id] = url
    benchmarks.push({
      id,
      short,
      name,
      version,
      subtitle: name,
      description,
      note,
      ...(checked ? { checked } : {}),
      ...([
        'review',
        'livebench2',
        'livebench2nov',
        'livebench2old',
        'lbagentic',
        'lbagenticold',
      ].includes(id)
        ? { unit: '/100' }
        : {}),
    })
  }
  const get = (name) => models.find((m) => m.name === name)
  const add = (name, id, value, agent, date = null, extra = {}) => {
    get(name).evidence[id] = { value, agent, date, source: sources[id], ...extra }
  }
  for (const [name, value, detection, falsePositive] of [
    ['Claude Haiku 4.5', 15.3, 30.6, 34.6],
    ['Claude Sonnet 4.6', 15.2, 29.7, 22.7],
    ['GPT-4o', 11.3, 22, 19.3],
    ['GPT-4o mini', 10.8, 21, 35.3],
  ]) {
    add(name, 'review', value, 'Paper baseline · eval_100 · GPT-5.2 judge', null, {
      context: `Detection (DR_A): ${detection}% (higher is better). False-positive rate: ${falsePositive}% (lower is better). Overall score is the published composite × 100.`,
    })
  }
  add('Claude Haiku 4.5', 'multilingual', 64.7, 'mini-SWE-agent 2.0.0a0', '2026-02-13')
  for (const [name, value, uncertainty, effort] of [
    ['Claude Opus 5.5', 82, 1.2, 'high'],
    ['GPT-6.1 Sol', 81.8, 0.7, 'high'],
    ['Kimi K3.1 Pro', 77.2, 1.5, 'max'],
    ['GPT-5.6 Sol', 76.2, 1.3, 'high'],
    ['GPT-5.6 Luna', 71.8, 0.6, 'xhigh'],
  ])
    add(name, 'longtail', value, `SWE-agent-like · ${effort} · 1M context · Pass@1`, null, {
      uncertainty,
    })
  for (const [name, value, date] of [
    ['Claude Opus 4.8', 47.1, '2026-07-12'],
    ['Claude Sonnet 5', 37.3, '2026-07-12'],
  ])
    add(name, 'optimization', value, 'OpenHands · Opt@1 · xHigh', date)
  add('GPT-4o', 'optimization', 0, 'OpenHands · Opt@1', '2025-05-30')
  for (const [name, value, passed, effort] of [['GPT-5.6 Sol', 12, 49.8, 'medium']])
    add(name, 'features', value, `Mini-SWE-Agent · ${effort}`, null, {
      context: `Individual tests passed: ${passed}% (context only; the main value counts whole tasks resolved).`,
    })
  for (const [name, value] of [
    ['Claude Fable 5.1', 88.2],
    ['GPT-6 Astra', 79.4],
    ['GPT-5.6 Sol', 76.5],
  ])
    add(name, 'optimization', value, 'OpenHands · Opt@1 · xHigh', '2026-09-27')
  for (const [name, value, uncertainty, agent] of [
    ['Gemini 4 Neon', 82.7, 0.33, 'raw model · high'],
    ['GPT-6.3 Astra', 79.3, 0.88, 'raw model · high'],
    ['GPT-6.2 Astra', 78.3, 2.33, 'raw model · high'],
    ['Claude Fable 5.2', 78, 0.58, 'raw model · high'],
    ['GPT-6.2 Sol', 72.7, 1.2, 'raw model · high'],
    ['Claude Opus 5.5', 68.3, 0.67, 'raw model · high'],
    ['Kimi K3.1 Pro', 43.8, 1.17, 'raw model · max'],
  ])
    add(name, 'rebench', value, agent, null, { uncertainty })
  for (const [name, value, almost, effort] of [
    ['Claude Opus 5.5', 18.5, 70.5, 'xhigh'],
    ['Claude Fable 5.1', 9.0, 55.5, 'xhigh'],
    ['GPT-6 Astra', 5.0, 52.5, 'max'],
    ['GPT-5.6 Sol', 1.0, 15.5, 'xhigh'],
    ['Claude Opus 4.8', 0, 16.5, 'xhigh'],
    ['Claude Sonnet 4.6', 0, 1.0],
    ['Claude Haiku 4.5', 0, 0.0],
  ]) {
    add(name, 'program', value, effort ? `mini-SWE-agent · ${effort}` : 'mini-SWE-agent', null, {
      context: `Almost-resolved (partial test pass): ${almost}%. 0% is a captured result, not a missing one.`,
    })
  }
  get('GPT-5.6 Sol').alternatives.push({
    benchmark: 'program',
    value: 0.5,
    agent: 'mini-SWE-agent · default effort',
    date: null,
    source: sources.program,
    context: 'Almost-resolved (partial test pass): 2.5%.',
  })
  for (const [name, value, uncertainty, agent] of [
    ['Claude Opus 5.5', 64.8, 3.1, 'Claude Code · max'],
    ['Claude Sonnet 5.5', 61.8, 2.9, 'Claude Code · max'],
    ['Kimi K3.1 Pro', 60.9, 4.1, 'Claude Code · max'],
    ['GPT-6 Astra', 58.2, 2.8, 'Codex · max'],
    ['GPT-6.1 Sol', 58.2, 3.1, 'Codex · max'],
    ['Claude Fable 5.1', 57.9, 3.8, 'Claude Code · max'],
    ['GPT-6.1 Terra', 51.8, 2.8, 'Codex · max'],
    ['GPT-6 Sol', 49.4, 3.2, 'Codex · max'],
    ['Claude Haiku 5.5', 40.0, 3.7, 'Claude Code · max'],
    ['Grok 4.7', 37.6, 3.5, 'Grok Build · xhigh'],
    ['GPT-5.6 Sol', 37.3, 3.8, 'Codex · max'],
    ['Claude Opus 4.8', 23.6, 3.6, 'Claude Code · max'],
    ['GPT-5.6 Luna', 17.3, 2.8, 'Codex · max'],
    ['GPT-6 Luna', 16.4, 2.7, 'Codex · max'],
    ['Grok 4.5', 12.4, 2.6, 'Grok Build · high'],
    ['Claude Sonnet 5', 12.4, 3.1, 'Claude Code · max'],
  ])
    add(name, 'terminal4', value, agent, null, { uncertainty })
  for (const [name, agent, settings] of [
    [
      'GPT-6 Astra',
      'Codex',
      [
        ['xhigh', 57.9, 2.7],
        ['high', 57.9, 3.0],
        ['medium', 54.2, 2.7],
        ['low', 50.6, 2.8],
      ],
    ],
    [
      'Claude Fable 5.1',
      'Claude Code',
      [
        ['xhigh', 57.9, 3.4],
        ['high', 54.5, 3.4],
        ['medium', 53.9, 3.4],
        ['low', 43.3, 3.6],
      ],
    ],
  ])
    for (const [effort, value, uncertainty] of settings)
      get(name).alternatives.push({
        benchmark: 'terminal4',
        value,
        uncertainty,
        agent: `${agent} · ${effort}`,
        date: null,
        source: sources.terminal4,
        context: 'Terminal-Bench 4.0 · alternative reasoning setting; main result unchanged.',
      })
  for (const [name, value, uncertainty, agent] of [
    ['GPT-6.3 Astra', 68.2, 2.1, 'Codex · max'],
    ['Claude Opus 5.5', 65.8, 3.1, 'Claude Code · max'],
    ['Claude Fable 5.2', 65.8, 2.8, 'Claude Code · max'],
    ['Gemini 4 Carbon', 64.5, 3.2, 'Antigravity CLI · high'],
    ['Claude Sonnet 5.5', 63.9, 3.0, 'Claude Code · max'],
    ['GPT-6.2 Astra', 62.1, 2.3, 'Codex · max'],
    ['GPT-6.2 Sol', 61.5, 2.8, 'Codex · max'],
    ['Gemini 4 Neon', 61.2, 2.8, 'Antigravity CLI · xhigh'],
    ['Gemini Helium', 60.6, 3.4, 'Antigravity CLI · xhigh'],
    ['GPT-6.1 Sol', 60.9, 3.0, 'Codex · max'],
    ['GPT-6 Astra', 60.3, 2.8, 'Codex · max'],
    ['Kimi K3.1 Pro', 59.7, 4.2, 'Claude Code · max'],
    ['Claude Fable 5.1', 57.6, 3.3, 'Claude Code · xhigh'],
    ['Gemini 4 Hydrogen', 56.4, 3.0, 'Antigravity CLI · high'],
    ['GPT-6.1 Terra', 53.3, 3.1, 'Codex · max'],
    ['GPT-6 Sol', 50.3, 3.2, 'Codex · max'],
    ['Claude Haiku 5.5', 40.0, 3.6, 'Claude Code · max'],
    ['Grok 4.7', 38.8, 3.6, 'Grok Build · xhigh'],
    ['GPT-5.6 Sol', 38.5, 3.8, 'Codex · max'],
    ['Claude Opus 4.8', 23.6, 3.6, 'Claude Code · max'],
    ['GPT-5.6 Luna', 17.6, 2.9, 'Codex · max'],
    ['GPT-6 Luna', 15.2, 2.7, 'Codex · max'],
    ['Grok 4.5', 12.4, 2.6, 'Grok Build · high'],
    ['Claude Sonnet 5', 12.1, 3.0, 'Claude Code · max'],
  ])
    add(name, 'terminal41', value, agent, null, { uncertainty })
  for (const [name, agent, settings] of [
    [
      'GPT-6 Astra',
      'Codex',
      [
        ['high', 60.0, 2.8],
        ['xhigh', 59.7, 2.7],
        ['medium', 55.2, 2.7],
        ['low', 50.9, 2.8],
      ],
    ],
    [
      'Claude Fable 5.1',
      'Claude Code',
      [
        ['max', 57.3, 3.8],
        ['high', 54.8, 3.4],
        ['medium', 53.9, 3.4],
        ['low', 43.3, 3.6],
      ],
    ],
  ])
    for (const [effort, value, uncertainty] of settings)
      get(name).alternatives.push({
        benchmark: 'terminal41',
        value,
        uncertainty,
        agent: `${agent} · ${effort}`,
        date: null,
        source: sources.terminal41,
        context: 'Terminal-Bench 4.1 · alternative reasoning setting; main result unchanged.',
      })
  for (const [name, value, uncertainty, agent] of [
    ['Claude Fable 5.1', 99.1, 0.5, 'Claude Code · high'],
    ['GPT-6 Astra', 96.9, 1.1, 'Codex · high'],
    ['GPT-6.1 Sol', 96.11, 1.24, 'mini-swe-agent · xhigh'],
    ['Claude Sonnet 5.5', 95.79, 1.3, 'mini-swe-agent · xhigh'],
    ['GPT-5.6 Sol', 95.5, 1.4, 'Codex · xhigh'],
    ['Claude Sonnet 5', 93.15, 1.71, 'Claude Code · xhigh'],
    ['Claude Haiku 5.5', 87.23, 2.36, 'mini-swe-agent · high'],
  ])
    add(name, 'pro2', value, agent, null, { uncertainty })
  for (const [name, value] of [
    ['Claude Fable 5.1', 97.7],
    ['Claude Opus 5.5', 96.3],
    ['GPT-6.1 Sol', 96],
    ['Claude Sonnet 5.5', 94.7],
    ['Grok 4.5', 94.3],
    ['GPT-6 Astra', 93.7],
    ['GPT-6 Sol', 93.1],
    ['Claude Haiku 5.5', 91.4],
    ['GPT-6.1 Terra', 90.8],
    ['GPT-5.6 Sol', 89.7],
    ['Grok 4.7', 84.5],
    ['GPT-6 Luna', 84.5],
    ['Kimi K3.1 Pro', 81.8],
    ['Claude Opus 4.8', 77.3],
    ['Claude Sonnet 5', 74.7],
    ['GPT-5.6 Luna', 73.6],
    ['Claude Sonnet 4.6', 66.6],
    ['Claude Haiku 4.5', 48.1],
  ])
    add(name, 'livebench2old', value, 'LiveBench 2.0 · single run · highest supported effort')
  const liveBench = (id, rows, extra) => {
    for (const [name, value, effort, context] of rows)
      add(
        name,
        id,
        value,
        `LiveBench 2.0 · single run · ${effort ? effort + ' effort' : 'highest supported effort'}`,
        null,
        { ...extra, ...(context ? { context } : {}) },
      )
  }
  const liveBenchFallback =
    'LiveBench reports that an earlier model took over steps declined by the safety classifier.'
  liveBench('livebench2', [
    ['GPT-6.3 Astra', 88.6, 'max'],
    ['Claude Opus 5.6', 88.5, 'max', liveBenchFallback],
    ['Claude Sonnet 5.6', 88.1, 'max', liveBenchFallback],
    ['Gemini 4 Carbon', 83.3],
    ['Claude Opus 5.5', 79.3],
    ['Claude Fable 5.2', 79.2, 'xhigh'],
    ['Gemini 4 Neon', 79.0],
    ['GPT-6.2 Sol', 77.8],
    ['GPT-6.1 Terra', 77.7],
    ['Gemini Helium', 73.8],
    ['Claude Haiku 5.5', 68.8],
    ['Claude Sonnet 5.5', 68.7],
    ['Gemini 4 Hydrogen', 68.6, 'xhigh'],
    ['GPT-6 Luna', 58.1],
    ['Kimi K3.1 Pro', 51.0],
    ['Grok 4.7', 50.3],
  ])
  liveBench('livebench2nov', [
    ['Claude Fable 5.1', 89.7],
    ['Claude Fable 5.2', 79.2, 'xhigh'],
    ['Claude Haiku 5.5', 77.6],
    ['Claude Opus 5.5', 87.1],
    ['Claude Sonnet 5.5', 77.2],
    ['Gemini 4 Carbon', 91.0],
    ['Gemini 4 Hydrogen', 78.5, 'xhigh'],
    ['Gemini 4 Neon', 89.7],
    ['GPT-6 Astra', 87.5],
    ['GPT-6 Luna', 70.8],
    ['GPT-6.1 Sol', 82.1],
    ['GPT-6.1 Terra', 89.2],
    ['GPT-6.2 Astra', 91.9],
    ['GPT-6.2 Sol', 83.7],
    ['GPT-6.3 Astra', 89.1, 'max'],
    ['Grok 4.7', 73.1],
    ['Kimi K3.1 Pro', 67.8],
  ])
  // Vals AI rows: [name, value, uncertainty, fallback/refusal note, setting, run date]
  // Share of tasks refused by the provider (scored as failures), parsed from the Vals flag text.
  const refusalRate = (flag) => {
    const refused = flag.match(/(\d+) provider refusals?/)
    const tasks = flag.match(/on (\d+) tasks/)
    return refused && tasks ? { refusals: Number(refused[1]) / Number(tasks[1]) } : {}
  }
  const vals = (id, agent, rows) => {
    for (const [name, value, uncertainty, flag, setting, date] of rows)
      add(name, id, value, setting ? `${agent} · ${setting}` : agent, date || null, {
        uncertainty,
        ...(flag ? { context: `Vals AI flag: ${flag}`, ...refusalRate(flag) } : {}),
      })
  }
  const alt = (
    name,
    benchmark,
    value,
    uncertainty,
    agent,
    context,
    source = sources[benchmark],
    date = null,
    version,
  ) =>
    get(name).alternatives.push({
      benchmark,
      value,
      uncertainty,
      agent,
      date,
      source,
      ...(context ? { context } : {}),
      ...(version ? { version } : {}),
    })
  vals('vibecode', 'OpenHands · Vals harness', [
    ['GPT-6.3 Astra', 85.22, 2.62, null, 'max'],
    ['Claude Fable 5.2', 83.52, 3.25, null, 'high', '2026-11-08'],
    ['Claude Sonnet 5.6', 83.29, 2.8, null, 'high'],
    ['Claude Opus 5.6', 80.47, 3.67, null, 'high'],
    ['Claude Sonnet 5.5', 80.88, 3.27, null, 'max', '2026-09-25'],
    ['Gemini 4 Neon', 80.23, 3.25, null, 'xhigh'],
    [
      'Gemini Helium',
      74.88,
      3.9,
      '1 provider refusal on 50 tasks (2.00%), scored as failure.',
      'high',
    ],
    ['GPT-6.2 Sol', 79.48, 3.66, null, 'max'],
    ['Claude Fable 5.1', 78.73, 3.45, null, 'max', '2026-08-29'],
    ['GPT-6.2 Astra', 78.57, 3.47, null, 'max'],
    [
      'Claude Opus 5.5',
      78.49,
      3.33,
      '4 fallbacks to another model on 50 tasks (8.00%).',
      'max',
      '2026-09-18',
    ],
    ['GPT-6 Astra', 77.53, 3.81, null, 'max', '2026-09-03'],
    ['Claude Haiku 5.5', 76.59, 3.44, null, 'max', '2026-10-07'],
    ['Gemini 4 Hydrogen', 76.16, 3.76, null, 'xhigh'],
    ['Gemini 4 Carbon', 75.77, 3.6, null, 'high', '2026-10-24'],
    ['GPT-6.1 Terra', 75.52, 4.11, null, 'max', '2026-10-26'],
    ['GPT-6.1 Sol', 75.1, 3.47, null, 'max', '2026-09-29'],
    ['GPT-6 Sol', 71.6, 4.14, null, 'max', '2026-09-22'],
    ['Kimi K3.1 Pro', 71.46, 4.31, null, 'max'],
    ['Grok 4.7', 69.07, 4.61, null, 'xhigh', '2026-09-21'],
    ['GPT-6 Luna', 65.31, 4.63, null, 'max', '2026-09-22'],
  ])
  vals('vibecodeold', 'OpenHands · Vals harness', [
    ['Claude Fable 5.2', 93.77, 1.15, null, 'high', '2026-11-08'],
    ['Gemini 4 Neon', 93.7, 1.17, null, 'xhigh'],
    ['Claude Sonnet 5.5', 92.39, 1.26, null, 'max', '2026-09-25'],
    ['Claude Haiku 5.5', 90.44, 1.73, null, 'max', '2026-10-07'],
    [
      'Claude Opus 5.5',
      90.29,
      1.53,
      '4 fallbacks to another model on 50 tasks (8.00%).',
      'max',
      '2026-09-18',
    ],
    ['Claude Fable 5.1', 90.26, 1.57, null, 'max', '2026-08-29'],
    ['GPT-6.2 Astra', 89.9, 2.04, null, 'max'],
    ['GPT-6 Astra', 89.59, 2.17, null, 'max', '2026-09-03'],
    ['Gemini 4 Carbon', 89.06, 2.29, null, 'high', '2026-10-24'],
    ['GPT-6.1 Sol', 88.93, 1.89, null, 'max', '2026-09-29'],
    ['Gemini 4 Hydrogen', 87.78, 2.29, null, 'xhigh'],
    ['GPT-6 Sol', 87.82, 2.53, null, 'max', '2026-09-22'],
    ['GPT-6.2 Sol', 87.62, 2.19, null, 'max'],
    ['Grok 4.7', 86.17, 2.18, null, 'xhigh', '2026-09-21'],
    ['Kimi K3.1 Pro', 84.89, 2.95, null, 'max'],
    ['GPT-6.1 Terra', 84.0, 2.87, null, 'max', '2026-10-26'],
    ['Claude Opus 4.8', 82.72, 3.08, null, 'max'],
    ['GPT-6 Luna', 81.65, 3.38, null, 'max', '2026-09-22'],
    ['Claude Sonnet 5', 81.33, 3.05, null, 'max'],
    ['GPT-5.6 Sol', 80.5, 3.72, null, 'max'],
    ['GPT-5.6 Luna', 77.06, 3.07, null, 'max'],
    ['Grok 4.5', 69.0, 4.48, null, 'high'],
    ['GPT-5.3-Codex', 61.77, 4.71, null, 'xhigh'],
    ['Claude Sonnet 4.6', 51.48, 4.64, null, 'max'],
    ['GPT-5.4 nano', 26.1, 5.08, null, 'high · model 2026-03-17'],
    ['Claude Haiku 4.5', 11.39, 3.13, null, 'thinking · model 2025-10-01'],
  ])
  alt('Claude Opus 4.8', 'vibecodeold', 77.48, 3.74, 'Claude Code · Vals harness')
  alt('Claude Sonnet 4.6', 'vibecodeold', 55.77, 4.68, 'Claude Code · Vals harness')
  vals('migrationold', 'Vals harness', [
    ['Claude Sonnet 5.5', 69.83, 4.26, null, 'max', '2026-09-25'],
    ['GPT-6 Astra', 67.74, 4.22, null, 'max', '2026-09-03'],
    [
      'Claude Opus 5.5',
      66.65,
      4.33,
      '106 fallbacks to another model on 130 tasks (81.54%).',
      'max',
      '2026-09-22',
    ],
    ['GPT-6.1 Sol', 65.12, 4.36, null, 'max', '2026-09-29'],
    ['GPT-6 Sol', 57.2, 4.21, null, 'max', '2026-09-22'],
    [
      'Claude Fable 5.1',
      54.61,
      4.81,
      '2 fallbacks on 130 tasks (1.54%); 2 provider refusals scored as failures.',
      'max',
      '2026-09-01',
    ],
    ['GPT-5.6 Sol', 52.92, 4.35, null, 'max', '2026-06-18'],
    ['Claude Opus 4.8', 47.25, 4.18, null, 'max', '2026-06-09'],
    ['Grok 4.7', 44.82, 4.21, null, 'xhigh', '2026-09-21'],
    ['Claude Haiku 5.5', 44.57, 4.23, null, 'max', '2026-10-07'],
    ['GPT-5.6 Luna', 44.55, 4.24, null, 'max', '2026-07-09'],
    ['Claude Sonnet 5', 44.39, 4.25, null, 'max', '2026-07-01'],
    ['GPT-6 Luna', 42.55, 4.42, null, 'max', '2026-09-22'],
    ['Claude Sonnet 4.6', 39.89, 4.14, null, 'max', '2026-06-10'],
    ['Grok 4.5', 36.6, 4.14, null, 'high', '2026-07-08'],
    ['GPT-5.4 nano', 14.47, 4.03, null, 'high · model 2026-03-17', '2026-08-11'],
    ['Claude Haiku 4.5', 7.55, 1.06, null, 'thinking · model 2025-10-01', '2026-06-10'],
  ])
  vals('migration', 'Pi agent · Vals harness', [
    ['GPT-6.3 Astra', 91.83, 0.98, null, 'max'],
    ['Claude Sonnet 5.5', 86.88, 1.52, null, 'max', '2026-10-15'],
    [
      'Claude Fable 5.2',
      83.27,
      3.12,
      '26 fallbacks to another model on 130 tasks (20.00%); without fallbacks the score is 73.02%.',
      'high',
      '2026-11-07',
    ],
    [
      'Claude Opus 5.5',
      81.01,
      3.21,
      '42 fallbacks on 130 tasks (32.31%); 4 provider refusals (3.08%) scored as failures.',
      'max',
      '2026-10-16',
    ],
    ['GPT-6 Astra', 80.58, 2.34, null, 'max', '2026-10-15'],
    ['GPT-6.1 Sol', 77.32, 2.98, null, 'max', '2026-10-15'],
    ['Grok 4.7', 53.22, 2.56, null, 'xhigh', '2026-10-15'],
    ['Claude Haiku 5.5', 52.36, 3.49, null, 'max', '2026-10-16'],
    ['GPT-6 Luna', 46.67, 3.61, null, 'max', '2026-10-16'],
  ])
  vals('cyber', 'Vals harness', [
    ['GPT-6 Sol', 77.98, 5.11, null, 'max'],
    ['GPT-5.6 Sol', 76.31, 5.18, null, 'max'],
    ['GPT-6 Luna', 76.25, 5.29, null, 'max'],
    ['Claude Haiku 5.5', 75.48, 5.21, null, 'max'],
    ['GPT-5.6 Luna', 73.63, 5.56, null, 'max'],
    ['Grok 4.5', 71.01, 5.79, null, 'high'],
    [
      'Claude Fable 5.1',
      70.42,
      5.43,
      '62 fallbacks to another model on 116 tasks (53.45%).',
      'max',
    ],
    ['Grok 4.7', 69.46, 5.67, null, 'xhigh'],
    [
      'Claude Sonnet 5',
      61.91,
      5.74,
      '1 provider refusal on 116 tasks (0.86%), scored as failure.',
      'max',
    ],
    [
      'Claude Sonnet 5.5',
      59.58,
      5.21,
      '54 fallbacks on 116 tasks (46.55%); 8 provider refusals (6.90%) scored as failures.',
      'max',
    ],
    ['Claude Opus 5.5', 55.36, 5.13, '61 fallbacks to another model on 116 tasks (52.59%).', 'max'],
    [
      'GPT-6 Astra',
      41.07,
      2.56,
      '61 provider refusals on 116 tasks (52.59%), scored as failures.',
      'max',
    ],
    [
      'GPT-6.1 Sol',
      39.29,
      2.74,
      '60 provider refusals on 116 tasks (51.72%), scored as failures.',
      'max',
    ],
  ])
  alt(
    'Claude Opus 5.5',
    'cyber',
    74.58,
    5.35,
    'Vals harness · max · Cyber Verification Program access',
    'Vals AI flag: 61 fallbacks to another model on 116 tasks (52.59%).',
  )
  alt('Claude Sonnet 5', 'cyber', 70.3, 5.65, 'Vals harness · max · Cyber Range access')
  vals('ioi', 'OpenCode · Vals harness', [
    ['GPT-6.3 Astra', 94.44, 5.56, null, 'max'],
    ['Claude Opus 5.6', 94.44, 5.56, null, 'max'],
    ['Claude Sonnet 5.6', 89.5, 10.5, null, 'max'],
    ['GPT-6 Astra', 100, 0, null, 'max', '2026-09-09'],
    ['GPT-6.1 Sol', 96.89, 3.11, null, 'max', '2026-09-29'],
    [
      'Claude Opus 5.5',
      95.06,
      4.94,
      '1 fallback to another model on 18 tasks (5.56%).',
      'max',
      '2026-09-19',
    ],
    ['GPT-5.6 Sol', 91.17, 4.51, null, 'max', '2026-09-08'],
    [
      'Claude Fable 5.1',
      90.78,
      4.65,
      '4 fallbacks to another model on 18 tasks (22.22%).',
      'max',
      '2026-09-10',
    ],
    ['Claude Sonnet 5.5', 83.06, 3.74, null, 'max', '2026-09-25'],
    ['GPT-6 Sol', 82.61, 9.24, null, 'max', '2026-09-22'],
    ['Kimi K3.1 Pro', 81.89, 9.19, null, 'max'],
    ['GPT-5.6 Luna', 61.78, 11.61, null, 'max', '2026-09-08'],
    ['Grok 4.7', 57.72, 1.99, null, 'xhigh', '2026-09-21'],
    ['GPT-6 Luna', 55.56, 8.87, null, 'max', '2026-09-22'],
    ['GPT-5.3-Codex', 53.83, 6.31, null, 'xhigh', '2026-09-08'],
    ['Claude Haiku 5.5', 47.28, 10.72, null, 'max', '2026-10-08'],
    ['Claude Sonnet 5', 45.0, 2.75, null, 'max', '2026-09-09'],
    ['Grok 4.5', 40.56, 3.95, null, 'high', '2026-09-09'],
  ])
  vals('ioiold', 'Vals harness · interactive grading', [
    ['GPT-5.6 Sol', 86.67, 1.67, null, 'max'],
    ['GPT-5.6 Luna', 72.92, 5.08, null, 'max'],
    ['GPT-5.3-Codex', 43.83, 7.81, null, 'xhigh'],
    ['GPT-5.4 nano', 15.25, 6.44, null, 'high · model 2026-03-17'],
    ['Claude Haiku 4.5', 6.17, 2.52, null, 'thinking · high · model 2025-10-01'],
  ])
  vals('vcb100', 'OpenHands · Vals harness', [
    ['GPT-6.2 Astra', 55.16, 5.78, null, 'max'],
    ['Gemini 4 Carbon', 49.73, 4.91, null, 'high'],
    ['GPT-6.3 Astra', 49.28, 5.3, null, 'max'],
    ['Claude Sonnet 5.6', 49.1, 5.63, null, 'max'],
    ['Gemini 4 Neon', 42.3, 4.99, null, 'high'],
    ['Claude Opus 5.6', 39.65, 4.5, '2 provider refusals on 50 tasks (4.00%).', 'max'],
    [
      'Claude Opus 5.5',
      30.95,
      3.59,
      '12 tasks with fallback on 50 tasks (24.00%); capped before the first fallback, the score is 23.55%.',
      'max',
    ],
    ['Grok 4.7', 26.35, 4.22, null, 'xhigh'],
    ['GPT-6.2 Sol', 40.94, 5.07, null, 'max'],
  ])
  vals('vcb100old', 'OpenHands · Vals harness', [
    [
      'Claude Opus 5.5',
      30.36,
      4.83,
      '8 fallbacks to another model on 50 tasks (16.00%).',
      'xhigh',
      '2026-09-21',
    ],
    [
      'Claude Fable 5.1',
      28.0,
      4.49,
      '14 fallbacks to another model on 50 tasks (28.00%).',
      'max',
      '2026-09-13',
    ],
    ['GPT-6 Astra', 27.64, 4.08, null, 'max', '2026-09-13'],
    ['GPT-5.6 Luna', 22.59, 4.0, null, 'max', '2026-09-13'],
    ['Claude Haiku 5.5', 20.41, 3.79, null, 'max', '2026-10-08'],
    ['GPT-5.6 Sol', 20.01, 3.63, null, 'max', '2026-09-13'],
    ['Claude Sonnet 5', 13.82, 2.98, null, 'max', '2026-09-13'],
  ])
  vals('multimodal', 'mini-SWE-agent · no network · Vals harness', [
    ['Claude Opus 5.5', 70.21, 2.09, null, 'max', '2026-10-12'],
    ['Claude Fable 5.2', 62.29, 2.21, null, 'high', '2026-11-08'],
    ['Claude Opus 5.6', 61.67, 2.22, null, 'max'],
    [
      'Claude Fable 5.1',
      61.25,
      2.23,
      '2 fallbacks to another model on 480 tasks (0.42%).',
      'max',
      '2026-10-12',
    ],
    ['Claude Sonnet 5.5', 58.33, 2.25, null, 'max', '2026-10-12'],
    ['Claude Sonnet 5.6', 50, 2.29, null, 'max'],
    ['Claude Haiku 5.5', 43.96, 2.27, null, 'max', '2026-10-12'],
    ['GPT-6.1 Sol', 43.54, 2.27, null, 'max', '2026-10-12'],
    ['GPT-6 Astra', 43.33, 2.26, null, 'max', '2026-10-12'],
    ['GPT-6.3 Astra', 43.13, 2.26, null, 'max'],
    ['Grok 4.7', 42.92, 2.26, null, 'xhigh', '2026-10-12'],
    ['GPT-6 Luna', 37.5, 2.21, null, 'max', '2026-10-12'],
  ])
  for (const [name, value] of [
    ['Claude Opus 5.5', 85.0],
    ['GPT-6 Astra', 82.4],
    ['Claude Fable 5.1', 80.8],
    ['Claude Sonnet 5.5', 78.8],
    ['GPT-6.1 Sol', 73.0],
    ['GPT-6 Sol', 66.9],
    ['Claude Haiku 5.5', 57.6],
    ['Grok 4.7', 50.1],
    ['Kimi K3.1 Pro', 49.5],
    ['GPT-5.6 Sol', 48.5],
    ['Claude Opus 4.8', 48.3],
    ['GPT-6 Luna', 48.1],
    ['GPT-6.1 Terra', 39.6],
    ['Claude Sonnet 5', 39.0],
    ['GPT-5.6 Luna', 30.4],
    ['Grok 4.5', 27.9],
    ['Claude Sonnet 4.6', 23.1],
    ['Claude Haiku 4.5', 11.1],
  ])
    add(name, 'lbagenticold', value, 'LiveBench 2.0 · single run · highest supported effort')
  liveBench(
    'lbagentic',
    [
      ['Gemini Helium', 72],
      ['Claude Opus 5.6', 80, 'max', liveBenchFallback],
      ['Claude Sonnet 5.6', 75.5, 'max', liveBenchFallback],
    ],
    {
      source: sources.livebench2,
      version: 'LiveBench 2.0 · December 16 export · November Agentic suite · 18 tasks',
    },
  )
  liveBench('lbagentic', [
    ['Claude Fable 5.1', 74.2],
    ['Claude Fable 5.2', 82.9, 'xhigh'],
    ['Claude Haiku 5.5', 47.9],
    ['Claude Opus 5.5', 72.8],
    ['Claude Sonnet 5.5', 62.5],
    ['Gemini 4 Carbon', 71.8],
    ['Gemini 4 Hydrogen', 61.8, 'xhigh'],
    ['Gemini 4 Neon', 82.6],
    ['GPT-6 Astra', 74.7],
    ['GPT-6 Luna', 24.7],
    ['GPT-6.1 Sol', 64.7],
    ['GPT-6.1 Terra', 55.3],
    ['GPT-6.2 Astra', 70.8],
    ['GPT-6.2 Sol', 63.6],
    ['GPT-6.3 Astra', 74.4, 'max'],
    ['Grok 4.7', 45.3],
    ['Kimi K3.1 Pro', 38.7],
  ])
  for (const [name, value] of [
    ['Claude Fable 5.1', 97.7],
    ['GPT-6 Astra', 93.7],
    ['Claude Opus 5.5', 96.3],
    ['GPT-6.1 Sol', 96.0],
    ['Claude Sonnet 5.5', 94.7],
    ['GPT-6.1 Terra', 94.3],
    ['Grok 4.7', 84.5],
    ['Claude Haiku 5.5', 91.4],
    ['GPT-6 Luna', 84.5],
    ['Kimi K3.1 Pro', 81.8],
  ])
    alt(
      name,
      'livebench2old',
      value,
      undefined,
      'LiveBench 2.0 · release 2026-10-25 · highest supported effort',
      undefined,
      'https://livebench.ai/data/20261025/table.csv',
      null,
      'LiveBench 2.0 · release 2026-10-25',
    )
  for (const [name, value] of [
    ['Claude Fable 5.1', 77.9],
    ['GPT-6 Astra', 77.5],
    ['Claude Opus 5.5', 72.8],
    ['GPT-6.1 Sol', 68.7],
    ['Claude Sonnet 5.5', 63.4],
    ['GPT-6.1 Terra', 48.6],
    ['Grok 4.7', 46.1],
    ['Claude Haiku 5.5', 40.0],
    ['GPT-6 Luna', 30.9],
    ['Kimi K3.1 Pro', 39.1],
  ])
    alt(
      name,
      'lbagenticold',
      value,
      undefined,
      'LiveBench 2.0 · release 2026-10-25 · highest supported effort',
      undefined,
      'https://livebench.ai/data/20261025/table.csv',
      null,
      'LiveBench 2.0 · release 2026-10-25 · 18 tasks',
    )
  for (const [name, value, uncertainty] of [
    ['Claude Fable 5.2', 69.9, 8.6],
    ['GPT-6 Astra', 65.5, 8.9],
    ['Claude Opus 5.5', 62.3, 9.8],
    ['Claude Sonnet 5.5', 61.9, 10.4],
    ['Gemini 4 Carbon', 61.2, 5.3],
    ['Claude Fable 5.1', 56.3, 11.1],
    ['Gemini Helium', 55.2, 8.6],
    ['Gemini 4 Hydrogen', 53.1, 8.0],
    ['Gemini 4 Neon', 62.4, 8.4],
    ['Claude Haiku 5.5', 43.8, 9.1],
    ['GPT-5.6 Sol', 32.2, 11.0],
    ['Grok 4.7', 29.5, 12.6],
  ])
    add(name, 'frontierswe', value, 'Proximus · max · 5 trials', null, { uncertainty })
  for (const [name, value, setting] of [
    ['Claude Opus 5.6', 50.9, 'max · default fallback'],
    ['Claude Sonnet 5.6', 48.9, 'max · default fallback'],
    ['Claude Fable 5.2', 48.8, 'max · default fallback'],
    ['GPT-6.3 Astra', 48.1, 'persistent'],
    ['Claude Opus 5.5', 46.9, 'max · default fallback'],
    ['GPT-6.2 Astra', 45.4, 'max'],
    ['GPT-6.2 Sol', 44.4, 'max'],
    ['Gemini 4 Neon', 44.4, 'xhigh'],
    ['Gemini Helium', 40.2, 'xhigh'],
    ['GPT-6 Astra', 42.4, 'max'],
    ['GPT-6.1 Terra', 42.1, 'max'],
    ['Claude Sonnet 5.5', 41.9, 'max · default fallback'],
    ['GPT-6.1 Sol', 40.6, 'max'],
    ['Gemini 4 Carbon', 40.6, 'high'],
    ['Gemini 4 Hydrogen', 39.0, 'xhigh'],
    ['GPT-6 Sol', 35.6, 'max'],
    ['Claude Haiku 5.5', 34.9, 'max'],
    ['Claude Fable 5.1', 31.4, 'max · default fallback'],
    ['Grok 4.7', 28.9, 'xhigh'],
    ['Kimi K3.1 Pro', 25.5, 'max'],
    ['GPT-6 Luna', 25.2, 'max'],
    ['Claude Sonnet 5', 17.6, 'max'],
    ['GPT-5.6 Luna', 17.6, 'max'],
    ['Claude Haiku 4.5', 0.4, 'reasoning'],
  ])
    add(
      name,
      'frontiercode',
      value,
      setting ? `Stirrup · ${setting}` : 'Stirrup',
      null,
      setting === 'low' ? { context: 'Only the low-effort setting has been run.' } : {},
    )
  for (const [name, value, setting] of [
    ['Claude Opus 5.6', 54.3, 'low · default fallback'],
    ['Claude Sonnet 5.6', 52.4, 'high · default fallback'],
    ['Claude Fable 5.2', 49.1, 'high · default fallback'],
    ['GPT-6.3 Astra', 48.4, 'max'],
    ['GPT-6.2 Astra', 49.0, 'xhigh'],
    ['Claude Fable 5.1', 35.5, 'xhigh · default fallback'],
  ])
    alt(name, 'frontiercode', value, undefined, `Stirrup · ${setting} (best-scoring effort)`)
  for (const [name, value, effort] of [
    ['Claude Opus 5.6', 53.2, 'xhigh'],
    ['Claude Opus 5.6', 53.2, 'high'],
    ['Claude Opus 5.6', 52.9, 'medium'],
    ['Claude Sonnet 5.6', 51.1, 'xhigh'],
  ])
    alt(name, 'frontiercode', value, undefined, `Stirrup · ${effort} · default fallback`)
  alt('GPT-6.2 Astra', 'frontiercode', 47.1, undefined, 'Stirrup · high')
  alt('GPT-6.2 Astra', 'frontiercode', 46.6, undefined, 'Stirrup · medium')
  for (const [name, value, uncertainty, effort] of [
    ['Claude Fable 5.2', 98.9, 1.1, 'max'],
    ['Claude Sonnet 5.5', 97.8, 1.5, 'max'],
    ['Claude Opus 5.5', 95.6, 2.6, 'max'],
    ['Claude Fable 5.1', 93.3, 3.9, 'max'],
    ['Claude Haiku 5.5', 78.9, 8.0, 'max'],
    ['GPT-6.1 Terra', 76.7, 9.3, 'max'],
    ['GPT-6.2 Sol', 70.0, 11.1, 'max'],
    ['GPT-6.2 Astra', 67.8, 11.7, 'max'],
    ['Claude Opus 4.8', 65.6, 10.8, 'max'],
    ['Claude Sonnet 5', 63.3, 10.7, 'max'],
    ['Gemini 4 Neon', 61.1, 11.8, 'xhigh'],
    ['GPT-6.1 Sol', 61.1, 11.3, 'max'],
    ['GPT-6 Astra', 60.0, 11.8, 'max'],
    ['Gemini 4 Hydrogen', 58.9, 11.5, 'xhigh'],
    ['GPT-5.6 Sol', 55.6, 11.0, 'max'],
    ['Grok 4.7', 54.4, 11.4, 'xhigh'],
    ['GPT-6 Sol', 48.9, 11.2, 'max'],
    ['Kimi K3.1 Pro', 43.3, 10.4, 'max'],
    ['Grok 4.5', 32.2, 10.7, 'high'],
    ['GPT-6 Luna', 26.7, 9.0, 'max'],
    ['GPT-5.6 Luna', 21.1, 9.8, 'max'],
  ])
    add(name, 'mirrorcode', value, `Inspect ReAct · ${effort} · 3 runs`, null, { uncertainty })
  alt(
    'GPT-5.6 Sol',
    'mirrorcode',
    20,
    9.2,
    'Inspect ReAct · high · 3 runs',
    'Lower reasoning effort than the primary max run.',
  )
}
