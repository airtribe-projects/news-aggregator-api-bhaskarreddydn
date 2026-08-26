require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

const usersRouter = require('./routes/users');
const newsRouter = require('./routes/news');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/users', usersRouter);
app.use('/news', newsRouter);

app.listen(port, (err) => {
    if (err) {
        return console.log('Something bad happened', err);
    }
    console.log(`Server is listening on ${port}`);
});

module.exports = app;