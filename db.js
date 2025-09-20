const mongoose = require('mongoose');
require ("dotenv").config()


const dbURI = process.env.MONGODB_URI || process.env.MONGO_URI;

const mongoDB = async () => {
    try {
        await mongoose.connect(dbURI);
        console.log('Connected to MongoDB');
    } catch (err) {
        console.error('MongoDB connection error:', err);
    }
}

module.exports = mongoDB;
