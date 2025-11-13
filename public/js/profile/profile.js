// Sample user data
const userData = {
    id: 1,
    firstName: 'John',
    lastName: 'Explorer',
    email: 'john@example.com',
    dateOfBirth: '1990-05-15',
    nationality: 'Namibian',
    contactNumber: '+264 81 123 4567',
    bio: 'Adventure seeker and travel enthusiast exploring the world one experience at a time.',
    profilePicture: null,
    settings: {
        notifications: true,
        privacy: 'public',
        language: 'en',
        theme: 'light'
    }
};

// Sample bookings data
const bookingsData = [
    {
        id: 1,
        type: 'event',
        title: 'Summer Music Festival',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
        date: '2023-12-20',
        time: '18:00',
        status: 'confirmed',
        price: 'NAD 350',
        guests: 2
    },
    {
        id: 2,
        type: 'activity',
        title: 'Desert Safari Adventure',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
        date: '2024-01-15',
        time: '09:00',
        status: 'pending',
        price: 'NAD 1200',
        guests: 1
    },
    {
        id: 3,
        type: 'attraction',
        title: 'Sossusvlei Dunes',
        image: 'https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
        date: '2024-02-10',
        time: '06:00',
        status: 'completed',
        price: 'NAD 800',
        guests: 3
    },
    {
        id: 4,
        type: 'event',
        title: 'Tech Conference 2024',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
        date: '2024-01-20',
        time: '09:00',
        status: 'cancelled',
        price: 'NAD 850',
        guests: 1
    }
];

// Sample wishlist data
const wishlistData = [
    {
        id: 1,
        type: 'activity',
        title: 'Kayaking Experience',
        image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
        rating: 4.5,
        reviewCount: 92,
        price: 'NAD 450'
    },
    {
        id: 2,
        type: 'attraction',
        title: 'Etosha National Park',
        image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
        rating: 4.8,
        reviewCount: 298,
        price: 'NAD 1500'
    },
    {
        id: 3,
        type: 'event',
        title: 'Food & Wine Expo',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80',
        rating: 4.9,
        reviewCount: 203,
        price: 'NAD 200'
    }
];

// Sample recent activity data
const recentActivityData = [
    {
        id: 1,
        type: 'booking',
        title: 'Booked Summer Music Festival',
        description: 'Your booking for 2 tickets has been confirmed',
        time: '2 hours ago'
    },
    {
        id: 2,
        type: 'review',
        title: 'Reviewed Desert Safari Adventure',
        description: 'You gave 5 stars to your recent activity',
        time: '1 day ago'
    },
    {
        id: 3,
        type: 'wishlist',
        title: 'Added Kayaking Experience to wishlist',
        description: 'You saved this activity for later',
        time: '2 days ago'
    }
];

// DOM Elements
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
const editProfileBtn = document.getElementById('edit-profile-btn');
const logoutBtn = document.getElementById('logout-btn');
const bookingStatusFilter = document.getElementById('booking-status-filter');

// Initialize profile page
function initProfilePage() {
    console.log('[DEBUG] initProfilePage called');
    // Set up tab navigation
    tabBtns.forEach((btn, idx) => {
        console.log(`[DEBUG] tabBtn[${idx}]`, btn);
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            console.log(`[DEBUG] Tab button clicked: ${tabId}`);
            switchTab(tabId);
        });
    });
    // Set up edit profile button
    if (editProfileBtn) {
        console.log('[DEBUG] editProfileBtn found');
        editProfileBtn.addEventListener('click', () => {
            console.log('[DEBUG] Edit Profile button clicked');
            switchTab('edit-profile');
        });
    } else {
        console.warn('[DEBUG] editProfileBtn NOT found');
    }
    // Set up logout button
    if (logoutBtn) {
        console.log('[DEBUG] logoutBtn found');
        logoutBtn.addEventListener('click', () => {
            console.log('[DEBUG] Logout button clicked');
            alert('You have been logged out');
            window.location.href = '/login';
        });
    } else {
        console.warn('[DEBUG] logoutBtn NOT found');
    }
    // Set up booking status filter
    if (bookingStatusFilter) {
        console.log('[DEBUG] bookingStatusFilter found');
        bookingStatusFilter.addEventListener('change', filterBookings);
    } else {
        console.warn('[DEBUG] bookingStatusFilter NOT found');
    }
    // Render initial content
    renderProfileOverview();
    renderBookings(bookingsData);
    renderWishlist(wishlistData);
    renderSettings();
    renderEditProfile();
    renderRecentActivity();
    // Set up form submissions
    setupFormSubmissions();
    console.log('[DEBUG] initProfilePage finished');
}

// Switch between tabs
function switchTab(tabId) {
    // Update tab buttons
    tabBtns.forEach(btn => {
        if (btn.getAttribute('data-tab') === tabId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    // Update tab content
    tabContents.forEach(content => {
        if (content.id === `${tabId}-tab`) {
            content.classList.add('active');
            content.style.display = 'block';
        } else {
            content.classList.remove('active');
            content.style.display = 'none';
        }
    });
}

// Render profile overview
function renderProfileOverview() {
    // Update profile info
    document.getElementById('profile-name').textContent = `${userData.firstName} ${userData.lastName}`;
    document.getElementById('profile-email').textContent = userData.email;
    
    // Update stats
    document.getElementById('bookings-count').textContent = bookingsData.length;
    document.getElementById('wishlist-count').textContent = wishlistData.length;
    document.getElementById('reviews-count').textContent = 5; // Sample data
}

// Render bookings
function renderBookings(bookings) {
    const bookingsList = document.getElementById('bookings-list');
    
    if (bookings.length === 0) {
        bookingsList.innerHTML = '<p class="no-results">No bookings found</p>';
        return;
    }
    
    bookingsList.innerHTML = bookings.map(booking => `
        <div class="booking-card">
            <div class="booking-image-container">
                <img src="${booking.image}" alt="${booking.title}" class="booking-image">
                <div class="booking-badge ${booking.type}">${booking.type.charAt(0).toUpperCase() + booking.type.slice(1)}</div>
            </div>
            <div class="booking-content">
                <h4 class="booking-title">${booking.title}</h4>
                <div class="booking-meta">
                    <div class="profile-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>${booking.date} at ${booking.time}</span>
                    </div>
                    <div class="profile-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                        </svg>
                        <span>${booking.guests} ${booking.guests === 1 ? 'person' : 'people'}</span>
                    </div>
                </div>
                <div class="booking-footer">
                    <div class="booking-status ${booking.status}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</div>
                    <div class="booking-actions">
                        <button class="btn-icon" title="View Details">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="3"></circle>
                                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                            </svg>
                        </button>
                        <button class="btn-icon" title="Cancel Booking">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M18 6L6 18"></path>
                                <path d="M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Filter bookings by status
function filterBookings() {
    const status = bookingStatusFilter.value;
    
    if (status === 'all') {
        renderBookings(bookingsData);
    } else {
        const filteredBookings = bookingsData.filter(booking => booking.status === status);
        renderBookings(filteredBookings);
    }
}

// Render wishlist
function renderWishlist(wishlist) {
    const wishlistList = document.getElementById('wishlist-list');
    
    if (wishlist.length === 0) {
        wishlistList.innerHTML = '<p class="no-results">Your wishlist is empty</p>';
        return;
    }
    
    wishlistList.innerHTML = wishlist.map(item => `
        <div class="wishlist-item">
            <div class="wishlist-image-container">
                <img src="${item.image}" alt="${item.title}" class="wishlist-image">
                <div class="wishlist-badge ${item.type}">${item.type.charAt(0).toUpperCase() + item.type.slice(1)}</div>
            </div>
            <div class="wishlist-content">
                <h4 class="wishlist-title">${item.title}</h4>
                <div class="wishlist-meta">
                    <div class="profile-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <span>${item.rating} (${item.reviewCount} reviews)</span>
                    </div>
                </div>
                <div class="wishlist-footer">
                    <div class="price">${item.price}</div>
                    <div class="wishlist-actions">
                        <button class="btn-icon" title="Book Now">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                        </button>
                        <button class="btn-icon" title="Remove from Wishlist">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M19 7l-.867 12.142A2 2 0 0 1 16.138 21H7.862a2 2 0 0 1-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v3M4 7h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `).join('');
}

// Render settings
function renderSettings() {
    const settingsForm = document.getElementById('settings-form');
    
    if (!settingsForm) return;
    
    // Set form values
    document.getElementById('notifications').checked = userData.settings.notifications;
    document.getElementById('privacy').value = userData.settings.privacy;
    document.getElementById('language').value = userData.settings.language;
    document.getElementById('theme').value = userData.settings.theme;
}

// Render edit profile
function renderEditProfile() {
    const editForm = document.getElementById('edit-profile-form');
    
    if (!editForm) return;
    
    // Set form values
    document.getElementById('first-name').value = userData.firstName;
    document.getElementById('last-name').value = userData.lastName;
    document.getElementById('email').value = userData.email;
    document.getElementById('bio').value = userData.bio;
    document.getElementById('date-of-birth').value = userData.dateOfBirth;
    document.getElementById('nationality').value = userData.nationality;
    document.getElementById('contact-number').value = userData.contactNumber;
}

// Render recent activity
function renderRecentActivity() {
    const activityList = document.getElementById('recent-activity');
    
    if (!activityList) return;
    
    activityList.innerHTML = recentActivityData.map(activity => `
        <div class="activity-item">
            <div class="activity-icon">
                ${activity.type === 'booking' ? 
                    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>' :
                activity.type === 'review' ? 
                    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>' :
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path></svg>'
                }
            </div>
            <div class="activity-content">
                <h4 class="profile-activity-title">${activity.title}</h4>
                <p class="activity-description">${activity.description}</p>
                <p class="activity-time">${activity.time}</p>
            </div>
        </div>
    `).join('');
}

// Set up form submissions
function setupFormSubmissions() {
    // Settings form
    const settingsForm = document.getElementById('settings-form');
    if (settingsForm) {
        settingsForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveSettings();
        });
    }
    
    // Edit profile form
    const editProfileForm = document.getElementById('edit-profile-form');
    if (editProfileForm) {
        editProfileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            updateProfile();
        });
    }
    
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // Signup form
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSignup();
        });
    }
    
    // Forgot password form
    const forgotPasswordForm = document.getElementById('forgot-password-form');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleForgotPassword();
        });
    }
}

// Save settings
function saveSettings() {
    const notifications = document.getElementById('notifications').checked;
    const privacy = document.getElementById('privacy').value;
    const language = document.getElementById('language').value;
    const theme = document.getElementById('theme').value;
    
    // Update user data
    userData.settings = {
        notifications,
        privacy,
        language,
        theme
    };
    
    // Show success message
    alert('Settings saved successfully!');
}

// Update profile
function updateProfile() {
    const firstName = document.getElementById('first-name').value;
    const lastName = document.getElementById('last-name').value;
    const bio = document.getElementById('bio').value;
    const dateOfBirth = document.getElementById('date-of-birth').value;
    const nationality = document.getElementById('nationality').value;
    const contactNumber = document.getElementById('contact-number').value;
    
    // Update user data
    userData.firstName = firstName;
    userData.lastName = lastName;
    userData.bio = bio;
    userData.dateOfBirth = dateOfBirth;
    userData.nationality = nationality;
    userData.contactNumber = contactNumber;
    
    // Update profile overview
    renderProfileOverview();
    
    // Show success message
    alert('Profile updated successfully!');
    
    // Switch back to overview tab
    switchTab('overview');
}

// Handle login
function handleLogin() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        // Redirect to profile page
        window.location.href = '/profile';
    } else {
        alert('Please enter both email and password');
    }
}

// Handle signup
function handleSignup() {
    const firstName = document.getElementById('signup-first-name').value;
    const lastName = document.getElementById('signup-last-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;
    
    // Simple validation
    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }
    
    if (firstName && lastName && email && password) {
        // In a real app, this would make an API call to create the user
        alert('Account created successfully! Please check your email to verify your account.');
        window.location.href = '/login';
    } else {
        alert('Please fill in all required fields');
    }
}

// Handle forgot password
function handleForgotPassword() {
    const email = document.getElementById('reset-email').value;
    
    if (email) {
        // In a real app, this would make an API call to send reset email
        alert('Password reset instructions have been sent to your email address.');
        window.location.href = '/login';
    } else {
        alert('Please enter your email address');
    }
}

// Initialize when DOM is loaded
// Remove DOMContentLoaded listener, rely on script-imports.js to call initProfilePage
// document.addEventListener('DOMContentLoaded', initProfilePage);