// Sample user data
const usersData = [
    {
        id: 1,
        firstName: 'John',
        lastName: 'Explorer',
        email: 'john@example.com',
        password: 'hashed_password_1',
        role: 'admin',
        status: 'active',
        bio: 'Adventure seeker and travel enthusiast exploring the world one experience at a time.',
        createdAt: '2023-01-15',
        lastLogin: '2023-12-10',
        profilePicture: null
    },
    {
        id: 2,
        firstName: 'Sarah',
        lastName: 'Johnson',
        email: 'sarah@example.com',
        password: 'hashed_password_2',
        role: 'organizer',
        status: 'active',
        bio: 'Event organizer specializing in music festivals.',
        createdAt: '2023-02-20',
        lastLogin: '2023-12-08',
        profilePicture: null
    },
    {
        id: 3,
        firstName: 'Michael',
        lastName: 'Chen',
        email: 'michael@example.com',
        password: 'hashed_password_3',
        role: 'user',
        status: 'pending',
        bio: 'Travel enthusiast and photographer.',
        createdAt: '2023-03-10',
        lastLogin: '2023-11-25',
        profilePicture: null
    },
    {
        id: 4,
        firstName: 'Emma',
        lastName: 'Williams',
        email: 'emma@example.com',
        password: 'hashed_password_4',
        role: 'manager',
        status: 'active',
        bio: 'Manager at Namib Desert Park.',
        createdAt: '2023-01-25',
        lastLogin: '2023-12-09',
        profilePicture: null
    },
    {
        id: 5,
        firstName: 'David',
        lastName: 'Brown',
        email: 'david@example.com',
        password: 'hashed_password_5',
        role: 'user',
        status: 'suspended',
        bio: 'Adventure seeker.',
        createdAt: '2023-04-05',
        lastLogin: '2023-10-15',
        profilePicture: null
    },
    {
        id: 6,
        firstName: 'Lisa',
        lastName: 'Davis',
        email: 'lisa@example.com',
        password: 'hashed_password_6',
        role: 'organizer',
        status: 'inactive',
        bio: 'Event coordinator for cultural events.',
        createdAt: '2023-05-12',
        lastLogin: '2023-09-20',
        profilePicture: null
    },
    {
        id: 7,
        firstName: 'Robert',
        lastName: 'Taylor',
        email: 'robert@example.com',
        password: 'hashed_password_7',
        role: 'user',
        status: 'active',
        bio: 'Nature lover and hiker.',
        createdAt: '2023-02-18',
        lastLogin: '2023-12-07',
        profilePicture: null
    },
    {
        id: 8,
        firstName: 'Jennifer',
        lastName: 'Wilson',
        email: 'jennifer@example.com',
        password: 'hashed_password_8',
        role: 'admin',
        status: 'active',
        bio: 'System administrator.',
        createdAt: '2023-01-10',
        lastLogin: '2023-12-10',
        profilePicture: null
    }
];

// State management
let currentUsers = [...usersData];
let currentStatusFilter = 'all';
let currentRoleFilter = 'all';
let currentSearch = '';
let currentPage = 1;
const itemsPerPage = 8;

// DOM Elements
const userManagementGrid = document.getElementById('user-management-grid');
const resultsInfo = document.getElementById('results-info');
const loadMoreBtn = document.getElementById('load-more-btn');
const userSearch = document.getElementById('user-search');
const userStatusFilter = document.getElementById('user-status-filter');
const userRoleFilter = document.getElementById('user-role-filter');
const addBtn = document.getElementById('add-user-btn');
const loadMoreContainer = document.getElementById('load-more-container');

// Modal elements
const addUserModal = document.getElementById('add-user-modal');
const editUserModal = document.getElementById('edit-user-modal');
const userDetailsModal = document.getElementById('user-details-modal');
const closeAddUserModal = document.getElementById('close-add-user-modal');
const closeEditUserModal = document.getElementById('close-edit-user-modal');
const closeUserDetailsModal = document.getElementById('close-user-details-modal');
const addUserForm = document.getElementById('add-user-form');
const editUserForm = document.getElementById('edit-user-form');

// Initialize the page
function initUserManagementPage() {
    // Add the Add User button to the header
    const headerContent = document.querySelector('.header-content');
    if (headerContent) {
        const addBtn = document.createElement('button');
        addBtn.className = 'btn-primary add-user-btn';
        addBtn.textContent = 'Add User';
        addBtn.addEventListener('click', function() {
            openAddUserModal();
        });
        headerContent.appendChild(addBtn);
    }
    
    // Render initial content
    renderUsers(currentUsers);
    
    // Add event listeners
    userSearch.addEventListener('input', function() {
        searchUsers(this.value);
    });
    
    userStatusFilter.addEventListener('change', function() {
        currentStatusFilter = this.value;
        filterUsers();
    });
    
    userRoleFilter.addEventListener('change', function() {
        currentRoleFilter = this.value;
        filterUsers();
    });
    
    loadMoreBtn.addEventListener('click', loadMoreUsers);
    
    // Handle Enter key in search input
    userSearch.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            searchUsers(this.value);
        }
    });
    
    // Setup modal event listeners
    setupModalListeners();
}

// Setup modal event listeners
function setupModalListeners() {
    // Close modals
    closeAddUserModal.addEventListener('click', function() {
        addUserModal.classList.remove('active');
    });
    
    closeEditUserModal.addEventListener('click', function() {
        editUserModal.classList.remove('active');
    });
    
    closeUserDetailsModal.addEventListener('click', function() {
        userDetailsModal.classList.remove('active');
    });
    
    // Close modals when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === addUserModal) {
            addUserModal.classList.remove('active');
        }
        if (e.target === editUserModal) {
            editUserModal.classList.remove('active');
        }
        if (e.target === userDetailsModal) {
            userDetailsModal.classList.remove('active');
        }
    });
    
    // Form submissions
    addUserForm.addEventListener('submit', function(e) {
        e.preventDefault();
        addUser();
    });
    
    editUserForm.addEventListener('submit', function(e) {
        e.preventDefault();
        updateUser();
    });
}

// Function to create user card HTML
function createUserCard(user) {
    return `
        <div class="card user-card" data-user-id="${user.id}">
            <div class="card-content">
                <div class="user-avatar">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                </div>
                <div class="user-info">
                    <h3 class="user-name">${user.firstName} ${user.lastName}</h3>
                    <p class="user-email">${user.email}</p>
                    <div class="user-meta">
                        <span class="user-role ${user.role}">${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span>
                        <span class="user-status ${user.status}">${user.status.charAt(0).toUpperCase() + user.status.slice(1)}</span>
                    </div>
                </div>
            </div>
            <div class="card-actions">
                <button class="btn-secondary btn-sm view-btn" data-user-id="${user.id}">View</button>
                <button class="btn-secondary btn-sm edit-btn" data-user-id="${user.id}">Edit</button>
                <button class="btn-danger btn-sm delete-btn" data-user-id="${user.id}">Delete</button>
            </div>
        </div>
    `;
}

// Function to render users
function renderUsers(users) {
    if (users.length === 0) {
        userManagementGrid.innerHTML = `
            <div class="no-results">
                <h3>No users found</h3>
                <p>Try adjusting your search or filter criteria</p>
            </div>
        `;
        resultsInfo.textContent = 'No users found';
        loadMoreContainer.style.display = 'none';
        return;
    }

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedUsers = users.slice(startIndex, endIndex);

    userManagementGrid.innerHTML = paginatedUsers.map(user => createUserCard(user)).join('');

    // Update results info
    const totalItems = users.length;
    const startItem = startIndex + 1;
    const endItem = Math.min(endIndex, totalItems);
    resultsInfo.textContent = `Showing ${startItem}-${endItem} of ${totalItems} users`;

    // Show/hide load more button
    if (endIndex >= totalItems) {
        loadMoreContainer.style.display = 'none';
    } else {
        loadMoreContainer.style.display = 'block';
    }

    // Add event listeners to action buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const userId = parseInt(this.getAttribute('data-user-id'));
            viewUser(userId);
        });
    });

    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const userId = parseInt(this.getAttribute('data-user-id'));
            openEditUserModal(userId);
        });
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const userId = parseInt(this.getAttribute('data-user-id'));
            deleteUser(userId);
        });
    });
}

// Function to search users
function searchUsers(searchTerm) {
    currentSearch = searchTerm.toLowerCase();
    
    // Apply all filters
    let filteredUsers = usersData.filter(user => 
        user.firstName.toLowerCase().includes(currentSearch) ||
        user.lastName.toLowerCase().includes(currentSearch) ||
        user.email.toLowerCase().includes(currentSearch) ||
        user.role.toLowerCase().includes(currentSearch) ||
        user.status.toLowerCase().includes(currentSearch)
    );
    
    // Apply status filter
    if (currentStatusFilter !== 'all') {
        filteredUsers = filteredUsers.filter(user => user.status === currentStatusFilter);
    }
    
    // Apply role filter
    if (currentRoleFilter !== 'all') {
        filteredUsers = filteredUsers.filter(user => user.role === currentRoleFilter);
    }
    
    currentUsers = filteredUsers;
    currentPage = 1;
    renderUsers(currentUsers);
}

// Function to filter users
function filterUsers() {
    let filteredUsers = usersData;
    
    // Apply status filter
    if (currentStatusFilter !== 'all') {
        filteredUsers = filteredUsers.filter(user => user.status === currentStatusFilter);
    }
    
    // Apply role filter
    if (currentRoleFilter !== 'all') {
        filteredUsers = filteredUsers.filter(user => user.role === currentRoleFilter);
    }
    
    // Apply search filter
    if (currentSearch) {
        filteredUsers = filteredUsers.filter(user => 
            user.firstName.toLowerCase().includes(currentSearch) ||
            user.lastName.toLowerCase().includes(currentSearch) ||
            user.email.toLowerCase().includes(currentSearch) ||
            user.role.toLowerCase().includes(currentSearch) ||
            user.status.toLowerCase().includes(currentSearch)
        );
    }
    
    currentUsers = filteredUsers;
    currentPage = 1;
    renderUsers(currentUsers);
}

// Function to load more users
function loadMoreUsers() {
    currentPage++;
    renderUsers(currentUsers);
}

// Function to view user details
function viewUser(userId) {
    const user = usersData.find(u => u.id === userId);
    if (!user) return;
    
    // Populate user details modal
    document.getElementById('user-full-name').textContent = `${user.firstName} ${user.lastName}`;
    document.getElementById('user-email').textContent = user.email;
    document.getElementById('user-status').textContent = user.status.charAt(0).toUpperCase() + user.status.slice(1);
    document.getElementById('user-role').textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    document.getElementById('detail-first-name').textContent = user.firstName;
    document.getElementById('detail-last-name').textContent = user.lastName;
    document.getElementById('detail-role').textContent = user.role.charAt(0).toUpperCase() + user.role.slice(1);
    document.getElementById('detail-status').textContent = user.status.charAt(0).toUpperCase() + user.status.slice(1);
    document.getElementById('detail-created-at').textContent = user.createdAt;
    document.getElementById('detail-last-login').textContent = user.lastLogin;
    document.getElementById('detail-bio').textContent = user.bio || 'No bio available';
    
    // Show modal
    userDetailsModal.classList.add('active');
}

// Function to open edit user modal
function openEditUserModal(userId) {
    const user = usersData.find(u => u.id === userId);
    if (!user) return;
    
    // Populate form fields
    document.getElementById('edit-user-id').value = user.id;
    document.getElementById('edit-first-name').value = user.firstName;
    document.getElementById('edit-last-name').value = user.lastName;
    document.getElementById('edit-email').value = user.email;
    document.getElementById('edit-role').value = user.role;
    document.getElementById('edit-status').value = user.status;
    document.getElementById('edit-bio').value = user.bio || '';
    
    // Show modal
    editUserModal.classList.add('active');
}

// Function to open add user modal
function openAddUserModal() {
    // Reset form
    addUserForm.reset();
    
    // Show modal
    addUserModal.classList.add('active');
}

// Function to add user
function addUser() {
    const formData = new FormData(addUserForm);
    const newUser = {
        id: Math.max(...usersData.map(u => u.id)) + 1,
        firstName: formData.get('firstName'),
        lastName: formData.get('lastName'),
        email: formData.get('email'),
        password: formData.get('password'), // In real app, this would be hashed
        role: formData.get('role'),
        status: formData.get('status') || 'active',
        bio: formData.get('bio'),
        createdAt: new Date().toISOString().split('T')[0],
        lastLogin: null,
        profilePicture: null
    };
    
    // Add to users data
    usersData.push(newUser);
    
    // Update current users
    currentUsers = [...usersData];
    
    // Re-render
    currentPage = 1;
    renderUsers(currentUsers);
    
    // Close modal
    addUserModal.classList.remove('active');
    
    alert('User added successfully!');
}

// Function to update user
function updateUser() {
    const formData = new FormData(editUserForm);
    const userId = parseInt(formData.get('id'));
    
    const userIndex = usersData.findIndex(u => u.id === userId);
    if (userIndex === -1) return;
    
    // Update user data
    usersData[userIndex].firstName = formData.get('firstName');
    usersData[userIndex].lastName = formData.get('lastName');
    usersData[userIndex].email = formData.get('email');
    usersData[userIndex].role = formData.get('role');
    usersData[userIndex].status = formData.get('status');
    usersData[userIndex].bio = formData.get('bio');
    
    // If password is provided, update it
    const newPassword = formData.get('password');
    if (newPassword) {
        usersData[userIndex].password = newPassword; // In real app, this would be hashed
    }
    
    // Update current users
    currentUsers = [...usersData];
    
    // Re-render
    renderUsers(currentUsers);
    
    // Close modal
    editUserModal.classList.remove('active');
    
    alert('User updated successfully!');
}

// Function to delete user
function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
        return;
    }
    
    // Remove from users data
    usersData = usersData.filter(u => u.id !== userId);
    
    // Update current users
    currentUsers = [...usersData];
    
    // Re-render
    currentPage = 1;
    renderUsers(currentUsers);
    
    alert('User deleted successfully!');
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initUserManagementPage);