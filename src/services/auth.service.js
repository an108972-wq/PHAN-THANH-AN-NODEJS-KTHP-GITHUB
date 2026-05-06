const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '../mongoDB.json');

const readDB = () => {
    try {
        const data = fs.readFileSync(dbPath, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return { users: [], items: [] };
    }
};

const writeDB = (data) => {
    fs.writeFileSync(dbPath, JSON.stringify(data, null, 2), 'utf8');
};

exports.registerUser = async (userData) => {
    if (global.useMongoDB) {
        // Check if user exists
        const isExist = await User.findOne({ $or: [{ username: userData.username }, { email: userData.email }] });
        if (isExist) {
            throw new Error('Tài khoản hoặc email này đã có người đăng ký!');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(userData.password, 10);

        // Create new user
        const newUser = new User({
            username: userData.username,
            email: userData.email,
            password: hashedPassword
        });

        return await newUser.save();
    } else {
        const db = readDB();
        
        // Check if user exists
        const isExist = db.users.find(u => u.username === userData.username || u.email === userData.email);
        if (isExist) {
            throw new Error('Tài khoản hoặc email này đã có người đăng ký!');
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(userData.password, 10);

        // Create new user
        const newUser = {
            _id: Date.now().toString(), 
            username: userData.username,
            email: userData.email,
            password: hashedPassword
        };

        // Ensure users array exists
        if (!db.users) db.users = [];
        db.users.push(newUser);
        writeDB(db);

        return newUser;
    }
};

exports.getUserById = async (userId) => {
    if (global.useMongoDB) {
        return await User.findById(userId);
    } else {
        const db = readDB();
        return db.users.find(u => u._id === userId) || null;
    }
};

exports.loginUser = async (username, password) => {
    if (global.useMongoDB) {
        // Find user
        const user = await User.findOne({ username });
        if (!user) {
            throw new Error('Không tìm thấy tài khoản này!');
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Mật khẩu không chính xác!');
        }

        // Generate token
        const token = jwt.sign(
            { _id: user._id }, 
            process.env.JWT_SECRET || 'BiMatCuaTravelMate123', 
            { expiresIn: '1d' }
        );

        return { user, token };
    } else {
        const db = readDB();

        // Find user
        const user = db.users.find(u => u.username === username);
        if (!user) {
            throw new Error('Không tìm thấy tài khoản này!');
        }

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Mật khẩu không chính xác!');
        }

        // Generate token
        const token = jwt.sign(
            { _id: user._id }, 
            process.env.JWT_SECRET || 'BiMatCuaTravelMate123', 
            { expiresIn: '1d' }
        );

        return { user, token };
    }
};