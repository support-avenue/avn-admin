// Enhanced event data with proper pricing logic and user-specific features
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
        // Additional location data for map component
        fullAddress: "Park Road 123, Windhoek, Khomas, Namibia, 10001",
        parking: {
            available: true,
            type: "Free parking",
            capacity: "500 vehicles",
            description: "Large parking area with shuttle service to main entrance"
        },
        accessibility: {
            wheelchairAccessible: true,
            publicTransport: "Bus routes 12, 34, and 56 stop nearby",
            walkingDistance: "5 minutes walk from nearest bus stop"
        },
        landmarks: [
            "Next to Windhoek Central Business District",
            "Near Independence Memorial Museum",
            "Opposite City Hall"
        ],
        nearbyPlaces: [
            { name: "Joe's Beerhouse", distance: "800m", type: "restaurant" },
            { name: "Hilltop Hotel", distance: "1.2km", type: "hotel" },
            { name: "Maerua Mall", distance: "2.5km", type: "shopping" },
            { name: "Hosea Kutako Airport", distance: "45km", type: "airport" }
        ],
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
            isActive: true,
            isEarlyBird: true,
            earlyBirdEndDate: "2023-12-15",
            earlyBirdPrice: 280.00,
            groupDiscount: 0.15,
            familyDiscount: 0.3
        },
        {
            id: 2,
            eventId: 1,
            price: 150.00,
            ageGroup: "all",
            ticketType: "Single Day Pass",
            description: "Access to all stages and activities for one day",
            isActive: true,
            isEarlyBird: true,
            earlyBirdEndDate: "2023-12-15",
            earlyBirdPrice: 120.00,
            groupDiscount: 0.1,
            familyDiscount: 0.25
        },
        {
            id: 3,
            eventId: 1,
            price: 500.00,
            ageGroup: "all",
            ticketType: "VIP Pass",
            description: "Premium access with exclusive lounge, priority entry, and meet & greet opportunities",
            isActive: true,
            isEarlyBird: true,
            earlyBirdEndDate: "2023-12-15",
            earlyBirdPrice: 400.00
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
    totalReviews: 124,
    earlyBirdEndDate: "2025-12-05",
    isEarlyBirdActive: true,
    groupDiscounts: [
        {
            minTickets: 4,
            discount: 0.15,
            description: "15% off for groups of 4 or more"
        }
    ],
    familyDiscounts: [
        {
            minAdults: 2,
            minChildren: 2,
            discount: 0.3,
            description: "30% off for children (2+ adults required)"
        }
    ],
    currentTicketCount: 150,
    maxTickets: 500,
    ticketAvailability: {
        '3-Day Pass': {
            available: 150,
            total: 500
        },
        'Single Day Pass': {
            available: 250,
            total: 800
        },
        'VIP Pass': {
            available: 50,
            total: 200
        }
    },
    whyBookNow: [
        "20% early bird discount until December 5",
        "Only 150 3-Day Passes left at this price",
        "Group discounts for 4+ tickets",
        "Family packages available with 30% off for children",
        "Free parking for all ticket holders"
    ]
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

// Global state
let currentBookingData = {
    ticketId: null,
    ticketType: null,
    date: null,
    quantity: 1,
    pricePerTicket: 0,
    totalPrice: 0,
    discount: 0
};

// Map instance
let mapInstance = null;

// Initialize event details page
function initEventDetails() {
    const eventTitle = document.getElementById('event-title');
    const galleryGrid = document.getElementById('gallery-grid');
    
    if (!eventTitle || !galleryGrid) {
        console.warn('[DEBUG] Not on event details page, skipping initEventDetails');
        return;
    }

    // Render event data
    renderEventHeader();
    renderGallery();
    renderWhyBookNow();
    renderHighlights();
    renderSchedule();
    renderAgenda();
    renderTickets();
    renderSponsors();
    renderGroupFamilySection();
    renderLocationMap(); // NEW: Render location and map section
    renderReviews();
    renderOrganizerInfo();
    setupCountdownTimer();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize booking form in sidebar
    initializeSidebarBookingForm();
    
    // Create booking modal
    createBookingModal();
}

// NEW: Render location and map section
function renderLocationMap() {
    const locationSection = document.getElementById('location-section');
    if (!locationSection) {
        console.warn('[DEBUG] Location section not found, skipping map render');
        return;
    }
    
    const location = eventData.location;
    
    // Build location HTML
    const locationHTML = `
        <section class="location-section">
            <h2>Location & Directions</h2>
            
            <div class="location-grid">
                <!-- Map Container -->
                <div class="map-container">
                    <div class="map-canvas" id="event-map"></div>
                    <div class="map-controls">
                        <button class="map-control-btn" onclick="openInMaps(${location.latitude}, ${location.longitude}, '${location.locationName}')">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            Open in Maps
                        </button>
                        <button class="map-control-btn" onclick="openDirections(${location.latitude}, ${location.longitude})">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                            Get Directions
                        </button>
                    </div>
                </div>
                
                <!-- Location Details -->
                <div class="location-details">
                    <!-- Address Card -->
                    <div class="location-card">
                        <h3>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            Address
                        </h3>
                        <p class="address-text">${location.fullAddress}</p>
                        <button class="copy-btn" onclick="copyAddress('${location.fullAddress}')">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                            </svg>
                            Copy Address
                        </button>
                    </div>
                    
                    <!-- Parking Info -->
                    ${location.parking.available ? `
                    <div class="location-card">
                        <h3>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="6" width="18" height="12" rx="2" ry="2"></rect>
                                <line x1="3" y1="12" x2="21" y2="12"></line>
                                <line x1="12" y1="6" x2="12" y2="12"></line>
                            </svg>
                            Parking
                        </h3>
                        <div class="parking-info">
                            <p><strong>${location.parking.type}</strong></p>
                            <p>Capacity: ${location.parking.capacity}</p>
                            <p>${location.parking.description}</p>
                        </div>
                    </div>
                    ` : ''}
                    
                    <!-- Accessibility Info -->
                    <div class="location-card">
                        <h3>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path>
                                <path d="M12 18V6"></path>
                            </svg>
                            Getting There
                        </h3>
                        <div class="accessibility-info">
                            ${location.accessibility.wheelchairAccessible ? 
                                '<p><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Wheelchair accessible</p>' : ''}
                            <p><strong>Public Transport:</strong> ${location.accessibility.publicTransport}</p>
                            <p><strong>Walking:</strong> ${location.accessibility.walkingDistance}</p>
                        </div>
                    </div>
                    
                    <!-- Landmarks -->
                    ${location.landmarks && location.landmarks.length > 0 ? `
                    <div class="location-card">
                        <h3>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                                <polyline points="9 22 9 12 15 12 15 22"></polyline>
                            </svg>
                            Nearby Landmarks
                        </h3>
                        <ul class="landmarks-list">
                            ${location.landmarks.map(landmark => `<li>${landmark}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}
                </div>
            </div>
            
            <!-- Nearby Places -->
            ${location.nearbyPlaces && location.nearbyPlaces.length > 0 ? `
            <div class="nearby-places-section">
                <h3>Nearby Places</h3>
                <div class="nearby-places-grid">
                    ${location.nearbyPlaces.map(place => `
                        <div class="nearby-place-card">
                            <div class="place-icon ${place.type}">
                                ${getPlaceIcon(place.type)}
                            </div>
                            <div class="place-info">
                                <h4>${place.name}</h4>
                                <p class="place-distance">${place.distance} away</p>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            ` : ''}
        </section>
    `;
    
    locationSection.innerHTML = locationHTML;
    
    // Initialize map after DOM is ready
    setTimeout(() => initializeEventMap(), 100);
}

// Initialize map for event location
function initializeEventMap() {
    const mapCanvas = document.getElementById('event-map');
    if (!mapCanvas) return;
    
    const location = eventData.location;
    
    // Check if Google Maps is available (you would need to include Google Maps API script)
    if (typeof google !== 'undefined' && google.maps) {
        initGoogleMap(mapCanvas, location);
    } else {
        // Fallback to OpenStreetMap
        initStaticMap(mapCanvas, location);
    }
}

// Initialize Google Map (if available)
function initGoogleMap(container, location) {
    const mapOptions = {
        center: { lat: location.latitude, lng: location.longitude },
        zoom: 15,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: true
    };
    
    mapInstance = new google.maps.Map(container, mapOptions);
    
    // Add marker
    new google.maps.Marker({
        position: { lat: location.latitude, lng: location.longitude },
        map: mapInstance,
        title: location.locationName
    });
}

// Initialize static map (OpenStreetMap fallback)
function initStaticMap(container, location) {
    const lat = location.latitude;
    const lng = location.longitude;
    const zoom = 15;
    
    // Use OpenStreetMap with Leaflet or static tile
    const iframe = document.createElement('iframe');
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.frameBorder = '0';
    iframe.scrolling = 'no';
    iframe.marginHeight = '0';
    iframe.marginWidth = '0';
    iframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng-0.01},${lat-0.01},${lng+0.01},${lat+0.01}&layer=mapnik&marker=${lat},${lng}`;
    iframe.style.border = 'none';
    
    container.innerHTML = '';
    container.appendChild(iframe);
}

// Get icon for place type
function getPlaceIcon(type) {
    const icons = {
        restaurant: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path></svg>',
        hotel: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
        shopping: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>',
        airport: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"></path></svg>'
    };
    return icons[type] || icons.restaurant;
}

// Open address in maps app (platform detection)
function openInMaps(lat, lng, placeName) {
    const userAgent = navigator.userAgent || navigator.vendor || window.opera;
    let mapsUrl;
    
    // iOS
    if (/iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
        mapsUrl = `maps://maps.apple.com/?q=${encodeURIComponent(placeName)}&ll=${lat},${lng}`;
    }
    // Android
    else if (/android/i.test(userAgent)) {
        mapsUrl = `geo:${lat},${lng}?q=${lat},${lng}(${encodeURIComponent(placeName)})`;
    }
    // Desktop - Google Maps
    else {
        mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
    }
    
    window.open(mapsUrl, '_blank');
}

// Open directions to location
function openDirections(lat, lng) {
    const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(mapsUrl, '_blank');
}

// Copy address to clipboard
function copyAddress(address) {
    navigator.clipboard.writeText(address).then(() => {
        const button = event.target.closest('.copy-btn');
        const originalHTML = button.innerHTML;
        button.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Copied!
        `;
        button.style.backgroundColor = '#10b981';
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.style.backgroundColor = '';
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy address:', err);
        alert('Failed to copy address');
    });
}

// Create full-screen booking modal
function createBookingModal() {
    // Check if modal already exists
    if (document.getElementById('booking-modal')) return;
    
    const modalHTML = `
        <div class="booking-modal" id="booking-modal">
            <div class="booking-modal-overlay"></div>
            <div class="booking-modal-content">
                <button class="booking-modal-close" id="close-booking-modal">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
                
                <div class="booking-modal-body">
                    <!-- Step 1: Ticket Selection -->
                    <div class="booking-step active" id="step-ticket-selection">
                        <h2>Select Your Tickets</h2>
                        
                        <div class="booking-summary-header">
                            <h3>${eventData.title}</h3>
                            <p>${formatDate(eventData.startingDate)} - ${formatDate(eventData.endingDate)}</p>
                        </div>
                        
                        <div class="form-group">
                            <label for="modal-ticket-select">Ticket Type</label>
                            <select class="form-control" id="modal-ticket-select">
                                ${eventData.ticketPrices.map((ticket, index) => {
                                    const isEarlyBird = eventData.isEarlyBirdActive && 
                                                      new Date() <= new Date(ticket.earlyBirdEndDate);
                                    const currentPrice = isEarlyBird ? ticket.earlyBirdPrice : ticket.price;
                                    return `<option value="${ticket.id}" ${index === 0 ? 'selected' : ''}>
                                        ${ticket.ticketType} - NAD ${currentPrice.toFixed(2)}
                                        ${isEarlyBird ? ' (Early Bird)' : ''}
                                    </option>`;
                                }).join('')}
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="modal-date-select">Event Date</label>
                            <select class="form-control" id="modal-date-select">
                                ${generateDateOptions()}
                            </select>
                        </div>
                        
                        <div class="form-group">
                            <label for="modal-quantity-select">Number of Tickets</label>
                            <select class="form-control" id="modal-quantity-select">
                                ${[1,2,3,4,5,6,7,8,9,10].map(num => 
                                    `<option value="${num}">${num} Ticket${num > 1 ? 's' : ''}</option>`
                                ).join('')}
                            </select>
                        </div>
                        
                        <div class="booking-price-summary">
                            <div class="price-row">
                                <span>Price per ticket:</span>
                                <span id="modal-price-per-ticket">NAD 0.00</span>
                            </div>
                            <div class="price-row">
                                <span>Quantity:</span>
                                <span id="modal-quantity">1</span>
                            </div>
                            <div class="price-row discount-row" id="modal-discount-row" style="display: none;">
                                <span>Discount:</span>
                                <span id="modal-discount">-NAD 0.00</span>
                            </div>
                            <div class="price-row total-row">
                                <span>Total:</span>
                                <span id="modal-total-price">NAD 0.00</span>
                            </div>
                        </div>
                        
                        <button type="button" class="btn-primary btn-block" id="continue-to-payment">
                            Continue to Payment
                        </button>
                    </div>
                    
                    <!-- Step 2: Payment Selection -->
                    <div class="booking-step" id="step-payment-selection">
                        <button class="btn-back" id="back-to-tickets">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                            Back
                        </button>
                        
                        <h2>Select Payment Method</h2>
                        
                        <div class="booking-summary-compact">
                            <p><strong>Ticket:</strong> <span id="summary-ticket-type"></span></p>
                            <p><strong>Date:</strong> <span id="summary-date"></span></p>
                            <p><strong>Quantity:</strong> <span id="summary-quantity"></span></p>
                            <p class="total"><strong>Total:</strong> <span id="summary-total"></span></p>
                        </div>
                        
                        <div class="payment-methods">
                            <div class="payment-method-card" data-method="card">
                                <input type="radio" id="payment-card" name="payment-method" value="card">
                                <label for="payment-card">
                                    <div class="payment-icon">
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect>
                                            <line x1="1" y1="10" x2="23" y2="10"></line>
                                        </svg>
                                    </div>
                                    <div class="payment-details">
                                        <h3>Credit/Debit Card</h3>
                                        <p>Pay securely with VISA or MasterCard</p>
                                    </div>
                                </label>
                            </div>
                            
                            <div class="payment-method-card" data-method="eft">
                                <input type="radio" id="payment-eft" name="payment-method" value="eft">
                                <label for="payment-eft">
                                    <div class="payment-icon">
                                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                                        </svg>
                                    </div>
                                    <div class="payment-details">
                                        <h3>EFT (Bank Transfer)</h3>
                                        <p>Transfer directly from your bank account</p>
                                    </div>
                                </label>
                            </div>
                        </div>
                        
                        <button type="button" class="btn-primary btn-block" id="continue-to-details" disabled>
                            Continue
                        </button>
                    </div>
                    
                    <!-- Step 3: Payment Details -->
                    <div class="booking-step" id="step-payment-details">
                        <button class="btn-back" id="back-to-payment-method">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="19" y1="12" x2="5" y2="12"></line>
                                <polyline points="12 19 5 12 12 5"></polyline>
                            </svg>
                            Back
                        </button>
                        
                        <!-- Card Payment Details -->
                        <div class="payment-details-section" id="card-payment-details">
                            <h2>Enter Card Details</h2>
                            
                            <form id="card-payment-form">
                                <div class="form-group">
                                    <label for="card-name">Cardholder Name</label>
                                    <input type="text" class="form-control" id="card-name" placeholder="John Doe" required>
                                </div>
                                
                                <div class="form-group">
                                    <label for="card-number">Card Number</label>
                                    <input type="text" class="form-control" id="card-number" placeholder="1234 5678 9012 3456" maxlength="19" required>
                                </div>
                                
                                <div class="form-row">
                                    <div class="form-group">
                                        <label for="card-expiry">Expiry Date</label>
                                        <input type="text" class="form-control" id="card-expiry" placeholder="MM/YY" maxlength="5" required>
                                    </div>
                                    
                                    <div class="form-group">
                                        <label for="card-cvv">CVV</label>
                                        <input type="text" class="form-control" id="card-cvv" placeholder="123" maxlength="4" required>
                                    </div>
                                </div>
                                
                                <div class="payment-amount-display">
                                    <div class="amount-label">Amount to be charged:</div>
                                    <div class="amount-value" id="card-amount">NAD 0.00</div>
                                </div>
                                
                                <div class="payment-security-notice">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                                    </svg>
                                    <span>Your payment is secure and encrypted</span>
                                </div>
                                
                                <button type="submit" class="btn-primary btn-block" id="process-card-payment">
                                    <span id="card-btn-text">Process Payment</span>
                                    <span id="card-btn-loading" style="display: none;">Processing...</span>
                                </button>
                            </form>
                        </div>
                        
                        <!-- EFT Payment Details -->
                        <div class="payment-details-section" id="eft-payment-details">
                            <h2>EFT Payment Details</h2>
                            <p class="eft-intro">Please transfer the total amount to the following bank account:</p>
                            
                            <div class="bank-details">
                                <div class="bank-detail-row">
                                    <span class="label">Bank Name:</span>
                                    <span class="value">First National Bank (FNB)</span>
                                </div>
                                <div class="bank-detail-row">
                                    <span class="label">Account Name:</span>
                                    <span class="value">Music Events Namibia</span>
                                </div>
                                <div class="bank-detail-row">
                                    <span class="label">Account Number:</span>
                                    <span class="value">62 1234 5678 9</span>
                                    <button class="btn-copy" onclick="copyToClipboard('62 1234 5678 9')">Copy</button>
                                </div>
                                <div class="bank-detail-row">
                                    <span class="label">Branch Code:</span>
                                    <span class="value">280172</span>
                                    <button class="btn-copy" onclick="copyToClipboard('280172')">Copy</button>
                                </div>
                                <div class="bank-detail-row highlight">
                                    <span class="label">Reference:</span>
                                    <span class="value" id="eft-reference">REF-${generateReference()}</span>
                                    <button class="btn-copy" onclick="copyToClipboard(document.getElementById('eft-reference').textContent)">Copy</button>
                                </div>
                                <div class="bank-detail-row highlight">
                                    <span class="label">Amount:</span>
                                    <span class="value" id="eft-amount">NAD 0.00</span>
                                </div>
                            </div>
                            
                            <div class="eft-instructions">
                                <h3>Important Instructions:</h3>
                                <ol>
                                    <li>Use the reference number above when making the transfer</li>
                                    <li>Ensure the exact amount is transferred</li>
                                    <li>Keep your proof of payment</li>
                                    <li>Your booking will be confirmed within 24 hours after payment verification</li>
                                    <li>You'll receive a confirmation email once payment is verified</li>
                                </ol>
                            </div>
                            
                            <button type="button" class="btn-primary btn-block" id="confirm-eft-payment">
                                I Have Made the Transfer
                            </button>
                        </div>
                    </div>
                    
                    <!-- Step 4: Confirmation -->
                    <div class="booking-step" id="step-confirmation">
                        <div class="confirmation-content">
                            <div class="confirmation-icon">
                                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="#17adc3" stroke-width="2">
                                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                    <polyline points="22 4 12 14.01 9 11.01"></polyline>
                                </svg>
                            </div>
                            <h2>Payment Successful!</h2>
                            <p class="confirmation-message" id="confirmation-message"></p>
                            
                            <!-- QR Code and Ticket ID (shown for card payments) -->
                            <div class="ticket-qr-section" id="ticket-qr-section" style="display: none;">
                                <div class="qr-code-display">
                                    <canvas id="qr-canvas" width="200" height="200"></canvas>
                                </div>
                                <div class="ticket-id-display">
                                    <div class="ticket-id-label">Ticket ID:</div>
                                    <div class="ticket-id-value" id="ticket-id-value"></div>
                                    <button class="btn-copy-ticket" onclick="copyToClipboard(document.getElementById('ticket-id-value').textContent)">
                                        Copy Ticket ID
                                    </button>
                                </div>
                                <div class="ticket-notice">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <circle cx="12" cy="12" r="10"></circle>
                                        <line x1="12" y1="16" x2="12" y2="12"></line>
                                        <line x1="12" y1="8" x2="12.01" y2="8"></line>
                                    </svg>
                                    <p>You can find your ticket and QR code in your profile under "My Tickets". You can also request it to be sent to your email from there.</p>
                                </div>
                            </div>
                            
                            <div class="confirmation-details">
                                <div class="detail-row">
                                    <span>Reference Number:</span>
                                    <span id="confirm-reference"></span>
                                </div>
                                <div class="detail-row">
                                    <span>Event:</span>
                                    <span id="confirm-event"></span>
                                </div>
                                <div class="detail-row">
                                    <span>Tickets:</span>
                                    <span id="confirm-tickets"></span>
                                </div>
                                <div class="detail-row">
                                    <span>Total Paid:</span>
                                    <span id="confirm-total"></span>
                                </div>
                            </div>
                            
                            <div class="confirmation-actions">
                                <button type="button" class="btn-primary" onclick="window.location.href='/my-tickets'">
                                    View My Tickets
                                </button>
                                <button type="button" class="btn-secondary" onclick="closeBookingModal()">
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Set up modal event listeners
    setupModalEventListeners();
}

// Generate date options for booking
function generateDateOptions() {
    const startDate = new Date(eventData.startingDate);
    const endDate = new Date(eventData.endingDate);
    const options = [];
    
    for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        options.push(`<option value="${dateStr}">${formatDate(dateStr)}</option>`);
    }
    
    return options.join('');
}

// Generate reference number
function generateReference() {
    return Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 5).toUpperCase();
}

// Copy to clipboard function
function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        // Show temporary feedback
        const button = event.target;
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.style.backgroundColor = '#10b981';
        setTimeout(() => {
            button.textContent = originalText;
            button.style.backgroundColor = '';
        }, 2000);
    });
}

// Setup modal event listeners
function setupModalEventListeners() {
    const modal = document.getElementById('booking-modal');
    const closeBtn = document.getElementById('close-booking-modal');
    const overlay = modal.querySelector('.booking-modal-overlay');
    
    // Close modal
    closeBtn.addEventListener('click', closeBookingModal);
    overlay.addEventListener('click', closeBookingModal);
    
    // Ticket selection updates
    const ticketSelect = document.getElementById('modal-ticket-select');
    const dateSelect = document.getElementById('modal-date-select');
    const quantitySelect = document.getElementById('modal-quantity-select');
    
    ticketSelect.addEventListener('change', updateModalPricing);
    quantitySelect.addEventListener('change', updateModalPricing);
    
    // Navigation buttons
    document.getElementById('continue-to-payment').addEventListener('click', () => {
        showBookingStep('step-payment-selection');
    });
    
    document.getElementById('back-to-tickets').addEventListener('click', () => {
        showBookingStep('step-ticket-selection');
    });
    
    document.getElementById('back-to-payment-method').addEventListener('click', () => {
        showBookingStep('step-payment-selection');
    });
    
    // Payment method selection
    const paymentMethodCards = document.querySelectorAll('.payment-method-card');
    paymentMethodCards.forEach(card => {
        card.addEventListener('click', () => {
            const radio = card.querySelector('input[type="radio"]');
            radio.checked = true;
            document.getElementById('continue-to-details').disabled = false;
        });
    });
    
    document.getElementById('continue-to-details').addEventListener('click', () => {
        const selectedMethod = document.querySelector('input[name="payment-method"]:checked').value;
        showPaymentDetails(selectedMethod);
    });
    
    // Card payment form
    const cardForm = document.getElementById('card-payment-form');
    if (cardForm) {
        cardForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processCardPayment();
        });
        
        // Format card number
        const cardNumberInput = document.getElementById('card-number');
        cardNumberInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\s/g, '');
            let formattedValue = value.match(/.{1,4}/g)?.join(' ') || value;
            e.target.value = formattedValue;
        });
        
        // Format expiry date
        const cardExpiryInput = document.getElementById('card-expiry');
        cardExpiryInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length >= 2) {
                value = value.slice(0, 2) + '/' + value.slice(2, 4);
            }
            e.target.value = value;
        });
        
        // CVV numbers only
        const cardCvvInput = document.getElementById('card-cvv');
        cardCvvInput.addEventListener('input', function(e) {
            e.target.value = e.target.value.replace(/\D/g, '');
        });
    }
    
    // EFT payment
    document.getElementById('confirm-eft-payment').addEventListener('click', confirmEFTPayment);
    
    // Initialize pricing
    updateModalPricing();
}

// Update modal pricing
function updateModalPricing() {
    const ticketId = document.getElementById('modal-ticket-select').value;
    const quantity = parseInt(document.getElementById('modal-quantity-select').value);
    
    const selectedTicket = eventData.ticketPrices.find(t => t.id == ticketId);
    if (!selectedTicket) return;
    
    const isEarlyBird = eventData.isEarlyBirdActive && 
                      new Date() <= new Date(selectedTicket.earlyBirdEndDate);
    
    let basePrice = isEarlyBird ? selectedTicket.earlyBirdPrice : selectedTicket.price;
    let discount = 0;
    let discountText = '';
    
    // Apply group discount
    if (quantity >= 4 && selectedTicket.groupDiscount) {
        discount = basePrice * quantity * selectedTicket.groupDiscount;
        discountText = `${(selectedTicket.groupDiscount * 100)}% Group Discount`;
    }
    
    const subtotal = basePrice * quantity;
    const total = subtotal - discount;
    
    // Update display
    document.getElementById('modal-price-per-ticket').textContent = `NAD ${basePrice.toFixed(2)}`;
    document.getElementById('modal-quantity').textContent = quantity;
    document.getElementById('modal-total-price').textContent = `NAD ${total.toFixed(2)}`;
    
    const discountRow = document.getElementById('modal-discount-row');
    if (discount > 0) {
        document.getElementById('modal-discount').textContent = `-NAD ${discount.toFixed(2)}`;
        discountRow.style.display = 'flex';
    } else {
        discountRow.style.display = 'none';
    }
    
    // Store in global state
    currentBookingData = {
        ticketId: ticketId,
        ticketType: selectedTicket.ticketType,
        date: document.getElementById('modal-date-select').value,
        quantity: quantity,
        pricePerTicket: basePrice,
        totalPrice: total,
        discount: discount
    };
}

// Show booking step
function showBookingStep(stepId) {
    // Hide all steps
    document.querySelectorAll('.booking-step').forEach(step => {
        step.classList.remove('active');
    });
    
    // Show selected step
    document.getElementById(stepId).classList.add('active');
    
    // Update summary if going to payment selection
    if (stepId === 'step-payment-selection') {
        document.getElementById('summary-ticket-type').textContent = currentBookingData.ticketType;
        document.getElementById('summary-date').textContent = formatDate(currentBookingData.date);
        document.getElementById('summary-quantity').textContent = `${currentBookingData.quantity} ticket${currentBookingData.quantity > 1 ? 's' : ''}`;
        document.getElementById('summary-total').textContent = `NAD ${currentBookingData.totalPrice.toFixed(2)}`;
    }
}

// Show payment details
function showPaymentDetails(method) {
    showBookingStep('step-payment-details');
    
    // Hide all payment detail sections
    document.getElementById('card-payment-details').style.display = 'none';
    document.getElementById('eft-payment-details').style.display = 'none';
    
    // Show selected payment method details
    if (method === 'card') {
        document.getElementById('card-payment-details').style.display = 'block';
        document.getElementById('card-amount').textContent = `NAD ${currentBookingData.totalPrice.toFixed(2)}`;
    } else if (method === 'eft') {
        document.getElementById('eft-payment-details').style.display = 'block';
        document.getElementById('eft-amount').textContent = `NAD ${currentBookingData.totalPrice.toFixed(2)}`;
    }
}

// Process card payment
function processCardPayment() {
    // Show loading state
    const btnText = document.getElementById('card-btn-text');
    const btnLoading = document.getElementById('card-btn-loading');
    const btn = document.getElementById('process-card-payment');
    
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    btn.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        showConfirmation('card');
        
        // Reset button state
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        btn.disabled = false;
    }, 2500);
}

// Confirm EFT payment
function confirmEFTPayment() {
    showConfirmation('eft');
}

// Show confirmation
function showConfirmation(paymentMethod) {
    const reference = generateReference();
    const ticketId = generateTicketId();
    
    showBookingStep('step-confirmation');
    
    if (paymentMethod === 'card') {
        document.getElementById('confirmation-message').textContent = 
            'Your payment has been processed successfully!';
        
        // Show QR code section
        const qrSection = document.getElementById('ticket-qr-section');
        qrSection.style.display = 'block';
        
        // Generate QR code
        generateQRCode(ticketId);
        
        // Display ticket ID
        document.getElementById('ticket-id-value').textContent = ticketId;
        
    } else {
        document.getElementById('confirmation-message').textContent = 
            'Thank you for your booking! We will verify your payment within 24 hours and send your tickets via email.';
        
        // Hide QR code section for EFT
        document.getElementById('ticket-qr-section').style.display = 'none';
    }
    
    document.getElementById('confirm-reference').textContent = reference;
    document.getElementById('confirm-event').textContent = eventData.title;
    document.getElementById('confirm-tickets').textContent = 
        `${currentBookingData.quantity} x ${currentBookingData.ticketType}`;
    document.getElementById('confirm-total').textContent = `NAD ${currentBookingData.totalPrice.toFixed(2)}`;
}

// Generate ticket ID
function generateTicketId() {
    const prefix = 'TKT';
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substr(2, 6).toUpperCase();
    return `${prefix}-${timestamp}-${random}`;
}

// Generate QR code using canvas
function generateQRCode(ticketId) {
    const canvas = document.getElementById('qr-canvas');
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Set background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Generate simple QR-like pattern (for demo - in production use a QR library)
    const gridSize = 10;
    const cellSize = canvas.width / gridSize;
    
    // Use ticket ID to seed the pattern
    const seed = ticketId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            // Create pseudo-random pattern based on position and seed
            const value = (i * gridSize + j + seed) % 3;
            if (value === 0) {
                ctx.fillStyle = '#283b89';
                ctx.fillRect(i * cellSize, j * cellSize, cellSize - 1, cellSize - 1);
            }
        }
    }
    
    // Add corner markers (typical of QR codes)
    ctx.fillStyle = '#283b89';
    const markerSize = cellSize * 3;
    
    // Top-left
    ctx.strokeStyle = '#283b89';
    ctx.lineWidth = cellSize;
    ctx.strokeRect(cellSize/2, cellSize/2, markerSize, markerSize);
    
    // Top-right
    ctx.strokeRect(canvas.width - markerSize - cellSize/2, cellSize/2, markerSize, markerSize);
    
    // Bottom-left
    ctx.strokeRect(cellSize/2, canvas.height - markerSize - cellSize/2, markerSize, markerSize);
}

// Open booking modal
function openBookingModal(ticketId = null, date = null, quantity = null) {
    const modal = document.getElementById('booking-modal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Reset to first step
    showBookingStep('step-ticket-selection');
    
    // Pre-fill values if provided
    if (ticketId) {
        document.getElementById('modal-ticket-select').value = ticketId;
    }
    if (date) {
        document.getElementById('modal-date-select').value = date;
    }
    if (quantity) {
        document.getElementById('modal-quantity-select').value = quantity;
    }
    
    // Update pricing with pre-filled or default values
    updateModalPricing();
}

// Close booking modal
function closeBookingModal() {
    const modal = document.getElementById('booking-modal');
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// Render event header information
function renderEventHeader() {
    document.getElementById('event-title').textContent = eventData.title;
    document.getElementById('event-rating').textContent = eventData.rating.toFixed(1);
    document.getElementById('rating-count').textContent = `(${eventData.totalReviews} reviews)`;
    document.getElementById('event-location').textContent = `${eventData.location.locationName}, ${eventData.location.city}`;
    document.getElementById('event-dates').textContent = `${formatDate(eventData.startingDate)} - ${formatDate(eventData.endingDate)}`;
}

// Render gallery
function renderGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = eventData.photos.map(photo => `
        <div class="gallery-item">
            <img src="${photo.photoUrl}" alt="${eventData.title}" class="gallery-image">
        </div>
    `).join('');
}

// Render "Why book now" section
function renderWhyBookNow() {
    const whyBookNowSection = document.getElementById('why-book-now');
    if (!whyBookNowSection) return;
    
    whyBookNowSection.innerHTML = `
        <h2>Why book now?</h2>
        <div class="why-book-now-list">
            ${eventData.whyBookNow.map(item => `
                <div class="why-book-now-item">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                    <span>${item}</span>
                </div>
            `).join('')}
        </div>
    `;
}

// Render highlights
function renderHighlights() {
    const isMusicEvent = eventData.category.categoryName === "Music";
    
    const highlights = [
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle></svg>',
            title: "Multiple Performance Stages",
            description: "Five distinct performance areas including Main Stage, Jazz Lounge, Electronic Zone, and Local Artist Pavilion."
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle></svg>',
            title: "Star-Studded Lineup",
            description: "Featuring 15+ international and local artists including Grammy winners and emerging talents."
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>',
            title: "24/7 Safety & Security",
            description: "Professional security personnel on site 24/7 with medical stations and trained first responders."
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>',
            title: "Food & Beverage Options",
            description: "Over 20 food vendors offering diverse cuisines including local Namibian specialties and international dishes."
        }
    ];
    
    const highlightsGrid = document.getElementById('highlights-grid');
    highlightsGrid.innerHTML = highlights.map(h => `
        <div class="highlight-card">
            <div class="highlight-icon">${h.icon}</div>
            <h3 class="highlight-title">${h.title}</h3>
            <p class="highlight-description">${h.description}</p>
        </div>
    `).join('');
}

// Render schedule
function renderSchedule() {
    document.getElementById('start-date').textContent = formatDate(eventData.startingDate);
    document.getElementById('end-date').textContent = formatDate(eventData.endingDate);
    document.getElementById('daily-schedule').textContent = 
        `${formatTime(eventData.startTime)} - ${formatTime(eventData.endTime)}`;
}

// Render agenda
function renderAgenda() {
    const agendaContainer = document.getElementById('agenda-container');
    agendaContainer.innerHTML = eventData.agenda.map(item => `
        <div class="agenda-item">
            <div class="agenda-header">
                <div class="agenda-time">${formatTime(item.agendaTime)}</div>
                <h3 class="agenda-title">${item.description}</h3>
            </div>
            ${item.speaker ? `<p class="agenda-speaker">By: ${item.speaker}</p>` : ''}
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
    const ticketsContainer = document.getElementById('tickets-container');
    ticketsContainer.innerHTML = eventData.ticketPrices.map((ticket, index) => {
        const isEarlyBird = eventData.isEarlyBirdActive && 
                          new Date() <= new Date(ticket.earlyBirdEndDate);
        const currentPrice = isEarlyBird ? ticket.earlyBirdPrice : ticket.price;
        
        return `
            <div class="ticket-card ${index === 0 ? 'selected' : ''}" data-ticket-id="${ticket.id}">
                <div class="ticket-header">
                    <h3 class="ticket-name">${ticket.ticketType}</h3>
                    <div class="ticket-price">
                        <span class="price-current">NAD ${currentPrice.toFixed(2)}</span>
                        ${isEarlyBird && ticket.price !== currentPrice ? 
                          `<span class="price-original">NAD ${ticket.price.toFixed(2)}</span>` : ''}
                    </div>
                    ${isEarlyBird && ticket.price !== currentPrice ? 
                      `<div class="price-discount">20% off early bird</div>` : ''}
                </div>
                <p class="ticket-description">${ticket.description}</p>
                <div class="ticket-availability">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                    </svg>
                    <span>Only ${eventData.ticketAvailability[ticket.ticketType].available} left</span>
                </div>
            </div>
        `;
    }).join('');
}

// Render sponsors
function renderSponsors() {
    const sponsorsContainer = document.getElementById('sponsors-container');
    sponsorsContainer.innerHTML = eventData.sponsors.map(sponsor => `
        <div class="sponsor-card">
            <div class="sponsor-logo">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                </svg>
            </div>
            <h4 class="sponsor-name">${sponsor.companyName}</h4>
        </div>
    `).join('');
}

// Render group and family section
function renderGroupFamilySection() {
    const section = document.getElementById('group-family-section');
    if (!section) return;
    
    section.innerHTML = `
        <h2>Group & Family Bookings</h2>
        <div class="group-family-rows">
            <div class="group-family-card">
                <h3>Group Discounts</h3>
                <p>Get 15% off for groups of 4 or more tickets</p>
                <button class="btn-primary" onclick="openBookingModal()">Book Group Tickets</button>
            </div>
            <div class="group-family-card">
                <h3>Family Packages</h3>
                <p>30% off for children (2+ adults required)</p>
                <button class="btn-primary" onclick="openBookingModal()">Book Family Tickets</button>
            </div>
        </div>
    `;
}

// Render reviews
function renderReviews() {
    const reviewsContainer = document.getElementById('reviews-container');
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
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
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
    document.getElementById('organizer-name').textContent = eventData.company.companyName;
    document.getElementById('organizer-rating').textContent = "4.7";
}

// Setup countdown timer
function setupCountdownTimer() {
    const countdownTimer = document.getElementById('countdown-timer');
    if (!countdownTimer || !eventData.earlyBirdEndDate) return;
    
    function updateCountdown() {
        const now = new Date();
        const endDate = new Date(eventData.earlyBirdEndDate);
        const timeLeft = endDate - now;
        
        if (timeLeft <= 0) {
            countdownTimer.style.display = 'none';
            return;
        }
        
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        
        countdownTimer.innerHTML = `
            <div class="countdown-label">Early Bird Offer Ends In:</div>
            <div class="countdown">
                <div class="countdown-item">
                    <div class="countdown-number">${days}</div>
                    <div class="countdown-unit">days</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-number">${hours}</div>
                    <div class="countdown-unit">hours</div>
                </div>
                <div class="countdown-item">
                    <div class="countdown-number">${minutes}</div>
                    <div class="countdown-unit">minutes</div>
                </div>
            </div>
        `;
        
        countdownTimer.style.display = 'block';
    }
    
    updateCountdown();
    setInterval(updateCountdown, 60000); // Update every minute
}

// Initialize sidebar booking form
function initializeSidebarBookingForm() {
    const ticketSelect = document.getElementById('ticket-select');
    const dateSelect = document.getElementById('date-select');
    
    if (!ticketSelect || !dateSelect) return;
    
    // Populate ticket select
    ticketSelect.innerHTML = eventData.ticketPrices.map((ticket, index) => {
        const isEarlyBird = eventData.isEarlyBirdActive && 
                          new Date() <= new Date(ticket.earlyBirdEndDate);
        const currentPrice = isEarlyBird ? ticket.earlyBirdPrice : ticket.price;
        return `<option value="${ticket.id}" ${index === 0 ? 'selected' : ''}>
            ${ticket.ticketType} - NAD ${currentPrice.toFixed(2)}
        </option>`;
    }).join('');
    
    // Populate date select
    dateSelect.innerHTML = generateDateOptions();
    
    // Update pricing on change
    ticketSelect.addEventListener('change', updateSidebarPricing);
    document.getElementById('tickets').addEventListener('change', updateSidebarPricing);
    
    updateSidebarPricing();
}

// Update sidebar pricing
function updateSidebarPricing() {
    const ticketId = document.getElementById('ticket-select').value;
    const quantity = parseInt(document.getElementById('tickets').value);
    
    const selectedTicket = eventData.ticketPrices.find(t => t.id == ticketId);
    if (!selectedTicket) return;
    
    const isEarlyBird = eventData.isEarlyBirdActive && 
                      new Date() <= new Date(selectedTicket.earlyBirdEndDate);
    
    let basePrice = isEarlyBird ? selectedTicket.earlyBirdPrice : selectedTicket.price;
    
    // Apply group discount
    if (quantity >= 4 && selectedTicket.groupDiscount) {
        basePrice = basePrice * (1 - selectedTicket.groupDiscount);
    }
    
    const total = basePrice * quantity;
    
    document.getElementById('price-per-ticket').textContent = `NAD ${basePrice.toFixed(2)}`;
    document.getElementById('ticket-count').textContent = quantity;
    document.getElementById('total-price').textContent = `NAD ${total.toFixed(2)}`;
}

// Setup event listeners
function setupEventListeners() {
    // Book Now button - open modal with pre-filled data from sidebar
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Get values from sidebar form
            const sidebarTicketId = document.getElementById('ticket-select').value;
            const sidebarDate = document.getElementById('date-select').value;
            const sidebarQuantity = document.getElementById('tickets').value;
            
            // Open modal and pre-fill with sidebar values
            openBookingModal(sidebarTicketId, sidebarDate, sidebarQuantity);
        });
    }
    
    // Wishlist button
    const wishlistBtn = document.getElementById('wishlist-btn');
    if (wishlistBtn) {
        wishlistBtn.addEventListener('click', function() {
            this.innerHTML = `
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"></path>
                </svg>
                Added to Wishlist
            `;
            this.disabled = true;
        });
    }
    
    // Write review button
    const writeReviewBtn = document.getElementById('write-review-btn');
    const reviewModal = document.getElementById('review-modal');
    const closeReviewModal = document.getElementById('close-review-modal');
    
    if (writeReviewBtn && reviewModal) {
        writeReviewBtn.addEventListener('click', () => {
            reviewModal.classList.add('active');
        });
        
        closeReviewModal.addEventListener('click', () => {
            reviewModal.classList.remove('active');
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === reviewModal) {
                reviewModal.classList.remove('active');
            }
        });
    }
    
    // Share buttons
    const shareButtons = document.querySelectorAll('.share-btn');
    shareButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const platform = this.classList.contains('facebook') ? 'Facebook' : 
                           this.classList.contains('twitter') ? 'Twitter' : 'WhatsApp';
            alert(`Sharing on ${platform}...`);
        });
    });
    
    // Contact organizer button
    const contactBtn = document.querySelector('.organizer-contact .btn-secondary');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            window.location.href = `mailto:${eventData.company.contactEmail}`;
        });
    }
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