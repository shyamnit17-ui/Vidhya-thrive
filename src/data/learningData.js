/**
 * Single source of truth for Phase 2 sample learning content.
 * Marked as sample content — replace with backend API data in a later phase.
 */

export const SAMPLE_NOTICE = 'Sample content for preview only — not an official syllabus or question bank.';

export const LEARNING_SUBJECTS = [
  {
    id: 'physics',
    name: 'Physics',
    icon: 'target',
    accent: 'brand',
    tracks: ['jee', 'neet'],
    description:
      'Build intuition for physical laws, free-body reasoning, and clean numerical setup.',
    chapters: [
      {
        id: 'kinematics',
        title: 'Kinematics',
        summary:
          'Study how position, velocity, and acceleration describe straight-line and two-dimensional motion without focusing on forces.',
        objectives: [
          'Relate displacement, velocity, and acceleration under constant acceleration.',
          'Break projectile motion into independent horizontal and vertical components.',
        ],
        topics: [
          {
            id: 'motion-in-1d',
            title: 'Motion in One Dimension',
            summary:
              'Describing position, average vs instantaneous velocity, and uniformly accelerated straight-line motion.',
            theory: [
              'In one-dimensional motion, position is tracked along a single straight axis with a chosen origin and positive direction. Displacement is the signed change in position, whereas distance is the total path length traveled.',
              'When acceleration stays constant, velocity changes at a steady rate over time. Choosing the right kinematic equation based on the known variables avoids unnecessary intermediate steps.',
            ],
            formulas: [
              { label: 'Velocity–Time', expression: 'v = u + at' },
              { label: 'Position–Time', expression: 's = ut + ½at²' },
              { label: 'Velocity–Position', expression: 'v² = u² + 2as' },
            ],
            diagramPlaceholder: 'Velocity–time graph showing constant acceleration slope and area equal to displacement (placeholder).',
            videoPlaceholder: 'Short concept walkthrough: Deriving the three 1D kinematic equations (placeholder).',
          },
          {
            id: 'projectile-motion',
            title: 'Projectile Motion',
            summary:
              'Analyzing curved trajectories launched near Earth’s surface using independent x and y motion.',
            theory: [
              'Ignoring air resistance, a projectile moves with constant horizontal velocity and constant downward vertical acceleration due to gravity. Treating both axes separately turns a 2D problem into two simple 1D equations.',
              'At the highest point of its path, the vertical component of velocity becomes zero while the horizontal component remains unchanged. The total time of flight depends solely on the vertical launch velocity.',
            ],
            formulas: [
              { label: 'Time of Flight', expression: 'T = (2u sinθ) / g' },
              { label: 'Maximum Height', expression: 'H = (u² sin²θ) / (2g)' },
              { label: 'Horizontal Range', expression: 'R = (u² sin2θ) / g' },
            ],
            diagramPlaceholder: 'Parabolic trajectory labeled with launch angle θ, Hmax, and horizontal range R (placeholder).',
            videoPlaceholder: 'Visual breakdown: Resolving launch velocity into horizontal and vertical components (placeholder).',
          },
        ],
      },
    ],
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: 'compass',
    accent: 'accent',
    tracks: ['jee', 'neet'],
    description:
      'Connect atomic principles, bonding patterns, and chemical behavior with clear reasoning.',
    chapters: [
      {
        id: 'atomic-structure',
        title: 'Atomic Structure',
        summary:
          'Explore how early atomic models evolved from quantized energy levels to modern quantum numbers describing electrons.',
        objectives: [
          'Explain discrete atomic spectra using Bohr’s energy-level postulate.',
          'Identify the four quantum numbers that specify an electron state.',
        ],
        topics: [
          {
            id: 'bohr-model',
            title: 'Bohr Model of Hydrogen',
            summary:
              'Quantized circular orbits, energy absorption/emission, and discrete spectral lines in hydrogen-like species.',
            theory: [
              'Bohr proposed that electrons occupy specific stationary orbits without radiating energy. Each orbit has a fixed angular momentum that is an integer multiple of h / (2π).',
              'Light is emitted or absorbed only when an electron transitions between two allowed energy levels. The photon energy equals the absolute difference between the initial and final orbit energies.',
            ],
            formulas: [
              { label: 'Angular Momentum', expression: 'mvr = nh / (2π)' },
              { label: 'Hydrogen Energy Level', expression: 'Eₙ = −13.6 / n² eV' },
              { label: 'Photon Energy', expression: 'ΔE = hν = hc / λ' },
            ],
            diagramPlaceholder: 'Energy-level diagram showing electron transitions between n = 1, 2, 3, and 4 shells (placeholder).',
            videoPlaceholder: 'Concept recap: Why Bohr orbits explain the hydrogen line spectrum (placeholder).',
          },
          {
            id: 'quantum-numbers',
            title: 'Quantum Numbers & Orbitals',
            summary:
              'Using n, l, mₗ, and mₛ to classify atomic shells, subshells, orbital orientations, and electron spin.',
            theory: [
              'Unlike fixed Bohr orbits, modern quantum mechanics describes regions of high electron probability called orbitals. Three spatial quantum numbers (n, l, mₗ) define each orbital’s energy, shape, and orientation.',
              'The spin quantum number (mₛ) completes an electron’s description. By the Pauli exclusion principle, no two electrons in the same atom can share an identical set of all four quantum numbers.',
            ],
            formulas: [
              { label: 'Azimuthal Range', expression: 'l = 0, 1, …, (n − 1)' },
              { label: 'Magnetic Range', expression: 'mₗ = −l, …, 0, …, +l' },
              { label: 'Max Electrons in Shell', expression: '2n²' },
            ],
            diagramPlaceholder: 'Comparison sketch of s (spherical) and p (dumbbell) orbital shapes along x, y, z axes (placeholder).',
            videoPlaceholder: 'Step-by-step guide: Assigning valid quantum number sets (placeholder).',
          },
        ],
      },
    ],
  },
  {
    id: 'maths',
    name: 'Maths',
    icon: 'chart',
    accent: 'brand',
    tracks: ['jee'],
    description:
      'Strengthen algebraic fluency, structural reasoning, and clean multi-step problem solving.',
    chapters: [
      {
        id: 'quadratic-equations',
        title: 'Quadratic Equations',
        summary:
          'Analyze degree-two polynomials through the discriminant, nature of roots, and symmetric root relationships.',
        objectives: [
          'Classify real, equal, and complex roots using the discriminant.',
          'Compute symmetric expressions of roots without solving explicitly.',
        ],
        topics: [
          {
            id: 'roots-and-discriminant',
            title: 'Roots & the Discriminant',
            summary:
              'Solving ax² + bx + c = 0 and using D = b² − 4ac to determine root nature immediately.',
            theory: [
              'A standard quadratic equation ax² + bx + c = 0 (with a ≠ 0) always yields two roots over the complex numbers. The expression under the square root, called the discriminant (D), controls whether those roots are real or non-real.',
              'For real coefficients: D > 0 gives two distinct real roots, D = 0 gives one repeated real root (the parabola touches the x-axis), and D < 0 produces a complex conjugate pair.',
            ],
            formulas: [
              { label: 'Quadratic Formula', expression: 'x = (−b ± √D) / (2a)' },
              { label: 'Discriminant', expression: 'D = b² − 4ac' },
              { label: 'Vertex x-Coordinate', expression: 'xᵥ = −b / (2a)' },
            ],
            diagramPlaceholder: 'Three parabolas illustrating D > 0 (2 cuts), D = 0 (tangent), and D < 0 (no x-cut) (placeholder).',
            videoPlaceholder: 'Worked example: Linking discriminant sign to parabola position (placeholder).',
          },
          {
            id: 'vieta-relations',
            title: 'Sum & Product of Roots',
            summary:
              'Connecting coefficients directly to root combinations using Vieta’s identities.',
            theory: [
              'Vieta’s relations let you evaluate expressions such as α² + β² or 1/α + 1/β directly from the equation’s coefficients without finding α and β individually.',
              'They also work in reverse: given a desired sum S and product P of roots, the monic quadratic equation is immediately written as x² − Sx + P = 0.',
            ],
            formulas: [
              { label: 'Sum of Roots', expression: 'α + β = −b / a' },
              { label: 'Product of Roots', expression: 'αβ = c / a' },
              { label: 'Sum of Squares', expression: 'α² + β² = (α + β)² − 2αβ' },
            ],
            diagramPlaceholder: 'Flowchart showing how coefficients map to α + β, αβ, and symmetric expressions (placeholder).',
            videoPlaceholder: 'Quick drill: Rebuilding a quadratic from transformed roots (placeholder).',
          },
        ],
      },
    ],
  },
  {
    id: 'biology',
    name: 'Biology',
    icon: 'book',
    accent: 'growth',
    tracks: ['neet'],
    description:
      'Focus on clear cell concepts, structure–function links, and steady NCERT recall.',
    chapters: [
      {
        id: 'cell-structure',
        title: 'Cell: The Unit of Life',
        summary:
          'Compare cellular organization across prokaryotic and eukaryotic life and review essential membrane-bound organelles.',
        objectives: [
          'Distinguish prokaryotic cells from eukaryotic plant and animal cells.',
          'Match major organelles to their primary metabolic or structural roles.',
        ],
        topics: [
          {
            id: 'prokaryotic-eukaryotic-cells',
            title: 'Prokaryotic vs Eukaryotic Cells',
            summary:
              'Key structural differences in nucleus organization, internal membranes, and ribosomes.',
            theory: [
              'All living organisms are composed of cells, which serve as the fundamental unit of structure and function. Prokaryotic cells (such as bacteria) lack a true membrane-bound nucleus, storing genetic material in a nucleoid region.',
              'Eukaryotic cells compartmentalize tasks using membrane-bound organelles and enclose DNA inside a double-membraned nucleus. Both cell types share a plasma membrane, cytoplasm, and ribosomes for protein synthesis.',
            ],
            formulas: [
              { label: 'Prokaryotic Ribosomes', expression: '70S (50S + 30S subunits)' },
              { label: 'Eukaryotic Cytosolic Ribosomes', expression: '80S (60S + 40S subunits)' },
            ],
            diagramPlaceholder: 'Side-by-side labeled sketch comparing a bacterial cell and a eukaryotic cell (placeholder).',
            videoPlaceholder: 'NCERT revision: Key structural distinctions between prokaryotes and eukaryotes (placeholder).',
          },
          {
            id: 'cell-organelles',
            title: 'Key Cell Organelles',
            summary:
              'Core functions of the endomembrane system, mitochondria, and plastids.',
            theory: [
              'The endomembrane system coordinates synthesis, modification, and transport of proteins and lipids through the endoplasmic reticulum, Golgi apparatus, lysosomes, and vacuoles.',
              'Mitochondria generate cellular ATP via aerobic respiration and possess their own circular DNA and 70S ribosomes. In plant cells, chloroplasts capture light energy during photosynthesis.',
            ],
            formulas: [
              { label: 'Transport Flow', expression: 'Rough ER → Golgi Apparatus → Vesicle / Membrane' },
              { label: 'Energy Currency', expression: 'Mitochondria → ATP synthesis' },
            ],
            diagramPlaceholder: 'Cross-section diagram highlighting ER, Golgi body, lysosomes, and mitochondria (placeholder).',
            videoPlaceholder: 'Memory map: Pairing every major organelle with its defining function (placeholder).',
          },
        ],
      },
    ],
  },
];

export function getSubjectsByTrack(trackId) {
  return LEARNING_SUBJECTS.filter((subject) => subject.tracks.includes(trackId));
}

export function getSubjectById(subjectId) {
  return LEARNING_SUBJECTS.find((subject) => subject.id === subjectId) || null;
}

export function getChapterByIds(subjectId, chapterId) {
  const subject = getSubjectById(subjectId);
  if (!subject) return { subject: null, chapter: null };
  const chapter = subject.chapters.find((item) => item.id === chapterId) || null;
  return { subject, chapter };
}

export function getTopicByIds(subjectId, chapterId, topicId) {
  const { subject, chapter } = getChapterByIds(subjectId, chapterId);
  if (!chapter) {
    return { subject, chapter: null, topic: null, prevTopic: null, nextTopic: null };
  }
  const index = chapter.topics.findIndex((item) => item.id === topicId);
  if (index === -1) {
    return { subject, chapter, topic: null, prevTopic: null, nextTopic: null };
  }
  return {
    subject,
    chapter,
    topic: chapter.topics[index],
    prevTopic: index > 0 ? chapter.topics[index - 1] : null,
    nextTopic: index < chapter.topics.length - 1 ? chapter.topics[index + 1] : null,
  };
}
