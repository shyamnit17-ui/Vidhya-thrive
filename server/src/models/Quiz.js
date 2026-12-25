import mongoose from 'mongoose';

const questionSchema = new mongoose.Schema(
  {
    questionId: {
      type: String,
      required: true,
      trim: true,
    },
    question: {
      type: String,
      required: true,
      trim: true,
    },
    options: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) =>
          Array.isArray(arr) &&
          arr.length === 4 &&
          arr.every((opt) => typeof opt === 'string' && opt.trim().length > 0),
        message: 'Each question must have exactly 4 non-empty options.',
      },
    },
    correctIndex: {
      type: Number,
      required: true,
      min: 0,
      max: 3,
      select: false,
      validate: {
        validator: Number.isInteger,
        message: 'correctIndex must be an integer between 0 and 3.',
      },
    },
    explanation: {
      type: String,
      required: true,
      trim: true,
      select: false,
    },
  },
  { _id: false }
);

const quizSchema = new mongoose.Schema(
  {
    topic: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Topic',
      required: true,
      unique: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    questions: {
      type: [questionSchema],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'Quiz must contain at least one question.',
      },
    },
    published: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true }
);

export const Quiz = mongoose.model('Quiz', quizSchema);
