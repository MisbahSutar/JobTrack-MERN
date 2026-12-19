import mongoose from 'mongoose';

export async function connectDB() {
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing. Create server/.env using server/.env.example.');
  }
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB connected');
}
