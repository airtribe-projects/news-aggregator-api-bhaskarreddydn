const userService = require('../services/userService');

const signup = async (req, res) => {
    try {
        const user = await userService.register(req.body);
        res.status(200).json({ message: 'User registered successfully', user: { name: user.name, email: user.email } });
    } catch (error) {
        if (error.message === 'Missing required fields' || error.message === 'User already exists') {
            return res.status(400).json({ error: error.message });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const token = await userService.login(email, password);
        res.status(200).json({ token });
    } catch (error) {
        if (error.message === 'Invalid credentials' || error.message === 'Missing required fields') {
            return res.status(401).json({ error: error.message });
        }
        res.status(500).json({ error: 'Internal server error' });
    }
};

const getPreferences = (req, res) => {
    try {
        const email = req.user.email;
        const preferences = userService.getPreferences(email);
        res.status(200).json({ preferences });
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

const updatePreferences = (req, res) => {
    try {
        const email = req.user.email;
        const { preferences } = req.body;
        
        if (!Array.isArray(preferences)) {
            return res.status(400).json({ error: 'Preferences must be an array' });
        }

        const updatedUser = userService.updatePreferences(email, preferences);
        res.status(200).json({ preferences: updatedUser.preferences });
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
};

module.exports = {
    signup,
    login,
    getPreferences,
    updatePreferences
};
