import mongoose from 'mongoose';

export async function connectDB() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    throw new Error('MONGODB_URI is not set. Configure it in server/.env before running.');
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 });
  } catch {
    throw new Error(
      'Failed to connect to MongoDB. Verify MONGODB_URI, database credentials, and network access.'
    );
  }
}

export async function disconnectDB() {
  await mongoose.disconnect();
}
