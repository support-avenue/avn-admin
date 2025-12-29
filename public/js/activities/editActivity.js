// Multi-step Edit Activity Form JavaScript

$(document).ready(function() {
    // State management
    let currentStep = 1;
    const totalSteps = 8;
    let uploadedFiles = [];
    let packageIndex = 0;
    let serviceIndex = 0;
    let tags = [];
    let formData = {};
    let existingPhotos = [];
    let removedPhotoIds = [];

    // Initialize
    init();

    function init() {
        // Load existing activity data
        loadActivityData();
        
        setupEventListeners();
        updateProgress();
        loadDraftIfExists();
        console.log('Multi-step edit form initialized');
    }

    function loadActivityData() {
        const activityId = $('#activity-id').val();
        
        $.ajax({
            url: `/api/activities/${activityId}`,
            method: 'GET',
            success: function(response) {
                const activity = response.activity;
                
                // Initialize existing photos
                existingPhotos = activity.photos || [];
                
                // Initialize tags
                if (activity.tags && Array.isArray(activity.tags)) {
                    tags = activity.tags;
                    renderTags();
                }
                
                // Initialize packages
                if (activity.packages && activity.packages.length > 0) {
                    packageIndex = activity.packages.length;
                }
                
                // Initialize services
                if (activity.servicesAmenities && activity.servicesAmenities.length > 0) {
                    serviceIndex = activity.servicesAmenities.length;
                }
                
                // Update character counts
                updateCharCount($('#activity-title'), 'titleCount');
                updateCharCount($('#activity-description'), 'descCount');
            },
            error: function(xhr, status, error) {
                console.error('Error loading activity data:', error);
                showNotification('Failed to load activity data. Please try again.', 'error');
            }
        });
    }

    // Event Listeners
    function setupEventListeners() {
        // Step navigation
        $('[data-next]').on('click', function() {
            const nextStep = parseInt($(this).data('next'));
            console.log('Next step:', nextStep);
            if (validateStep(currentStep)) {
                goToStep(nextStep);
            }
        });

        $('[data-prev]').on('click', function() {
            const prevStep = parseInt($(this).data('prev'));
            console.log('Previous step:', prevStep);
            goToStep(prevStep);
        });

        // Back button
        $('#backBtn').on('click', function() {
            if (confirm('Are you sure you want to leave? Your changes will be saved as a draft.')) {
                saveDraft();
                window.history.back();
            }
        });

        // Save draft
        $('#saveDraftBtn').on('click', function() {
            saveDraft();
            showNotification('Draft saved successfully!', 'success');
        });

        // Form submission
        $('#editActivityForm').on('submit', handleSubmit);

        // Delete activity
        $('#deleteActivityBtn').on('click', function() {
            if (confirm('Are you sure you want to delete this activity? This action cannot be undone.')) {
                deleteActivity();
            }
        });

        // Character counters
        $('#activity-title').on('input', function() {
            updateCharCount(this, 'titleCount');
        });

        $('#activity-description').on('input', function() {
            updateCharCount(this, 'descCount');
        });

        // Image upload
        setupImageUpload();

        // Tags input
        setupTagsInput();

        // Package management
        setupPackageManagement();

        // Service management
        setupServiceManagement();
    }

    // Step Navigation
    function goToStep(step) {
        if (step < 1 || step > totalSteps) return;

        // Hide current step
        $(`.form-step[data-step="${currentStep}"]`).removeClass('active');

        // Show next step
        currentStep = step;
        $(`.form-step[data-step="${currentStep}"]`).addClass('active');

        // Update progress
        updateProgress();

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function updateProgress() {
        const progress = (currentStep / totalSteps) * 100;
        $('#progressFill').css('width', progress + '%');
    }

    // Validation
    function validateStep(step) {
        let isValid = true;
        const $step = $(`.form-step[data-step="${step}"]`);

        // Clear previous errors
        $step.find('.form-control').removeClass('error');
        $step.find('.error-message').removeClass('show').text('');

        // Get required fields in current step
        const $requiredFields = $step.find('[required]');

        $requiredFields.each(function() {
            const $field = $(this);
            const fieldName = $field.siblings('label').text().replace('*', '').trim();

            if (!$field.val() || $field.val().trim() === '') {
                showFieldError($field, `${fieldName} is required`);
                isValid = false;
            }
        });

        // Step-specific validation
        switch(step) {
            case 1:
                isValid = validateBasicInfo() && isValid;
                break;
            case 2:
                isValid = validateLocation() && isValid;
                break;
            case 3:
                isValid = validateDuration() && isValid;
                break;
        }

        if (!isValid) {
            showNotification('Please fix the errors before continuing', 'error');
        }

        return isValid;
    }

    function validateBasicInfo() {
        let isValid = true;

        // Title length
        const title = $('#activity-title').val();
        if (title.length < 5) {
            showFieldError($('#activity-title'), 'Title must be at least 5 characters');
            isValid = false;
        }

        // Description length
        const description = $('#activity-description').val();
        if (description.length < 20) {
            showFieldError($('#activity-description'), 'Description must be at least 20 characters');
            isValid = false;
        }

        // Category selected
        if (!$('#activity-category').val()) {
            showFieldError($('#activity-category'), 'Please select a category');
            isValid = false;
        }

        return isValid;
    }

    function validateLocation() {
        let isValid = true;

        // City is required
        if (!$('#activity-city').val()) {
            showFieldError($('#activity-city'), 'City is required');
            isValid = false;
        }

        return isValid;
    }

    function validateDuration() {
        let isValid = true;

        const duration = parseInt($('#activity-duration').val());
        const capacity = parseInt($('#activity-capacity').val());

        // Duration must be positive
        if (duration <= 0) {
            showFieldError($('#activity-duration'), 'Duration must be greater than 0');
            isValid = false;
        }

        // Capacity must be at least 1
        if (capacity < 1) {
            showFieldError($('#activity-capacity'), 'Capacity must be at least 1');
            isValid = false;
        }

        return isValid;
    }

    function showFieldError($field, message) {
        $field.addClass('error');
        const errorId = $field.attr('id') + 'Error';
        $('#' + errorId).text(message).addClass('show');
    }

    // Character Count
    function updateCharCount(input, counterId) {
        const count = $(input).val().length;
        $('#' + counterId).text(count);
    }

    // Image Upload
    function setupImageUpload() {
        const $uploadZone = $('#image-upload-area');
        const $fileInput = $('#activity-images');

        console.log('Setting up image upload');

        // Click to upload
        $uploadZone.on('click', function(e) {
            e.preventDefault();
            console.log('Upload zone clicked');
            $fileInput.trigger('click');
        });

        // Drag and drop
        $uploadZone.on('dragover', function(e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).addClass('drag-over');
        });

        $uploadZone.on('dragleave', function(e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).removeClass('drag-over');
        });

        $uploadZone.on('drop', function(e) {
            e.preventDefault();
            e.stopPropagation();
            $(this).removeClass('drag-over');

            console.log('Files dropped');
            const files = e.originalEvent.dataTransfer.files;
            handleImageFiles(files);
        });

        // File input change
        $fileInput.on('change', function(e) {
            console.log('File input changed');
            console.log('Files selected:', this.files.length);
            if (this.files.length > 0) {
                handleImageFiles(this.files);
            }
        });

        // Remove existing image
        $(document).on('click', '.remove-image[data-type="existing"]', function() {
            const index = $(this).data('index');
            removeExistingImage(index);
        });

        // Set primary for existing image
        $(document).on('click', '.set-primary[data-type="existing"]', function() {
            const index = $(this).data('index');
            setPrimaryExistingImage(index);
        });
    }

    function handleImageFiles(files) {
        const maxFiles = 10;
        const maxSize = 5 * 1024 * 1024; // 5MB
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

        console.log('Processing', files.length, 'files');

        // Check if would exceed max files
        if (uploadedFiles.length + files.length > maxFiles) {
            showNotification(`Maximum ${maxFiles} images allowed`, 'error');
            return;
        }

        let processedCount = 0;
        const filesToProcess = Array.from(files);

        filesToProcess.forEach((file, index) => {
            console.log('Processing file:', file.name, file.type, file.size);

            // Validate file type
            if (!allowedTypes.includes(file.type.toLowerCase())) {
                showNotification(`${file.name} is not a valid image type. Use JPG, PNG, or WebP.`, 'error');
                processedCount++;
                return;
            }

            // Validate file size
            if (file.size > maxSize) {
                showNotification(`${file.name} exceeds 5MB limit`, 'error');
                processedCount++;
                return;
            }

            // Read and preview
            const reader = new FileReader();
            reader.onload = function(e) {
                console.log('File loaded:', file.name);

                const imageData = {
                    file: file,
                    url: e.target.result,
                    isPrimary: uploadedFiles.length === 0 && existingPhotos.length === 0, // First new image is primary if no existing primary
                    caption: ''
                };

                uploadedFiles.push(imageData);
                processedCount++;

                // Render after all files processed
                if (processedCount === filesToProcess.length) {
                    renderImagePreview();
                    showNotification(`${uploadedFiles.length} new image(s) added`, 'success');
                }
            };

            reader.onerror = function(error) {
                console.error('Error reading file:', error);
                showNotification(`Error reading ${file.name}`, 'error');
                processedCount++;
            };

            reader.readAsDataURL(file);
        });
    }

    function renderImagePreview() {
        const $container = $('#uploaded-images-preview');
        
        // Add new uploaded images to the container
        uploadedFiles.forEach((image, index) => {
            const $preview = $(`
                <div class="image-preview-item" data-file-index="${index}" draggable="true">
                    <img src="${image.url}" alt="Preview ${index + 1}">
                    <div class="drag-handle" title="Drag to reorder">
                        <i class="fas fa-grip-vertical"></i>
                    </div>
                    <button type="button" class="remove-image" data-type="new" data-index="${index}" title="Remove image">
                        <i class="fas fa-times"></i>
                    </button>
                    ${image.isPrimary ?
                        '<span class="primary-badge"><i class="fas fa-star"></i> Primary</span>' :
                        `<button type="button" class="set-primary" data-type="new" data-index="${index}">Set as Primary</button>`
                    }
                    <div class="image-overlay">
                        <input type="text" class="caption-input" data-type="new" data-index="${index}"
                               placeholder="Add caption (optional)" value="${image.caption}">
                    </div>
                </div>
            `);

            $container.append($preview);
        });

        // Add event handlers for new images
        $('.remove-image[data-type="new"]').off('click').on('click', function(e) {
            e.stopPropagation();
            const index = $(this).data('index');
            removeNewImage(index);
        });

        $('.set-primary[data-type="new"]').off('click').on('click', function(e) {
            e.stopPropagation();
            const index = $(this).data('index');
            setPrimaryNewImage(index);
        });

        $('.caption-input[data-type="new"]').off('change').on('change', function() {
            const index = $(this).data('index');
            uploadedFiles[index].caption = $(this).val();
        });
    }

    function removeExistingImage(index) {
        const photo = existingPhotos[index];
        if (photo) {
            removedPhotoIds.push(photo.id);
            $(`.image-preview-item[data-photo-index="${index}"][data-file-type="existing"]`).remove();
            showNotification('Existing image marked for removal', 'info');
        }
    }

    function removeNewImage(index) {
        uploadedFiles.splice(index, 1);
        $(`.image-preview-item[data-file-index="${index}"][data-type="new"]`).remove();
        showNotification('New image removed', 'info');
    }

    function setPrimaryExistingImage(index) {
        // Remove primary from all existing
        existingPhotos.forEach(photo => photo.isPrimary = false);
        // Set this one as primary
        existingPhotos[index].isPrimary = true;
        
        // Update UI
        $('.image-preview-item').find('.primary-badge, .set-primary').remove();
        const $item = $(`.image-preview-item[data-photo-index="${index}"][data-file-type="existing"]`);
        $item.append('<span class="primary-badge"><i class="fas fa-star"></i> Primary</span>');
        showNotification('Primary image updated', 'success');
    }

    function setPrimaryNewImage(index) {
        // Remove primary from all new
        uploadedFiles.forEach((img, i) => img.isPrimary = (i === index));
        
        // Update UI
        $('.image-preview-item[data-type="new"]').find('.primary-badge, .set-primary').remove();
        const $item = $(`.image-preview-item[data-file-index="${index}"][data-type="new"]`);
        $item.append('<span class="primary-badge"><i class="fas fa-star"></i> Primary</span>');
        $item.find('.set-primary').remove();
        showNotification('Primary image updated', 'success');
    }

    // Tags Input
    function setupTagsInput() {
        $('#tagsInput').on('keydown', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                const tag = $(this).val().trim().toLowerCase();

                if (tag && !tags.includes(tag)) {
                    if (tags.length >= 20) {
                        showNotification('Maximum 20 tags allowed', 'warning');
                        return;
                    }
                    tags.push(tag);
                    renderTags();
                    $(this).val('');
                    showNotification('Tag added', 'success');
                }
            }
        });
    }

    function renderTags() {
        const $container = $('#tagsContainer');
        $container.empty();

        if (tags.length === 0) {
            return;
        }

        tags.forEach((tag, index) => {
            const $tag = $(`
                <div class="tag-item">
                    <span>${tag}</span>
                    <button type="button" data-index="${index}">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `);

            $container.append($tag);
        });

        // Remove tag
        $('.tag-item button').off('click').on('click', function() {
            const index = $(this).data('index');
            tags.splice(index, 1);
            renderTags();
            showNotification('Tag removed', 'info');
        });
    }

    // Package Management
    function setupPackageManagement() {
        $('#addPackageBtn').on('click', addPackage);
    }

    function addPackage() {
        const packageIndex = window.packageIndex;

        const packageHtml = `
            <div class="dynamic-item" data-package-index="${packageIndex}">
                <div class="dynamic-item-header">
                    <span class="dynamic-item-number">Package #${packageIndex + 1}</span>
                    <button type="button" class="btn-remove-item" data-index="${packageIndex}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>

                <div class="form-grid">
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
                        <input type="number" name="packages[${packageIndex}][price]" class="form-control package-price"
                               min="0" step="0.01" placeholder="e.g., 1200.00" required>
                    </div>
                </div>

                <div class="form-grid">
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
                        <input type="number" name="packages[${packageIndex}][durationMinutes]" class="form-control package-duration"
                               min="1" placeholder="Leave empty to use default">
                        <small class="form-hint">Optional: Override default duration</small>
                    </div>
                </div>

                <div class="form-group full-width">
                    <label>Package Description *</label>
                    <textarea name="packages[${packageIndex}][description]" class="form-control package-description"
                              rows="2" placeholder="e.g., Includes transportation, guide, and refreshments" required></textarea>
                </div>
            </div>
        `;

        $('#packages-section').append(packageHtml);
        window.packageIndex++;

        // Remove item
        $(`.dynamic-item[data-package-index="${packageIndex}"] .btn-remove-item`).off('click').on('click', function() {
            const index = $(this).data('index');
            removePackage(index);
        });

        showNotification('Package added', 'success');
    }

    function removePackage(index) {
        $(`.dynamic-item[data-package-index="${index}"]`).remove();
        showNotification('Package removed', 'info');
    }

    // Service Management
    function setupServiceManagement() {
        $('#addServiceBtn').on('click', addService);
    }

    function addService() {
        const serviceIndex = window.serviceIndex;

        const serviceHtml = `
            <div class="dynamic-item" data-service-index="${serviceIndex}">
                <div class="dynamic-item-header">
                    <span class="dynamic-item-number">Service #${serviceIndex + 1}</span>
                    <button type="button" class="btn-remove-item" data-index="${serviceIndex}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                
                <div class="form-grid">
                    <div class="form-group">
                        <label>Service/Amenity Name</label>
                        <input type="text" name="services[${serviceIndex}][name]" class="form-control"
                               placeholder="e.g., Transportation">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <input type="text" name="services[${serviceIndex}][description]" class="form-control"
                               placeholder="e.g., 4x4 vehicles included">
                    </div>
                </div>
            </div>
        `;

        $('#services-section').append(serviceHtml);
        window.serviceIndex++;

        // Remove item
        $(`.dynamic-item[data-service-index="${serviceIndex}"] .btn-remove-item`).off('click').on('click', function() {
            const index = $(this).data('index');
            removeService(index);
        });

        showNotification('Service added', 'success');
    }

    function removeService(index) {
        $(`.dynamic-item[data-service-index="${index}"]`).remove();
        showNotification('Service removed', 'info');
    }

    // Form Submission
    function handleSubmit(e) {
        e.preventDefault();

        console.log('Form submitted');

        // Final validation
        if (!validateAllSteps()) {
            return false;
        }

        // Prepare form data
        const formDataToSend = new FormData();

        // Basic info
        formDataToSend.append('id', $('#activity-id').val());
        formDataToSend.append('title', $('#activity-title').val().trim());
        formDataToSend.append('categoryId', $('#activity-category').val());
        formDataToSend.append('description', $('#activity-description').val().trim());
        formDataToSend.append('longDescription', $('#activity-long-description').val().trim());
        formDataToSend.append('theme', $('#activity-theme').val().trim());
        formDataToSend.append('ageRestriction', $('#activity-age-restriction').val().trim());
        formDataToSend.append('status', $('#activity-status').val());
        formDataToSend.append('featured', $('#activity-featured').is(':checked') ? 1 : 0);

        // Location info
        formDataToSend.append('locationName', $('#activity-location').val().trim());
        formDataToSend.append('address', $('#activity-address').val().trim());
        formDataToSend.append('city', $('#activity-city').val().trim());
        formDataToSend.append('stateProvince', $('#activity-state').val().trim());
        formDataToSend.append('country', $('#activity-country').val().trim());
        formDataToSend.append('postalCode', $('#activity-postal-code').val().trim());

        const latitude = $('#activity-latitude').val();
        const longitude = $('#activity-longitude').val();
        if (latitude) formDataToSend.append('latitude', latitude);
        if (longitude) formDataToSend.append('longitude', longitude);

        // Meeting point
        formDataToSend.append('meetingPoint', $('#activity-meeting-point').val().trim());
        formDataToSend.append('meetingPointAddress', $('#activity-meeting-point-address').val().trim());

        // Duration info
        formDataToSend.append('durationMinutes', $('#activity-duration').val());
        const durationHours = $('#activity-duration-hours').val();
        if (durationHours) formDataToSend.append('durationHours', durationHours);
        formDataToSend.append('durationText', $('#activity-duration-text').val().trim());
        formDataToSend.append('capacity', $('#activity-capacity').val());
        formDataToSend.append('maxGroupSize', $('#activity-max-group-size').val());
        formDataToSend.append('minAge', $('#activity-min-age').val());
        formDataToSend.append('difficultyLevel', $('#activity-difficulty').val());
        formDataToSend.append('startTime', $('#activity-start-time').val());
        formDataToSend.append('endTime', $('#activity-end-time').val());

        // Available days
        const availableDays = [];
        $('input[name="availableDays[]"]:checked').each(function() {
            availableDays.push($(this).val());
        });
        formDataToSend.append('availableDays', JSON.stringify(availableDays));

        // Languages and inclusions
        const languages = $('#activity-languages').val().trim();
        if (languages) {
            const languagesArray = languages.split(',').map(lang => lang.trim()).filter(lang => lang);
            formDataToSend.append('languages', JSON.stringify(languagesArray));
        }

        const includedItems = $('#activity-included').val().trim();
        if (includedItems) {
            const includedArray = includedItems.split(',').map(item => item.trim()).filter(item => item);
            formDataToSend.append('includedItems', JSON.stringify(includedArray));
        }

        const excludedItems = $('#activity-excluded').val().trim();
        if (excludedItems) {
            const excludedArray = excludedItems.split(',').map(item => item.trim()).filter(item => item);
            formDataToSend.append('excludedItems', JSON.stringify(excludedArray));
        }

        // Packages
        const packages = [];
        $('.dynamic-item[data-package-index]').each(function() {
            const index = $(this).data('package-index');
            const id = $(`input[name="packages[${index}][id]"]`).val(); // Get existing package ID if it exists
            const packageData = {
                packageType: $(`select[name="packages[${index}][packageType]"]`).val(),
                price: parseFloat($(`input[name="packages[${index}][price]"]`).val()),
                ageGroup: $(`select[name="packages[${index}][ageGroup]"]`).val(),
                durationMinutes: $(`input[name="packages[${index}][durationMinutes]"]`).val() || null,
                description: $(`textarea[name="packages[${index}][description]"]`).val().trim()
            };
            
            // Include ID if it's an existing package
            if (id) {
                packageData.id = id;
            }
            
            packages.push(packageData);
        });
        formDataToSend.append('packages', JSON.stringify(packages));

        // Availability and booking
        formDataToSend.append('availability', $('#activity-availability').val());
        formDataToSend.append('instantBooking', $('#activity-instant-booking').is(':checked') ? 1 : 0);
        formDataToSend.append('requiresApproval', $('#activity-requires-approval').is(':checked') ? 1 : 0);
        formDataToSend.append('weatherDependent', $('#activity-weather-dependent').is(':checked') ? 1 : 0);

        // Tags
        if (tags.length > 0) {
            formDataToSend.append('tags', JSON.stringify(tags));
        }

        // Fitness and accessibility
        formDataToSend.append('fitnessLevelRequired', $('#activity-fitness-level').val().trim());
        formDataToSend.append('accessibilityInfo', $('#activity-accessibility').val().trim());

        // New images
        const imagesData = uploadedFiles.map((img, index) => ({
            url: '', // Will be filled by backend after upload
            caption: img.caption,
            is_primary: img.isPrimary
        }));
        formDataToSend.append('images_data', JSON.stringify(imagesData));

        // Actual image files
        uploadedFiles.forEach((image, index) => {
            formDataToSend.append(`image_${index}`, image.file);
        });
        formDataToSend.append('images_count', uploadedFiles.length);

        // Removed image IDs
        if (removedPhotoIds.length > 0) {
            formDataToSend.append('removedPhotoIds', JSON.stringify(removedPhotoIds));
        }

        // What to bring
        const whatToBring = $('#activity-what-to-bring').val().trim();
        if (whatToBring) {
            const whatToBringArray = whatToBring.split(',').map(item => item.trim()).filter(item => item);
            formDataToSend.append('whatToBring', JSON.stringify(whatToBringArray));
        }

        formDataToSend.append('dressCode', $('#activity-dress-code').val().trim());
        formDataToSend.append('rules', $('#activity-rules').val().trim());
        formDataToSend.append('instructions', $('#activity-instructions').val().trim());

        // Terms and policies
        formDataToSend.append('safetyRequirements', $('#activity-safety').val().trim());
        formDataToSend.append('healthSecurity', $('#activity-health-security').val().trim());
        formDataToSend.append('termsAndConditions', $('#activity-terms').val().trim());
        formDataToSend.append('cancellationPolicy', $('#activity-cancellation').val().trim());

        // Services
        const services = [];
        $('.dynamic-item[data-service-index]').each(function() {
            const index = $(this).data('service-index');
            const id = $(`input[name="services[${index}][id]"]`).val(); // Get existing service ID if it exists
            const serviceData = {
                name: $(`input[name="services[${index}][name]"]`).val().trim(),
                description: $(`input[name="services[${index}][description]"]`).val().trim()
            };
            
            // Include ID if it's an existing service
            if (id) {
                serviceData.id = id;
            }
            
            if (serviceData.name) {
                services.push(serviceData);
            }
        });
        if (services.length > 0) {
            formDataToSend.append('services', JSON.stringify(services));
        }

        // Social media
        const socialMedia = {};
        const facebook = $('#activity-facebook').val().trim();
        const instagram = $('#activity-instagram').val().trim();
        const twitter = $('#activity-twitter').val().trim();
        const linkedin = $('#activity-linkedin').val().trim();

        if (facebook) socialMedia.facebook = facebook;
        if (instagram) socialMedia.instagram = instagram;
        if (twitter) socialMedia.twitter = twitter;
        if (linkedin) socialMedia.linkedin = linkedin;

        if (Object.keys(socialMedia).length > 0) {
            formDataToSend.append('socialMedia', JSON.stringify(socialMedia));
        }

        // Organizer info
        formDataToSend.append('companyName', $('#company-name').val().trim());
        formDataToSend.append('website', $('#company-website').val().trim());
        formDataToSend.append('contactEmail', $('#company-email').val().trim());
        formDataToSend.append('contactPhone', $('#company-phone').val().trim());
        formDataToSend.append('companyDescription', $('#company-description').val().trim());

        // Submit
        submitForm(formDataToSend);
    }

    function validateAllSteps() {
        for (let step = 1; step <= 3; step++) {
            if (!validateStep(step)) {
                goToStep(step);
                return false;
            }
        }
        return true;
    }

    function submitForm(formData) {
        const activityId = $('#activity-id').val();
        
        $('#loadingOverlay').addClass('show');
        $('#submitBtn').prop('disabled', true);

        console.log('Submitting form to API...');

        $.ajax({
            url: `/api/activities/${activityId}`,
            type: 'PUT',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                console.log('Success:', response);
                $('#loadingOverlay').removeClass('show');
                showNotification('Activity updated successfully!', 'success');

                // Clear draft
                localStorage.removeItem('activityDraft');

                // Redirect to activity page
                setTimeout(() => {
                    window.location.href = `/activities/${activityId}`;
                }, 1500);
            },
            error: function(xhr) {
                console.error('Error:', xhr);
                $('#loadingOverlay').removeClass('show');
                $('#submitBtn').prop('disabled', false);

                let error = 'An error occurred. Please try again.';
                if (xhr.responseJSON && xhr.responseJSON.message) {
                    error = xhr.responseJSON.message;
                } else if (xhr.responseText) {
                    try {
                        const response = JSON.parse(xhr.responseText);
                        error = response.message || error;
                    } catch (e) {
                        console.error('Could not parse error response');
                    }
                }

                showNotification(error, 'error');
            }
        });
    }

    function deleteActivity() {
        const activityId = $('#activity-id').val();
        
        $.ajax({
            url: `/api/activities/${activityId}`,
            type: 'DELETE',
            success: function(response) {
                showNotification('Activity deleted successfully!', 'success');
                
                // Redirect to activities list
                setTimeout(() => {
                    window.location.href = '/activities';
                }, 1500);
            },
            error: function(xhr) {
                console.error('Error deleting activity:', xhr);
                
                let error = 'Failed to delete activity. Please try again.';
                if (xhr.responseJSON && xhr.responseJSON.message) {
                    error = xhr.responseJSON.message;
                }
                
                showNotification(error, 'error');
            }
        });
    }

    // Draft Management
    function saveDraft() {
        const draftData = {
            step: currentStep,
            formData: $('#editActivityForm').serializeArray(),
            tags: tags,
            uploadedFiles: uploadedFiles,
            removedPhotoIds: removedPhotoIds,
            timestamp: new Date().toISOString()
        };

        try {
            localStorage.setItem('activityDraft', JSON.stringify(draftData));
            console.log('Draft saved');
        } catch (e) {
            console.error('Error saving draft:', e);
        }
    }

    function loadDraftIfExists() {
        try {
            const draft = localStorage.getItem('activityDraft');

            if (!draft) return;

            const shouldLoad = confirm('You have an unsaved draft. Would you like to continue where you left off?');

            if (shouldLoad) {
                const draftData = JSON.parse(draft);

                // Restore form fields
                draftData.formData.forEach(field => {
                    const $field = $(`[name="${field.name}"]`);
                    if ($field.length > 0) {
                        if ($field.attr('type') === 'checkbox') {
                            $field.prop('checked', field.value === '1');
                        } else {
                            $field.val(field.value);
                        }
                    }
                });

                // Restore tags
                if (draftData.tags) {
                    tags = draftData.tags;
                    renderTags();
                }

                // Restore uploaded files
                if (draftData.uploadedFiles) {
                    uploadedFiles = draftData.uploadedFiles;
                    renderImagePreview();
                }

                // Restore removed photo IDs
                if (draftData.removedPhotoIds) {
                    removedPhotoIds = draftData.removedPhotoIds;
                }

                // Restore step
                if (draftData.step) {
                    goToStep(draftData.step);
                }

                showNotification('Draft loaded successfully', 'success');
            } else {
                localStorage.removeItem('activityDraft');
            }
        } catch (e) {
            console.error('Error loading draft:', e);
            localStorage.removeItem('activityDraft');
        }
    }

    // Notification System
    function showNotification(message, type = 'info') {
        const icons = {
            success: 'fa-check-circle',
            error: 'fa-exclamation-circle',
            warning: 'fa-exclamation-triangle',
            info: 'fa-info-circle'
        };

        const colors = {
            success: '#17adc3',
            error: '#ee5a52',
            warning: '#f7b731',
            info: '#283b89'
        };

        // Remove existing notifications
        $('.notification').remove();

        const $notification = $(`
            <div class="notification notification-${type}" style="
                position: fixed;
                top: 20px;
                right: 20px;
                background: white;
                padding: 16px 24px;
                border-radius: 12px;
                box-shadow: 0 8px 24px rgba(0,0,0,0.15);
                display: flex;
                align-items: center;
                gap: 12px;
                z-index: 10000;
                animation: slideInRight 0.3s ease;
                max-width: 400px;
                border-left: 4px solid ${colors[type]};
            ">
                <i class="fas ${icons[type]}" style="color: ${colors[type]}; font-size: 20px;"></i>
                <span style="flex: 1; color: #1a2456; font-size: 15px;">${message}</span>
                <button onclick="$(this).parent().remove()" style="
                    background: none;
                    border: none;
                    color: #8294c4;
                    cursor: pointer;
                    font-size: 18px;
                    padding: 0;
                    width: 24px;
                    height: 24px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                ">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `);

        // Add animation
        if ($('style#slideInRightAnimation').length === 0) {
            $('<style id="slideInRightAnimation">')
                .text('@keyframes slideInRight { from { transform: translateX(400px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }')
                .appendTo('head');
        }

        $('body').append($notification);

        // Auto-remove after 5 seconds
        setTimeout(() => {
            $notification.fadeOut(300, function() {
                $(this).remove();
            });
        }, 5000);
    }

    // Auto-save draft every 2 minutes
    setInterval(() => {
        const hasContent = $('#editActivityForm').find('input, textarea, select').filter(function() {
            return $(this).val() !== '';
        }).length > 0;

        if (hasContent) {
            saveDraft();
            console.log('Auto-saved draft');
        }
    }, 120000);

    // Save draft before page unload
    $(window).on('beforeunload', function(e) {
        const hasContent = $('#editActivityForm').find('input, textarea, select').filter(function() {
            return $(this).val() !== '';
        }).length > 0;

        if (hasContent) {
            saveDraft();
        }
    });

    // Initialize empty states
    renderTags();
    renderImagePreview();
});