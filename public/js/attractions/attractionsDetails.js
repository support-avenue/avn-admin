// Sample attraction data based on database schema
const attractionData = {
    id: 1,
    companyId: 1,
    categoryId: 1,
    title: "Sossusvlei Dunes",
    logoUrl: null,
    description: "Experience the breathtaking beauty of the highest sand dunes in the world at Sossusvlei. These towering red-orange dunes, some reaching over 300 meters high, create a mesmerizing landscape that changes color throughout the day. The contrast between the bright white clay pan and the deep red dunes creates one of the most photographed landscapes in Africa. Climb to the top of Big Daddy or Dune 45 for panoramic views that will leave you speechless.",
    locationId: 1,
    transportation: "Drive approximately 65km from Sesriem entrance on well-maintained gravel roads. Allow 1.5 hours from Sesriem. Several tour operators offer sunrise and sunset tours from Windhoek and Swakopmund.",
    bestTimesToVisit: "Sunrise (5:00 AM), Early Morning (7:00-10:00 AM)",
    pricing: "Entry fee: NAD 150 per adult, NAD 75 per child",
    theme: "Natural Wonder",
    whatToBring: "Sunscreen and hat, Sturdy walking shoes, Camera for photos, Water bottle, Sunglasses, Light jacket for early morning",
    healthSecurity: "Carry sufficient water and sun protection. Climb only designated dunes. Stay on designated paths to protect the fragile ecosystem.",
    createdBy: 1,
    createdAt: "2023-01-15T10:30:00Z",
    updatedAt: "2023-12-01T14:20:00Z",
    isActive: true,
    company: {
        id: 1,
        companyName: "Namib Desert Park",
        description: "Managing conservation and tourism in the Namib Desert",
        logoUrl: null,
        website: "www.namibdesertpark.com.na",
        contactEmail: "info@namibdesertpark.com.na",
        contactPhone: "+264 61 234 5678",
        address: "Desert Highway 1",
        city: "Sossusvlei",
        country: "Namibia",
        createdBy: 1,
        createdAt: "2022-05-10T09:15:00Z",
        updatedAt: "2023-11-20T11:30:00Z",
        isActive: true
    },
    category: {
        id: 1,
        categoryName: "Natural",
        description: "Natural wonders and landscapes",
        createdAt: "2022-01-01T00:00:00Z"
    },
    location: {
        id: 1,
        locationName: "Sossusvlei Desert",
        address: "Namib-Naukluft National Park",
        city: "Sossusvlei",
        stateProvince: "ǁKaras",
        country: "Namibia",
        postalCode: "90001",
        latitude: -24.7386,
        longitude: 15.2930,
        createdAt: "2022-01-01T00:00:00Z"
    },
    safetyRules: [
        "Stay on designated paths to protect the fragile ecosystem",
        "No drones without permit",
        "Carry sufficient water and sun protection",
        "Climb only designated dunes",
        "Respect wildlife and vegetation"
    ],
    servicesAmenities: [
        {
            id: 1,
            attractionId: 1,
            name: "Parking",
            description: "Ample parking available at Sesriem entrance"
        },
        {
            id: 2,
            attractionId: 1,
            name: "Restrooms",
            description: "Clean restroom facilities at Sesriem"
        },
        {
            id: 3,
            attractionId: 1,
            name: "Visitor Center",
            description: "Information and exhibits about the desert ecosystem"
        }
    ],
    photos: [
        {
            id: 1,
            attractionId: 1,
            photoUrl: "https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-01-15T11:00:00Z",
            isPrimary: true
        },
        {
            id: 2,
            attractionId: 1,
            photoUrl: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-01-15T11:00:00Z",
            isPrimary: false
        },
        {
            id: 3,
            attractionId: 1,
            photoUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-01-15T11:00:00Z",
            isPrimary: false
        },
        {
            id: 4,
            attractionId: 1,
            photoUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-01-15T11:00:00Z",
            isPrimary: false
        }
    ],
    rating: 4.9,
    totalReviews: 342
};

// Sample associated events data
const associatedEvents = [
    {
        id: 1,
        title: "Desert Photography Workshop",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        date: "Dec 25, 2023",
        rating: 4.7,
        price: "NAD 850",
        type: "event"
    },
    {
        id: 2,
        title: "Sunrise Yoga Retreat",
        image: "https://images.unsplash.com/photo-1544367563-00fcf361f2d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        date: "Jan 5, 2024",
        rating: 4.8,
        price: "NAD 650",
        type: "event"
    }
];

// Sample associated activities data
const associatedActivities = [
    {
        id: 1,
        title: "Hot Air Balloon Safari",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        duration: "2 hours",
        rating: 4.9,
        price: "NAD 2,500",
        type: "activity"
    },
    {
        id: 2,
        title: "4x4 Desert Exploration",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        duration: "4 hours",
        rating: 4.6,
        price: "NAD 1,200",
        type: "activity"
    },
    {
        id: 3,
        title: "Stargazing Experience",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        duration: "3 hours",
        rating: 4.8,
        price: "NAD 450",
        type: "activity"
    }
];

// Sample reviews data
const reviewsData = [
    {
        id: 1,
        userId: 1,
        userName: "Sarah Johnson",
        rating: 5,
        title: "Absolutely Breathtaking!",
        comment: "The Sossusvlei Dunes exceeded all my expectations. The colors at sunrise were incredible. Climbing Big Daddy was challenging but so rewarding. Definitely a bucket list destination!",
        createdAt: "2023-12-10T14:30:00Z"
    },
    {
        id: 2,
        userId: 2,
        userName: "Michael Chen",
        rating: 5,
        title: "Photographer's Paradise",
        comment: "As a photographer, this place is heaven. The contrast between the red dunes and white clay pan is perfect for composition. Sunrise shots are magical. Highly recommend!",
        createdAt: "2023-12-05T11:15:00Z"
    },
    {
        id: 3,
        userId: 3,
        userName: "Emma Williams",
        rating: 4,
        title: "Unforgettable Experience",
        comment: "The drive was long but worth it. The landscape is surreal. Just be prepared for the climb - it's steep! Bring plenty of water and wear good shoes.",
        createdAt: "2023-11-28T16:45:00Z"
    }
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const attractionTitle = document.getElementById('attraction-title');
const attractionRating = document.getElementById('attraction-rating');
const ratingCount = document.getElementById('rating-count');
const attractionLocation = document.getElementById('attraction-location');
const bestTime = document.getElementById('best-time');
const attractionDescription = document.getElementById('attraction-description');
const highlightsGrid = document.getElementById('highlights-grid');
const associatedEventsGrid = document.getElementById('associated-events-grid');
const associatedActivitiesGrid = document.getElementById('associated-activities-grid');
const reviewsContainer = document.getElementById('reviews-container');
const visitDate = document.getElementById('visit-date');
const visitorsSelect = document.getElementById('visitors');
const entryTimeSelect = document.getElementById('entry-time');
const adultPrice = document.getElementById('adult-price');
const childPrice = document.getElementById('child-price');
const visitorCount = document.getElementById('visitor-count');
const estimatedTotal = document.getElementById('estimated-total');
const organizerName = document.getElementById('organizer-name');
const organizerRating = document.getElementById('organizer-rating');
const reviewModal = document.getElementById('review-modal');
const closeModal = document.getElementById('close-review-modal');
const writeReviewBtn = document.getElementById('write-review-btn');
const reviewForm = document.getElementById('review-form');
const ratingStars = document.getElementById('rating-stars');
const reviewRating = document.getElementById('review-rating');

// Initialize attraction details page
function initAttractionDetails() {
    // Render attraction data
    renderAttractionHeader();
    renderGallery();
    renderHighlights();
    renderVisitorInfo();
    renderTransportation();
    renderSafetyRules();
    renderAssociatedEvents();
    renderAssociatedActivities();
    renderReviews();
    renderOrganizerInfo();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize booking form
    initializeBookingForm();
}

// Render attraction header information
function renderAttractionHeader() {
    attractionTitle.textContent = attractionData.title;
    attractionRating.textContent = attractionData.rating.toFixed(1);
    ratingCount.textContent = `(${attractionData.totalReviews} reviews)`;
    attractionLocation.textContent = `${attractionData.location.city}, ${attractionData.location.country}`;
    bestTime.textContent = attractionData.bestTimesToVisit;
}

// Render gallery with multiple 1:1 images
function renderGallery() {
    galleryGrid.innerHTML = attractionData.photos.map(photo => `
        <div class="gallery-item">
            <img src="${photo.photoUrl}" alt="${attractionData.title}" class="gallery-image">
        </div>
    `).join('');
}

// Render highlights
function renderHighlights() {
    const highlights = [
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
            title: "Highest Dunes",
            description: "Some dunes reach over 300 meters high"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
            title: "Protected Area",
            description: "Part of Namib-Naukluft National Park"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
            title: "Top Rated",
            description: "Consistently rated among world's best"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
            title: "Expert Guides",
            description: "Knowledgeable park rangers available"
        }
    ];
    
    highlightsGrid.innerHTML = highlights.map(highlight => `
        <div class="highlight-card">
            <div class="highlight-icon">
                ${highlight.icon}
            </div>
            <h3 class="highlight-title">${highlight.title}</h3>
            <p class="highlight-description">${highlight.description}</p>
        </div>
    `).join('');
}

// Render visitor information
function renderVisitorInfo() {
    // This is already styled in CSS
}

// Render transportation information
function renderTransportation() {
    // This is already styled in CSS
}

// Render safety rules
function renderSafetyRules() {
    document.getElementById('safety-rules').innerHTML = attractionData.safetyRules.map(rule => 
        `<li>${rule}</li>`
    ).join('');
}

// Render associated events
function renderAssociatedEvents() {
    associatedEventsGrid.innerHTML = associatedEvents.map(event => `
        <a href="/events/${event.id}" class="associated-item">
            <div class="associated-image-container">
                <img src="${event.image}" alt="${event.title}" class="associated-image">
                <div class="associated-badge event">Event</div>
            </div>
            <div class="associated-content">
                <h3 class="associated-title">${event.title}</h3>
                <div class="associated-meta">
                    <div class="associated-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        <span>${event.date}</span>
                    </div>
                    <div class="associated-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <span>${event.rating}</span>
                    </div>
                </div>
                <div class="associated-footer">
                    <div class="associated-rating">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <span>${event.rating}</span>
                    </div>
                    <div class="associated-price">${event.price}</div>
                </div>
            </div>
        </a>
    `).join('');
}

// Render associated activities
function renderAssociatedActivities() {
    associatedActivitiesGrid.innerHTML = associatedActivities.map(activity => `
        <a href="/activities/${activity.id}" class="associated-item">
            <div class="associated-image-container">
                <img src="${activity.image}" alt="${activity.title}" class="associated-image">
                <div class="associated-badge activity">Activity</div>
            </div>
            <div class="associated-content">
                <h3 class="associated-title">${activity.title}</h3>
                <div class="associated-meta">
                    <div class="associated-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"></circle>
                            <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        <span>${activity.duration}</span>
                    </div>
                    <div class="associated-meta-item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <span>${activity.rating}</span>
                    </div>
                </div>
                <div class="associated-footer">
                    <div class="associated-rating">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                        <span>${activity.rating}</span>
                    </div>
                    <div class="associated-price">${activity.price}</div>
                </div>
            </div>
        </a>
    `).join('');
}

// Render reviews
function renderReviews() {
    reviewsContainer.innerHTML = reviewsData.map(review => `
        <div class="review-card">
            <div class="review-header">
                <div class="reviewer-info">
                    <div class="reviewer-avatar">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                    </div>
                    <div>
                        <h4 class="reviewer-name">${review.userName}</h4>
                        <p class="review-date">${formatDate(review.createdAt)}</p>
                    </div>
                </div>
                <div class="review-rating">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                    <span>${review.rating}</span>
                </div>
            </div>
            <h3 class="review-title">${review.title}</h3>
            <p class="review-comment">${review.comment}</p>
        </div>
    `).join('');
}

// Render organizer info
function renderOrganizerInfo() {
    organizerName.textContent = attractionData.company.companyName;
    organizerRating.textContent = "4.6"; // Sample rating
}

// Initialize booking form
function initializeBookingForm() {
    // Set min date to today
    const today = new Date().toISOString().split('T')[0];
    visitDate.min = today;
    visitDate.value = today;
    
    // Set initial prices
    updateBookingForm();
    
    // Add event listeners
    visitorsSelect.addEventListener('change', updateBookingForm);
    entryTimeSelect.addEventListener('change', updateBookingForm);
    visitDate.addEventListener('change', updateBookingForm);
}

// Update booking form based on selections
function updateBookingForm() {
    const selectedVisitors = parseInt(visitorsSelect.value);
    
    // Update price display
    adultPrice.textContent = "NAD 150";
    childPrice.textContent = "NAD 75";
    visitorCount.textContent = selectedVisitors;
    
    // Calculate estimated total (simplified)
    const total = 150 * selectedVisitors;
    estimatedTotal.textContent = `NAD ${total.toFixed(2)}`;
}

// Set up event listeners
function setupEventListeners() {
    // Booking form submission
    document.getElementById('booking-form').addEventListener('submit', function(e) {
        e.preventDefault();
        handleBooking();
    });
    
    // Wishlist button
    document.getElementById('wishlist-btn').addEventListener('click', function() {
        addToWishlist();
    });
    
    // Write review button
    if (writeReviewBtn) {
        writeReviewBtn.addEventListener('click', function() {
            reviewModal.classList.add('active');
        });
    }
    
    // Close modal
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            reviewModal.classList.remove('active');
        });
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === reviewModal) {
            reviewModal.classList.remove('active');
        }
    });
    
    // Review form submission
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            submitReview();
        });
    }
    
    // Rating stars
    if (ratingStars) {
        ratingStars.addEventListener('click', function(e) {
            if (e.target.classList.contains('star')) {
                const rating = parseInt(e.target.getAttribute('data-rating'));
                setRating(rating);
            }
        });
    }
}

// Handle booking submission
function handleBooking() {
    const selectedDate = visitDate.value;
    const selectedVisitors = visitorsSelect.value;
    const selectedTime = entryTimeSelect.value;
    
    // In a real app, this would make an API call to create the booking
    alert(`Visit planned!\n\nAttraction: ${attractionData.title}\nDate: ${formatDate(selectedDate)}\nVisitors: ${selectedVisitors}\nEntry Time: ${selectedTime}\nEstimated Total: NAD ${(150 * selectedVisitors).toFixed(2)}`);
    
    // Redirect to booking confirmation or profile
    // window.location.href = '/profile/bookings';
}

// Add to wishlist
function addToWishlist() {
    // In a real app, this would make an API call to add to wishlist
    alert(`${attractionData.title} has been added to your wishlist!`);
    
    // Update button text/state
    const wishlistBtn = document.getElementById('wishlist-btn');
    wishlistBtn.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
        </svg>
        Added to Wishlist
    `;
    wishlistBtn.disabled = true;
}

// Set rating for review
function setRating(rating) {
    reviewRating.value = rating;
    
    // Update star display
    const stars = ratingStars.querySelectorAll('.star');
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

// Submit review
function submitReview() {
    const rating = parseInt(reviewRating.value);
    const title = document.getElementById('review-title').value;
    const comment = document.getElementById('review-comment').value;
    
    if (rating === 0) {
        alert('Please select a rating');
        return;
    }
    
    if (!title || !comment) {
        alert('Please fill in all fields');
        return;
    }
    
    // In a real app, this would make an API call to submit the review
    alert('Thank you for your review!');
    
    // Close modal
    reviewModal.classList.remove('active');
    
    // Reset form
    reviewForm.reset();
    setRating(0);
}

// Helper functions
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'short', 
        day: 'numeric' 
    });
}

function formatTime(timeString) {
    const [hours, minutes] = timeString.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const formattedHour = hour % 12 || 12;
    return `${formattedHour}:${minutes} ${ampm}`;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initAttractionDetails);