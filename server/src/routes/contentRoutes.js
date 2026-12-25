import { Router } from 'express';
import { Subject } from '../models/Subject.js';
import { Chapter } from '../models/Chapter.js';
import { Topic } from '../models/Topic.js';
import { Quiz } from '../models/Quiz.js';

const router = Router();
const SLUG_REGEX = /^[a-z0-9-]+$/;
const VALID_EXAMS = new Set(['JEE', 'NEET']);

function isValidSlug(value) {
  return typeof value === 'string' && SLUG_REGEX.test(value);
}

function sendInvalidParam(res, name) {
  return res.status(400).json({ error: `Invalid ${name} parameter` });
}

// GET /api/subjects?exam=JEE|NEET
router.get('/subjects', async (req, res) => {
  const filter = { published: true };

  if (req.query.exam !== undefined) {
    if (typeof req.query.exam !== 'string') {
      return sendInvalidParam(res, 'exam');
    }
    const normalizedExam = req.query.exam.trim().toUpperCase();
    if (!VALID_EXAMS.has(normalizedExam)) {
      return res
        .status(400)
        .json({ error: 'Invalid exam query parameter. Use JEE or NEET.' });
    }
    filter.exams = normalizedExam;
  }

  const subjects = await Subject.find(filter)
    .sort({ order: 1, name: 1 })
    .select('slug name exams description icon accent order')
    .lean();

  const subjectIds = subjects.map((s) => s._id);
  const chapterCounts = await Chapter.aggregate([
    { $match: { subject: { $in: subjectIds }, published: true } },
    { $group: { _id: '$subject', count: { $sum: 1 } } },
  ]);
  const countMap = new Map(chapterCounts.map((c) => [String(c._id), c.count]));

  return res.status(200).json({
    subjects: subjects.map((s) => ({
      slug: s.slug,
      name: s.name,
      exams: s.exams,
      description: s.description,
      icon: s.icon,
      accent: s.accent,
      chapterCount: countMap.get(String(s._id)) || 0,
    })),
  });
});

// GET /api/subjects/:subjectSlug/chapters
router.get('/subjects/:subjectSlug/chapters', async (req, res) => {
  const { subjectSlug } = req.params;
  if (!isValidSlug(subjectSlug)) return sendInvalidParam(res, 'subjectSlug');

  const subject = await Subject.findOne({ slug: subjectSlug, published: true })
    .select('slug name exams description icon accent')
    .lean();
  if (!subject) {
    return res.status(404).json({ error: 'Subject not found' });
  }

  const chapters = await Chapter.find({ subject: subject._id, published: true })
    .sort({ order: 1, title: 1 })
    .select('slug title summary order')
    .lean();

  const chapterIds = chapters.map((c) => c._id);
  const topicCounts = await Topic.aggregate([
    { $match: { chapter: { $in: chapterIds }, published: true } },
    { $group: { _id: '$chapter', count: { $sum: 1 } } },
  ]);
  const countMap = new Map(topicCounts.map((t) => [String(t._id), t.count]));

  return res.status(200).json({
    subject: {
      slug: subject.slug,
      name: subject.name,
      exams: subject.exams,
      description: subject.description,
      icon: subject.icon,
      accent: subject.accent,
    },
    chapters: chapters.map((c) => ({
      slug: c.slug,
      title: c.title,
      summary: c.summary,
      topicCount: countMap.get(String(c._id)) || 0,
    })),
  });
});

// GET /api/subjects/:subjectSlug/chapters/:chapterSlug
router.get('/subjects/:subjectSlug/chapters/:chapterSlug', async (req, res) => {
  const { subjectSlug, chapterSlug } = req.params;
  if (!isValidSlug(subjectSlug)) return sendInvalidParam(res, 'subjectSlug');
  if (!isValidSlug(chapterSlug)) return sendInvalidParam(res, 'chapterSlug');

  const subject = await Subject.findOne({ slug: subjectSlug, published: true })
    .select('slug name exams')
    .lean();
  if (!subject) {
    return res.status(404).json({ error: 'Subject not found' });
  }

  const chapter = await Chapter.findOne({
    subject: subject._id,
    slug: chapterSlug,
    published: true,
  })
    .select('slug title summary objectives')
    .lean();
  if (!chapter) {
    return res.status(404).json({ error: 'Chapter not found' });
  }

  const topics = await Topic.find({
    subject: subject._id,
    chapter: chapter._id,
    published: true,
  })
    .sort({ order: 1, title: 1 })
    .select('slug title summary order')
    .lean();

  return res.status(200).json({
    subject: {
      slug: subject.slug,
      name: subject.name,
      exams: subject.exams,
    },
    chapter: {
      slug: chapter.slug,
      title: chapter.title,
      summary: chapter.summary,
      objectives: chapter.objectives,
    },
    topics: topics.map((t) => ({
      slug: t.slug,
      title: t.title,
      summary: t.summary,
    })),
  });
});

// GET /api/subjects/:subjectSlug/chapters/:chapterSlug/topics/:topicSlug
router.get(
  '/subjects/:subjectSlug/chapters/:chapterSlug/topics/:topicSlug',
  async (req, res) => {
    const { subjectSlug, chapterSlug, topicSlug } = req.params;
    if (!isValidSlug(subjectSlug)) return sendInvalidParam(res, 'subjectSlug');
    if (!isValidSlug(chapterSlug)) return sendInvalidParam(res, 'chapterSlug');
    if (!isValidSlug(topicSlug)) return sendInvalidParam(res, 'topicSlug');

    const subject = await Subject.findOne({ slug: subjectSlug, published: true })
      .select('slug name exams')
      .lean();
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }

    const chapter = await Chapter.findOne({
      subject: subject._id,
      slug: chapterSlug,
      published: true,
    })
      .select('slug title')
      .lean();
    if (!chapter) {
      return res.status(404).json({ error: 'Chapter not found' });
    }

    const orderedTopics = await Topic.find({
      subject: subject._id,
      chapter: chapter._id,
      published: true,
    })
      .sort({ order: 1, title: 1 })
      .select('slug title summary theory formulas diagramPlaceholder videoPlaceholder')
      .lean();

    const index = orderedTopics.findIndex((t) => t.slug === topicSlug);
    if (index === -1) {
      return res.status(404).json({ error: 'Topic not found' });
    }

    const topic = orderedTopics[index];
    const hasQuiz = Boolean(
      await Quiz.exists({ topic: topic._id, published: true })
    );

    return res.status(200).json({
      subject: {
        slug: subject.slug,
        name: subject.name,
        exams: subject.exams,
      },
      chapter: {
        slug: chapter.slug,
        title: chapter.title,
      },
      topic: {
        slug: topic.slug,
        title: topic.title,
        summary: topic.summary,
        theory: topic.theory,
        formulas: topic.formulas,
        diagramPlaceholder: topic.diagramPlaceholder,
        videoPlaceholder: topic.videoPlaceholder,
        hasQuiz,
      },
      prevTopic:
        index > 0
          ? { slug: orderedTopics[index - 1].slug, title: orderedTopics[index - 1].title }
          : null,
      nextTopic:
        index < orderedTopics.length - 1
          ? { slug: orderedTopics[index + 1].slug, title: orderedTopics[index + 1].title }
          : null,
    });
  }
);

// GET /api/subjects/:subjectSlug/chapters/:chapterSlug/topics/:topicSlug/quiz
// Never exposes correctIndex or explanation.
router.get(
  '/subjects/:subjectSlug/chapters/:chapterSlug/topics/:topicSlug/quiz',
  async (req, res) => {
    const { subjectSlug, chapterSlug, topicSlug } = req.params;
    if (!isValidSlug(subjectSlug)) return sendInvalidParam(res, 'subjectSlug');
    if (!isValidSlug(chapterSlug)) return sendInvalidParam(res, 'chapterSlug');
    if (!isValidSlug(topicSlug)) return sendInvalidParam(res, 'topicSlug');

    const subject = await Subject.findOne({ slug: subjectSlug, published: true })
      .select('slug name')
      .lean();
    if (!subject) {
      return res.status(404).json({ error: 'Subject not found' });
    }

    const chapter = await Chapter.findOne({
      subject: subject._id,
      slug: chapterSlug,
      published: true,
    })
      .select('slug title')
      .lean();
    if (!chapter) {
      return res.status(404).json({ error: 'Chapter not found' });
    }

    const topic = await Topic.findOne({
      subject: subject._id,
      chapter: chapter._id,
      slug: topicSlug,
      published: true,
    })
      .select('slug title')
      .lean();
    if (!topic) {
      return res.status(404).json({ error: 'Topic not found' });
    }

    const quiz = await Quiz.findOne({ topic: topic._id, published: true })
      .select('title questions.questionId questions.question questions.options')
      .lean();
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found for this topic' });
    }

    return res.status(200).json({
      subject: { slug: subject.slug, name: subject.name },
      chapter: { slug: chapter.slug, title: chapter.title },
      topic: { slug: topic.slug, title: topic.title },
      quiz: {
        title: quiz.title,
        questions: quiz.questions.map((q) => ({
          id: q.questionId,
          question: q.question,
          options: q.options,
        })),
      },
    });
  }
);

export default router;
