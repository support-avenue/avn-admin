const express = require('express');
const router = express.Router();

// Home route - now redirects to profile page
router.get('/', (req, res) => {
    res.redirect('/profile');
});

module.exports = router;