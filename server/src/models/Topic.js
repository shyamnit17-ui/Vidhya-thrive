import mongoose from 'mongoose';

const SLUG_REGEX = /^[a-z0-9-]+$/;

const formulaSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    expression: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const topicSchema = new mongoose.Schema(
  {
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
      index: true,
    },
    chapter: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Chapter',
      required: true,
      index: true,
    },
    slug: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      match: SLUG_REGEX,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    summary: {
      type: String,
      required: true,
      trim: true,
    },
    theory: {
      type: [String],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'Topic must include at least one theory paragraph.',
      },
    },
    formulas: {
      type: [formulaSchema],
      default: [],
    },
    diagramPlaceholder: {
      type: String,
      default: '',
      trim: true,
    },
    videoPlaceholder: {
      type: String,
      default: '',
      trim: true,
    },
    order: {
      type: Number,
      default: 0,
    },
    published: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true }
);

topicSchema.index({ chapter: 1, slug: 1 }, { unique: true });

export const Topic = mongoose.model('Topic', topicSchema);
