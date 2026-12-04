import { PhETRepoRecord } from '../types';

/**
 * Audited Inventory of PhET GitHub Organization (https://github.com/phetsims)
 * Licensing Note:
 * - Individual simulation source code repositories are licensed under GPLv3.
 * - Common libraries (SceneryStack: scenery, axon, joist) use the MIT License.
 * - Built HTML5 simulations on phet.colorado.edu are licensed under CC BY-NC 4.0 (Non-Commercial).
 * Because Arya Learning may be distributed or packaged broadly, we DO NOT bundle GPLv3/CC BY-NC PhET binaries
 * without commercial licensing. Instead, Arya Learning provides 100% original Canvas simulations + authorized external links.
 */
export const PHET_GITHUB_INVENTORY: PhETRepoRecord[] = [
  // Functional HTML5 Simulations suitable for Classes 8-12
  {
    repo: 'ohms-law',
    url: 'https://github.com/phetsims/ohms-law',
    kind: 'Simulation',
    license: 'GPLv3 (source) / CC BY-NC 4.0 (published sim)',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'scenery, axon, joist, chipper',
    classes: '10, 12',
    subject: 'Physics',
    integrationDecision: 'Original independent Canvas model integrated + authorized external PhET link',
    linkedExperimentId: 'lab-ohms-law'
  },
  {
    repo: 'circuit-construction-kit-dc',
    url: 'https://github.com/phetsims/circuit-construction-kit-dc',
    kind: 'Simulation',
    license: 'GPLv3 (source) / CC BY-NC 4.0 (published sim)',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'circuit-construction-kit-common, scenery, axon, joist',
    classes: '8, 10, 12',
    subject: 'Physics',
    integrationDecision: 'Original independent Series/Parallel Canvas model integrated + external PhET link',
    linkedExperimentId: 'lab-circuit-builder'
  },
  {
    repo: 'projectile-motion',
    url: 'https://github.com/phetsims/projectile-motion',
    kind: 'Simulation',
    license: 'GPLv3 (source) / CC BY-NC 4.0 (published sim)',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'scenery, dot, axon, joist',
    classes: '11, 12',
    subject: 'Physics',
    integrationDecision: 'Original independent kinematics Canvas model integrated + external PhET link',
    linkedExperimentId: 'lab-projectile'
  },
  {
    repo: 'bending-light',
    url: 'https://github.com/phetsims/bending-light',
    kind: 'Simulation',
    license: 'GPLv3 (source) / CC BY-NC 4.0 (published sim)',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'scenery, dot, axon, joist',
    classes: '8, 10, 12',
    subject: 'Physics',
    integrationDecision: 'Original Snell’s Law & TIR Canvas model integrated + external PhET link',
    linkedExperimentId: 'lab-optics'
  },
  {
    repo: 'pendulum-lab',
    url: 'https://github.com/phetsims/pendulum-lab',
    kind: 'Simulation',
    license: 'GPLv3 (source) / CC BY-NC 4.0 (published sim)',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'scenery, axon, joist',
    classes: '9, 11',
    subject: 'Physics',
    integrationDecision: 'Original SHM Pendulum Canvas model integrated + external PhET link',
    linkedExperimentId: 'lab-phet-natural-selection'
  },
  {
    repo: 'ph-scale',
    url: 'https://github.com/phetsims/ph-scale',
    kind: 'Simulation',
    license: 'GPLv3 (source) / CC BY-NC 4.0 (published sim)',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'scenery, axon, joist, chipper',
    classes: '8, 10, 11',
    subject: 'Chemistry',
    integrationDecision: 'Original pH & dilution Canvas model integrated + external PhET link',
    linkedExperimentId: 'lab-ph-scale'
  },
  {
    repo: 'states-of-matter',
    url: 'https://github.com/phetsims/states-of-matter',
    kind: 'Simulation',
    license: 'GPLv3 (source) / CC BY-NC 4.0 (published sim)',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'scenery, axon, joist',
    classes: '8, 9, 11',
    subject: 'Chemistry',
    integrationDecision: 'Original particle kinetic Canvas model integrated + external PhET link',
    linkedExperimentId: 'lab-states-matter'
  },
  {
    repo: 'balancing-chemical-equations',
    url: 'https://github.com/phetsims/balancing-chemical-equations',
    kind: 'Simulation',
    license: 'GPLv3 (source) / CC BY-NC 4.0 (published sim)',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'scenery, axon, joist',
    classes: '9, 10, 11',
    subject: 'Chemistry',
    integrationDecision: 'Original stoichiometry Canvas model integrated + external PhET link',
    linkedExperimentId: 'lab-equation-balancer'
  },
  {
    repo: 'graphing-quadratics',
    url: 'https://github.com/phetsims/graphing-quadratics',
    kind: 'Simulation',
    license: 'GPLv3 (source) / CC BY-NC 4.0 (published sim)',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'scenery, graph-tools, axon, joist',
    classes: '9, 10, 11, 12',
    subject: 'Mathematics',
    integrationDecision: 'Original quadratic plotter Canvas integrated + external PhET link',
    linkedExperimentId: 'lab-quadratic-graph'
  },
  // Shared Infrastructure / Libraries (NOT standalone simulations)
  {
    repo: 'scenery',
    url: 'https://github.com/phetsims/scenery',
    kind: 'Infrastructure / Library',
    license: 'MIT License',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'axon, dot, kite, phet-core',
    classes: 'N/A',
    subject: 'Core Graphics Engine',
    integrationDecision: 'Not a simulation — 2D scene graph library only'
  },
  {
    repo: 'axon',
    url: 'https://github.com/phetsims/axon',
    kind: 'Infrastructure / Library',
    license: 'MIT License',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'phet-core, tandem',
    classes: 'N/A',
    subject: 'Observable State Library',
    integrationDecision: 'Not a simulation — reactive property library only'
  },
  {
    repo: 'joist',
    url: 'https://github.com/phetsims/joist',
    kind: 'Infrastructure / Library',
    license: 'MIT License',
    html5Ready: true,
    mobileSuitable: true,
    dependencies: 'scenery, axon, sun',
    classes: 'N/A',
    subject: 'Sim App Shell',
    integrationDecision: 'Not a simulation — navigation & home screen framework'
  },
  {
    repo: 'chipper',
    url: 'https://github.com/phetsims/chipper',
    kind: 'Infrastructure / Library',
    license: 'MIT License',
    html5Ready: false,
    mobileSuitable: false,
    dependencies: 'Node.js, Grunt, TypeScript',
    classes: 'N/A',
    subject: 'Build Toolchain',
    integrationDecision: 'Not a simulation — build & localization CLI tool'
  },
  {
    repo: 'perennial',
    url: 'https://github.com/phetsims/perennial',
    kind: 'Infrastructure / Library',
    license: 'MIT License',
    html5Ready: false,
    mobileSuitable: false,
    dependencies: 'Node.js, Git',
    classes: 'N/A',
    subject: 'Repo Maintenance CLI',
    integrationDecision: 'Not a simulation — multi-repo maintenance scripts'
  },
  // Archived / Legacy non-HTML5 repos
  {
    repo: 'simulations-java / simulations-flash (archived)',
    url: 'https://github.com/phetsims',
    kind: 'Archived / Legacy',
    license: 'GPLv2/v3 / CC BY-NC',
    html5Ready: false,
    mobileSuitable: false,
    dependencies: 'Java Desktop / Adobe Flash (Deprecated)',
    classes: 'Legacy',
    subject: 'Deprecated Sims',
    integrationDecision: 'Excluded — Archived Flash/Java simulations do not run in modern mobile/Android browsers'
  }
];
