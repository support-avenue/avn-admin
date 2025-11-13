const express = require('express');
const router = express.Router();

// Default: show login page (this is now the landing page)
router.get('/', (req, res) => {
    res.render('profile/signin', {
        title: 'Sign In - Avenue',
        page: 'signin'
    });
});

// Profile view (after login)
router.get('/view', (req, res) => {
    res.render('profile/profile', {
        title: 'Profile - Avenue',
        page: 'profile'
    });
});

// User Management page
router.get('/user-management', (req, res) => {
    res.render('profile/user-management', {
        title: 'User Management - Avenue',
        page: 'user-management'
    });
});

// Redirect /signup to /profile/signup
router.get('/signup', (req, res) => {
    res.render('profile/signup', {
        title: 'Sign Up - Avenue',
        page: 'signup'
    });
});

// Redirect /forgot-password to /profile/forgot
router.get('/forgot-password', (req, res) => {
    res.render('profile/forgot', {
        title: 'Forgot Password - Avenue',
        page: 'forgot'
    });
});

// Email verification success page
router.get('/email-verification-success', (req, res) => {
    res.render('profile/emailVerificationSuccessfull', {
        title: 'Email Verified - Avenue',
        page: 'emailVerificationSuccess'
    });
});

module.exports = router;