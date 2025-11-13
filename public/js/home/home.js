// Dummy data for popular events
const popularEvents = [
    {
        id: 1,
        title: 'Summer Music Festival',
        image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Windhoek',
        country: 'Namibia',
        date: 'Dec 20-22, 2023',
        rating: 4.8,
        reviewCount: 124,
        organizer: 'Music Events Namibia',
        category: 'Music'
    },
    {
        id: 2,
        title: 'Tech Conference 2023',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Windhoek',
        country: 'Namibia',
        date: 'Jan 15-17, 2024',
        rating: 4.6,
        reviewCount: 89,
        organizer: 'Innovation Hub',
        category: 'Business'
    },
    {
        id: 3,
        title: 'Food & Wine Expo',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Swakopmund',
        country: 'Namibia',
        date: 'Feb 10-12, 2024',
        rating: 4.9,
        reviewCount: 203,
        organizer: 'Culinary Society',
        category: 'Food'
    }
];

// Dummy data for popular activities
const popularActivities = [
    {
        id: 1,
        title: 'Desert Safari Adventure',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Swakopmund',
        country: 'Namibia',
        duration: '4 hours',
        rating: 4.7,
        reviewCount: 156,
        organizer: 'Desert Adventures',
        category: 'Adventure'
    },
    {
        id: 2,
        title: 'Kayaking Experience',
        image: 'https://images.unsplash.com/photo-1504851149312-7a075b496cc7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Walvis Bay',
        country: 'Namibia',
        duration: '2 hours',
        rating: 4.5,
        reviewCount: 92,
        organizer: 'Water Sports Club',
        category: 'Water Sports'
    },
    {
        id: 3,
        title: 'Cultural Heritage Tour',
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Windhoek',
        country: 'Namibia',
        duration: '3 hours',
        rating: 4.8,
        reviewCount: 178,
        organizer: 'Heritage Tours',
        category: 'Cultural'
    }
];

// Dummy data for popular attractions
const popularAttractions = [
    {
        id: 1,
        title: 'Sossusvlei Dunes',
        image: 'https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Sossusvlei',
        country: 'Namibia',
        category: 'Natural',
        rating: 4.9,
        reviewCount: 342,
        organizer: 'Namib Desert Park',
        bestTime: 'Sunrise'
    },
    {
        id: 2,
        title: 'Etosha National Park',
        image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Outjo',
        country: 'Namibia',
        category: 'Wildlife',
        rating: 4.8,
        reviewCount: 298,
        organizer: 'Etosha Conservation',
        bestTime: 'Early Morning'
    },
    {
        id: 3,
        title: 'Christuskirche',
        image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Windhoek',
        country: 'Namibia',
        category: 'Historical',
        rating: 4.6,
        reviewCount: 127,
        organizer: 'City Heritage',
        bestTime: 'Anytime'
    }
];



// Function to create event card HTML
function createEventCard(event) {
    return `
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
                            <span>${event.city}, ${event.country}</span>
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
                            <span>${event.organizer}</span>
                        </div>
                    </div>
                    <div class="card-footer">
                        <div class="rating">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <span>${event.rating}</span>
                            <span class="rating-count">(${event.reviewCount} reviews)</span>
                        </div>
                        <div class="category">${event.category}</div>
                    </div>
                </div>
            </div>
        </a>
    `;
}

// Function to create activity card HTML
function createActivityCard(activity) {
    return `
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
                            <span>${activity.city}, ${activity.country}</span>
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
                            <span>${activity.organizer}</span>
                        </div>
                    </div>
                    <div class="card-footer">
                        <div class="rating">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <span>${activity.rating}</span>
                            <span class="rating-count">(${activity.reviewCount} reviews)</span>
                        </div>
                        <div class="category">${activity.category}</div>
                    </div>
                </div>
            </div>
        </a>
    `;
}

// Function to create attraction card HTML
function createAttractionCard(attraction) {
    return `
        <a href="/attractions/${attraction.id}" class="card-link">
            <div class="card attraction-card">
                <div class="card-image-container">
                    <img src="${attraction.image}" alt="${attraction.title}" class="card-image" loading="lazy">
                    <div class="card-badge attraction-badge">Attraction</div>
                </div>
                <div class="card-content">
                    <h3 class="card-title">${attraction.title}</h3>
                    <div class="card-meta">
                        <div class="home-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span>${attraction.city}, ${attraction.country}</span>
                        </div>
                        <div class="home-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"></circle>
                                <line x1="12" y1="8" x2="12" y2="12"></line>
                                <line x1="12" y1="16" x2="12.01" y2="16"></line>
                            </svg>
                            <span>${attraction.category}</span>
                        </div>
                        <div class="home-meta-item">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                            <span>${attraction.organizer}</span>
                        </div>
                    </div>
                    <div class="card-footer">
                        <div class="rating">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                            </svg>
                            <span>${attraction.rating}</span>
                            <span class="rating-count">(${attraction.reviewCount} reviews)</span>
                        </div>
                        <div class="best-time">${attraction.bestTime}</div>
                    </div>
                </div>
            </div>
        </a>
    `;
}

// Function to populate cards
function populateCards() {
    console.log('populateCards running');
    // Populate events
    const eventsGrid = document.getElementById('events-grid');
    if (!eventsGrid) {
        console.error('events-grid not found');
    } else {
        console.log('events-grid found');
        eventsGrid.innerHTML = popularEvents.map(event => createEventCard(event)).join('');
    }

    // Populate activities
    const activitiesGrid = document.getElementById('activities-grid');
    if (!activitiesGrid) {
        console.error('activities-grid not found');
    } else {
        console.log('activities-grid found');
        activitiesGrid.innerHTML = popularActivities.map(activity => createActivityCard(activity)).join('');
    }

    // Populate attractions
    const attractionsGrid = document.getElementById('attractions-grid');
    if (!attractionsGrid) {
        console.error('attractions-grid not found');
    } else {
        console.log('attractions-grid found');
        attractionsGrid.innerHTML = popularAttractions.map(attraction => createAttractionCard(attraction)).join('');
    }
}

// Remove event listener so populateCards is only called from script-imports.js
// window.onload = populateCards;
// document.addEventListener('DOMContentLoaded', populateCards);