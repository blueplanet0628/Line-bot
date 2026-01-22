// config/mongodbConfig.js
require('dotenv').config();

const mongoose = require("mongoose");
const autoSeedReviews = require('./autoSeed');

const connectionStr =  process.env.NODE_ENV_MONGODB_LOCAL;

if ( process.env.NODE_ENV == "production")
    connectionStr =  process.env.NODE_ENV_MONGODB_LIVE;

async function runConnect() {
    try {
        await mongoose.connect(connectionStr);
        console.log('Successfully connected to ' + connectionStr);
        
        // Run auto-seed after successful connection
        await autoSeedReviews();
        
    } catch (error) {
        console.log('Error connection database:', error);
        mongoose.connection.close();
    }
}

runConnect();
