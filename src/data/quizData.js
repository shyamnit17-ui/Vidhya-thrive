/**
 * Separate sample quiz data for Phase 3.
 * Note: Answers and explanations live on the client for preview only.
 * They must move server-side before real assessments are enabled.
 */

export const TOPIC_QUIZZES = {
  'physics/kinematics/motion-in-1d': {
    title: 'Motion in One Dimension — Quick Quiz',
    questions: [
      {
        id: 'phy-1d-q1',
        question:
          'A car starts from rest with a uniform acceleration of 4 m/s². What is its velocity after 5 s?',
        options: ['10 m/s', '16 m/s', '20 m/s', '25 m/s'],
        correctIndex: 2,
        explanation:
          'Using v = u + at with u = 0, a = 4 m/s², and t = 5 s gives v = 0 + 4 × 5 = 20 m/s.',
      },
      {
        id: 'phy-1d-q2',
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
        id: 'phy-1d-q3',
        question:
          'A body moves in a straight line with initial velocity 10 m/s and constant acceleration 2 m/s² over a displacement of 11 m. What is its final speed?',
        options: ['11 m/s', '12 m/s', '14 m/s', '15 m/s'],
        correctIndex: 1,
        explanation:
          'Using v² = u² + 2as: v² = 10² + 2(2)(11) = 100 + 44 = 144, so v = 12 m/s.',
      },
    ],
  },
  'biology/cell-structure/prokaryotic-eukaryotic-cells': {
    title: 'Prokaryotic vs Eukaryotic Cells — Quick Quiz',
    questions: [
      {
        id: 'bio-cell-q1',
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
        id: 'bio-cell-q2',
        question:
          'What are the sizes of prokaryotic ribosomes and eukaryotic cytosolic ribosomes, respectively?',
        options: ['70S and 80S', '80S and 70S', '50S and 60S', '30S and 40S'],
        correctIndex: 0,
        explanation:
          'Prokaryotic cells contain 70S ribosomes (50S + 30S subunits), whereas eukaryotic cytosol contains 80S ribosomes (60S + 40S subunits).',
      },
      {
        id: 'bio-cell-q3',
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
};

export function getQuizKey(subjectId, chapterId, topicId) {
  return `${subjectId}/${chapterId}/${topicId}`;
}

export function getQuizByTopicIds(subjectId, chapterId, topicId) {
  return TOPIC_QUIZZES[getQuizKey(subjectId, chapterId, topicId)] || null;
}

export function hasQuizForTopic(subjectId, chapterId, topicId) {
  return Boolean(getQuizByTopicIds(subjectId, chapterId, topicId));
}
