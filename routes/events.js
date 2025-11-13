const express = require('express');
const router = express.Router();

// Add new event page - THIS MUST COME BEFORE THE ID ROUTE
router.get('/add', (req, res) => {
    res.render('events/addNewEvent', { 
        title: 'Add New Event - Avenue',
        page: 'addNewEvent'
    });
});

// Edit event page - THIS MUST COME BEFORE THE ID ROUTE
router.get('/edit/:id', (req, res) => {
    res.render('events/editEvent', { 
        title: 'Edit Event - Avenue',
        page: 'editEvent',
        id: req.params.id
    });
});

// Event details page - THIS MUST COME AFTER SPECIFIC ROUTES
router.get('/:id', (req, res) => {
    // Validate that the id is actually a number
    const id = parseInt(req.params.id);
    if (isNaN(id)) {
        // If it's not a number, it might be a special route like 'add' or 'edit'
        return res.status(404).render('error', { 
            title: 'Page Not Found',
            error: { status: 404 }
        });
    }
    
    res.render('events/eventDetails', { 
        title: 'Event Details - Avenue',
        page: 'eventDetails',
        id: req.params.id,
        now: new Date().toISOString()
    });
});

// Events listing page
router.get('/', (req, res) => {
    res.render('events/events', { 
        title: 'Events - Avenue',
        page: 'events'
    });
});

module.exports = router;