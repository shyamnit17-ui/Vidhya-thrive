import mongoose from 'mongoose';

const SLUG_REGEX = /^[a-z0-9-]+$/;

const subjectSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: SLUG_REGEX,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    exams: {
      type: [String],
      enum: ['JEE', 'NEET'],
      required: true,
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'Subject must belong to at least one exam (JEE or NEET).',
      },
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    icon: {
      type: String,
      default: 'book',
      trim: true,
    },
    accent: {
      type: String,
      enum: ['brand', 'accent', 'growth'],
      default: 'brand',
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

export const Subject = mongoose.model('Subject', subjectSchema);
