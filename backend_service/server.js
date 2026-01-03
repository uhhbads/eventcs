const express = require('express')
const connectDB = require('./config/db');
const app = express()
const bodyParser = require('body-parser');
const cors = require('cors');
// const Chatkit = require('@pusher/chatkit-server');
connectDB();
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json({ extended: false }));
app.use((req, res, next) => {
    console.log(`${req.method} request for ${req.url}`);
    next();
});
//define routes
app.use('/api/users', require('./routes/api/users'));
// app.use('/api/auth', require('./routes/api/auth'));
app.use('/api/profile', require('./routes/api/profile'));
app.use('/api/posts', require('./routes/api/posts'));
app.use('/api/contact', require('./routes/api/contact'));
app.use('/api/events', require('./routes/api/events'))
//port
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));