// editActivity.js - Comprehensive logic for editing activities

$(document).ready(function() {
    // State management
    const state = {
        packageIndex: 0,
        serviceIndex: 0,
        uploadedFiles: [],
        primaryImageIndex: 0,
        existingImages: [], // Store existing images from the server
        removedImageIds: [] // Track images to be removed
    };

    // Activity ID from URL
    const activityId = window.location.pathname.split('/').pop();

    // Initialize the form
    initializeForm();

    function initializeForm() {
        // Load existing activity data
        loadActivityData();
        
        setupImageUpload();
        setupPackageManagement();
        setupServiceManagement();
        setupFormValidation();
        setupDurationCalculation();
        setupEventListeners();
    }

    // ========== LOAD EXISTING ACTIVITY DATA ==========
    function loadActivityData() {
        $.ajax({
            url: `/api/activities/${activityId}`,
            method: 'GET',
            success: function(response) {
                const activity = response.activity;
                populateFormData(activity);
                setupInitialPackages(activity.packages);
                setupInitialServices(activity.servicesAmenities);
                setupInitialImages(activity.photos);
            },
            error: function(xhr, status, error) {
                console.error('Error loading activity data:', error);
                showNotification('error', 'Failed to load activity data. Please try again.');
            }
        });
    }

    function populateFormData(activity) {
        // Basic Information
        $('#activity-title').val(activity.title);
        $('#activity-category').val(activity.categoryId);
        $('#activity-description').val(activity.description);
        $('#activity-theme').val(activity.theme || '');
        $('#activity-age-restriction').val(activity.ageRestriction || 'All ages');
        
        // Location Information
        $('#activity-location').val(activity.location.locationName);
        $('#activity-address').val(activity.location.address);
        $('#activity-city').val(activity.location.city);
        $('#activity-state').val(activity.location.stateProvince || '');
        $('#activity-country').val(activity.location.country);
        $('#activity-postal-code').val(activity.location.postalCode || '');
        $('#activity-latitude').val(activity.location.latitude || '');
        $('#activity-longitude').val(activity.location.longitude || '');
        
        // Schedule Information
        $('#activity-duration').val(activity.durationMinutes);
        $('#activity-capacity').val(activity.capacity);
        $('#activity-start-time').val(activity.startTime);
        $('#activity-end-time').val(activity.endTime);
        
        // Available Days
        if (activity.availableDays) {
            $('input[name="availableDays[]"]').prop('checked', false);
            activity.availableDays.forEach(day => {
                $(`input[name="availableDays[]"][value="${day}"]`).prop('checked', true);
            });
        }
        
        // Guidelines
        $('#activity-what-to-bring').val(activity.whatToBring || '');
        $('#activity-dress-code').val(activity.dressCode || '');
        $('#activity-rules').val(activity.rules || '');
        $('#activity-instructions').val(activity.instructions || '');
        $('#activity-health-security').val(activity.healthSecurity || '');
        
        // Organizer Information
        $('#company-name').val(activity.company.companyName);
        $('#company-website').val(activity.company.website || '');
        $('#company-email').val(activity.company.contactEmail);
        $('#company-phone').val(activity.company.contactPhone);
        $('#company-description').val(activity.company.description || '');
    }

    function setupInitialPackages(packages) {
        // Clear existing packages
        $('#packages-section').empty();
        
        if (packages && packages.length > 0) {
            packages.forEach((pkg, index) => {
                addPackageWithData(pkg, index);
            });
        } else {
            // Add at least one empty package
            addPackage();
        }
        
        updatePackageRemoveButtons();
    }

    function setupInitialServices(services) {
        // Clear existing services
        $('#services-section').empty();
        
        if (services && services.length > 0) {
            services.forEach((service, index) => {
                addServiceWithData(service, index);
            });
        } else {
            // Add at least one empty service
            addService();
        }
        
        updateServiceRemoveButtons();
    }

    function setupInitialImages(photos) {
        state.existingImages = photos || [];
        
        if (photos && photos.length > 0) {
            photos.forEach((photo, index) => {
                addExistingImagePreview(photo, index);
            });
        }
    }

    // ========== IMAGE UPLOAD MANAGEMENT ==========
    function setupImageUpload() {
        // Handle upload area click
        $('#image-upload-area').on('click', function(e) {
            if ($(e.target).closest('.upload-placeholder').length > 0) {
                $('#activity-images').click();
            }
        });

        // Handle file input change
        $('#activity-images').on('change', function(e) {
            handleImageUpload(e.target.files);
            // Reset input to allow same file selection
            this.value = '';
        });

        // Drag and drop handlers
        const uploadArea = $('#image-upload-area')[0];
        
        uploadArea.addEventListener('dragover', function(e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).addClass('drag-over');
        });

        uploadArea.addEventListener('dragleave', function(e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).removeClass('drag-over');
        });

        uploadArea.addEventListener('drop', function(e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).removeClass('drag-over');
            handleImageUpload(e.dataTransfer.files);
        });

        // Remove image handler (both existing and new)
        $(document).on('click', '.remove-image', function() {
            const dataType = $(this).data('type');
            const dataIndex = parseInt($(this).data('index'));
            
            if (dataType === 'existing') {
                removeExistingImage(dataIndex);
            } else {
                removeNewImage(dataIndex);
            }
        });

        // Set primary image handler
        $(document).on('click', '.set-primary', function() {
            const dataType = $(this).data('type');
            const dataIndex = parseInt($(this).data('index'));
            setPrimaryImage(dataType, dataIndex);
        });
    }

    function handleImageUpload(files) {
        const validFiles = [];
        
        // Validate each file
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            
            // Check file type
            if (!file.type.match('image.*')) {
                showNotification('error', `${file.name} is not an image file`);
                continue;
            }

            // Check file size (5MB max)
            if (file.size > 5 * 1024 * 1024) {
                showNotification('error', `${file.name} exceeds 5MB limit`);
                continue;
            }

            validFiles.push(file);
        }

        // Process valid files
        validFiles.forEach(file => {
            const fileIndex = state.uploadedFiles.length;
            state.uploadedFiles.push(file);

            // Create preview
            const reader = new FileReader();
            reader.onload = function(e) {
                addNewImagePreview(fileIndex, file, e.target.result);
            };
            reader.readAsDataURL(file);
        });

        // Update form validation
        updateImageValidation();
    }

    function addNewImagePreview(fileIndex, file, dataUrl) {
        const isPrimary = fileIndex === state.primaryImageIndex && state.existingImages.length === 0;
        
        const previewHtml = `
            <div class="uploaded-image-item" data-file-index="${fileIndex}" data-file-type="new">
                ${isPrimary ? '<span class="primary-badge">Primary</span>' : ''}
                <img src="${dataUrl}" alt="Preview" class="image-preview">
                <div class="image-info">
                    <span class="image-name">${truncateFileName(file.name, 20)}</span>
                    <span class="image-size">${formatFileSize(file.size)}</span>
                </div>
                <div class="image-actions">
                    ${!isPrimary ? `<button type="button" class="btn-secondary btn-sm set-primary" data-type="new" data-index="${fileIndex}">Set as Primary</button>` : ''}
                    <button type="button" class="btn-danger btn-sm remove-image" data-type="new" data-index="${fileIndex}">Remove</button>
                </div>
            </div>
        `;
        
        $('#uploaded-images-preview').append(previewHtml);
    }

    function addExistingImagePreview(photo, photoIndex) {
        const isPrimary = photo.isPrimary;
        
        const previewHtml = `
            <div class="uploaded-image-item" data-photo-index="${photoIndex}" data-file-type="existing">
                ${isPrimary ? '<span class="primary-badge">Primary</span>' : ''}
                <img src="${photo.photoUrl}" alt="Existing Image" class="image-preview">
                <div class="image-info">
                    <span class="image-name">Image ${photoIndex + 1}</span>
                    <span class="image-date">${formatDate(photo.uploadedAt)}</span>
                </div>
                <div class="image-actions">
                    ${!isPrimary ? `<button type="button" class="btn-secondary btn-sm set-primary" data-type="existing" data-index="${photoIndex}">Set as Primary</button>` : ''}
                    <button type="button" class="btn-danger btn-sm remove-image" data-type="existing" data-index="${photoIndex}">Remove</button>
                </div>
            </div>
        `;
        
        $('#uploaded-images-preview').append(previewHtml);
    }

    function removeExistingImage(photoIndex) {
        const photo = state.existingImages[photoIndex];
        if (photo) {
            state.removedImageIds.push(photo.id);
            state.existingImages.splice(photoIndex, 1);
            
            // Remove from DOM
            $(`.uploaded-image-item[data-photo-index="${photoIndex}"][data-file-type="existing"]`).remove();
            
            // Update indices for remaining existing images
            updateExistingImageIndices();
        }
    }

    function removeNewImage(fileIndex) {
        state.uploadedFiles.splice(fileIndex, 1);
        
        // Remove from DOM
        $(`.uploaded-image-item[data-file-index="${fileIndex}"][data-file-type="new"]`).remove();
        
        // Update indices for remaining new images
        updateNewImageIndices();
    }

    function setPrimaryImage(dataType, dataIndex) {
        if (dataType === 'existing') {
            // Set existing image as primary
            state.existingImages.forEach((photo, index) => {
                photo.isPrimary = index === dataIndex;
            });
        } else {
            // Set new image as primary
            state.primaryImageIndex = dataIndex;
        }
        
        // Rebuild all image previews
        rebuildImagePreviews();
    }

    function rebuildImagePreviews() {
        $('#uploaded-images-preview').empty();
        
        // Add existing images
        state.existingImages.forEach((photo, index) => {
            addExistingImagePreview(photo, index);
        });
        
        // Add new images
        state.uploadedFiles.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                addNewImagePreview(index, file, e.target.result);
            };
            reader.readAsDataURL(file);
        });
    }

    function updateExistingImageIndices() {
        $('.uploaded-image-item[data-file-type="existing"]').each(function(index) {
            $(this).attr('data-photo-index', index);
            $(this).find('.remove-image, .set-primary').attr('data-index', index);
        });
    }

    function updateNewImageIndices() {
        $('.uploaded-image-item[data-file-type="new"]').each(function(index) {
            $(this).attr('data-file-index', index);
            $(this).find('.remove-image, .set-primary').attr('data-index', index);
        });
    }

    function updateImageValidation() {
        const uploadArea = $('#image-upload-area');
        const totalImages = state.existingImages.length + state.uploadedFiles.length - state.removedImageIds.length;
        
        if (totalImages > 0) {
            uploadArea.removeClass('has-error');
        }
    }

    // ========== PACKAGE MANAGEMENT ==========
    function setupPackageManagement() {
        $('#add-package-btn').on('click', addPackage);
        $(document).on('click', '.remove-package', function() {
            removePackage($(this).closest('.package-item'));
        });
    }

    function addPackage() {
        const packageIndex = state.packageIndex;
        
        const packageHtml = `
            <div class="package-item" data-package-index="${packageIndex}">
                <div class="package-header">
                    <h4>Package #${packageIndex + 1}</h4>
                    <button type="button" class="btn-danger btn-sm remove-package">Remove</button>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Package Type *</label>
                        <select name="packages[${packageIndex}][packageType]" class="form-control package-type" required>
                            <option value="">Select package type</option>
                            <option value="Standard">Standard</option>
                            <option value="Premium">Premium</option>
                            <option value="VIP">VIP</option>
                            <option value="Group">Group</option>
                            <option value="Family">Family</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Price (NAD) *</label>
                        <input type="number" name="packages[${packageIndex}][price]" 
                               class="form-control package-price" min="0" step="0.01" 
                               placeholder="e.g., 1200.00" required>
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Age Group *</label>
                        <select name="packages[${packageIndex}][ageGroup]" class="form-control package-age-group" required>
                            <option value="all">All Ages</option>
                            <option value="adults">Adults Only</option>
                            <option value="children">Children Only</option>
                            <option value="seniors">Seniors Only</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Duration (minutes)</label>
                        <input type="number" name="packages[${packageIndex}][durationMinutes]" 
                               class="form-control package-duration" min="1" 
                               placeholder="Leave empty to use default">
                        <small class="form-help">Optional: Override default duration</small>
                    </div>
                </div>
                
                <div class="form-group">
                    <label>Package Description *</label>
                    <textarea name="packages[${packageIndex}][description]" 
                              class="form-control package-description" rows="2" 
                              placeholder="e.g., Includes transportation, guide, and refreshments" required></textarea>
                </div>
            </div>
        `;
        
        $('#packages-section').append(packageHtml);
        state.packageIndex++;
        
        updatePackageRemoveButtons();
    }

    function addPackageWithData(pkg, index) {
        const packageHtml = `
            <div class="package-item" data-package-index="${index}">
                <input type="hidden" name="packages[${index}][id]" value="${pkg.id || ''}">
                <div class="package-header">
                    <h4>Package #${index + 1}</h4>
                    <button type="button" class="btn-danger btn-sm remove-package">Remove</button>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Package Type *</label>
                        <select name="packages[${index}][packageType]" class="form-control package-type" required>
                            <option value="">Select package type</option>
                            <option value="Standard" ${pkg.packageType === 'Standard' ? 'selected' : ''}>Standard</option>
                            <option value="Premium" ${pkg.packageType === 'Premium' ? 'selected' : ''}>Premium</option>
                            <option value="VIP" ${pkg.packageType === 'VIP' ? 'selected' : ''}>VIP</option>
                            <option value="Group" ${pkg.packageType === 'Group' ? 'selected' : ''}>Group</option>
                            <option value="Family" ${pkg.packageType === 'Family' ? 'selected' : ''}>Family</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Price (NAD) *</label>
                        <input type="number" name="packages[${index}][price]" 
                               class="form-control package-price" min="0" step="0.01" 
                               value="${pkg.price || ''}" placeholder="e.g., 1200.00" required>
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Age Group *</label>
                        <select name="packages[${index}][ageGroup]" class="form-control package-age-group" required>
                            <option value="all" ${pkg.ageGroup === 'all' ? 'selected' : ''}>All Ages</option>
                            <option value="adults" ${pkg.ageGroup === 'adults' ? 'selected' : ''}>Adults Only</option>
                            <option value="children" ${pkg.ageGroup === 'children' ? 'selected' : ''}>Children Only</option>
                            <option value="seniors" ${pkg.ageGroup === 'seniors' ? 'selected' : ''}>Seniors Only</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Duration (minutes)</label>
                        <input type="number" name="packages[${index}][durationMinutes]" 
                               class="form-control package-duration" min="1" 
                               value="${pkg.durationMinutes || ''}" placeholder="Leave empty to use default">
                        <small class="form-help">Optional: Override default duration</small>
                    </div>
                </div>
                
                <div class="form-group">
                    <label>Package Description *</label>
                    <textarea name="packages[${index}][description]" 
                              class="form-control package-description" rows="2" 
                              placeholder="e.g., Includes transportation, guide, and refreshments" required>${pkg.description || ''}</textarea>
                </div>
            </div>
        `;
        
        $('#packages-section').append(packageHtml);
        state.packageIndex = index + 1;
    }

    function removePackage($packageItem) {
        const packageCount = $('#packages-section .package-item').length;
        
        if (packageCount <= 1) {
            showNotification('warning', 'At least one package is required');
            return;
        }
        
        $packageItem.remove();
        updatePackageNumbers();
        updatePackageRemoveButtons();
    }

    function updatePackageNumbers() {
        $('#packages-section .package-item').each(function(index) {
            $(this).attr('data-package-index', index);
            $(this).find('h4').text(`Package #${index + 1}`);
            
            // Update form element names and values
            $(this).find('input, select, textarea').each(function() {
                const $element = $(this);
                const name = $element.attr('name');
                if (name && name.includes('packages[')) {
                    const newName = name.replace(/packages\[\d+\]/, `packages[${index}]`);
                    $element.attr('name', newName);
                }
                
                // Update hidden ID field if it exists
                if ($element.attr('name') && $element.attr('name').includes('[id]')) {
                    // We don't change the ID field name since it's tied to the package
                }
            });
        });
        
        state.packageIndex = $('#packages-section .package-item').length;
    }

    function updatePackageRemoveButtons() {
        const packageCount = $('#packages-section .package-item').length;
        
        if (packageCount <= 1) {
            $('.remove-package').hide();
        } else {
            $('.remove-package').show();
        }
    }

    // ========== SERVICE MANAGEMENT ==========
    function setupServiceManagement() {
        $('#add-service-btn').on('click', addService);
        $(document).on('click', '.remove-service', function() {
            removeService($(this).closest('.service-item'));
        });
    }

    function addService() {
        const serviceIndex = state.serviceIndex;
        
        const serviceHtml = `
            <div class="service-item" data-service-index="${serviceIndex}">
                <div class="form-row">
                    <div class="form-group">
                        <label>Service/Amenity Name</label>
                        <input type="text" name="services[${serviceIndex}][name]" 
                               class="form-control" placeholder="e.g., Transportation">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <input type="text" name="services[${serviceIndex}][description]" 
                               class="form-control" placeholder="e.g., 4x4 vehicles included">
                    </div>
                    <button type="button" class="btn-danger btn-sm remove-service">Remove</button>
                </div>
            </div>
        `;
        
        $('#services-section').append(serviceHtml);
        state.serviceIndex++;
        
        updateServiceRemoveButtons();
    }

    function addServiceWithData(service, index) {
        const serviceHtml = `
            <div class="service-item" data-service-index="${index}">
                <input type="hidden" name="services[${index}][id]" value="${service.id || ''}">
                <div class="form-row">
                    <div class="form-group">
                        <label>Service/Amenity Name</label>
                        <input type="text" name="services[${index}][name]" 
                               class="form-control" value="${service.name || ''}" 
                               placeholder="e.g., Transportation">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <input type="text" name="services[${index}][description]" 
                               class="form-control" value="${service.description || ''}" 
                               placeholder="e.g., 4x4 vehicles included">
                    </div>
                    <button type="button" class="btn-danger btn-sm remove-service">Remove</button>
                </div>
            </div>
        `;
        
        $('#services-section').append(serviceHtml);
        state.serviceIndex = index + 1;
    }

    function removeService($serviceItem) {
        $serviceItem.remove();
        updateServiceNumbers();
        updateServiceRemoveButtons();
    }

    function updateServiceNumbers() {
        $('#services-section .service-item').each(function(index) {
            $(this).attr('data-service-index', index);
            
            // Update form element names
            $(this).find('input').each(function() {
                const $element = $(this);
                const name = $element.attr('name');
                if (name && name.includes('services[')) {
                    const newName = name.replace(/services\[\d+\]/, `services[${index}]`);
                    $element.attr('name', newName);
                }
            });
        });
        
        state.serviceIndex = $('#services-section .service-item').length;
    }

    function updateServiceRemoveButtons() {
        const serviceCount = $('#services-section .service-item').length;
        
        if (serviceCount <= 1) {
            $('.remove-service').hide();
        } else {
            $('.remove-service').show();
        }
    }

    // ========== DURATION CALCULATION ==========
    function setupDurationCalculation() {
        $('#activity-start-time, #activity-end-time').on('change', function() {
            calculateDuration();
        });
    }

    function calculateDuration() {
        const startTime = $('#activity-start-time').val();
        const endTime = $('#activity-end-time').val();
        
        if (startTime && endTime) {
            const start = parseTime(startTime);
            const end = parseTime(endTime);
            
            let durationMinutes = end - start;
            
            // Handle overnight activities
            if (durationMinutes < 0) {
                durationMinutes += 24 * 60;
            }
            
            $('#activity-duration').val(durationMinutes);
        }
    }

    function parseTime(timeString) {
        const [hours, minutes] = timeString.split(':').map(Number);
        return hours * 60 + minutes;
    }

    // ========== FORM VALIDATION ==========
    function setupFormValidation() {
        // Real-time validation for price fields
        $(document).on('input', '.package-price', function() {
            const value = parseFloat($(this).val());
            if (value < 0) {
                $(this).val('');
                showNotification('error', 'Price cannot be negative');
            }
        });

        // Real-time validation for duration fields
        $(document).on('input', '.package-duration', function() {
            const value = parseInt($(this).val());
            if (value < 0) {
                $(this).val('');
                showNotification('error', 'Duration cannot be negative');
            }
        });

        // Real-time validation for capacity
        $('#activity-capacity').on('input', function() {
            const value = parseInt($(this).val());
            if (value < 1) {
                $(this).val(1);
                showNotification('warning', 'Capacity must be at least 1');
            }
        });

        // Latitude validation
        $('#activity-latitude').on('blur', function() {
            const value = parseFloat($(this).val());
            if (value && (value < -90 || value > 90)) {
                $(this).val('');
                showNotification('error', 'Latitude must be between -90 and 90');
            }
        });

        // Longitude validation
        $('#activity-longitude').on('blur', function() {
            const value = parseFloat($(this).val());
            if (value && (value < -180 || value > 180)) {
                $(this).val('');
                showNotification('error', 'Longitude must be between -180 and 180');
            }
        });
    }

    function validateForm() {
        let isValid = true;
        const errors = [];

        // Validate basic information
        const requiredFields = [
            { selector: '#activity-title', name: 'Activity Title' },
            { selector: '#activity-category', name: 'Category' },
            { selector: '#activity-description', name: 'Description' },
            { selector: '#activity-location', name: 'Location Name' },
            { selector: '#activity-address', name: 'Address' },
            { selector: '#activity-city', name: 'City' },
            { selector: '#activity-country', name: 'Country' },
            { selector: '#activity-duration', name: 'Duration' },
            { selector: '#activity-capacity', name: 'Capacity' },
            { selector: '#activity-start-time', name: 'Start Time' },
            { selector: '#activity-end-time', name: 'End Time' },
            { selector: '#company-name', name: 'Company Name' },
            { selector: '#company-email', name: 'Contact Email' },
            { selector: '#company-phone', name: 'Contact Phone' }
        ];

        requiredFields.forEach(field => {
            const value = $(field.selector).val();
            if (!value || value.trim() === '') {
                errors.push(`${field.name} is required`);
                $(field.selector).addClass('input-error');
                isValid = false;
            } else {
                $(field.selector).removeClass('input-error');
            }
        });

        // Validate email format
        const email = $('#company-email').val();
        if (email && !isValidEmail(email)) {
            errors.push('Please enter a valid email address');
            $('#company-email').addClass('input-error');
            isValid = false;
        }

        // Validate duration
        const duration = parseInt($('#activity-duration').val());
        if (duration <= 0) {
            errors.push('Duration must be greater than 0');
            $('#activity-duration').addClass('input-error');
            isValid = false;
        }

        // Validate capacity
        const capacity = parseInt($('#activity-capacity').val());
        if (capacity < 1) {
            errors.push('Capacity must be at least 1');
            $('#activity-capacity').addClass('input-error');
            isValid = false;
        }

        // Validate packages
        const packages = $('.package-item');
        if (packages.length === 0) {
            errors.push('At least one package is required');
            isValid = false;
        } else {
            packages.each(function(index) {
                const $package = $(this);
                const type = $package.find('.package-type').val();
                const price = $package.find('.package-price').val();
                const ageGroup = $package.find('.package-age-group').val();
                const description = $package.find('.package-description').val();
                
                if (!type) {
                    errors.push(`Package #${index + 1}: Package type is required`);
                    $package.find('.package-type').addClass('input-error');
                    isValid = false;
                }
                
                if (!price || parseFloat(price) <= 0) {
                    errors.push(`Package #${index + 1}: Valid price is required`);
                    $package.find('.package-price').addClass('input-error');
                    isValid = false;
                }
                
                if (!ageGroup) {
                    errors.push(`Package #${index + 1}: Age group is required`);
                    $package.find('.package-age-group').addClass('input-error');
                    isValid = false;
                }
                
                if (!description || description.trim() === '') {
                    errors.push(`Package #${index + 1}: Description is required`);
                    $package.find('.package-description').addClass('input-error');
                    isValid = false;
                }
            });
        }

        // Validate images (must have at least one image after removals)
        const totalImages = state.existingImages.length + state.uploadedFiles.length - state.removedImageIds.length;
        if (totalImages === 0) {
            errors.push('At least one image is required');
            $('#image-upload-area').addClass('has-error');
            isValid = false;
        }

        // Validate available days
        const checkedDays = $('input[name="availableDays[]"]:checked').length;
        if (checkedDays === 0) {
            errors.push('Please select at least one available day');
            isValid = false;
        }

        if (!isValid) {
            // Scroll to first error
            const firstError = $('.input-error, .has-error').first();
            if (firstError.length) {
                $('html, body').animate({
                    scrollTop: firstError.offset().top - 100
                }, 500);
            }
            
            showNotification('error', 'Please fix the following errors:\n\n' + errors.join('\n'));
        }

        return isValid;
    }

    // ========== EVENT LISTENERS ==========
    function setupEventListeners() {
        // Form submission
        $('#add-activity-form').on('submit', function(e) {
            e.preventDefault();
            submitActivity();
        });

        // Clear error styles on input
        $(document).on('input change', '.input-error', function() {
            $(this).removeClass('input-error');
        });
    }

    // ========== FORM SUBMISSION ==========
    function submitActivity() {
        if (!validateForm()) {
            return;
        }

        // Create FormData object
        const formData = new FormData();
        
        // Add basic information
        formData.append('title', $('#activity-title').val().trim());
        formData.append('categoryId', $('#activity-category').val());
        formData.append('description', $('#activity-description').val().trim());
        formData.append('theme', $('#activity-theme').val().trim());
        formData.append('ageRestriction', $('#activity-age-restriction').val().trim());
        
        // Add location information
        formData.append('locationName', $('#activity-location').val().trim());
        formData.append('address', $('#activity-address').val().trim());
        formData.append('city', $('#activity-city').val().trim());
        formData.append('stateProvince', $('#activity-state').val().trim());
        formData.append('country', $('#activity-country').val().trim());
        formData.append('postalCode', $('#activity-postal-code').val().trim());
        
        const latitude = $('#activity-latitude').val();
        const longitude = $('#activity-longitude').val();
        if (latitude) formData.append('latitude', latitude);
        if (longitude) formData.append('longitude', longitude);
        
        // Add schedule information
        formData.append('durationMinutes', $('#activity-duration').val());
        formData.append('capacity', $('#activity-capacity').val());
        formData.append('startTime', $('#activity-start-time').val());
        formData.append('endTime', $('#activity-end-time').val());
        
        // Add available days
        const availableDays = [];
        $('input[name="availableDays[]"]:checked').each(function() {
            availableDays.push($(this).val());
        });
        formData.append('availableDays', JSON.stringify(availableDays));
        
        // Add packages
        const packages = [];
        $('.package-item').each(function(index) {
            const $package = $(this);
            const packageId = $package.find('input[name*="[id]"]').val();
            const packageData = {
                packageType: $package.find('.package-type').val(),
                price: parseFloat($package.find('.package-price').val()),
                ageGroup: $package.find('.package-age-group').val(),
                durationMinutes: $package.find('.package-duration').val() || null,
                description: $package.find('.package-description').val().trim()
            };
            
            // Include ID if it exists (for updates)
            if (packageId) {
                packageData.id = packageId;
            }
            
            packages.push(packageData);
        });
        formData.append('packages', JSON.stringify(packages));
        
        // Add guidelines
        formData.append('whatToBring', $('#activity-what-to-bring').val().trim());
        formData.append('dressCode', $('#activity-dress-code').val().trim());
        formData.append('rules', $('#activity-rules').val().trim());
        formData.append('instructions', $('#activity-instructions').val().trim());
        formData.append('healthSecurity', $('#activity-health-security').val().trim());
        
        // Add services/amenities
        const services = [];
        $('.service-item').each(function() {
            const serviceId = $(this).find('input[name*="[id]"]').val();
            const name = $(this).find('input[name*="[name]"]').val();
            const description = $(this).find('input[name*="[description]"]').val();
            
            if (name && name.trim() !== '') {
                const serviceData = {
                    name: name.trim(),
                    description: description.trim()
                };
                
                // Include ID if it exists (for updates)
                if (serviceId) {
                    serviceData.id = serviceId;
                }
                
                services.push(serviceData);
            }
        });
        if (services.length > 0) {
            formData.append('services', JSON.stringify(services));
        }
        
        // Add organizer information
        formData.append('companyName', $('#company-name').val().trim());
        formData.append('website', $('#company-website').val().trim());
        formData.append('contactEmail', $('#company-email').val().trim());
        formData.append('contactPhone', $('#company-phone').val().trim());
        formData.append('companyDescription', $('#company-description').val().trim());
        
        // Add new images
        state.uploadedFiles.forEach((file, index) => {
            formData.append('newImages', file);
        });
        
        // Add removed image IDs
        if (state.removedImageIds.length > 0) {
            formData.append('removedImageIds', JSON.stringify(state.removedImageIds));
        }
        
        // Show loading state
        const submitBtn = $('#submit-btn');
        const originalHtml = submitBtn.html();
        submitBtn.html('<span class="spinner"></span> Updating Activity...').prop('disabled', true);
        
        // Disable all inputs
        $('#add-activity-form').find('input, select, textarea, button').prop('disabled', true);
        
        // Submit the form
        $.ajax({
            url: `/api/activities/${activityId}`,
            method: 'PUT',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                showNotification('success', 'Activity updated successfully!');
                
                // Redirect after short delay
                setTimeout(function() {
                    window.location.href = `/activities/${activityId}`;
                }, 1500);
            },
            error: function(xhr, status, error) {
                console.error('Error updating activity:', error);
                
                let errorMessage = 'Failed to update activity. Please try again.';
                
                if (xhr.responseJSON && xhr.responseJSON.message) {
                    errorMessage = xhr.responseJSON.message;
                } else if (xhr.responseJSON && xhr.responseJSON.errors) {
                    errorMessage = 'Validation errors:\n' + 
                        xhr.responseJSON.errors.map(e => `- ${e.message}`).join('\n');
                }
                
                showNotification('error', errorMessage);
                
                // Re-enable form
                $('#add-activity-form').find('input, select, textarea, button').prop('disabled', false);
                submitBtn.html(originalHtml).prop('disabled', false);
            }
        });
    }

    // ========== HELPER FUNCTIONS ==========
    function formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    function truncateFileName(fileName, maxLength) {
        if (fileName.length <= maxLength) return fileName;
        
        const extension = fileName.split('.').pop();
        const nameWithoutExt = fileName.substring(0, fileName.lastIndexOf('.'));
        const truncatedName = nameWithoutExt.substring(0, maxLength - extension.length - 4) + '...';
        
        return truncatedName + '.' + extension;
    }

    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    function formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }

    function showNotification(type, message) {
        // Remove existing notifications
        $('.notification').remove();
        
        const iconMap = {
            success: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>',
            error: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>',
            warning: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>',
            info: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>'
        };
        
        const notification = $(`
            <div class="notification notification-${type}">
                <div class="notification-icon">${iconMap[type]}</div>
                <div class="notification-content">
                    <div class="notification-message">${message.replace(/\n/g, '<br>')}</div>
                </div>
                <button class="notification-close">&times;</button>
            </div>
        `);
        
        $('body').append(notification);
        
        // Animate in
        setTimeout(() => notification.addClass('show'), 10);
        
        // Auto dismiss after 5 seconds for success/info
        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                notification.removeClass('show');
                setTimeout(() => notification.remove(), 300);
            }, 5000);
        }
        
        // Close button
        notification.find('.notification-close').on('click', function() {
            notification.removeClass('show');
            setTimeout(() => notification.remove(), 300);
        });
    }

    // Initialize tooltips if needed
    function initTooltips() {
        $('[data-tooltip]').each(function() {
            $(this).hover(
                function() {
                    const tooltip = $('<div class="tooltip">' + $(this).data('tooltip') + '</div>');
                    $('body').append(tooltip);
                    
                    const offset = $(this).offset();
                    tooltip.css({
                        top: offset.top - tooltip.outerHeight() - 10,
                        left: offset.left + ($(this).outerWidth() / 2) - (tooltip.outerWidth() / 2)
                    }).fadeIn(200);
                },
                function() {
                    $('.tooltip').fadeOut(200, function() {
                        $(this).remove();
                    });
                }
            );
        });
    }

    // Call init tooltips
    initTooltips();
});