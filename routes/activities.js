const express = require('express');
const router = express.Router();

// Add new activity page - THIS MUST COME BEFORE THE ID ROUTE
router.get('/add', (req, res) => {
    res.render('activities/addNewActivity', { 
        title: 'Add New Activity - Avenue',
        page: 'addNewActivity'
    });
});

// Edit activity page - THIS MUST COME BEFORE THE ID ROUTE
router.get('/edit/:id', (req, res) => {
    res.render('activities/editActivity', { 
        title: 'Edit Activity - Avenue',
        page: 'editActivity',
        id: req.params.id
    });
});

// Activity details page - THIS MUST COME AFTER SPECIFIC ROUTES
router.get('/:id', (req, res) => {
    // Validate that the id is actually a number
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        // If it's not a number, it might be a special route like 'add' or 'edit'
        // Return 404 or redirect to appropriate page
        return res.status(404).render('error', { 
            title: 'Page Not Found',
            error: { status: 404 }
        });
    }
    
    res.render('activities/activityDetails', { 
        title: 'Activity Details - Avenue',
        page: 'activityDetails',
        id: req.params.id
    });
});

// Activities listing page
router.get('/', (req, res) => {
    res.render('activities/activities', { 
        title: 'Activities - Avenue',
        page: 'activities'
    });
});

// Redirect /activityDetails/:id to /activities/:id
router.get('/activityDetails/:id', (req, res) => {
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        return res.status(404).render('error', { 
            title: 'Page Not Found',
            error: { status: 404 }
        });
    }
    res.redirect(301, `/activities/${req.params.id}`);
});

module.exports = router;