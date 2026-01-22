const mongoose = require('mongoose');

// Connect to your MongoDB database
const connectDB = async () => {
    try {
        await mongoose.connect('mongodb://localhost:27017/mydatabase', {
            useNewUrlParser: true,
            useUnifiedTopology: true,
        });
        console.log('MongoDB connected successfully');
    } catch (error) {
        console.error('MongoDB connection error:', error);
        process.exit(1);
    }
};

const fixStoreIndex = async () => {
    try {
        console.log('Starting index fix...');
        
        // Get the stores collection
        const db = mongoose.connection.db;
        const storesCollection = db.collection('stores');
        
        // Drop the existing googleBusinessId index
        console.log('Dropping existing googleBusinessId index...');
        try {
            await storesCollection.dropIndex('googleBusinessId_1');
            console.log('Successfully dropped existing index');
        } catch (error) {
            console.log('Index might not exist or already dropped:', error.message);
        }
        
        // Create new sparse index
        console.log('Creating new sparse googleBusinessId index...');
        await storesCollection.createIndex(
            { googleBusinessId: 1 }, 
            { 
                unique: true, 
                sparse: true,
                name: 'googleBusinessId_1'
            }
        );
        
        console.log('Successfully created new sparse index');
        console.log('Index fix completed!');
        
    } catch (error) {
        console.error('Error fixing index:', error);
    } finally {
        await mongoose.connection.close();
        console.log('Database connection closed');
    }
};

// Run the fix
connectDB().then(() => {
    fixStoreIndex();
}); 