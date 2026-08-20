import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    console.log('NOTE: Please ensure a valid MONGO_URI string is configured in backend/.env for full MongoDB Atlas connection.');
  }
};

export default connectDB;
