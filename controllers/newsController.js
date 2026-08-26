const newsService = require('../services/newsService');
const userService = require('../services/userService');

const getNews = async (req, res) => {
    try {
        const email = req.user.email;
        const preferences = userService.getPreferences(email);
        
        const news = await newsService.fetchNews(preferences);
        res.status(200).json({ news });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    getNews
};
