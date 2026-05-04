const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Hardcoded Atlas URI as fallback in case .env has issues
    const uri = process.env.MONGODB_URI || 'mongodb+srv://231fa04e34:Sujitkre34@sujitsb.ctys7yg.mongodb.net/careercoach?retryWrites=true&w=majority';

    console.log('🔌 Connecting to MongoDB...');

    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 10000,
      socketTimeoutMS: 45000,
    });

    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    console.log(`📊 Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`❌ MongoDB Connection Error: ${error.message}`);
    console.log('⚠️  Running without database — auth features will use localStorage fallback');
    // Don't exit — let the app run in degraded mode
  }
};

module.exports = connectDB;
