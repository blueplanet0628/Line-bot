const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const User = require('./model/user'); // Adjust the path to your User model
const Plan = require('./model/plan'); // Adjust the path to your Plan model

const seedData = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect('mongodb://localhost:27017/mydatabase', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Plan.deleteMany({});
    // Clear other collections as needed

    // Read and insert user data
    const usersData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'users.json'), 'utf-8'));
    const users = await User.insertMany(usersData);

    // Read and insert plan data
    const plansData = JSON.parse(fs.readFileSync(path.join(__dirname, 'data', 'plans.json'), 'utf-8'));
    const plans = await Plan.insertMany(plansData);
    
    console.log('Database seeded successfully');
    console.log('Users:', users);
    console.log('Plans:', plans);

    // Close the connection
    mongoose.connection.close();
  } catch (error) {
    console.error('Error seeding database:', error);
    mongoose.connection.close();
  }
};

seedData();