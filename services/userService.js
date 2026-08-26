const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { users } = require('../models/userModel');

const JWT_SECRET = process.env.JWT_SECRET || 'supersecretjwtkey_12345';

const register = async (userData) => {
    const { name, email, password, preferences } = userData;

    if (!name || !email || !password) {
        throw new Error('Missing required fields');
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
        name,
        email,
        password: hashedPassword,
        preferences: preferences || []
    };

    users.push(newUser);
    return newUser;
};

const login = async (email, password) => {
    if (!email || !password) {
        throw new Error('Missing required fields');
    }

    const user = users.find(u => u.email === email);
    if (!user) {
        throw new Error('Invalid credentials');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        throw new Error('Invalid credentials');
    }

    const token = jwt.sign({ email: user.email }, JWT_SECRET, { expiresIn: '1h' });
    return token;
};

const getPreferences = (email) => {
    const user = users.find(u => u.email === email);
    if (!user) {
        throw new Error('User not found');
    }
    return user.preferences;
};

const updatePreferences = (email, preferences) => {
    const user = users.find(u => u.email === email);
    if (!user) {
        throw new Error('User not found');
    }
    user.preferences = preferences;
    return user;
};

module.exports = {
    register,
    login,
    getPreferences,
    updatePreferences
};
