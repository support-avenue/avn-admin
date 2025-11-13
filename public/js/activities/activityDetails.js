// Sample activity data with multiple 1:1 images
const activityData = {
    id: 1,
    companyId: 1,
    categoryId: 1,
    title: "Desert Safari Adventure",
    logoUrl: null,
    description: "Experience the breathtaking beauty of the Namib Desert with our guided safari tour. Our expert guides will take you through the mesmerizing sand dunes and rocky landscapes, providing insights into the unique flora and fauna of this ancient desert. You'll have the opportunity to witness the spectacular sunset over the dunes and capture unforgettable memories. Our 4x4 vehicles are specially equipped for desert terrain, ensuring a comfortable and safe journey.",
    locationId: 1,
    ageRestriction: "All ages",
    theme: "Adventure",
    dressCode: "Comfortable outdoor clothing",
    healthSecurity: "All guides are first aid certified. Safety briefing provided before departure.",
    whatToBring: "Sunscreen and hat, Comfortable walking shoes, Camera for photos, Water bottle, Sunglasses, Light jacket for early morning",
    createdBy: 1,
    createdAt: "2023-01-15T10:30:00Z",
    updatedAt: "2023-12-01T14:20:00Z",
    isActive: true,
    company: {
        id: 1,
        companyName: "Desert Adventures",
        description: "Specializing in desert expeditions and wildlife tours",
        logoUrl: null,
        website: "www.desertadventures.com",
        contactEmail: "info@desertadventures.com",
        contactPhone: "+264 61 123 4567",
        address: "123 Adventure Street",
        city: "Swakopmund",
        country: "Namibia",
        createdBy: 1,
        createdAt: "2022-05-10T09:15:00Z",
        updatedAt: "2023-11-20T11:30:00Z",
        isActive: true
    },
    category: {
        id: 1,
        categoryName: "Adventure",
        description: "Thrilling outdoor adventures",
        createdAt: "2022-01-01T00:00:00Z"
    },
    location: {
        id: 1,
        locationName: "Swakopmund Desert",
        address: "Desert Road 123",
        city: "Swakopmund",
        stateProvince: "Erongo",
        country: "Namibia",
        postalCode: "13001",
        latitude: -22.6762,
        longitude: 14.5503,
        createdAt: "2022-01-01T00:00:00Z"
    },
    schedules: [
        {
            id: 1,
            activityId: 1,
            scheduleDate: "2024-01-15",
            dayOfWeek: null,
            isHoliday: false,
            startTime: "09:00:00",
            endTime: "13:00:00",
            durationMinutes: 240,
            capacity: 20,
            isAvailable: true,
            notes: "Morning departure",
            createdAt: "2023-12-01T10:00:00Z"
        },
        {
            id: 2,
            activityId: 1,
            scheduleDate: "2024-01-16",
            dayOfWeek: null,
            isHoliday: false,
            startTime: "09:00:00",
            endTime: "13:00:00",
            durationMinutes: 240,
            capacity: 20,
            isAvailable: true,
            notes: "Morning departure",
            createdAt: "2023-12-01T10:00:00Z"
        },
        {
            id: 3,
            activityId: 1,
            scheduleDate: "2024-01-17",
            dayOfWeek: null,
            isHoliday: false,
            startTime: "09:00:00",
            endTime: "13:00:00",
            durationMinutes: 240,
            capacity: 20,
            isAvailable: true,
            notes: "Morning departure",
            createdAt: "2023-12-01T10:00:00Z"
        }
    ],
    pricing: [
        {
            id: 1,
            activityId: 1,
            price: 1200.00,
            durationMinutes: 240,
            ageGroup: "adults",
            packageType: "Standard",
            description: "Includes transportation, guide, and refreshments",
            isActive: true
        },
        {
            id: 2,
            activityId: 1,
            price: 600.00,
            durationMinutes: 240,
            ageGroup: "children",
            packageType: "Standard",
            description: "For children under 12 years old",
            isActive: true
        },
        {
            id: 3,
            activityId: 1,
            price: 1500.00,
            durationMinutes: 240,
            ageGroup: "all",
            packageType: "Premium",
            description: "Includes premium transportation, lunch, and souvenir",
            isActive: true
        }
    ],
    rules: [
        "Stay with the group at all times",
        "No smoking during the safari",
        "Respect wildlife and natural environment",
        "Follow guide instructions for safety"
    ],
    instructions: [
        "Arrive 15 minutes before departure time",
        "Sign the liability waiver at pickup point",
        "Board the vehicle and secure all belongings",
        "Follow the guide's safety briefing",
        "Enjoy the experience and ask questions"
    ],
    announcements: [
        {
            id: 1,
            activityId: 1,
            title: "New Route Added",
            content: "We've added a new scenic route to our safari tour",
            postedBy: 1,
            postedAt: "2023-11-15T10:00:00Z"
        }
    ],
    photos: [
        {
            id: 1,
            activityId: 1,
            photoUrl: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-01-15T11:00:00Z",
            isPrimary: true
        },
        {
            id: 2,
            activityId: 1,
            photoUrl: "https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-01-15T11:00:00Z",
            isPrimary: false
        },
        {
            id: 3,
            activityId: 1,
            photoUrl: "https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-01-15T11:00:00Z",
            isPrimary: false
        },
        {
            id: 4,
            activityId: 1,
            photoUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-01-15T11:00:00Z",
            isPrimary: false
        },
        {
            id: 5,
            activityId: 1,
            photoUrl: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-01-15T11:00:00Z",
            isPrimary: false
        }
    ],
    weatherInfo: {
        id: 1,
        activityId: 1,
        forecast: "Sunny with occasional clouds",
        advisedAttire: "Light clothing, hat, sunglasses",
        bestDays: "Monday, Wednesday, Friday"
    },
    servicesAmenities: [
        {
            id: 1,
            activityId: 1,
            name: "Transportation",
            description: "4x4 vehicles included"
        },
        {
            id: 2,
            activityId: 1,
            name: "Guide",
            description: "Professional local guide"
        },
        {
            id: 3,
            activityId: 1,
            name: "Refreshments",
            description: "Water and light snacks provided"
        }
    ],
    tags: [
        {
            id: 1,
            tagName: "Adventure"
        },
        {
            id: 2,
            tagName: "Desert"
        },
        {
            id: 3,
            tagName: "Safari"
        }
    ],
    rating: 4.7,
    totalReviews: 156
};

// Sample reviews data
const reviewsData = [
    {
        id: 1,
        userId: 1,
        userName: "Sarah Johnson",
        rating: 5,
        title: "Incredible Experience!",
        comment: "The desert safari was absolutely amazing. The guides were knowledgeable and the scenery was breathtaking. Highly recommend!",
        createdAt: "2023-12-10T14:30:00Z"
    },
    {
        id: 2,
        userId: 2,
        userName: "Michael Chen",
        rating: 4,
        title: "Great Adventure",
        comment: "Had a wonderful time. The only thing I would change is the departure time. Otherwise, perfect!",
        createdAt: "2023-12-05T11:15:00Z"
    },
    {
        id: 3,
        userId: 3,
        userName: "Emma Williams",
        rating: 5,
        title: "Unforgettable Memories",
        comment: "This was one of the best experiences I've ever had. The sunset views were spectacular!",
        createdAt: "2023-11-28T16:45:00Z"
    }
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const activityTitle = document.getElementById('activity-title');
const activityRating = document.getElementById('activity-rating');
const ratingCount = document.getElementById('rating-count');
const activityLocation = document.getElementById('activity-location');
const activityDuration = document.getElementById('activity-duration');
const activityDescription = document.getElementById('activity-description');
const highlightsGrid = document.getElementById('highlights-grid');
const scheduleDuration = document.getElementById('schedule-duration');
const startTime = document.getElementById('start-time');
const endTime = document.getElementById('end-time');
const scheduleCalendar = document.getElementById('schedule-calendar');
const packagesContainer = document.getElementById('packages-container');
const whatToBring = document.getElementById('what-to-bring');
const activityRules = document.getElementById('activity-rules');
const activityInstructions = document.getElementById('activity-instructions');
const reviewsContainer = document.getElementById('reviews-container');
const packageSelect = document.getElementById('package-select');
const dateSelect = document.getElementById('date-select');
const guestsSelect = document.getElementById('guests');
const pricePerPerson = document.getElementById('price-per-person');
const guestCount = document.getElementById('guest-count');
const totalPrice = document.getElementById('total-price');
const organizerName = document.getElementById('organizer-name');
const organizerRating = document.getElementById('organizer-rating');
const reviewModal = document.getElementById('review-modal');
const closeModal = document.getElementById('close-review-modal');
const writeReviewBtn = document.getElementById('write-review-btn');
const reviewForm = document.getElementById('review-form');
const ratingStars = document.getElementById('rating-stars');
const reviewRating = document.getElementById('review-rating');

// Initialize activity details page
function initActivityDetails() {
    // Only run if galleryGrid and activityTitle exist (i.e., on details page)
    if (!galleryGrid || !activityTitle) {
        console.warn('[DEBUG] Not on activity details page, skipping initActivityDetails');
        return;
    }
    
    // Render activity data
    renderActivityHeader();
    renderGallery();
    renderHighlights();
    renderSchedule();
    renderPackages();
    renderWhatToBring();
    renderRulesAndInstructions();
    renderReviews();
    renderOrganizerInfo();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize booking form
    initializeBookingForm();
}

// Render activity header information
function renderActivityHeader() {
    activityTitle.textContent = activityData.title;
    activityRating.textContent = activityData.rating.toFixed(1);
    ratingCount.textContent = `(${activityData.totalReviews} reviews)`;
    activityLocation.textContent = `${activityData.location.city}, ${activityData.location.country}`;
    activityDuration.textContent = `${activityData.schedules[0].durationMinutes} minutes`;
    activityDescription.textContent = activityData.description;
}

// Render gallery with multiple 1:1 images
function renderGallery() {
    galleryGrid.innerHTML = activityData.photos.map(photo => `
        <div class="gallery-item">
            <img src="${photo.photoUrl}" alt="${activityData.title}" class="gallery-image">
        </div>
    `).join('');
}

// Render highlights
function renderHighlights() {
    const highlights = [
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
            title: "Expert Guides",
            description: "Professional local guides with extensive knowledge"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
            title: "Safety First",
            description: "All guides are first aid certified for your safety"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
            title: "Group Size",
            description: "Small groups for personalized attention"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
            title: "All Inclusive",
            description: "Transportation, guide, and refreshments included"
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

// Render schedule information
function renderSchedule() {
    if (activityData.schedules.length > 0) {
        const schedule = activityData.schedules[0];
        scheduleDuration.textContent = `${schedule.durationMinutes} minutes`;
        startTime.textContent = formatTime(schedule.startTime);
        endTime.textContent = formatTime(schedule.endTime);
    }
    
    // Render calendar (simplified for demo)
    scheduleCalendar.innerHTML = `
        <div class="calendar-info">
            <p>Available dates for this activity:</p>
            <ul>
                ${activityData.schedules.slice(0, 3).map(schedule => `
                    <li>${formatDate(schedule.scheduleDate)} - ${formatTime(schedule.startTime)}</li>
                `).join('')}
            </ul>
        </div>
    `;
}

// Render packages
function renderPackages() {
    packagesContainer.innerHTML = activityData.pricing.map((packageItem, index) => `
        <div class="package-card ${index === 0 ? 'selected' : ''}" data-package-id="${packageItem.id}">
            <div class="package-header">
                <h3 class="package-name">${packageItem.packageType} Package</h3>
                <div class="package-price">NAD ${packageItem.price.toFixed(2)}</div>
            </div>
            <div class="package-details">
                <div class="package-detail">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    <span>${packageItem.durationMinutes} minutes</span>
                </div>
                <div class="package-detail">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                    <span>${packageItem.ageGroup === 'all' ? 'All ages' : packageItem.ageGroup}</span>
                </div>
            </div>
            <p class="package-description">${packageItem.description}</p>
            <div class="package-capacity">Capacity: ${activityData.schedules[0].capacity} people</div>
        </div>
    `).join('');
    
    // Add click event listeners to packages
    document.querySelectorAll('.package-card').forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all packages
            document.querySelectorAll('.package-card').forEach(c => c.classList.remove('selected'));
            // Add selected class to clicked package
            this.classList.add('selected');
            // Update booking form
            updateBookingForm();
        });
    });
}

// Render what to bring
function renderWhatToBring() {
    const items = activityData.whatToBring.split(', ');
    whatToBring.innerHTML = `
        <ul>
            ${items.map(item => `<li>${item}</li>`).join('')}
        </ul>
    `;
}

// Render rules and instructions
function renderRulesAndInstructions() {
    activityRules.innerHTML = activityData.rules.map(rule => `<li>${rule}</li>`).join('');
    activityInstructions.innerHTML = activityData.instructions.map((instruction, index) => 
        `<li>${instruction}</li>`
    ).join('');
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
    organizerName.textContent = activityData.company.companyName;
    organizerRating.textContent = "4.8"; // Sample rating
}

// Initialize booking form
function initializeBookingForm() {
    // Populate package select
    packageSelect.innerHTML = activityData.pricing.map((pkg, index) => `
        <option value="${pkg.id}" ${index === 0 ? 'selected' : ''}>
            ${pkg.packageType} - NAD ${pkg.price.toFixed(2)}
        </option>
    `).join('');
    
    // Populate date select
    dateSelect.innerHTML = activityData.schedules.map(schedule => `
        <option value="${schedule.id}">
            ${formatDate(schedule.scheduleDate)} at ${formatTime(schedule.startTime)}
        </option>
    `).join('');
    
    // Set initial prices
    updateBookingForm();
    
    // Add event listeners
    packageSelect.addEventListener('change', updateBookingForm);
    dateSelect.addEventListener('change', updateBookingForm);
    guestsSelect.addEventListener('change', updateBookingForm);
}

// Update booking form based on selections
function updateBookingForm() {
    const selectedPackageId = packageSelect.value;
    const selectedGuests = parseInt(guestsSelect.value);
    
    // Find selected package
    const selectedPackage = activityData.pricing.find(pkg => pkg.id == selectedPackageId);
    
    if (selectedPackage) {
        // Update price display
        pricePerPerson.textContent = `NAD ${selectedPackage.price.toFixed(2)}`;
        guestCount.textContent = selectedGuests;
        totalPrice.textContent = `NAD ${(selectedPackage.price * selectedGuests).toFixed(2)}`;
    }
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
    const selectedPackageId = packageSelect.value;
    const selectedScheduleId = dateSelect.value;
    const guests = guestsSelect.value;
    
    // Find selected package and schedule
    const selectedPackage = activityData.pricing.find(pkg => pkg.id == selectedPackageId);
    const selectedSchedule = activityData.schedules.find(sch => sch.id == selectedScheduleId);
    
    if (selectedPackage && selectedSchedule) {
        // In a real app, this would make an API call to create the booking
        alert(`Booking confirmed!\n\nActivity: ${activityData.title}\nPackage: ${selectedPackage.packageType}\nDate: ${formatDate(selectedSchedule.scheduleDate)}\nGuests: ${guests}\nTotal: NAD ${(selectedPackage.price * guests).toFixed(2)}`);
        
        // Redirect to booking confirmation or profile
        // window.location.href = '/profile/bookings';
    }
}

// Add to wishlist
function addToWishlist() {
    // In a real app, this would make an API call to add to wishlist
    alert(`${activityData.title} has been added to your wishlist!`);
    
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
document.addEventListener('DOMContentLoaded', initActivityDetails);