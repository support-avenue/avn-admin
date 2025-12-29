$(document).ready(function() {
    // Notification dropdown toggle
    $('#notificationBtn').click(function(e) {
        e.stopPropagation();
        $('.profile-dropdown').removeClass('active');
        $('.ticket-dropdown').removeClass('active');
        $('.wishlist-dropdown').removeClass('active');
        $('#notificationDropdown').toggleClass('active');
    });
    
    // Profile dropdown toggle
    $('#profileBtn').click(function(e) {
        e.stopPropagation();
        $('.notification-dropdown').removeClass('active');
        $('.ticket-dropdown').removeClass('active');
        $('.wishlist-dropdown').removeClass('active');
        $('#profileDropdown').toggleClass('active');
    });
    
    // Ticket dropdown toggle
    $('#ticketBtn').click(function(e) {
        e.stopPropagation();
        $('.notification-dropdown').removeClass('active');
        $('.profile-dropdown').removeClass('active');
        $('.wishlist-dropdown').removeClass('active');
        $('#ticketDropdown').toggleClass('active');
    });
    
    // Wishlist dropdown toggle
    $('#wishlistBtn').click(function(e) {
        e.stopPropagation();
        $('.notification-dropdown').removeClass('active');
        $('.profile-dropdown').removeClass('active');
        $('.ticket-dropdown').removeClass('active');
        $('#wishlistDropdown').toggleClass('active');
    });
    
    // Close dropdowns when clicking outside
    $(document).click(function() {
        $('.notification-dropdown').removeClass('active');
        $('.profile-dropdown').removeClass('active');
        $('.ticket-dropdown').removeClass('active');
        $('.wishlist-dropdown').removeClass('active');
    });
    
    // Prevent dropdowns from closing when clicking inside
    $('.notification-dropdown, .profile-dropdown, .ticket-dropdown, .wishlist-dropdown').click(function(e) {
        e.stopPropagation();
    });
    
    // Mark all notifications as read
    $('.mark-all-read').click(function() {
        $('.notification-item').removeClass('unread');
        $('.notification-badge').text('0').fadeOut(200);
    });
    
    // Bottom navigation active state
    $('.nav-item').click(function(e) {
        e.preventDefault();
        const $this = $(this);
        
        $('.nav-item').removeClass('active');
        $this.addClass('active');
        
        // Navigate to the href after a short delay for visual feedback
        setTimeout(() => {
            window.location.href = $this.attr('href');
        }, 150);
    });
    
    // Initialize active state
    function initActiveState() {
        // This will be handled by server-side template variables
        // but we can add client-side logic if needed
    }
    
    initActiveState();
    
    // Smooth scrolling for anchor links
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 500);
        }
    });
    
    // Close dropdowns on escape key
    $(document).keydown(function(e) {
        if (e.key === 'Escape') {
            $('.notification-dropdown').removeClass('active');
            $('.profile-dropdown').removeClass('active');
            $('.ticket-dropdown').removeClass('active');
            $('.wishlist-dropdown').removeClass('active');
        }
    });
    
    // Add hover effects to nav items
    $('.nav-item').hover(
        function() {
            if (!$(this).hasClass('active')) {
                $(this).css({
                    'background': 'rgba(40, 59, 137, 0.05)',
                    'transform': 'translateY(-2px)'
                });
                $(this).find('.nav-icon').css({
                    'background': 'rgba(40, 59, 137, 0.1)',
                    'transform': 'scale(1.05)'
                });
            }
        },
        function() {
            if (!$(this).hasClass('active')) {
                $(this).css({
                    'background': 'transparent',
                    'transform': 'translateY(0)'
                });
                $(this).find('.nav-icon').css({
                    'background': 'transparent',
                    'transform': 'scale(1)'
                });
            }
        }
    );
    
    // Add ripple effect to buttons
    $('.nav-icon-btn, .btn-text, .btn-link, .menu-item').on('click', function(e) {
        const ripple = $('<span class="ripple"></span>');
        const offset = $(this).offset();
        const x = e.pageX - offset.left;
        const y = e.pageY - offset.top;
        
        ripple.css({
            top: y,
            left: x
        });
        
        $(this).append(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
    
    // Initialize location functionality
    initLocation();
    
    // Initialize ticket and wishlist counts
    initCounts();
    
    // Render ticket dropdown content
    renderTicketDropdown();
    
    // Render wishlist dropdown content
    renderWishlistDropdown();
    
    // Setup scroll behavior for navigation
    setupScrollBehavior();
});

// =====================================================
// IMPROVED LOCATION FUNCTIONALITY
// =====================================================

// Function to initialize location with IMPROVED accuracy
function initLocation() {
    console.log('[DEBUG] Initializing location detection...');
    
    // Show loading state
    updateLocationDisplay('Detecting...', getCurrentDate());
    
    // First, try IP-based location (faster and more reliable for city)
    getLocationByIP();
}

// Function to get location using IP address (PRIMARY method)
function getLocationByIP() {
    console.log('[DEBUG] Getting location from IP...');
    
    // Using ipapi.co (free, no API key needed)
    fetch('https://ipapi.co/json/')
        .then(response => response.json())
        .then(data => {
            console.log('[DEBUG] IP location data:', data);
            const city = data.city || data.region || 'Windhoek';
            console.log('[DEBUG] City from IP:', city);
            updateLocationDisplay(city, getCurrentDate());
        })
        .catch(error => {
            console.warn('[DEBUG] IP location failed, trying GPS...');
            // Fallback to GPS if IP fails
            getLocationByGPS();
        });
}

// Function to get location using GPS (FALLBACK method)
function getLocationByGPS() {
    console.log('[DEBUG] Trying GPS location...');
    
    // Check if geolocation is supported
    if (!navigator.geolocation) {
        console.warn('[DEBUG] Geolocation not supported, using default');
        updateLocationDisplay('Windhoek', getCurrentDate());
        return;
    }
    
    // Try to get user's location with HIGH ACCURACY
    navigator.geolocation.getCurrentPosition(
        function(position) {
            console.log('[DEBUG] GPS successful:', position.coords);
            console.log('[DEBUG] Accuracy:', position.coords.accuracy, 'meters');
            const lat = position.coords.latitude;
            const lon = position.coords.longitude;
            
            // Use reverse geocoding to get city name
            reverseGeocode(lat, lon);
        },
        function(error) {
            console.warn('[DEBUG] GPS error:', error.message);
            // Final fallback to default
            updateLocationDisplay('Windhoek', getCurrentDate());
        },
        {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 600000 // Cache for 10 minutes
        }
    );
}

// Function to reverse geocode coordinates to city name
function reverseGeocode(lat, lon) {
    console.log('[DEBUG] Reverse geocoding:', lat, lon);
    
    // Using Nominatim with city-level zoom
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`;
    
    fetch(url, {
        headers: {
            'User-Agent': 'AVN-Tourism-Platform/1.0'
        }
    })
        .then(response => response.json())
        .then(data => {
            console.log('[DEBUG] Reverse geocoding result:', data);
            
            // Extract city name from address
            const address = data.address || {};
            const city = address.city || 
                        address.town || 
                        address.municipality ||
                        address.village || 
                        address.county || 
                        address.state || 
                        'Windhoek';
            
            console.log('[DEBUG] City from GPS:', city);
            updateLocationDisplay(city, getCurrentDate());
        })
        .catch(error => {
            console.warn('[DEBUG] Reverse geocoding failed:', error);
            updateLocationDisplay('Windhoek', getCurrentDate());
        });
}

// Function to get current date in short format
function getCurrentDate() {
    const now = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${months[now.getMonth()]} ${now.getDate()}`;
}

// Function to update location display
function updateLocationDisplay(city, date) {
    console.log('[DEBUG] Updating location display:', city, date);
    
    $('.location-text').fadeOut(200, function() {
        $(this).text(city).fadeIn(200);
    });
    
    $('.date-text').fadeOut(200, function() {
        $(this).text(date).fadeIn(200);
    });
}

// Add click handler to location badge for manual location change
$(document).ready(function() {
    $('#locationBadge').click(function() {
        console.log('[DEBUG] Location badge clicked - refreshing location');
        initLocation();
    });
    
    // Add hover effect
    $('#locationBadge').hover(
        function() {
            $(this).css({
                'cursor': 'pointer',
                'transform': 'scale(1.05)',
                'opacity': '0.8'
            });
        },
        function() {
            $(this).css({
                'transform': 'scale(1)',
                'opacity': '1'
            });
        }
    );
});

// =====================================================
// EXISTING FUNCTIONS
// =====================================================

// Function to initialize counts
function initCounts() {
    // Fetch counts from profile data
    fetch('/api/profile/counts')
        .then(response => response.json())
        .then(data => {
            updateTicketCount(data.ticketsCount);
            updateWishlistCount(data.wishlistCount);
        })
        .catch(error => {
            // Fallback to default values if API fails
            updateTicketCount(3);
            updateWishlistCount(5);
        });
}

// Function to update ticket count
function updateTicketCount(count) {
    const $ticketBadge = $('#ticketCount');
    $ticketBadge.text(count);
    if (count > 0) {
        $ticketBadge.show();
    } else {
        $ticketBadge.hide();
    }
}

// Function to update wishlist count
function updateWishlistCount(count) {
    const $wishlistBadge = $('#wishlistCount');
    $wishlistBadge.text(count);
    if (count > 0) {
        $wishlistBadge.show();
    } else {
        $wishlistBadge.hide();
    }
}

// Function to render ticket dropdown content
function renderTicketDropdown() {
    const tickets = [
        {
            id: 1,
            title: 'Summer Music Festival',
            date: '2023-12-20',
            time: '18:00',
            venue: 'Windhoek Showgrounds',
            tickets: 2,
            price: 'NAD 350'
        },
        {
            id: 2,
            title: 'Tech Conference 2024',
            date: '2024-01-20',
            time: '09:00',
            venue: 'NUST Conference Center',
            tickets: 1,
            price: 'NAD 850'
        }
    ];
    
    const ticketList = $('#ticketList');
    if (!ticketList.length) return;
    
    if (tickets.length === 0) {
        ticketList.html('<div class="empty-state">No active tickets</div>');
        return;
    }
    
    ticketList.html(tickets.map(ticket => `
        <div class="ticket-item">
            <div class="ticket-header">
                <h4 class="ticket-title">${ticket.title}</h4>
                <span class="ticket-date">${formatDate(ticket.date)} at ${ticket.time}</span>
            </div>
            <div class="ticket-meta">
                <div class="ticket-venue">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                        <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                    <span>${ticket.venue}</span>
                </div>
                <div class="ticket-price">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                    </svg>
                    <span>${ticket.price}</span>
                </div>
            </div>
            <div class="ticket-actions">
                <button class="btn-secondary btn-sm" onclick="viewTicket(${ticket.id})">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                        <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                    View
                </button>
                <button class="btn-primary btn-sm" onclick="downloadTicket(${ticket.id})">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    Download
                </button>
            </div>
        </div>
    `).join(''));
}

// Function to render wishlist dropdown content
function renderWishlistDropdown() {
    const wishlistItems = [
        {
            id: 1,
            title: 'Hot Air Balloon Safari',
            image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
            rating: 4.9,
            reviewCount: 156,
            price: 'NAD 2,500',
            location: 'Sossusvlei',
            duration: '2 hours'
        },
        {
            id: 2,
            title: 'Etosha National Park',
            image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
            rating: 4.8,
            reviewCount: 298,
            price: 'NAD 1,500',
            location: 'Etosha',
            bestTime: 'May - October'
        }
    ];
    
    const wishlistList = $('#wishlistList');
    if (!wishlistList.length) return;
    
    if (wishlistItems.length === 0) {
        wishlistList.html('<div class="empty-state">Your wishlist is empty</div>');
        return;
    }
    
    wishlistList.html(wishlistItems.map(item => `
        <div class="wishlist-item">
            <div class="wishlist-image-container">
                <img src="${item.image}" alt="${item.title}" class="wishlist-image">
            </div>
            <div class="wishlist-content">
                <h4 class="wishlist-title">${item.title}</h4>
                <div class="wishlist-meta">
                    <div class="wishlist-rating">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <span>${item.rating} (${item.reviewCount} reviews)</span>
                    </div>
                    <div class="wishlist-location">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                            <circle cx="12" cy="10" r="3"></circle>
                        </svg>
                        <span>${item.location}</span>
                    </div>
                </div>
                <div class="wishlist-details">
                    <div class="wishlist-duration">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>${item.duration || item.bestTime}</span>
                    </div>
                    <div class="wishlist-price">${item.price}</div>
                </div>
                <div class="wishlist-actions">
                    <button class="btn-primary btn-sm" onclick="bookFromWishlist(${item.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"></path>
                        </svg>
                        Book Now
                    </button>
                    <button class="btn-secondary btn-sm" onclick="removeFromWishlist(${item.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                        Remove
                    </button>
                </div>
            </div>
        </div>
    `).join(''));
}

// =====================================================
// IMPROVED SCROLL BEHAVIOR
// =====================================================

function setupScrollBehavior() {
    let lastScrollTop = 0;
    const topNav = document.querySelector('.top-nav');
    const bottomNav = document.querySelector('.bottom-nav');
    const scrollThreshold = 100;
    let ticking = false;
    
    if (!topNav) return;
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(function() {
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                
                // Hide/show top navigation
                if (scrollTop > scrollThreshold) {
                    if (scrollTop > lastScrollTop) {
                        // Scrolling down - hide nav
                        topNav.style.transform = 'translateY(-100%)';
                    } else {
                        // Scrolling up - show nav
                        topNav.style.transform = 'translateY(0)';
                    }
                } else {
                    // At top of page - always show
                    topNav.style.transform = 'translateY(0)';
                }
                
                // Hide/show bottom navigation if it exists
                if (bottomNav) {
                    if (scrollTop > scrollThreshold) {
                        if (scrollTop > lastScrollTop) {
                            // Scrolling down - hide nav
                            bottomNav.style.transform = 'translateY(100%)';
                        } else {
                            // Scrolling up - show nav
                            bottomNav.style.transform = 'translateY(0)';
                        }
                    } else {
                        // At top of page - always show
                        bottomNav.style.transform = 'translateY(0)';
                    }
                }
                
                lastScrollTop = scrollTop;
                ticking = false;
            });
            
            ticking = true;
        }
    });
    
    console.log('[DEBUG] Scroll behavior initialized');
}

// View ticket function
function viewTicket(ticketId) {
    $('.ticket-dropdown').removeClass('active');
    window.location.href = `/tickets/${ticketId}`;
}

// Download ticket function
function downloadTicket(ticketId) {
    $('.ticket-dropdown').removeClass('active');
    alert(`Downloading ticket #${ticketId}...`);
}

// Book from wishlist function
function bookFromWishlist(itemId) {
    $('.wishlist-dropdown').removeClass('active');
    window.location.href = `/items/${itemId}/book`;
}

// Remove from wishlist function
function removeFromWishlist(itemId) {
    alert(`Item removed from wishlist`);
    renderWishlistDropdown();
}

// Helper function to format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

console.log('[DEBUG] Navigation script loaded');