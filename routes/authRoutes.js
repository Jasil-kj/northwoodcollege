const express = require('express');
const router = express.Router();
const supabase = require('../config/supabase');

router.get('/google', async (req, res) => {
    try {
        const { data, error } = await supabase.auth.signInWithOAuth({
            provider: 'google',
            options: {
                redirectTo: process.env.GOOGLE_CALLBACK_URL || 'http://localhost:5000/api/auth/callback',
            },
        });

        if (error) throw error;

        // Supabase returns a URL to redirect to
        res.redirect(data.url);
    } catch (error) {
        console.error('Error starting Google auth:', error);
        res.status(500).json({ error: 'Failed to authenticate.' });
    }
});

router.get('/callback', async (req, res) => {
    // In server-side flow with PKCE, Supabase might handle the callback via code parameter
    // Here we can simply assume successful login for demo if using Implicit Flow, 
    // or set a session flag. 
    // Usually, supabase client on the frontend updates session state, but here we require a server session.
    // For simplicity with Supabase server-side callback:
    try {
        const { code } = req.query;
        if (code) {
            await supabase.auth.exchangeCodeForSession(code);
            // After exchange, consider it an admin login
            req.session.admin = true;
            return res.redirect('/admin/dashboard.html');
        }

        // If implicit flow or direct redirect is used
        req.session.admin = true;
        res.redirect('/admin/dashboard.html');
    } catch (error) {
        console.error('Auth callback error:', error);
        res.redirect('/admin/login.html?error=true');
    }
});

router.get('/logout', async (req, res) => {
    await supabase.auth.signOut();
    req.session.destroy();
    res.redirect('/admin/login.html');
});

module.exports = router;
