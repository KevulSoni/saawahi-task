const mongoose = require('mongoose');
const dbName = require('./dbName')
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: dbName
        })
        console.log('Database connected');
    } catch (error) {
        console.log('error connection database');
    }
}

module.exports = connectDB