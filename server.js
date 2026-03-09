require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const session = require('express-session');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback_secret',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Set true for production with HTTPS
}));

// Static Files
app.use(express.static(path.join(__dirname, 'public')));

// Routes imports
const inquiryRoutes = require('./routes/inquiryRoutes');
const facultyRoutes = require('./routes/facultyRoutes');
const departmentRoutes = require('./routes/departmentRoutes');
const scholarshipRoutes = require('./routes/scholarshipRoutes');
const galleryRoutes = require('./routes/galleryRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');

// API Routes
app.use('/api/inquiry', inquiryRoutes);
app.use('/api/faculty', facultyRoutes);
app.use('/api/departments', departmentRoutes);
app.use('/api/scholarships', scholarshipRoutes);
app.use('/api/gallery', galleryRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);

// Handling 404 for API
app.use('/api', (req, res) => {
    res.status(404).json({ error: 'API endpoint not found' });
});

// Admin Dashboard Route Protection
app.get('/admin/dashboard.html', (req, res, next) => {
    if (!req.session || !req.session.admin) {
        return res.redirect('/admin/login.html');
    }
    next();
});

// Fallback for HTML pages
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
