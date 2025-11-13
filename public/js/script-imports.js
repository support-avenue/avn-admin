// Script imports and navigation management
$(document).ready(function() {
    // Load navigation functionality first
    $.getScript('/js/common/navigation.js').done(function() {
        console.log('Navigation script loaded');
    });
    
    // Set active navigation item based on current page
    const currentPath = window.location.pathname;
    const navItems = $('.bottom-nav-item');
    
    navItems.removeClass('active');
    
    if (currentPath === '/') {
        $('[data-page="home"]').addClass('active');
    } else if (currentPath.startsWith('/events')) {
        $('[data-page="events"]').addClass('active');
    } else if (currentPath.startsWith('/activities')) {
        $('[data-page="activities"]').addClass('active');
    } else if (currentPath.startsWith('/attractions')) {
        $('[data-page="attractions"]').addClass('active');
    } else if (currentPath.startsWith('/profile')) {
        if (currentPath.includes('/user-management')) {
            $('[data-page="user-management"]').addClass('active');
        } else {
            $('[data-page="profile"]').addClass('active');
        }
    }
    
    // Load page-specific scripts
    loadPageScripts();
});

// Load page-specific scripts based on current path
function loadPageScripts() {
    const currentPath = window.location.pathname;
    
    if (currentPath === '/' || currentPath.includes('home')) {
        loadHomeScripts();
    } else if (currentPath.startsWith('/activities')) {
        if (currentPath.includes('/add')) {
            loadAddActivityScripts();
        } else if (currentPath.includes('/edit')) {
            loadEditActivityScripts();
        } else if (currentPath.match(/\/activities\/\d+/)) {
            // Match pattern like /activities/123
            loadActivityDetailsScripts();
        } else {
            loadActivitiesScripts();
        }
    } else if (currentPath.startsWith('/events')) {
        if (currentPath.includes('/add')) {
            loadAddEventScripts();
        } else if (currentPath.includes('/edit')) {
            loadEditEventScripts();
        } else if (currentPath.match(/\/events\/\d+/)) {
            // Match pattern like /events/123
            loadEventDetailsScripts();
        } else {
            loadEventsScripts();
        }
    } else if (currentPath.startsWith('/attractions')) {
        if (currentPath.includes('/add')) {
            loadAddAttractionScripts();
        } else if (currentPath.includes('/edit')) {
            loadEditAttractionScripts();
        } else if (currentPath.match(/\/attractions\/\d+/)) {
            // Match pattern like /attractions/123
            loadAttractionDetailsScripts();
        } else {
            loadAttractionsScripts();
        }
    } else if (currentPath.startsWith('/profile')) {
        if (currentPath.includes('/user-management')) {
            loadUserManagementScripts();
        } else {
            loadProfileScripts();
        }
    }
}

// Load home page scripts
function loadHomeScripts() {
    $.getScript('/js/home/home.js').done(function() {
        console.log('Home script loaded');
        if (typeof populateCards === 'function') {
            populateCards();
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load home script:', exception);
    });
}

// Load activities page scripts
function loadActivitiesScripts() {
    $.getScript('/js/activities/activity.js').done(function() {
        console.log('Activities script loaded');
        if (document.getElementById('activities-list') && typeof initActivitiesPage === 'function') {
            initActivitiesPage();
        } else {
            console.log('[DEBUG] Activities view not detected, skipping initActivitiesPage');
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load activities script:', exception);
    });
}

// Load activity details page scripts
function loadActivityDetailsScripts() {
    $.getScript('/js/activities/activityDetails.js').done(function() {
        console.log('Activity details script loaded');
        if (document.getElementById('gallery-grid') && typeof initActivityDetails === 'function') {
            console.log('[DEBUG] Initializing activity details page after script load');
            initActivityDetails();
        } else {
            console.log('[DEBUG] Activity details view not detected, skipping initActivityDetails');
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load activity details script:', exception);
    });
}

// Load add activity page scripts
function loadAddActivityScripts() {
    $.getScript('/js/activities/addNewActivity.js').done(function() {
        console.log('Add activity script loaded');
        // The script auto-initializes on DOM ready
        console.log('[DEBUG] Add activity form initialized');
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load add activity script:', exception);
    });
}

// Load edit activity page scripts
function loadEditActivityScripts() {
    $.getScript('/js/activities/editActivity.js').done(function() {
        console.log('Edit activity script loaded');
        if (typeof initializeEditActivity === 'function') {
            initializeEditActivity();
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load edit activity script:', exception);
    });
}

// Load events page scripts
function loadEventsScripts() {
    $.getScript('/js/events/events.js').done(function() {
        console.log('Events script loaded');
        if (typeof initializeEventsPage === 'function') {
            initializeEventsPage();
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load events script:', exception);
    });
}

// Load event details page scripts
function loadEventDetailsScripts() {
    $.getScript('/js/events/eventDetails.js').done(function() {
        console.log('Event details script loaded');
        if (document.getElementById('gallery-grid') && typeof initEventDetails === 'function') {
            console.log('[DEBUG] Initializing event details page after script load');
            initEventDetails();
        } else {
            console.log('[DEBUG] Event details view not detected, skipping initEventDetails');
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load event details script:', exception);
    });
}

// Load add event page scripts
function loadAddEventScripts() {
    $.getScript('/js/events/addNewEvent.js').done(function() {
        console.log('Add event script loaded');
        // The script auto-initializes on DOM ready
        console.log('[DEBUG] Add event form initialized');
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load add event script:', exception);
    });
}

// Load edit event page scripts
function loadEditEventScripts() {
    $.getScript('/js/events/editEvent.js').done(function() {
        console.log('Edit event script loaded');
        if (typeof initializeEditEvent === 'function') {
            initializeEditEvent();
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load edit event script:', exception);
    });
}

// Load attractions page scripts
function loadAttractionsScripts() {
    $.getScript('/js/attractions/attractions.js').done(function() {
        console.log('Attractions script loaded');
        if (typeof initAttractionsPage === 'function') {
            initAttractionsPage();
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load attractions script:', exception);
    });
}

// Load attraction details page scripts
function loadAttractionDetailsScripts() {
    $.getScript('/js/attractions/attractionsDetails.js').done(function() {
        console.log('Attraction details script loaded');
        if (document.getElementById('gallery-grid') && typeof initAttractionDetails === 'function') {
            console.log('[DEBUG] Initializing attraction details page after script load');
            initAttractionDetails();
        } else {
            console.log('[DEBUG] Attraction details view not detected, skipping initAttractionDetails');
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load attraction details script:', exception);
    });
}

// Load add attraction page scripts
function loadAddAttractionScripts() {
    $.getScript('/js/attractions/addNewAttraction.js').done(function() {
        console.log('Add attraction script loaded');
        // The script auto-initializes on DOM ready
        console.log('[DEBUG] Add attraction form initialized');
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load add attraction script:', exception);
    });
}

// Load edit attraction page scripts
function loadEditAttractionScripts() {
    $.getScript('/js/attractions/editAttraction.js').done(function() {
        console.log('Edit attraction script loaded');
        if (typeof initializeEditAttraction === 'function') {
            initializeEditAttraction();
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load edit attraction script:', exception);
    });
}

// Load profile page scripts
function loadProfileScripts() {
    $.getScript('/js/profile/profile.js').done(function() {
        console.log('Profile script loaded');
        if (document.getElementById('profile-name') && typeof initProfilePage === 'function') {
            console.log('[DEBUG] Initializing profile page after script load');
            initProfilePage();
        } else {
            console.log('[DEBUG] Profile view not detected, skipping initProfilePage');
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load profile script:', exception);
    });
}

// Load user management page scripts
function loadUserManagementScripts() {
    $.getScript('/js/profile/userManagement.js').done(function() {
        console.log('User Management script loaded');
        if (document.getElementById('user-management-grid') && typeof initUserManagementPage === 'function') {
            console.log('[DEBUG] Initializing user management page after script load');
            initUserManagementPage();
        } else {
            console.log('[DEBUG] User management view not detected, skipping initUserManagementPage');
        }
    }).fail(function(jqxhr, settings, exception) {
        console.error('Failed to load user management script:', exception);
    });
}