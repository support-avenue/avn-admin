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
        // Additional location data for map component
        fullAddress: "Namib-Naukluft National Park, Sossusvlei, ǁKaras Region, Namibia",
        entryPoint: "Sesriem Gate - Main entrance to Namib-Naukluft Park",
        parking: {
            available: true,
            type: "Free parking",
            capacity: "200 vehicles",
            description: "Ample parking at Sesriem entrance and within the park. 4x4 parking available near Sossusvlei pan."
        },
        accessibility: {
            wheelchairAccessible: false,
            publicTransport: "Limited - Tour operators from Windhoek and Swakopmund available",
            walkingDistance: "Walking through sand dunes required - moderate to difficult terrain"
        },
        landmarks: [
            "Sesriem Canyon - 1km from entrance",
            "Dune 45 - Most accessible and famous dune",
            "Big Daddy - Tallest dune at 325m",
            "Dead Vlei - Ancient dried clay pan with dead trees"
        ],
        nearbyPlaces: [
            { name: "Sesriem Campsite", distance: "5km", type: "accommodation" },
            { name: "Desert Lodge", distance: "8km", type: "hotel" },
            { name: "Sossusvlei Lodge", distance: "12km", type: "hotel" },
            { name: "Sesriem Canyon", distance: "1km", type: "landmark" }
        ],
        distances: {
            fromWindhoek: "350km (4.5 hours drive)",
            fromSwakopmund: "360km (5 hours drive)",
            fromSesriem: "65km (1.5 hours drive on gravel)"
        },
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
        city: "Sossusvlei",
        country: "Namibia",
        organizer: "Desert Adventures",
        rating: 4.7,
        reviewCount: 45,
        category: "Photography",
        price: "NAD 850",
        type: "event"
    },
    {
        id: 2,
        title: "Sunrise Yoga Retreat",
        image: "https://images.unsplash.com/photo-1544367563-00fcf361f2d6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        date: "Jan 5, 2024",
        city: "Sossusvlei",
        country: "Namibia",
        organizer: "Zen Desert",
        rating: 4.8,
        reviewCount: 62,
        category: "Wellness",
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
        city: "Sossusvlei",
        country: "Namibia",
        organizer: "Namib Sky",
        rating: 4.9,
        reviewCount: 128,
        category: "Adventure",
        price: "NAD 2,500",
        type: "activity"
    },
    {
        id: 2,
        title: "4x4 Desert Exploration",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        duration: "4 hours",
        city: "Sossusvlei",
        country: "Namibia",
        organizer: "Desert Explorers",
        rating: 4.6,
        reviewCount: 89,
        category: "Adventure",
        price: "NAD 1,200",
        type: "activity"
    },
    {
        id: 3,
        title: "Stargazing Experience",
        image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=400&q=80",
        duration: "3 hours",
        city: "Sossusvlei",
        country: "Namibia",
        organizer: "Namib Nights",
        rating: 4.8,
        reviewCount: 76,
        category: "Nature",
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
        comment: "The dunes are stunning and worth the drive. Bring plenty of water and start early to avoid the heat. The landscape is otherworldly. A must-see in Namibia!",
        createdAt: "2023-11-28T16:45:00Z"
    }
];

// Global state
let currentBookingData = {
    date: null,
    visitors: 1,
    entryTime: null,
    totalPrice: 0
};

// Map instance
let mapInstance = null;

// Initialize attraction details page
function initAttractionDetails() {
    const attractionTitle = document.getElementById('attraction-title');
    const galleryGrid = document.getElementById('gallery-grid');
    
    if (!attractionTitle || !galleryGrid) {
        console.warn('[DEBUG] Not on attraction details page, skipping initAttractionDetails');
        return;
    }

    // Render attraction data
    renderAttractionHeader();
    renderGallery();
    renderHighlights();
    renderPricingInfo();
    renderSafetyRules();
    renderLocationMap(); // NEW: Render location and map section
    renderAssociatedEvents();
    renderAssociatedActivities();
    renderReviews();
    renderOrganizerInfo();
    
    // Set up event listeners
    setupEventListeners();
    
    // Initialize booking form in sidebar
    initializeSidebarBookingForm();
}

// NEW: Render location and map section
function renderLocationMap() {
    const locationSection = document.getElementById('location-section');
    if (!locationSection) {
        console.warn('[DEBUG] Location section not found, skipping map render');
        return;
    }
    
    const location = attractionData.location;
    
    // Build location HTML
    const locationHTML = `
        <section class="location-section">
            <h2>Location & Getting Here</h2>
            
            <div class="location-grid">
                <!-- Map Container -->
                <div class="map-container">
                    <div class="map-canvas" id="attraction-map"></div>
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
                    <!-- Entry Point Card -->
                    <div class="location-card highlight">
                        <h3>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            Entry Point
                        </h3>
                        <p class="entry-point-text"><strong>${location.entryPoint}</strong></p>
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
                    
                    <!-- Transportation Info -->
                    <div class="location-card">
                        <h3>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="6" width="18" height="12" rx="2" ry="2"></rect>
                                <circle cx="8" cy="16" r="2"></circle>
                                <circle cx="16" cy="16" r="2"></circle>
                                <path d="M3 6h18v4H3z"></path>
                            </svg>
                            Transportation
                        </h3>
                        <p>${attractionData.transportation}</p>
                        <div class="distances-info">
                            <p><strong>Distances:</strong></p>
                            <ul>
                                <li>From Windhoek: ${location.distances.fromWindhoek}</li>
                                <li>From Swakopmund: ${location.distances.fromSwakopmund}</li>
                                <li>From Sesriem Gate: ${location.distances.fromSesriem}</li>
                            </ul>
                        </div>
                    </div>
                    
                    <!-- Accessibility Info -->
                    <div class="location-card">
                        <h3>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <path d="M12 16v-4"></path>
                                <path d="M12 8h.01"></path>
                            </svg>
                            Access Information
                        </h3>
                        <div class="accessibility-info">
                            ${location.accessibility.wheelchairAccessible ? 
                                '<p><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Wheelchair accessible</p>' : 
                                '<p><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg> Not wheelchair accessible - terrain is challenging</p>'}
                            <p><strong>Public Transport:</strong> ${location.accessibility.publicTransport}</p>
                            <p><strong>Terrain:</strong> ${location.accessibility.walkingDistance}</p>
                        </div>
                    </div>
                    
                    <!-- Key Landmarks -->
                    ${location.landmarks && location.landmarks.length > 0 ? `
                    <div class="location-card">
                        <h3>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            Key Landmarks
                        </h3>
                        <ul class="landmarks-list">
                            ${location.landmarks.map(landmark => `<li>${landmark}</li>`).join('')}
                        </ul>
                    </div>
                    ` : ''}
                </div>
            </div>
            
            <!-- Nearby Accommodations -->
            ${location.nearbyPlaces && location.nearbyPlaces.length > 0 ? `
            <div class="nearby-places-section">
                <h3>Nearby Accommodations & Facilities</h3>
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
            
            <!-- Best Times to Visit -->
            <div class="best-times-section">
                <h3>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                    Best Times to Visit
                </h3>
                <p class="best-times-text">${attractionData.bestTimesToVisit}</p>
                <p class="time-note">Visit during these times for the best lighting and cooler temperatures. Sunrise is particularly spectacular for photography.</p>
            </div>
        </section>
    `;
    
    locationSection.innerHTML = locationHTML;
    
    // Initialize map after DOM is ready
    setTimeout(() => initializeAttractionMap(), 100);
}

// Initialize map for attraction location
function initializeAttractionMap() {
    const mapCanvas = document.getElementById('attraction-map');
    if (!mapCanvas) return;
    
    const location = attractionData.location;
    
    // Check if Google Maps is available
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
        zoom: 13,
        mapTypeControl: true,
        streetViewControl: false,
        fullscreenControl: true,
        mapTypeId: 'satellite' // Use satellite view for desert landscapes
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
    
    const iframe = document.createElement('iframe');
    iframe.width = '100%';
    iframe.height = '100%';
    iframe.frameBorder = '0';
    iframe.scrolling = 'no';
    iframe.marginHeight = '0';
    iframe.marginWidth = '0';
    iframe.src = `https://www.openstreetmap.org/export/embed.html?bbox=${lng-0.05},${lat-0.05},${lng+0.05},${lat+0.05}&layer=mapnik&marker=${lat},${lng}`;
    iframe.style.border = 'none';
    
    container.innerHTML = '';
    container.appendChild(iframe);
}

// Get icon for place type
function getPlaceIcon(type) {
    const icons = {
        accommodation: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
        hotel: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>',
        landmark: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
        restaurant: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"></path><path d="M7 2v20"></path><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"></path></svg>'
    };
    return icons[type] || icons.landmark;
}

// Open location in maps app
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

// Render attraction header
function renderAttractionHeader() {
    const titleEl = document.getElementById('attraction-title');
    const ratingEl = document.getElementById('attraction-rating');
    const countEl = document.getElementById('rating-count');
    const locationEl = document.getElementById('attraction-location');
    
    // Only update if elements exist
    if (titleEl) titleEl.textContent = attractionData.title;
    if (ratingEl) ratingEl.textContent = attractionData.rating.toFixed(1);
    if (countEl) countEl.textContent = `(${attractionData.totalReviews} reviews)`;
    if (locationEl) locationEl.textContent = `${attractionData.location.city}, ${attractionData.location.country}`;
    
    console.log('[DEBUG] Attraction header rendered');
}

// Render gallery
function renderGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    if (!galleryGrid) {
        console.warn('[DEBUG] Gallery grid not found');
        return;
    }
    
    galleryGrid.innerHTML = attractionData.photos.map(photo => `
        <div class="gallery-item">
            <img src="${photo.photoUrl}" alt="${attractionData.title}" class="gallery-image">
        </div>
    `).join('');
    
    console.log('[DEBUG] Gallery rendered with', attractionData.photos.length, 'photos');
}

// Render highlights
function renderHighlights() {
    const highlightsGrid = document.getElementById('highlights-grid');
    if (!highlightsGrid) {
        console.warn('[DEBUG] Highlights grid not found');
        return;
    }
    
    const highlights = [
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>',
            title: "UNESCO World Heritage",
            description: "Part of the iconic Namib Desert, one of Earth's oldest deserts"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>',
            title: "Natural Wonder",
            description: "Dunes reaching over 300 meters - among the world's tallest"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>',
            title: "Photography Paradise",
            description: "Spectacular landscape perfect for sunrise and sunset photography"
        },
        {
            icon: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>',
            title: "Unique Ecosystem",
            description: "Home to rare desert-adapted wildlife and ancient trees"
        }
    ];
    
    highlightsGrid.innerHTML = highlights.map(h => `
        <div class="highlight-card">
            <div class="highlight-icon">${h.icon}</div>
            <h3 class="highlight-title">${h.title}</h3>
            <p class="highlight-description">${h.description}</p>
        </div>
    `).join('');
    
    console.log('[DEBUG] Highlights rendered');
}

// Render pricing information
function renderPricingInfo() {
    const pricingInfo = document.getElementById('pricing-info');
    if (!pricingInfo) {
        console.warn('[DEBUG] Pricing info element not found');
        return;
    }
    
    pricingInfo.innerHTML = `
        <div class="pricing-card">
            <h3>Entry Fees</h3>
            <div class="price-list">
                <div class="price-item">
                    <span class="price-label">Adults:</span>
                    <span class="price-value">NAD 150</span>
                </div>
                <div class="price-item">
                    <span class="price-label">Children (Under 16):</span>
                    <span class="price-value">NAD 75</span>
                </div>
                <div class="price-item">
                    <span class="price-label">Namibian Citizens:</span>
                    <span class="price-value">NAD 50</span>
                </div>
            </div>
            <p class="pricing-note">Valid for same-day entry. Annual passes available at park offices.</p>
        </div>
    `;
    
    console.log('[DEBUG] Pricing info rendered');
}

// Render safety rules
function renderSafetyRules() {
    const safetyRulesEl = document.getElementById('safety-rules');
    const whatToBringEl = document.getElementById('what-to-bring');
    
    if (safetyRulesEl) {
        safetyRulesEl.innerHTML = attractionData.safetyRules.map(rule => `<li>${rule}</li>`).join('');
    }
    
    // What to bring
    if (whatToBringEl) {
        const items = attractionData.whatToBring.split(', ');
        whatToBringEl.innerHTML = `
            <ul>
                ${items.map(item => `<li>${item}</li>`).join('')}
            </ul>
        `;
    }
    
    console.log('[DEBUG] Safety rules rendered');
}

// Render associated events
function renderAssociatedEvents() {
    const grid = document.getElementById('associated-events-grid');
    if (!grid) {
        console.warn('[DEBUG] Associated events grid not found');
        return;
    }
    
    if (associatedEvents.length === 0) {
        grid.innerHTML = '<p style="text-align: center; color: #6b7280; padding: 2rem;">No associated events available at this time.</p>';
        return;
    }
    
    grid.innerHTML = associatedEvents.map(event => `
        <a href="/events/${event.id}" class="card-link">
            <div class="card event-card">
                <div class="card-image-container">
                    <img src="${event.image}" alt="${event.title}" class="card-image" loading="lazy">
                    <div class="card-badge event-badge">Event</div>
                </div>
                <div class="card-content">
                    <h3 class="card-title">${event.title}</h3>
                    <div class="card-meta">
                        <div class="home-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span>${event.city || 'Sossusvlei'}, ${event.country || 'Namibia'}</span>
                        </div>
                        <div class="home-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                                <line x1="16" y1="2" x2="16" y2="6"></line>
                                <line x1="8" y1="2" x2="8" y2="6"></line>
                                <line x1="3" y1="10" x2="21" y2="10"></line>
                            </svg>
                            <span>${event.date}</span>
                        </div>
                        <div class="home-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                            <span>${event.organizer || 'Event Organizer'}</span>
                        </div>
                    </div>
                    <div class="card-footer">
                        <div class="rating">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <span>${event.rating}</span>
                            <span class="rating-count">(${event.reviewCount || 0} reviews)</span>
                        </div>
                        <div class="category">${event.category || 'Event'}</div>
                    </div>
                </div>
            </div>
        </a>
    `).join('');
    
    console.log('[DEBUG] Rendered', associatedEvents.length, 'associated events');
}

// Render associated activities
function renderAssociatedActivities() {
    const grid = document.getElementById('associated-activities-grid');
    if (!grid) {
        console.warn('[DEBUG] Associated activities grid not found');
        return;
    }
    
    if (associatedActivities.length === 0) {
        grid.innerHTML = '<p style="text-align: center; color: #6b7280; padding: 2rem;">No associated activities available at this time.</p>';
        return;
    }
    
    grid.innerHTML = associatedActivities.map(activity => `
        <a href="/activities/${activity.id}" class="card-link">
            <div class="card activity-card">
                <div class="card-image-container">
                    <img src="${activity.image}" alt="${activity.title}" class="card-image" loading="lazy">
                    <div class="card-badge activity-badge">Activity</div>
                </div>
                <div class="card-content">
                    <h3 class="card-title">${activity.title}</h3>
                    <div class="card-meta">
                        <div class="home-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span>${activity.city || 'Sossusvlei'}, ${activity.country || 'Namibia'}</span>
                        </div>
                        <div class="home-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <polyline points="12 6 12 12 16 14"></polyline>
                            </svg>
                            <span>${activity.duration}</span>
                        </div>
                        <div class="home-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                            <span>${activity.organizer || 'Activity Organizer'}</span>
                        </div>
                    </div>
                    <div class="card-footer">
                        <div class="rating">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <span>${activity.rating}</span>
                            <span class="rating-count">(${activity.reviewCount || 0} reviews)</span>
                        </div>
                        <div class="category">${activity.category || 'Activity'}</div>
                    </div>
                </div>
            </div>
        </a>
    `).join('');
    
    console.log('[DEBUG] Rendered', associatedActivities.length, 'associated activities');
}

// Render reviews
function renderReviews() {
    const reviewsContainer = document.getElementById('reviews-container');
    if (!reviewsContainer) {
        console.warn('[DEBUG] Reviews container not found');
        return;
    }
    
    if (reviewsData.length === 0) {
        reviewsContainer.innerHTML = '<p style="text-align: center; color: #6b7280; padding: 2rem;">No reviews yet. Be the first to review!</p>';
        return;
    }
    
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
    
    console.log('[DEBUG] Rendered', reviewsData.length, 'reviews');
}

// Render organizer info
function renderOrganizerInfo() {
    const organizerNameEl = document.getElementById('organizer-name');
    const organizerRatingEl = document.getElementById('organizer-rating');
    
    if (organizerNameEl) organizerNameEl.textContent = attractionData.company.companyName;
    if (organizerRatingEl) organizerRatingEl.textContent = "4.6";
    
    console.log('[DEBUG] Organizer info rendered');
}

// Initialize sidebar booking form
function initializeSidebarBookingForm() {
    const visitDate = document.getElementById('visit-date');
    const visitorsSelect = document.getElementById('visitors');
    
    if (!visitDate || !visitorsSelect) return;
    
    // Set min date to today
    const today = new Date().toISOString().split('T')[0];
    visitDate.min = today;
    visitDate.value = today;
    
    visitorsSelect.addEventListener('change', updateSidebarPricing);
    visitDate.addEventListener('change', updateSidebarPricing);
    document.getElementById('entry-time').addEventListener('change', updateSidebarPricing);
    
    updateSidebarPricing();
}

// Update sidebar pricing
function updateSidebarPricing() {
    const visitors = parseInt(document.getElementById('visitors').value);
    
    // Parse pricing from string (NAD 150 per adult, NAD 75 per child)
    const adultPrice = 150;
    const childPrice = 75;
    
    document.getElementById('adult-price').textContent = `NAD ${adultPrice}`;
    document.getElementById('child-price').textContent = `NAD ${childPrice}`;
    document.getElementById('visitor-count').textContent = visitors;
    
    // Simplified calculation (assuming all adults)
    const total = adultPrice * visitors;
    document.getElementById('estimated-total').textContent = `NAD ${total.toFixed(2)}`;
    
    currentBookingData = {
        date: document.getElementById('visit-date').value,
        visitors: visitors,
        entryTime: document.getElementById('entry-time').value,
        totalPrice: total
    };
}

// Setup event listeners
function setupEventListeners() {
    // Plan Visit button - opens Google Maps directions
    const bookingForm = document.getElementById('booking-form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Open Google Maps with directions to the attraction
            const lat = attractionData.location.latitude;
            const lng = attractionData.location.longitude;
            window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank');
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
    
    // Contact manager button
    const contactBtn = document.querySelector('.organizer-contact .btn-secondary');
    if (contactBtn) {
        contactBtn.addEventListener('click', () => {
            window.location.href = `mailto:${attractionData.company.contactEmail}`;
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

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initAttractionDetails);

// Make functions globally accessible for onclick handlers
window.openInMaps = openInMaps;
window.openDirections = openDirections;
window.copyAddress = copyAddress;