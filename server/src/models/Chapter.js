import mongoose from 'mongoose';

const SLUG_REGEX = /^[a-z0-9-]+$/;

const chapterSchema = new mongoose.Schema(
  {
    subject: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Subject',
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
    objectives: {
      type: [String],
      default: [],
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

chapterSchema.index({ subject: 1, slug: 1 }, { unique: true });

export const Chapter = mongoose.model('Chapter', chapterSchema);
