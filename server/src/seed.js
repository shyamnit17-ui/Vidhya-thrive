/**
 * Idempotent seed script for Phase 5 sample content.
 * Mirrors the existing frontend sample subjects, chapters, topics, and quizzes.
 * Run via: npm run seed
 */

import { connectDB, disconnectDB } from './config/db.js';
import { Subject } from './models/Subject.js';
import { Chapter } from './models/Chapter.js';
import { Topic } from './models/Topic.js';
import { Quiz } from './models/Quiz.js';

const SAMPLE_SUBJECTS = [
  {
    slug: 'physics',
    name: 'Physics',
    icon: 'target',
    accent: 'brand',
    exams: ['JEE', 'NEET'],
    order: 1,
    description:
      'Build intuition for physical laws, free-body reasoning, and clean numerical setup.',
    chapters: [
      {
        slug: 'kinematics',
        title: 'Kinematics',
        order: 1,
        summary:
          'Study how position, velocity, and acceleration describe straight-line and two-dimensional motion without focusing on forces.',
        objectives: [
          'Relate displacement, velocity, and acceleration under constant acceleration.',
          'Break projectile motion into independent horizontal and vertical components.',
        ],
        topics: [
          {
            slug: 'motion-in-1d',
            title: 'Motion in One Dimension',
            order: 1,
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
            diagramPlaceholder:
              'Velocity–time graph showing constant acceleration slope and area equal to displacement (placeholder).',
            videoPlaceholder:
              'Short concept walkthrough: Deriving the three 1D kinematic equations (placeholder).',
          },
          {
            slug: 'projectile-motion',
            title: 'Projectile Motion',
            order: 2,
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
            diagramPlaceholder:
              'Parabolic trajectory labeled with launch angle θ, Hmax, and horizontal range R (placeholder).',
            videoPlaceholder:
              'Visual breakdown: Resolving launch velocity into horizontal and vertical components (placeholder).',
          },
        ],
      },
    ],
  },
  {
    slug: 'chemistry',
    name: 'Chemistry',
    icon: 'compass',
    accent: 'accent',
    exams: ['JEE', 'NEET'],
    order: 2,
    description:
      'Connect atomic principles, bonding patterns, and chemical behavior with clear reasoning.',
    chapters: [
      {
        slug: 'atomic-structure',
        title: 'Atomic Structure',
        order: 1,
        summary:
          'Explore how early atomic models evolved from quantized energy levels to modern quantum numbers describing electrons.',
        objectives: [
          'Explain discrete atomic spectra using Bohr’s energy-level postulate.',
          'Identify the four quantum numbers that specify an electron state.',
        ],
        topics: [
          {
            slug: 'bohr-model',
            title: 'Bohr Model of Hydrogen',
            order: 1,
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
            diagramPlaceholder:
              'Energy-level diagram showing electron transitions between n = 1, 2, 3, and 4 shells (placeholder).',
            videoPlaceholder:
              'Concept recap: Why Bohr orbits explain the hydrogen line spectrum (placeholder).',
          },
          {
            slug: 'quantum-numbers',
            title: 'Quantum Numbers & Orbitals',
            order: 2,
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
            diagramPlaceholder:
              'Comparison sketch of s (spherical) and p (dumbbell) orbital shapes along x, y, z axes (placeholder).',
            videoPlaceholder:
              'Step-by-step guide: Assigning valid quantum number sets (placeholder).',
          },
        ],
      },
    ],
  },
  {
    slug: 'maths',
    name: 'Maths',
    icon: 'chart',
    accent: 'brand',
    exams: ['JEE'],
    order: 3,
    description:
      'Strengthen algebraic fluency, structural reasoning, and clean multi-step problem solving.',
    chapters: [
      {
        slug: 'quadratic-equations',
        title: 'Quadratic Equations',
        order: 1,
        summary:
          'Analyze degree-two polynomials through the discriminant, nature of roots, and symmetric root relationships.',
        objectives: [
          'Classify real, equal, and complex roots using the discriminant.',
          'Compute symmetric expressions of roots without solving explicitly.',
        ],
        topics: [
          {
            slug: 'roots-and-discriminant',
            title: 'Roots & the Discriminant',
            order: 1,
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
            diagramPlaceholder:
              'Three parabolas illustrating D > 0 (2 cuts), D = 0 (tangent), and D < 0 (no x-cut) (placeholder).',
            videoPlaceholder:
              'Worked example: Linking discriminant sign to parabola position (placeholder).',
          },
          {
            slug: 'vieta-relations',
            title: 'Sum & Product of Roots',
            order: 2,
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
            diagramPlaceholder:
              'Flowchart showing how coefficients map to α + β, αβ, and symmetric expressions (placeholder).',
            videoPlaceholder:
              'Quick drill: Rebuilding a quadratic from transformed roots (placeholder).',
          },
        ],
      },
    ],
  },
  {
    slug: 'biology',
    name: 'Biology',
    icon: 'book',
    accent: 'growth',
    exams: ['NEET'],
    order: 4,
    description:
      'Focus on clear cell concepts, structure–function links, and steady NCERT recall.',
    chapters: [
      {
        slug: 'cell-structure',
        title: 'Cell: The Unit of Life',
        order: 1,
        summary:
          'Compare cellular organization across prokaryotic and eukaryotic life and review essential membrane-bound organelles.',
        objectives: [
          'Distinguish prokaryotic cells from eukaryotic plant and animal cells.',
          'Match major organelles to their primary metabolic or structural roles.',
        ],
        topics: [
          {
            slug: 'prokaryotic-eukaryotic-cells',
            title: 'Prokaryotic vs Eukaryotic Cells',
            order: 1,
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
            diagramPlaceholder:
              'Side-by-side labeled sketch comparing a bacterial cell and a eukaryotic cell (placeholder).',
            videoPlaceholder:
              'NCERT revision: Key structural distinctions between prokaryotes and eukaryotes (placeholder).',
          },
          {
            slug: 'cell-organelles',
            title: 'Key Cell Organelles',
            order: 2,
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
            diagramPlaceholder:
              'Cross-section diagram highlighting ER, Golgi body, lysosomes, and mitochondria (placeholder).',
            videoPlaceholder:
              'Memory map: Pairing every major organelle with its defining function (placeholder).',
          },
        ],
      },
    ],
  },
];

const SAMPLE_QUIZZES = [
  {
    subjectSlug: 'physics',
    chapterSlug: 'kinematics',
    topicSlug: 'motion-in-1d',
    title: 'Motion in One Dimension — Quick Quiz',
    questions: [
      {
        questionId: 'phy-1d-q1',
        question:
          'A car starts from rest with a uniform acceleration of 4 m/s². What is its velocity after 5 s?',
        options: ['10 m/s', '16 m/s', '20 m/s', '25 m/s'],
        correctIndex: 2,
        explanation:
          'Using v = u + at with u = 0, a = 4 m/s², and t = 5 s gives v = 0 + 4 × 5 = 20 m/s.',
      },
      {
        questionId: 'phy-1d-q2',
        question:
          'Which statement accurately compares displacement and distance for a moving object?',
        options: [
          'Displacement is always greater than distance.',
          'Displacement is the signed change in position and can be zero even when distance is positive.',
          'Distance can be negative depending on the chosen origin.',
          'Displacement and distance are always identical in 1D motion.',
        ],
        correctIndex: 1,
        explanation:
          'Displacement depends only on initial and final positions (with sign). If an object returns to its starting point, displacement is zero while distance is positive.',
      },
      {
        questionId: 'phy-1d-q3',
        question:
          'A body moves in a straight line with initial velocity 10 m/s and constant acceleration 2 m/s² over a displacement of 11 m. What is its final speed?',
        options: ['11 m/s', '12 m/s', '14 m/s', '15 m/s'],
        correctIndex: 1,
        explanation:
          'Using v² = u² + 2as: v² = 10² + 2(2)(11) = 100 + 44 = 144, so v = 12 m/s.',
      },
    ],
  },
  {
    subjectSlug: 'biology',
    chapterSlug: 'cell-structure',
    topicSlug: 'prokaryotic-eukaryotic-cells',
    title: 'Prokaryotic vs Eukaryotic Cells — Quick Quiz',
    questions: [
      {
        questionId: 'bio-cell-q1',
        question:
          'Which structure is present in eukaryotic cells but absent in prokaryotic cells?',
        options: [
          'Plasma membrane',
          'Ribosomes',
          'Membrane-bound nucleus',
          'Cytoplasm',
        ],
        correctIndex: 2,
        explanation:
          'Both cell types have a plasma membrane, cytoplasm, and ribosomes. Only eukaryotes enclose their DNA inside a double-membraned nucleus.',
      },
      {
        questionId: 'bio-cell-q2',
        question:
          'What are the sizes of prokaryotic ribosomes and eukaryotic cytosolic ribosomes, respectively?',
        options: ['70S and 80S', '80S and 70S', '50S and 60S', '30S and 40S'],
        correctIndex: 0,
        explanation:
          'Prokaryotic cells contain 70S ribosomes (50S + 30S subunits), whereas eukaryotic cytosol contains 80S ribosomes (60S + 40S subunits).',
      },
      {
        questionId: 'bio-cell-q3',
        question:
          'Where is the main genetic material located in a typical bacterial (prokaryotic) cell?',
        options: [
          'Inside the nucleolus',
          'In the nucleoid region',
          'Inside the Golgi apparatus',
          'Inside lysosomes',
        ],
        correctIndex: 1,
        explanation:
          'Because bacteria lack a membrane-bound nucleus, their circular DNA is concentrated in an irregular region of the cytoplasm called the nucleoid.',
      },
    ],
  },
];

async function seed() {
  await connectDB();

  let subjectCount = 0;
  let chapterCount = 0;
  let topicCount = 0;
  let quizCount = 0;
  const topicIdMap = new Map();

  for (const subjectData of SAMPLE_SUBJECTS) {
    const { chapters, ...subjectFields } = subjectData;
    const subject = await Subject.findOneAndUpdate(
      { slug: subjectFields.slug },
      { $set: { ...subjectFields, published: true } },
      { upsert: true, new: true, runValidators: true }
    );
    subjectCount += 1;

    for (const chapterData of chapters) {
      const { topics, ...chapterFields } = chapterData;
      const chapter = await Chapter.findOneAndUpdate(
        { subject: subject._id, slug: chapterFields.slug },
        { $set: { ...chapterFields, subject: subject._id, published: true } },
        { upsert: true, new: true, runValidators: true }
      );
      chapterCount += 1;

      for (const topicData of topics) {
        const topic = await Topic.findOneAndUpdate(
          { chapter: chapter._id, slug: topicData.slug },
          {
            $set: {
              ...topicData,
              subject: subject._id,
              chapter: chapter._id,
              published: true,
            },
          },
          { upsert: true, new: true, runValidators: true }
        );
        topicCount += 1;
        topicIdMap.set(`${subject.slug}/${chapter.slug}/${topic.slug}`, topic._id);
      }
    }
  }

  for (const quizData of SAMPLE_QUIZZES) {
    const key = `${quizData.subjectSlug}/${quizData.chapterSlug}/${quizData.topicSlug}`;
    const topicId = topicIdMap.get(key);
    if (!topicId) {
      throw new Error(`Cannot seed quiz — topic not found for key: ${key}`);
    }

    await Quiz.findOneAndUpdate(
      { topic: topicId },
      {
        $set: {
          topic: topicId,
          title: quizData.title,
          questions: quizData.questions,
          published: true,
        },
      },
      { upsert: true, new: true, runValidators: true }
    );
    quizCount += 1;
  }

  console.log(
    `Seed complete: ${subjectCount} subjects, ${chapterCount} chapters, ${topicCount} topics, ${quizCount} quizzes upserted.`
  );
}

try {
  await seed();
} catch (error) {
  console.error('Seed failed:', error.message);
  process.exitCode = 1;
} finally {
  await disconnectDB();
}
