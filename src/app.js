require('dotenv').config();
const express = require('express');
const path = require('path');
const fs = require('fs');
const bcrypt = require('bcryptjs'); 
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');

const app = express();

const authRoutes = require('./routes/auth.route');
const itemRoutes = require('./routes/item.route');

// Global flag for database mode
global.useMongoDB = false;

// Try to connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/travelmate')
.then(() => {
    console.log('MongoDB connected');
    global.useMongoDB = true;
})
.catch(err => {
    console.log('MongoDB not available, using JSON file fallback:', err.message);
    global.useMongoDB = false;
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public'))); // Cho phép dùng thư mục public/images

app.get('/register', (req, res) => res.render('register'));
app.get('/login', (req, res) => res.render('login'));
app.get('/', (req, res) => res.redirect('/login'));

app.use('/api/auth', authRoutes);
app.use('/', itemRoutes);

module.exports = app;