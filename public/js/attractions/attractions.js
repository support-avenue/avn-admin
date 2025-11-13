// Sample attractions data
const attractionsData = [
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
        bestTime: 'Sunrise',
        description: 'Experience the breathtaking beauty of the highest sand dunes in the world.'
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
        bestTime: 'Early Morning',
        description: 'Witness incredible wildlife in one of Africa\'s premier safari destinations.'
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
        bestTime: 'Anytime',
        description: 'Visit the iconic Lutheran church built in 1907, a symbol of Windhoek.'
    },
    {
        id: 4,
        title: 'Fish River Canyon',
        image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Keetmanshoop',
        country: 'Namibia',
        category: 'Natural',
        rating: 4.7,
        reviewCount: 203,
        organizer: 'Canyon Tours',
        bestTime: 'Morning',
        description: 'Explore the second largest canyon in the world with stunning views.'
    },
    {
        id: 5,
        title: 'Kolmanskop Ghost Town',
        image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Lüderitz',
        country: 'Namibia',
        category: 'Historical',
        rating: 4.5,
        reviewCount: 178,
        organizer: 'Historical Sites',
        bestTime: 'Midday',
        description: 'Step back in time to explore the abandoned diamond mining town.'
    },
    {
        id: 6,
        title: 'Cape Cross Seal Reserve',
        image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&q=80',
        city: 'Swakopmund',
        country: 'Namibia',
        category: 'Wildlife',
        rating: 4.8,
        reviewCount: 156,
        organizer: 'Marine Conservation',
        bestTime: 'Morning',
        description: 'Observe thousands of Cape fur seals in their natural habitat.'
    }
];

// Sample categories data
const categoriesData = [
    'All',
    'Natural',
    'Wildlife',
    'Historical',
    'Cultural',
    'Adventure',
    'Beaches',
    'Museums'
];

// State management
let currentAttractions = [...attractionsData];
let currentCategory = 'All';
let currentSearch = '';
let currentPage = 1;
const itemsPerPage = 6;

// DOM Elements
const attractionsGrid = document.getElementById('attractions-grid');
const categoriesContainer = document.getElementById('categories-container');
const searchInput = document.getElementById('attraction-search');
const resultsInfo = document.getElementById('results-info');
const loadMoreBtn = document.getElementById('load-more-btn');

// Function to create attraction card HTML
function createAttractionCard(attraction) {
    return `
        <div class="card attraction-card" data-id="${attraction.id}">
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
            <div class="card-actions">
                <a href="/attractions/edit/${attraction.id}" class="btn-secondary edit-btn">Edit</a>
                <button class="btn-danger delete-btn" data-id="${attraction.id}">Delete</button>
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

// Function to render attractions
function renderAttractions(attractions) {
    if (attractions.length === 0) {
        attractionsGrid.innerHTML = `
            <div class="no-results">
                <h3>No attractions found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        resultsInfo.textContent = 'No attractions found';
        loadMoreBtn.style.display = 'none';
        return;
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedAttractions = attractions.slice(startIndex, endIndex);

    attractionsGrid.innerHTML = paginatedAttractions.map(attraction => createAttractionCard(attraction)).join('');

    // Update results info
    const totalItems = attractions.length;
    const startItem = startIndex + 1;
    const endItem = Math.min(endIndex, totalItems);
    resultsInfo.textContent = `Showing ${startItem}-${endItem} of ${totalItems} attractions`;

    // Show/hide load more button
    if (endIndex >= totalItems) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
    }

    // Add click event to entire card (excluding buttons)
    document.querySelectorAll('.attraction-card').forEach(card => {
        card.addEventListener('click', function(e) {
            // Check if the click was on a button or inside the actions area
            if (e.target.closest('.card-actions') || e.target.closest('.edit-btn') || e.target.closest('.delete-btn')) {
                return; // Don't navigate if clicking on action buttons
            }
            
            // Navigate to attraction details page
            const attractionId = this.getAttribute('data-id');
            window.location.href = `/attractions/${attractionId}`;
        });
    });

    // Add event listeners to delete buttons
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click from firing
            const id = parseInt(this.getAttribute('data-id'));
            handleDeleteAttraction(id);
        });
    });

    // Add event listeners to edit buttons
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent card click from firing
        });
    });
}

// Function to handle delete attraction
function handleDeleteAttraction(id) {
    if (confirm('Are you sure you want to delete this attraction? This action cannot be undone.')) {
        // Remove the attraction from the data array
        currentAttractions = currentAttractions.filter(attraction => attraction.id !== id);
        attractionsData = attractionsData.filter(attraction => attraction.id !== id);
        
        // Re-render the attractions
        renderAttractions(currentAttractions);
    }
}

// Function to render categories
function renderCategories() {
    categoriesContainer.innerHTML = categoriesData.map(category => createCategoryBadge(category)).join('');
    
    // Add event listeners to category badges
    document.querySelectorAll('.category-badge').forEach(badge => {
        badge.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            filterByCategory(category);
        });
    });
}

// Function to filter attractions by category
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
    
    // Filter attractions
    if (category === 'All') {
        currentAttractions = [...attractionsData];
    } else {
        currentAttractions = attractionsData.filter(attraction => attraction.category === category);
    }
    
    // Apply search filter if exists
    if (currentSearch) {
        currentAttractions = currentAttractions.filter(attraction => 
            attraction.title.toLowerCase().includes(currentSearch.toLowerCase()) ||
            attraction.description.toLowerCase().includes(currentSearch.toLowerCase()) ||
            attraction.city.toLowerCase().includes(currentSearch.toLowerCase()) ||
            attraction.organizer.toLowerCase().includes(currentSearch.toLowerCase())
        );
    }
    
    renderAttractions(currentAttractions);
}

// Function to search attractions
function searchAttractions(searchTerm) {
    currentSearch = searchTerm;
    currentPage = 1;
    
    // Filter attractions
    if (currentCategory === 'All') {
        currentAttractions = [...attractionsData];
    } else {
        currentAttractions = attractionsData.filter(attraction => attraction.category === currentCategory);
    }
    
    // Apply search filter
    if (searchTerm) {
        currentAttractions = currentAttractions.filter(attraction => 
            attraction.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            attraction.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
            attraction.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
            attraction.organizer.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }
    
    renderAttractions(currentAttractions);
}

// Function to load more attractions
function loadMoreAttractions() {
    currentPage++;
    renderAttractions(currentAttractions);
}

// Initialize the page
function initAttractionsPage() {
    // Add the Add Attraction button at the top, after the page header
    const pageHeader = document.querySelector('.page-header');
    if (pageHeader) {
        // Check if the add attraction button already exists to prevent duplicates
        if (!document.querySelector('.add-attraction-container')) {
            const buttonContainer = document.createElement('div');
            buttonContainer.className = 'add-attraction-container';
            buttonContainer.innerHTML = `
                <a href="/attractions/add" class="btn-primary add-attraction-btn">Add Attraction</a>
            `;
            pageHeader.parentNode.insertBefore(buttonContainer, pageHeader.nextSibling);
        }
    }
    
    // Render initial content
    renderCategories();
    renderAttractions(attractionsData);
    
    // Add event listeners
    searchInput.addEventListener('input', function() {
        searchAttractions(this.value);
    });
    
    document.querySelector('.search-btn').addEventListener('click', function() {
        searchAttractions(searchInput.value);
    });
    
    loadMoreBtn.addEventListener('click', loadMoreAttractions);
    
    // Handle Enter key in search input
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchAttractions(this.value);
        }
    });
}

// Initialize when DOM is loaded, but only once
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
        initAttractionsPage();
    });
} else {
    // DOM is already loaded
    initAttractionsPage();
}