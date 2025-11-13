// Sample activities data
const activitiesData = [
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
        category: 'Adventure',
        description: 'Experience the breathtaking beauty of the Namib Desert with our guided safari tour.'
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
        category: 'Water Sports',
        description: 'Paddle through the crystal clear waters and explore the marine life.'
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
        category: 'Cultural',
        description: 'Discover the rich cultural heritage of Namibia through our guided walking tour.'
    },
    {
        id: 4,
        title: 'Mountain Hiking Expedition',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Otjiwarongo',
        country: 'Namibia',
        duration: '6 hours',
        rating: 4.9,
        reviewCount: 203,
        organizer: 'Mountain Guides',
        category: 'Adventure',
        description: 'Challenge yourself with our expert-guided mountain hiking expedition.'
    },
    {
        id: 5,
        title: 'Wildlife Photography Workshop',
        image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Etosha',
        country: 'Namibia',
        duration: '8 hours',
        rating: 4.6,
        reviewCount: 87,
        organizer: 'Nature Photographers',
        category: 'Educational',
        description: 'Learn professional wildlife photography techniques in the heart of Etosha.'
    },
    {
        id: 6,
        title: 'Traditional Cooking Class',
        image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Swakopmund',
        country: 'Namibia',
        duration: '4 hours',
        rating: 4.7,
        reviewCount: 142,
        organizer: 'Local Chefs',
        category: 'Cultural',
        description: 'Master traditional Namibian recipes with local expert chefs.'
    }
];

// Sample categories data
const categoriesData = [
    'All',
    'Adventure',
    'Water Sports',
    'Cultural',
    'Educational',
    'Nature',
    'Historical',
    'Recreational'
];

// State management
let currentActivities = [...activitiesData];
let currentCategory = 'All';
let currentSearch = '';
let currentPage = 1;
const itemsPerPage = 6;

// DOM Elements
const activitiesGrid = document.getElementById('activities-grid');
const categoriesContainer = document.getElementById('categories-container');
const searchInput = document.getElementById('activity-search');
const resultsInfo = document.getElementById('results-info');
const loadMoreBtn = document.getElementById('load-more-btn');

// Function to create activity card HTML
function createActivityCard(activity) {
    return `
        <div class="card activity-card" data-id="${activity.id}">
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
            <div class="card-actions">
                <a href="/activities/edit/${activity.id}" class="btn-secondary edit-btn">Edit</a>
                <button class="btn-danger delete-btn" data-id="${activity.id}">Delete</button>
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

// Function to render activities
function renderActivities(activities) {
    if (activities.length === 0) {
        activitiesGrid.innerHTML = `
            <div class="no-results">
                <h3>No activities found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        resultsInfo.textContent = 'No activities found';
        loadMoreBtn.style.display = 'none';
        return;
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedActivities = activities.slice(startIndex, endIndex);

    activitiesGrid.innerHTML = paginatedActivities.map(activity => createActivityCard(activity)).join('');

    // Update results info
    const totalItems = activities.length;
    const startItem = startIndex + 1;
    const endItem = Math.min(endIndex, totalItems);
    resultsInfo.textContent = `Showing ${startItem}-${endItem} of ${totalItems} activities`;

    // Show/hide load more button
    if (endIndex >= totalItems) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }

    // Add click event to entire card (excluding buttons)
    document.querySelectorAll('.activity-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Check if the click was on a button or inside the actions area
            if (e.target.closest('.card-actions') || e.target.closest('.edit-btn') || e.target.closest('.delete-btn')) {
                return; // Don't navigate if clicking on action buttons
            }
            
            // Navigate to activity details page
            const activityId = this.getAttribute('data-id');
            window.location.href = `/activities/${activityId}`;
        });
    });

    // Add event listeners to delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click from firing
            const id = parseInt(this.getAttribute('data-id'));
            handleDeleteActivity(id);
        });
    });

    // Add event listeners to edit buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click from firing
        });
    });
}

// Function to handle delete activity
function handleDeleteActivity(id) {
    if (confirm('Are you sure you want to delete this activity? This action cannot be undone.')) {
        // Remove the activity from the data array
        currentActivities = currentActivities.filter(activity => activity.id !== id);
        activitiesData = activitiesData.filter(activity => activity.id !== id);
        
        // Re-render the activities
        renderActivities(currentActivities);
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

// Function to filter activities by category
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
    
    // Filter activities
    if (category === 'All') {
        currentActivities = [...activitiesData];
    } else {
        currentActivities = activitiesData.filter(activity => activity.category === category);
    }
    
    // Apply search filter if exists
    if (currentSearch) {
        currentActivities = currentActivities.filter(activity => 
            activity.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
            activity.description.toLowerCase().includes(currentSearch.toLowerCase()) ||
            activity.city.toLowerCase().includes(currentSearch.toLowerCase()) ||
            activity.organizer.toLowerCase().includes(currentSearch.toLowerCase())
        );
    }
    
    renderActivities(currentActivities);
}

// Function to search activities
function searchActivities(searchTerm) {
    currentSearch = searchTerm;
    currentPage = 1;
    
    // Filter activities
    if (currentCategory === 'All') {
        currentActivities = [...activitiesData];
    } else {
        currentActivities = activitiesData.filter(activity => activity.category === currentCategory);
    }
    
    // Apply search filter
    if (searchTerm) {
        currentActivities = currentActivities.filter(activity => 
            activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            activity.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            activity.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
            activity.organizer.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    renderActivities(currentActivities);
}

// Function to load more activities
function loadMoreActivities() {
    currentPage++;
    renderActivities(currentActivities);
}

// Initialize the page
function initActivitiesPage() {
    // Add the Add Activity button at the top, after the page header
    const pageHeader = document.querySelector('.page-header');
    if (pageHeader) {
        const buttonContainer = document.createElement('div');
        buttonContainer.className = 'add-activity-container';
        buttonContainer.innerHTML = `
            <a href="/activities/add" class="btn-primary add-activity-btn">Add Activity</a>
        `;
        pageHeader.parentNode.insertBefore(buttonContainer, pageHeader.nextSibling);
    }
    
    // Render initial content
    renderCategories();
    renderActivities(activitiesData);
    
    // Add event listeners
    searchInput.addEventListener('input', function() {
        searchActivities(this.value);
    });
    
    document.querySelector('.search-btn').addEventListener('click', function() {
        searchActivities(searchInput.value);
    });
    
    loadMoreBtn.addEventListener('click', loadMoreActivities);
    
    // Handle Enter key in search input
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchActivities(this.value);
        }
    });
}

// Initialize when script is loaded
initActivitiesPage();