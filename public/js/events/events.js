// Sample events data
const eventsData = [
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
        category: 'Music',
        description: 'Join us for the biggest music festival of the summer featuring local and international artists.'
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
        category: 'Business',
        description: 'Connect with industry leaders and explore the latest technology trends.'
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
        category: 'Food',
        description: 'Experience the finest local and international cuisine and wines.'
    },
    {
        id: 4,
        title: 'Art Exhibition Opening',
        image: 'https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Windhoek',
        country: 'Namibia',
        date: 'Mar 5-20, 2024',
        rating: 4.7,
        reviewCount: 96,
        organizer: 'National Gallery',
        category: 'Arts',
        description: 'Inaugural exhibition featuring contemporary Namibian artists.'
    },
    {
        id: 5,
        title: 'Sports Championship Finals',
        image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Windhoek',
        country: 'Namibia',
        date: 'Apr 15, 2024',
        rating: 4.5,
        reviewCount: 178,
        organizer: 'Sports Federation',
        category: 'Sports',
        description: 'Witness the thrilling finals of the national championship.'
    },
    {
        id: 6,
        title: 'Cultural Heritage Festival',
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Otjiwarongo',
        country: 'Namibia',
        date: 'May 10-12, 2024',
        rating: 4.8,
        reviewCount: 142,
        organizer: 'Heritage Foundation',
        category: 'Cultural',
        description: 'Celebrate our rich cultural heritage with traditional performances and exhibitions.'
    }
];

// Sample categories data
const categoriesData = [
    'All',
    'Music',
    'Business',
    'Food',
    'Arts',
    'Sports',
    'Cultural',
    'Educational'
];

// State management
let currentEvents = [...eventsData];
let currentCategory = 'All';
let currentSearch = '';
let currentPage = 1;
const itemsPerPage = 6;

// DOM Elements
let eventsGrid;
let categoriesContainer;
let searchInput;
let resultsInfo;
let loadMoreBtn;

// Function to create event card HTML
function createEventCard(event) {
    return `
        <div class="card event-card" data-id="${event.id}">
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
            <div class="card-actions">
                <a href="/events/edit/${event.id}" class="btn-secondary edit-btn">Edit</a>
                <button class="btn-danger delete-btn" data-id="${event.id}">Delete</button>
            </div>
        </div>
    `;
}

// Function to create category badge HTML
function createCategoryBadge(category) {
    const isActive = category === currentCategory;
    return `
        <div class="category-badge ${isActive ? 'active' : ''}" data-category="${category}">
            ${category}
        </div>
    `;
}

// Function to render events
function renderEvents(events) {
    if (events.length === 0) {
        eventsGrid.innerHTML = `
            <div class="no-results">
                <h3>No events found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        resultsInfo.textContent = 'No events found';
        loadMoreBtn.style.display = 'none';
        return;
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedEvents = events.slice(startIndex, endIndex);

    eventsGrid.innerHTML = paginatedEvents.map(event => createEventCard(event)).join('');

    // Update results info
    const totalItems = events.length;
    const startItem = startIndex + 1;
    const endItem = Math.min(endIndex, totalItems);
    resultsInfo.textContent = `Showing ${startItem}-${endItem} of ${totalItems} events`;

    // Show/hide load more button
    if (endIndex >= totalItems) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }

    // Add click event to entire card (excluding buttons)
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Check if the click was on a button or inside the actions area
            if (e.target.closest('.card-actions') || e.target.closest('.edit-btn') || e.target.closest('.delete-btn')) {
                return; // Don't navigate if clicking on action buttons
            }
            
            // Navigate to event details page
            const eventId = this.getAttribute('data-id');
            window.location.href = `/events/${eventId}`;
        });
    });

    // Add event listeners to delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click from firing
            const id = parseInt(this.getAttribute('data-id'));
            handleDeleteEvent(id);
        });
    });

    // Add event listeners to edit buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click from firing
        });
    });
}

// Function to handle delete event
function handleDeleteEvent(id) {
    if (confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
        // Remove the event from the data array
        currentEvents = currentEvents.filter(event => event.id !== id);
        eventsData = eventsData.filter(event => event.id !== id);
        
        // Re-render the events
        renderEvents(currentEvents);
    }
}

// Function to render categories
function renderCategories() {
    if (!categoriesContainer) {
        console.warn('[DEBUG] categoriesContainer not found, removing categories section');
        // Remove the categories section from the DOM if container is not found
        const categoriesSection = document.querySelector('.categories-section');
        if (categoriesSection) {
            categoriesSection.style.display = 'none';
        }
        return;
    }
    categoriesContainer.innerHTML = categoriesData.map(category => createCategoryBadge(category)).join('');
    
    // Add event listeners to category badges
    document.querySelectorAll('.category-badge').forEach(badge => {
        badge.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterByCategory(category);
        });
    });
}

// Function to filter events by category
function filterByCategory(category) {
    currentCategory = category;
    currentPage = 1;
    
    // Update active state of category badges
    document.querySelectorAll('.category-badge').forEach(badge => {
        badge.classList.remove('active');
        if (badge.getAttribute('data-category') === category) {
            badge.classList.add('active');
        }
    });
    
    // Filter events
    if (category === 'All') {
        currentEvents = [...eventsData];
    } else {
        currentEvents = eventsData.filter(event => event.category === category);
    }
    
    // Apply search filter if exists
    if (currentSearch) {
        currentEvents = currentEvents.filter(event => 
            event.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
            event.description.toLowerCase().includes(currentSearch.toLowerCase()) ||
            event.city.toLowerCase().includes(currentSearch.toLowerCase()) ||
            event.organizer.toLowerCase().includes(currentSearch.toLowerCase())
        );
    }
    
    renderEvents(currentEvents);
}

// Function to search events
function searchEvents(searchTerm) {
    currentSearch = searchTerm;
    currentPage = 1;
    
    // Filter events
    if (currentCategory === 'All') {
        currentEvents = [...eventsData];
    } else {
        currentEvents = eventsData.filter(event => event.category === currentCategory);
    }
    
    // Apply search filter
    if (searchTerm) {
        currentEvents = currentEvents.filter(event => 
            event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
            event.organizer.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    renderEvents(currentEvents);
}

// Function to load more events
function loadMoreEvents() {
    currentPage++;
    renderEvents(currentEvents);
}

// Initialize the page
function initializeEventsPage() {
    // Ensure we're on the events page
    if (!document.querySelector('.events-container')) {
        return;
    }
    
    // Check if the add event button already exists to prevent duplicates
    if (document.querySelector('.add-event-container')) {
        return; // Button already exists, don't create another one
    }
    
    // Get DOM elements
    eventsGrid = document.getElementById('events-grid');
    categoriesContainer = document.getElementById('categories-container');
    searchInput = document.getElementById('event-search');
    resultsInfo = document.getElementById('results-info');
    loadMoreBtn = document.getElementById('load-more-btn');
    
    // Check if all required elements exist
    if (!eventsGrid || !categoriesContainer || !searchInput || !resultsInfo || !loadMoreBtn) {
        console.warn('Events page elements not found, skipping initialization');
        return;
    }
    
    // Add the Add Event button at the top, after the page header
    const pageHeader = document.querySelector('.page-header');
    if (pageHeader) {
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'add-event-container';
        buttonContainer.innerHTML = `
            <a href="/events/add" class="btn-primary add-event-btn">Add Event</a>
        `;
        pageHeader.parentNode.insertBefore(buttonContainer, pageHeader.nextSibling);
    }
    
    // Render initial content
    renderCategories();
    renderEvents(eventsData);
    
    // Add event listeners
    searchInput.addEventListener('input', function() {
        searchEvents(this.value);
    });
    
    document.querySelector('.search-btn').addEventListener('click', function() {
        searchEvents(searchInput.value);
    });
    
    loadMoreBtn.addEventListener('click', loadMoreEvents);
    
    // Handle Enter key in search input
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchEvents(this.value);
        }
    });
    
    console.log('Events page initialized successfully');
}

// Initialize when script is loaded, but only once
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initializeEventsPage();
    });
} else {
    // DOM is already loaded
    initializeEventsPage();
}