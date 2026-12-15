import type { Project } from '../types';

const GITHUB = 'https://github.com/koydas';

export const projects: Project[] = [
  {
    id: 'autonomous-dev-loop',
    title: 'Autonomous Dev Loop',
    summary:
      'Issue → AI PR → evidence-backed AI review → auto-fix → human merge, on GitHub Actions.',
    highlights: ['2,400+ tests', '68 ADRs', 'Eval gates', 'Portable ADR skill pilot'],
    tags: ['GitHub Actions', 'Guardrails', 'Multi-agent'],
    links: [
      { label: 'Live demo', href: 'https://koydas.github.io/autonomous-dev-loop/' },
      { label: 'GitHub', href: `${GITHUB}/autonomous-dev-loop` },
      { label: 'Test Protocol skill: Security Grade A', href: 'https://www.skillsdirectory.com/skills/koydas-test-protocol' },
    ],
    visual: { type: 'pipeline' },
  },
  {
    id: 'harness-bench',
    title: 'Harness Bench',
    summary:
      'Offline LLMOps benchmark measuring agentic SDLC reliability with the model held fixed: controlled ablations, pinned configurations and an independent test oracle.',
    highlights: ['Qwen3 14B: 10% → 33.3% resolved runs', '30 runs per configuration', 'Independent test oracle'],
    tags: ['LLMOps', 'LLM Evaluation', 'Reliability'],
    links: [
      { label: 'Experimental report', href: `${GITHUB}/harness-bench/blob/main/docs/EXPERIMENTAL-REPORT.md` },
      { label: 'GitHub', href: `${GITHUB}/harness-bench` },
    ],
  },
  {
    id: 'ai-dev-tools',
    title: 'AI Dev Tools',
    summary:
      'Interactive agent workflows in Claude Code, grounded in real test results.',
    highlights: ['Typed builders', 'Adversarial challenger', 'Test-running reviewer', 'LLM-agnostic documentation policy'],
    tags: ['Claude Code', 'DevEx', 'Workflow'],
    links: [
      { label: 'Dashboard', href: 'https://koydas.github.io/ai-dev-tools/' },
      { label: 'GitHub', href: `${GITHUB}/ai-dev-tools` },
      { label: 'Model and harness portability', href: `${GITHUB}/ai-dev-tools/blob/main/docs/portability.md` },
    ],
    visual: {
      type: 'commands',
      commands: ['/pr-review', '/pr-fixer', '/issue-code-generation'],
    },
  },
  {
    id: 'agent-patterns',
    title: 'Agent Patterns',
    summary:
      '21 multi-agent patterns indexed by the problem they solve, each as an interactive simulation you can run, break and compare.',
    highlights: ['Interactive playground', 'Failure modes', 'Runnable code'],
    tags: ['Patterns', 'Agents', 'Architecture'],
    links: [
      { label: 'Playground', href: 'https://koydas.github.io/agent-patterns/' },
      { label: 'GitHub', href: `${GITHUB}/agent-patterns` },
    ],
  },
  {
    id: 'task-coordinator',
    title: 'Task Coordinator',
    summary:
      'Read-only GitHub issue discovery and explainable rule simulation across public repositories; execution is intentionally disabled.',
    highlights: ['Paginated issue discovery', 'Explainable dry-run decisions', 'ADR-backed design'],
    tags: ['GitHub API', 'Python', 'Automation'],
    links: [
      { label: 'Simulation guide', href: `${GITHUB}/task-coordinator/blob/main/docs/simulation.md` },
      { label: 'GitHub', href: `${GITHUB}/task-coordinator` },
    ],
  },
  {
    id: 'repo-orchestrator',
    title: 'Repo Orchestrator',
    summary:
      'Read-only cross-repository coherence and PR impact analysis, with deterministic compatibility checks for producer-consumer contracts and commit-pinned evidence.',
    highlights: ['8-repo opt-in scope', 'PR contract checks: ADL → AI Dev Tools / Harness Bench', 'Introduced regressions gated; existing findings preserved', 'M1–M3 implemented', 'Investigator tested offline'],
    tags: ['Cross-repo', 'Architecture', 'Deterministic'],
    links: [
      { label: 'Dashboard', href: 'https://koydas.github.io/repo-orchestrator/' },
      { label: 'Contract compatibility', href: `${GITHUB}/repo-orchestrator/blob/main/docs/m2/contract-compatibility.md` },
      { label: 'GitHub', href: `${GITHUB}/repo-orchestrator` },
    ],
  },
];


export const foundations: Project[] = [
  {
    id: 'sync-engine',
    title: 'Sync Engine',
    summary: 'Eventual consistency under real-world failure: webhooks for speed, REST reconciliation for recovery.',
    highlights: ['90 tests', 'Property-based convergence', 'Versioned idempotent writes'],
    tags: ['Distributed Systems', 'Reconciliation', 'Python'],
    links: [{ label: 'GitHub', href: `${GITHUB}/sync-engine` }],
  },
  {
    id: 'fullstack-pilot',
    title: 'FullStack Pilot',
    summary: 'A polyglot reference platform where architecture decisions become executable CI guarantees.',
    highlights: ['Database upgrade safety', 'Runtime consistency', 'End-to-end integration'],
    tags: ['Platform Engineering', 'CI/CD', 'Polyglot'],
    links: [{ label: 'GitHub', href: `${GITHUB}/fullstack-pilot` }],
  },
];

export const infrastructure: Project = {
  id: 'gitops-homelab',
  title: 'GitOps Homelab',
  summary:
    'Chat, code, vision and speech models on one 6 GB GPU — bare-metal microk8s, ArgoCD, GPU time-slicing.',
  highlights: [],
  tags: ['Kubernetes', 'ArgoCD', 'Ollama'],
  links: [{ label: 'View project', href: `${GITHUB}/gitops-homelab` }],
};
