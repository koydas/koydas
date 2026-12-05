import type { Project } from '../types';

const GITHUB = 'https://github.com/koydas';

export const projects: Project[] = [
  {
    id: 'autonomous-dev-loop',
    title: 'Autonomous Dev Loop',
    summary:
      'Issue → AI PR → evidence-backed AI review → auto-fix → human merge, on GitHub Actions.',
    highlights: ['2,400+ tests', '59 ADRs', 'Eval gates'],
    tags: ['GitHub Actions', 'Guardrails', 'Multi-agent'],
    links: [
      { label: 'Live demo', href: 'https://koydas.github.io/autonomous-dev-loop/' },
      { label: 'GitHub', href: `${GITHUB}/autonomous-dev-loop` },
    ],
    visual: { type: 'pipeline' },
  },
  {
    id: 'ai-dev-tools',
    title: 'AI Dev Tools',
    summary:
      'Interactive agent workflows in Claude Code, grounded in real test results.',
    highlights: ['Typed builders', 'Adversarial challenger', 'Test-running reviewer'],
    tags: ['Claude Code', 'DevEx', 'Workflow'],
    links: [
      { label: 'Dashboard', href: 'https://koydas.github.io/ai-dev-tools/' },
      { label: 'GitHub', href: `${GITHUB}/ai-dev-tools` },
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
    id: 'repo-orchestrator',
    title: 'Repo Orchestrator',
    summary:
      'Read-only cross-repository drift scans, PR impact analysis, and opt-in AI investigation with evidence pinned to commits.',
    highlights: ['M1–M3 implemented', 'Investigator tested offline', 'Read-only by design'],
    tags: ['Cross-repo', 'Architecture', 'Deterministic'],
    links: [
      { label: 'Dashboard', href: 'https://koydas.github.io/repo-orchestrator/' },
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
    links: [{ label: 'Explore on GitHub', href: `${GITHUB}/sync-engine` }],
  },
  {
    id: 'fullstack-pilot',
    title: 'FullStack Pilot',
    summary: 'A polyglot reference platform where architecture decisions become executable CI guarantees.',
    highlights: ['Database upgrade safety', 'Runtime consistency', 'End-to-end integration'],
    tags: ['Platform Engineering', 'CI/CD', 'Polyglot'],
    links: [{ label: 'Explore on GitHub', href: `${GITHUB}/fullstack-pilot` }],
  },
  {
    id: 'koydas-ah',
    title: 'Koydas AH',
    summary: 'A World of Warcraft addon that records auction outcomes and estimates crafting margins from scanned prices.',
    highlights: ['Sales history', 'Lost deposits', 'Crafting margins'],
    tags: ['Lua', 'World of Warcraft'],
    links: [{ label: 'View project site', href: 'https://koydas.github.io/koydas-ah/' }],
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
