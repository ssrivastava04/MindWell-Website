const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

// Import routes
const moodRoutes = require('./routes/mood');
const journalRoutes = require('./routes/journal');
const authRoutes = require('./routes/auth');
const issueRoutes = require('./routes/issue');
const contactRoutes = require('./routes/contact');

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // Parse JSON request bodies

// Connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/mindwell', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("MySQL connected"))
.catch(err => console.log(err));

// Routes
app.use('/api/mood', moodRoutes);
app.use('/api/journal', journalRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/issues', issueRoutes); // Note: 'issues' plural
app.use('/api/contact', contactRoutes);

// Test route
app.get('/', (req, res) => {
    res.send('MindWell Backend Running');
});

// Start Server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
