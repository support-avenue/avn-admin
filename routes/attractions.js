const express = require('express');
const router = express.Router();

// Add new attraction page - THIS MUST COME BEFORE THE ID ROUTE
router.get('/add', (req, res) => {
    res.render('attractions/addNewAttraction', { 
        title: 'Add New Attraction - Avenue',
        page: 'addNewAttraction'
    });
});

// Edit attraction page - THIS MUST COME BEFORE THE ID ROUTE
router.get('/edit/:id', (req, res) => {
    res.render('attractions/editAttraction', { 
        title: 'Edit Attraction - Avenue',
        page: 'editAttraction',
        id: req.params.id
    });
});

// Attraction details page - THIS MUST COME AFTER SPECIFIC ROUTES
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
    
    res.render('attractions/attractionDetails', { 
        title: 'Attraction Details - Avenue',
        page: 'attractionDetails',
        id: req.params.id
    });
});

// Attractions listing page
router.get('/', (req, res) => {
    res.render('attractions/attractions', { 
        title: 'Attractions - Avenue',
        page: 'attractions'
    });
});

module.exports = router;