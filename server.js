const express = require('express');
const connectDB = require('./db');
const User = require('./models/User'); 
const bcrypt = require('bcryptjs');

const app = express();

// Database connect karein
connectDB();

// Middleware
app.use(express.json());

// Registration Route
app.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        const existingUser = await User.findOne({ username });
        if (existingUser) return res.status(400).send('User already exists');

        const newUser = new User({ username, password });
        await newUser.save();
        res.status(201).send('User registered successfully!');
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

// Login Route (Ye naya add karna hai)
app.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        
        const user = await User.findOne({ username });
        if (!user) return res.status(400).send('User not found');

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).send('Invalid password');

        res.send('Login successful!');
    } catch (err) {
        res.status(500).send('Error: ' + err.message);
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));