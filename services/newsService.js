const axios = require('axios');

const fetchNews = async (preferences) => {
    const apiKey = process.env.GNEWS_API_KEY;
    
    if (!apiKey) {
        throw new Error('News API key not configured');
    }

    try {
        let url;
        if (preferences && preferences.length > 0) {
            const query = preferences.join(' OR ');
            url = `https://gnews.io/api/v4/search?q=${encodeURIComponent(query)}&apikey=${apiKey}&lang=en`;
        } else {
            url = `https://gnews.io/api/v4/top-headlines?category=general&apikey=${apiKey}&lang=en`;
        }

        const response = await axios.get(url);
        return response.data.articles;
    } catch (error) {
        console.error('Error fetching news:', error.message);
        throw new Error('Failed to fetch news');
    }
};

module.exports = {
    fetchNews
};
