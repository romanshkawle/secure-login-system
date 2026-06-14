const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Yahan apna Atlas wala link paste karo
        await mongoose.connect('mongodb+srv://romansh12kawle_db_user:2yR1noCoify6PTYh@cluster0.pxso8v3.mongodb.net/?retryWrites=true&w=majority');
        
        console.log('MongoDB Atlas Connected Successfully!');
    } catch (err) {
        console.error('Connection failed:', err.message);
        process.exit(1);
    }
};

module.exports = connectDB;