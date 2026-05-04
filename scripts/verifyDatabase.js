const mongoose = require('mongoose');
require('dotenv').config();

const verifyDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/careercoach');
    
    console.log('\n✅ Successfully connected to MongoDB!');
    console.log('📊 Database:', mongoose.connection.name);
    console.log('🔗 Host:', mongoose.connection.host);
    console.log('📍 Port:', mongoose.connection.port);
    
    // Get all collections
    const collections = await mongoose.connection.db.listCollections().toArray();
    
    console.log('\n📁 Collections in database:');
    if (collections.length === 0) {
      console.log('   No collections yet. They will be created when you:');
      console.log('   - Sign up a user (creates "users" collection)');
      console.log('   - Upload a resume (creates "resumes" collection)');
      console.log('   - Complete an interview (creates "interviewsessions" collection)');
    } else {
      collections.forEach(col => {
        console.log(`   - ${col.name}`);
      });
    }
    
    console.log('\n✨ Database is ready to use!');
    console.log('\n📝 Next steps:');
    console.log('   1. Start frontend: cd frontend && npm start');
    console.log('   2. Sign up a new user');
    console.log('   3. Collections will be created automatically');
    console.log('\n🔍 View database in MongoDB Compass:');
    console.log('   Connection: mongodb://localhost:27017');
    console.log('   Database: careercoach\n');
    
    process.exit(0);
  } catch (error) {
    console.error('\n❌ Error connecting to MongoDB:', error.message);
    console.log('\n💡 Troubleshooting:');
    console.log('   1. Make sure MongoDB is running: net start MongoDB');
    console.log('   2. Check connection string in .env file');
    console.log('   3. Try connecting with MongoDB Compass\n');
    process.exit(1);
  }
};

verifyDatabase();
