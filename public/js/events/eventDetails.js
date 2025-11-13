// Sample event data based on database schema
const eventData = {
    id: 1,
    companyId: 1,
    categoryId: 1,
    title: "Summer Music Festival",
    logoUrl: null,
    description: "Join us for the biggest music festival of the summer with top artists from around the world. Experience three days of incredible performances, delicious food, and unforgettable memories. This year's lineup features Grammy-winning artists and emerging talents across multiple genres including rock, pop, jazz, and electronic music. With multiple stages, food vendors, and interactive experiences, there's something for everyone.",
    organizer: "Music Events Namibia",
    locationId: 1,
    ageRestriction: "All ages welcome",
    theme: "Music",
    dressCode: "Casual/Comfortable clothing",
    healthSecurity: "First aid stations available throughout venue. Security personnel on site 24/7.",
    createdBy: 1,
    createdAt: "2023-06-15T10:30:00Z",
    updatedAt: "2023-12-01T14:20:00Z",
    isActive: true,
    company: {
        id: 1,
        companyName: "Music Events Namibia",
        description: "Specializing in music festivals and live entertainment",
        logoUrl: null,
        website: "www.musicevents.com.na",
        contactEmail: "info@musicevents.com.na",
        contactPhone: "+264 61 987 6543",
        address: "456 Music Avenue",
        city: "Windhoek",
        country: "Namibia",
        createdBy: 1,
        createdAt: "2022-03-10T09:15:00Z",
        updatedAt: "2023-11-20T11:30:00Z",
        isActive: true
    },
    category: {
        id: 1,
        categoryName: "Music",
        description: "Musical performances and concerts",
        createdAt: "2022-01-01T00:00:00Z"
    },
    location: {
        id: 1,
        locationName: "Central Park",
        address: "Park Road 123",
        city: "Windhoek",
        stateProvince: "Khomas",
        country: "Namibia",
        postalCode: "10001",
        latitude: -22.5594,
        longitude: 17.0832,
        createdAt: "2022-01-01T00:00:00Z"
    },
    startingDate: "2023-12-20",
    endingDate: "2023-12-22",
    startTime: "10:00:00",
    endTime: "23:00:00",
    ticketPrices: [
        {
            id: 1,
            eventId: 1,
            price: 350.00,
            ageGroup: "all",
            ticketType: "3-Day Pass",
            description: "Access to all stages and activities for all three days",
            isActive: true
        },
        {
            id: 2,
            eventId: 1,
            price: 150.00,
            ageGroup: "all",
            ticketType: "Single Day Pass",
            description: "Access to all stages and activities for one day",
            isActive: true
        },
        {
            id: 3,
            eventId: 1,
            price: 500.00,
            ageGroup: "all",
            ticketType: "VIP Pass",
            description: "Premium access with exclusive lounge, priority entry, and meet & greet opportunities",
            isActive: true
        }
    ],
    announcements: [
        {
            id: 1,
            eventId: 1,
            title: "Lineup Announcement",
            content: "Check out our amazing lineup of artists for this year's festival!",
            postedBy: 1,
            postedAt: "2023-11-01T10:00:00Z"
        }
    ],
    photos: [
        {
            id: 1,
            eventId: 1,
            photoUrl: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-06-15T11:00:00Z",
            isPrimary: true
        },
        {
            id: 2,
            eventId: 1,
            photoUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-06-15T11:00:00Z",
            isPrimary: false
        },
        {
            id: 3,
            eventId: 1,
            photoUrl: "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-06-15T11:00:00Z",
            isPrimary: false
        },
        {
            id: 4,
            eventId: 1,
            photoUrl: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80",
            uploadedBy: 1,
            uploadedAt: "2023-06-15T11:00:00Z",
            isPrimary: false
        }
    ],
    sponsors: [
        {
            id: 1,
            eventId: 1,
            companyName: "Namibia Breweries",
            logoUrl: null,
            website: "www.namibiabreweries.com.na"
        },
        {
            id: 2,
            eventId: 1,
            companyName: "Telecom Namibia",
            logoUrl: null,
            website: "www.telecom.na"
        },
        {
            id: 3,
            eventId: 1,
            companyName: "First National Bank",
            logoUrl: null,
            website: "www.fnb.com.na"
        }
    ],
    agenda: [
        {
            id: 1,
            eventId: 1,
            agendaTime: "10:00:00",
            description: "Gates Open & Welcome Activities",
            speaker: null,
            location: "Main Entrance"
        },
        {
            id: 2,
            eventId: 1,
            agendaTime: "12:00:00",
            description: "Main Stage Opening Performance",
            speaker: "The Namibian Band",
            location: "Main Stage"
        },
        {
            id: 3,
            eventId: 1,
            agendaTime: "14:30:00",
            description: "Food & Cultural Exhibition",
            speaker: null,
            location: "Food Court"
        },
        {
            id: 4,
            eventId: 1,
            agendaTime: "18:00:00",
            description: "Headliner Performance",
            speaker: "International Artist",
            location: "Main Stage"
        },
        {
            id: 5,
            eventId: 1,
            agendaTime: "22:00:00",
            description: "Closing Ceremony & Fireworks",
            speaker: null,
            location: "Central Plaza"
        }
    ],
    servicesAmenities: [
        {
            id: 1,
            eventId: 1,
            name: "Food Vendors",
            description: "Multiple food and beverage options available"
        },
        {
            id: 2,
            eventId: 1,
            name: "Parking",
            description: "Designated parking areas with shuttle service"
        },
        {
            id: 3,
            eventId: 1,
            name: "Restrooms",
            description: "Clean, accessible restroom facilities throughout venue"
        }
    ],
    rating: 4.8,
    totalReviews: 124
};

// Sample reviews data
const reviewsData = [
    {
        id: 1,
        userId: 1,
        userName: "Sarah Johnson",
        rating: 5,
        title: "Amazing Festival Experience!",
        comment: "The Summer Music Festival was absolutely incredible. The lineup was diverse and the organization was top-notch. Can't wait for next year!",
        createdAt: "2023-12-23T14:30:00Z"
    },
    {
        id: 2,
        userId: 2,
        userName: "Michael Chen",
        rating: 5,
        title: "Best Festival in Namibia",
        comment: "Outstanding performances, great food options, and excellent crowd management. The VIP experience was worth every penny!",
        createdAt: "2023-12-22T11:15:00Z"
    },
    {
        id: 3,
        userId: 3,
        userName: "Emma Williams",
        rating: 4,
        title: "Great Event Overall",
        comment: "Had a wonderful time. The only improvement would be more seating areas. Otherwise, perfect!",
        createdAt: "2023-12-21T16:45:00Z"
    }
];

// DOM Elements
const galleryGrid = document.getElementById('gallery-grid');
const eventTitle = document.getElementById('event-title');
const eventRating = document.getElementById('event-rating');
const ratingCount = document.getElementById('rating-count');
const eventLocation = document.getElementById('event-location');
const eventDates = document.getElementById('event-dates');
const eventDescription = document.getElementById('event-description');
const highlightsGrid = document.getElementById('highlights-grid');
const startDate = document.getElementById('start-date');
const endDate = document.getElementById('end-date');
const dailySchedule = document.getElementById('daily-schedule');
const scheduleCalendar = document.getElementById('schedule-calendar');
const agendaContainer = document.getElementById('agenda-container');
const ticketsContainer = document.getElementById('tickets-container');
const sponsorsContainer = document.getElementById('sponsors-container');
const reviewsContainer = document.getElementById('reviews-container');
const ticketSelect = document.getElementById('ticket-select');
const dateSelect = document.getElementById('date-select');
const ticketsSelect = document.getElementById('tickets');
const pricePerTicket = document.getElementById('price-per-ticket');
const ticketCount = document.getElementById('ticket-count');
const totalPrice = document.getElementById('total-price');
const organizerName = document.getElementById('organizer-name');
const organizerRating = document.getElementById('organizer-rating');
const reviewModal = document.getElementById('review-modal');
const closeModal = document.getElementById('close-review-modal');
const writeReviewBtn = document.getElementById('write-review-btn');
const reviewForm = document.getElementById('review-form');
const ratingStars = document.getElementById('rating-stars');
const reviewRating = document.getElementById('review-rating');

// Initialize event details page
function initEventDetails() {
    // Only run if eventTitle and galleryGrid exist (i.e., on details page)
    if (!eventTitle || !galleryGrid) {
        console.warn('[DEBUG] Not on event details page, skipping initEventDetails');
        return;
    }

    // Render event data
    renderEventHeader();
    renderGallery();
    renderHighlights();
    renderSchedule();
    renderAgenda();
    renderTickets();
    renderSponsors();
    renderReviews();
    renderOrganizerInfo();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize booking form
    initializeBookingForm();
}

// Render event header information
function renderEventHeader() {
    eventTitle.textContent = eventData.title;
    eventRating.textContent = eventData.rating.toFixed(1);
    ratingCount.textContent = `(${eventData.totalReviews} reviews)`;
    eventLocation.textContent = `${eventData.location.locationName}, ${eventData.location.city}`;
    eventDates.textContent = `${formatDate(eventData.startingDate)} - ${formatDate(eventData.endingDate)}`;
}

// Render gallery with multiple 1:1 images
function renderGallery() {
    galleryGrid.innerHTML = eventData.photos.map(photo => `
        <div class="gallery-item">
            <img src="${photo.photoUrl}" alt="${eventData.title}" class="gallery-image">
        </div>
    `).join('');
}

// Render highlights
function renderHighlights() {
    const highlights = [
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>',
            title: "Multiple Stages",
            description: "Five different performance stages"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
            title: "Top Artists",
            description: "Grammy-winning performers"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
            title: "Safety First",
            description: "24/7 security and medical staff"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>',
            title: "All Inclusive",
            description: "Food, drinks, and activities included"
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
    startDate.textContent = formatDate(eventData.startingDate);
    endDate.textContent = formatDate(eventData.endingDate);
    dailySchedule.textContent = `${formatTime(eventData.startTime)} - ${formatTime(eventData.endTime)}`;
    
    // Render calendar (simplified for demo)
    scheduleCalendar.innerHTML = `
        <div class="calendar-info">
            <p>Event dates:</p>
            <ul>
                <li>${formatDate(eventData.startingDate)} - ${formatDate(eventData.endingDate)}</li>
                <li>Daily: ${formatTime(eventData.startTime)} - ${formatTime(eventData.endTime)}</li>
            </ul>
        </div>
    `;
}

// Render agenda
function renderAgenda() {
    agendaContainer.innerHTML = eventData.agenda.map(item => `
        <div class="agenda-item">
            <div class="agenda-header">
                <div class="agenda-time">${formatTime(item.agendaTime)}</div>
                <h3 class="agenda-title">${item.description}</h3>
            </div>
            ${item.speaker ? `<p class="agenda-description">By: ${item.speaker}</p>` : ''}
            <div class="agenda-location">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <span>${item.location}</span>
            </div>
        </div>
    `).join('');
}

// Render tickets
function renderTickets() {
    ticketsContainer.innerHTML = eventData.ticketPrices.map((ticket, index) => `
        <div class="ticket-card ${index === 0 ? 'selected' : ''}" data-ticket-id="${ticket.id}">
            <div class="ticket-header">
                <h3 class="ticket-name">${ticket.ticketType}</h3>
                <div class="ticket-price">NAD ${ticket.price.toFixed(2)}</div>
            </div>
            <div class="ticket-details">
                <div class="ticket-detail">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    <span>${ticket.description}</span>
                </div>
                <div class="ticket-detail">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                    <span>${ticket.ageGroup === 'all' ? 'All ages' : ticket.ageGroup}</span>
                </div>
            </div>
            <p class="ticket-description">${ticket.description}</p>
        </div>
    `).join('');
    
    // Add click event listeners to tickets
    document.querySelectorAll('.ticket-card').forEach(card => {
        card.addEventListener('click', function() {
            // Remove selected class from all tickets
            document.querySelectorAll('.ticket-card').forEach(c => c.classList.remove('selected'));
            // Add selected class to clicked ticket
            this.classList.add('selected');
            // Update booking form
            updateBookingForm();
        });
    });
}

// Render sponsors
function renderSponsors() {
    sponsorsContainer.innerHTML = eventData.sponsors.map(sponsor => `
        <div class="sponsor-card">
            <div class="sponsor-logo">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <line x1="9" y1="9" x2="15" y2="15"></line>
                    <line x1="15" y1="9" x2="9" y2="15"></line>
                </svg>
            </div>
            <h4 class="sponsor-name">${sponsor.companyName}</h4>
        </div>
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
    organizerName.textContent = eventData.company.companyName;
    organizerRating.textContent = "4.7"; // Sample rating
}

// Initialize booking form
function initializeBookingForm() {
    // Populate ticket select
    ticketSelect.innerHTML = eventData.ticketPrices.map((ticket, index) => `
        <option value="${ticket.id}" ${index === 0 ? 'selected' : ''}>
            ${ticket.ticketType} - NAD ${ticket.price.toFixed(2)}
        </option>
    `).join('');
    
    // Populate date select (multiple days)
    const startDate = new Date(eventData.startingDate);
    const endDate = new Date(eventData.endingDate);
    const dateOptions = [];
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        dateOptions.push(`<option value="${dateStr}">${formatDate(dateStr)}</option>`);
    }
    
    dateSelect.innerHTML = dateOptions.join('');
    
    // Set initial prices
    updateBookingForm();
    
    // Add event listeners
    ticketSelect.addEventListener('change', updateBookingForm);
    dateSelect.addEventListener('change', updateBookingForm);
    ticketsSelect.addEventListener('change', updateBookingForm);
}

// Update booking form based on selections
function updateBookingForm() {
    const selectedTicketId = ticketSelect.value;
    const selectedTickets = parseInt(ticketsSelect.value);
    
    // Find selected ticket
    const selectedTicket = eventData.ticketPrices.find(ticket => ticket.id == selectedTicketId);
    
    if (selectedTicket) {
        // Update price display
        pricePerTicket.textContent = `NAD ${selectedTicket.price.toFixed(2)}`;
        ticketCount.textContent = selectedTickets;
        totalPrice.textContent = `NAD ${(selectedTicket.price * selectedTickets).toFixed(2)}`;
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
    const selectedTicketId = ticketSelect.value;
    const selectedDate = dateSelect.value;
    const tickets = ticketsSelect.value;
    
    // Find selected ticket
    const selectedTicket = eventData.ticketPrices.find(ticket => ticket.id == selectedTicketId);
    
    if (selectedTicket) {
        // In a real app, this would make an API call to create the booking
        alert(`Booking confirmed!\n\nEvent: ${eventData.title}\nTicket: ${selectedTicket.ticketType}\nDate: ${formatDate(selectedDate)}\nTickets: ${tickets}\nTotal: NAD ${(selectedTicket.price * tickets).toFixed(2)}`);
        
        // Redirect to booking confirmation or profile
        // window.location.href = '/profile/bookings';
    }
}

// Add to wishlist
function addToWishlist() {
    // In a real app, this would make an API call to add to wishlist
    alert(`${eventData.title} has been added to your wishlist!`);
    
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
document.addEventListener('DOMContentLoaded', initEventDetails);