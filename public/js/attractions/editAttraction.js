// Multi-step Edit Attraction Form JavaScript

$(document).ready(function() {
    // State management
    let currentStep = 1;
    const totalSteps = 8;
    let uploadedFiles = [];
    let serviceIndex = 0;
    let tags = [];
    let formData = {};
    let existingPhotos = [];
    let removedPhotoIds = [];

    // Initialize
    init();

    function init() {
        loadAttractionData();
        setupEventListeners();
        updateProgress();
        loadDraftIfExists();
        console.log('Multi-step edit form initialized');
    }

    function loadAttractionData() {
        const attractionId = $('#attraction-id').val();
        
        $.ajax({
            url: `/api/attractions/${attractionId}`,
            method: 'GET',
            success: function(response) {
                const attraction = response.attraction;
                
                // Initialize existing photos
                existingPhotos = attraction.images || [];
                
                // Initialize tags
                if (attraction.tags && Array.isArray(attraction.tags)) {
                    tags = attraction.tags;
                    renderTags();
                }
                
                // Initialize services
                if (attraction.servicesAmenities && attraction.servicesAmenities.length > 0) {
                    serviceIndex = attraction.servicesAmenities.length;
                }
                
                // Update character counts
                updateCharCount($('#attraction-title'), 'titleCount');
                updateCharCount($('#attraction-description'), 'descCount');
            },
            error: function(xhr, status, error) {
                console.error('Error loading attraction data:', error);
                showNotification('Failed to load attraction data. Please try again.', 'error');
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
        $('#editAttractionForm').on('submit', handleSubmit);

        // Delete attraction
        $('#deleteAttractionBtn').on('click', function() {
            if (confirm('Are you sure you want to delete this attraction? This action cannot be undone.')) {
                deleteAttraction();
            }
        });

        // Character counters
        $('#attraction-title').on('input', function() {
            updateCharCount(this, 'titleCount');
        });

        $('#attraction-description').on('input', function() {
            updateCharCount(this, 'descCount');
        });

        // Image upload
        setupImageUpload();

        // Tags input
        setupTagsInput();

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
                isValid = validateVisitorInfo() && isValid;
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
        const title = $('#attraction-title').val();
        if (title.length < 5) {
            showFieldError($('#attraction-title'), 'Title must be at least 5 characters');
            isValid = false;
        }

        // Description length
        const description = $('#attraction-description').val();
        if (description.length < 20) {
            showFieldError($('#attraction-description'), 'Description must be at least 20 characters');
            isValid = false;
        }

        // Category selected
        if (!$('#attraction-category').val()) {
            showFieldError($('#attraction-category'), 'Please select a category');
            isValid = false;
        }

        // Type selected
        if (!$('#attraction-type').val()) {
            showFieldError($('#attraction-type'), 'Please select a type');
            isValid = false;
        }

        return isValid;
    }

    function validateLocation() {
        let isValid = true;

        // City is required
        if (!$('#attraction-city').val()) {
            showFieldError($('#attraction-city'), 'City is required');
            isValid = false;
        }

        // Address is required
        if (!$('#attraction-address').val()) {
            showFieldError($('#attraction-address'), 'Address is required');
            isValid = false;
        }

        return isValid;
    }

    function validateVisitorInfo() {
        let isValid = true;

        // Transportation is required
        if (!$('#attraction-transportation').val()) {
            showFieldError($('#attraction-transportation'), 'Transportation & Access is required');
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
        const $fileInput = $('#attraction-images');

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

        // Remove image
        $(document).on('click', '.remove-image', function(e) {
            e.stopPropagation();
            const type = $(this).data('type');
            const index = $(this).data('index');

            if (type === 'existing') {
                removeExistingImage(index);
            } else {
                removeNewImage(index);
            }
        });

        // Set primary
        $(document).on('click', '.set-primary', function(e) {
            e.stopPropagation();
            const type = $(this).data('type');
            const index = $(this).data('index');

            if (type === 'existing') {
                setPrimaryExistingImage(index);
            } else {
                setPrimaryNewImage(index);
            }
        });

        // Caption input
        $(document).on('input', '.caption-input', function() {
            const index = $(this).data('index');
            const type = $(this).data('type') || 'existing';

            if (type === 'existing' && existingPhotos[index]) {
                existingPhotos[index].caption = $(this).val();
            } else if (type === 'new' && uploadedFiles[index]) {
                uploadedFiles[index].caption = $(this).val();
            }
        });

        // Drag and drop reordering
        setupImageDragDrop();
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
                    isPrimary: uploadedFiles.length === 0 && existingPhotos.length === 0, // First image is primary
                    caption: ''
                };

                uploadedFiles.push(imageData);
                processedCount++;

                // Render after all files processed
                if (processedCount === filesToProcess.length) {
                    renderImagePreview();
                    showNotification(`${uploadedFiles.length} image(s) ready`, 'success');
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
                <div class="image-preview-item" data-file-index="${index}" data-file-type="new">
                    <img src="${image.url}" alt="Preview ${index + 1}" class="image-preview">
                    <div class="drag-handle" title="Drag to reorder">
                        <i class="fas fa-grip-lines"></i>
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
        $(`.image-preview-item[data-file-index="${index}"][data-file-type="new"]`).remove();
        showNotification('New image removed', 'info');
    }

    function setPrimaryExistingImage(index) {
        // Remove primary from all existing
        existingPhotos.forEach((photo, i) => {
            photo.isPrimary = (i === index);
        });
        
        // Update UI
        $('.image-preview-item[data-file-type="existing"]').find('.primary-badge, .set-primary').remove();
        const $item = $(`.image-preview-item[data-photo-index="${index}"][data-file-type="existing"]`);
        $item.append('<span class="primary-badge"><i class="fas fa-star"></i> Primary</span>');
        showNotification('Primary image updated', 'success');
    }

    function setPrimaryNewImage(index) {
        // Remove primary from all new
        uploadedFiles.forEach((img, i) => {
            img.isPrimary = (i === index);
        });
        
        // Update UI
        $('.image-preview-item[data-file-type="new"]').find('.primary-badge, .set-primary').remove();
        const $item = $(`.image-preview-item[data-file-index="${index}"][data-file-type="new"]`);
        $item.append('<span class="primary-badge"><i class="fas fa-star"></i> Primary</span>');
        $item.find('.set-primary').remove();
        showNotification('Primary image updated', 'success');
    }

    function setupImageDragDrop() {
        let draggedItem = null;

        $('.image-preview-container').on('dragstart', '.image-preview-item', function(e) {
            draggedItem = this;
            $(this).addClass('dragging');
            e.originalEvent.dataTransfer.effectAllowed = 'move';
        });

        $('.image-preview-container').on('dragend', '.image-preview-item', function() {
            $(this).removeClass('dragging');
            draggedItem = null;
        });

        $('.image-preview-container').on('dragover', '.image-preview-item', function(e) {
            e.preventDefault();
            e.originalEvent.dataTransfer.dropEffect = 'move';

            if (this !== draggedItem) {
                const container = $(this).parent()[0];
                const rect = this.getBoundingClientRect();
                const next = (e.originalEvent.clientY - rect.top) / (rect.bottom - rect.top) > 0.5 ? 'next' : 'prev';

                container.insertBefore(
                    draggedItem,
                    next === 'next' ? this.nextSibling : this
                );
            }
        });

        $('.image-preview-container').on('drop', function(e) {
            e.preventDefault();
            updateImageOrder();
        });
    }

    function updateImageOrder() {
        // Update the order of images in our arrays
        const newOrder = [];
        $('.image-preview-item').each(function(index) {
            const type = $(this).data('file-type');
            const originalIndex = $(this).data('file-index') || $(this).data('photo-index');
            
            if (type === 'existing') {
                newOrder.push({ type: 'existing', index: originalIndex });
            } else {
                newOrder.push({ type: 'new', index: originalIndex });
            }
        });
        
        // Reorder our arrays based on the new visual order
        const newExisting = [];
        const newUploaded = [];
        
        newOrder.forEach((item, newIndex) => {
            if (item.type === 'existing') {
                newExisting.push(existingPhotos[item.index]);
            } else {
                newUploaded.push(uploadedFiles[item.index]);
            }
        });
        
        existingPhotos = newExisting;
        uploadedFiles = newUploaded;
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

        $(document).on('click', '.remove-tag', function() {
            const tag = $(this).data('tag');
            tags = tags.filter(t => t !== tag);
            renderTags();
            showNotification('Tag removed', 'info');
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
                    <button type="button" class="remove-tag" data-tag="${tag}">&times;</button>
                </div>
            `);

            $container.append($tag);
        });
    }

    // Service Management
    function setupServiceManagement() {
        $('#addServiceBtn').on('click', addService);
        $(document).on('click', '.btn-remove-item', function() {
            const index = $(this).data('index');
            removeService(index);
        });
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
                               placeholder="e.g., Parking, Restrooms">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <input type="text" name="services[${serviceIndex}][description]" class="form-control"
                               placeholder="e.g., Ample parking available">
                    </div>
                </div>
            </div>
        `;

        $('#services-section').append(serviceHtml);
        window.serviceIndex++;

        updateServiceRemoveButtons();
    }

    function removeService(index) {
        $(`.dynamic-item[data-service-index="${index}"]`).remove();
        updateServiceNumbers();
        updateServiceRemoveButtons();
    }

    function updateServiceNumbers() {
        $('#services-section .dynamic-item').each(function(index) {
            $(this).attr('data-service-index', index);
            $(this).find('.dynamic-item-number').text(`Service #${index + 1}`);

            // Update form element names
            $(this).find('input, select, textarea').each(function() {
                const $element = $(this);
                const name = $element.attr('name');
                if (name && name.includes('services[')) {
                    const newName = name.replace(/services\[\d+\]/, `services[${index}]`);
                    $element.attr('name', newName);
                }
            });
        });

        serviceIndex = $('#services-section .dynamic-item').length;
    }

    function updateServiceRemoveButtons() {
        const serviceCount = $('#services-section .dynamic-item').length;

        if (serviceCount <= 1) {
            $('.btn-remove-item').hide();
        } else {
            $('.btn-remove-item').show();
        }
    }

    // Form Submission
    function handleSubmit(e) {
        e.preventDefault();

        console.log('Form submitted');

        // Final validation
        if (!validateAllSteps()) {
            return false;
        }

        // Check if at least one image is uploaded
        if (uploadedFiles.length === 0 && existingPhotos.length === 0) {
            showNotification('Please upload at least one image', 'error');
            goToStep(7);
            return false;
        }

        // Prepare form data
        const formDataToSend = new FormData();

        // Basic info
        formDataToSend.append('id', $('#attraction-id').val());
        formDataToSend.append('title', $('#attraction-title').val().trim());
        formDataToSend.append('categoryId', $('#attraction-category').val());
        formDataToSend.append('type', $('#attraction-type').val());
        formDataToSend.append('status', $('#attraction-status').val());
        formDataToSend.append('description', $('#attraction-description').val().trim());
        formDataToSend.append('longDescription', $('#attraction-long-description').val().trim());
        formDataToSend.append('theme', $('#attraction-theme').val().trim());
        formDataToSend.append('featured', $('#attraction-featured').is(':checked') ? 1 : 0);

        // Generate slug from title
        const slug = $('#attraction-title').val().trim().toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
        formDataToSend.append('slug', slug);

        // Location info
        formDataToSend.append('locationName', $('#attraction-location').val().trim());
        formDataToSend.append('address', $('#attraction-address').val().trim());
        formDataToSend.append('city', $('#attraction-city').val().trim());
        formDataToSend.append('stateProvince', $('#attraction-state').val().trim());
        formDataToSend.append('country', $('#attraction-country').val().trim());
        formDataToSend.append('postalCode', $('#attraction-postal-code').val().trim());

        const latitude = $('#attraction-latitude').val();
        const longitude = $('#attraction-longitude').val();
        if (latitude) formDataToSend.append('latitude', latitude);
        if (longitude) formDataToSend.append('longitude', longitude);

        // Meeting point
        formDataToSend.append('meetingPoint', $('#attraction-meeting-point').val().trim());
        formDataToSend.append('meetingPointAddress', $('#attraction-meeting-point-address').val().trim());

        // Duration and difficulty
        const durationHours = $('#attraction-duration-hours').val();
        if (durationHours) formDataToSend.append('durationHours', durationHours);
        formDataToSend.append('durationText', $('#attraction-duration-text').val().trim());
        formDataToSend.append('difficultyLevel', $('#attraction-difficulty').val());

        const minAge = $('#attraction-min-age').val();
        if (minAge) formDataToSend.append('minAge', minAge);

        const maxGroupSize = $('#attraction-max-group-size').val();
        if (maxGroupSize) formDataToSend.append('maxGroupSize', maxGroupSize);

        // Visitor info
        formDataToSend.append('bestTimeToVisit', $('#attraction-best-times').val().trim());
        formDataToSend.append('suggestedDuration', $('#attraction-duration-text').val().trim());

        // Entry fees
        const entryFees = {};
        const adultFee = $('#entry-adult').val();
        const childFee = $('#entry-child').val();
        const seniorFee = $('#entry-senior').val();
        const familyFee = $('#entry-family').val();

        if (adultFee) entryFees.adult = parseFloat(adultFee);
        if (childFee) entryFees.child = parseFloat(childFee);
        if (seniorFee) entryFees.senior = parseFloat(seniorFee);
        if (familyFee) entryFees.family = parseFloat(familyFee);

        if (Object.keys(entryFees).length > 0) {
            formDataToSend.append('entryFees', JSON.stringify(entryFees));
        }

        // Opening hours
        const openingHours = {};
        const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
        days.forEach(day => {
            const value = $(`#hours-${day}`).val();
            if (value) openingHours[day] = value;
        });

        if (Object.keys(openingHours).length > 0) {
            formDataToSend.append('openingHours', JSON.stringify(openingHours));
        }

        // Transportation
        formDataToSend.append('transportation', $('#attraction-transportation').val().trim());

        // What to bring
        const whatToBring = $('#attraction-what-to-bring').val().trim();
        if (whatToBring) {
            const whatToBringArray = whatToBring.split(',').map(item => item.trim()).filter(item => item);
            formDataToSend.append('whatToBring', JSON.stringify(whatToBringArray));
        }

        // Facilities
        const facilities = $('#attraction-facilities').val().trim();
        if (facilities) {
            const facilitiesArray = facilities.split(',').map(item => item.trim()).filter(item => item);
            formDataToSend.append('facilities', JSON.stringify(facilitiesArray));
        }

        // Guided tours
        formDataToSend.append('guidedToursAvailable', $('#guided-tours').is(':checked') ? 1 : 0);
        formDataToSend.append('guidedTourInfo', $('#guided-tour-info').val().trim());

        // Tags
        if (tags.length > 0) {
            formDataToSend.append('tags', JSON.stringify(tags));
        }

        // Special designations
        formDataToSend.append('unescoSite', $('#unesco-site').is(':checked') ? 1 : 0);
        formDataToSend.append('nationalMonument', $('#national-monument').is(':checked') ? 1 : 0);

        // Requirements and policies
        formDataToSend.append('entranceRequirements', $('#attraction-requirements').val().trim());
        formDataToSend.append('photographyRules', $('#attraction-photography').val().trim());
        formDataToSend.append('accessibilityInfo', $('#attraction-accessibility').val().trim());
        formDataToSend.append('parkingInfo', $('#attraction-parking').val().trim());
        formDataToSend.append('publicTransportInfo', $('#attraction-public-transport').val().trim());

        // Safety info
        formDataToSend.append('safetyRules', $('#attraction-safety-rules').val().trim());
        formDataToSend.append('healthSecurity', $('#attraction-health-security').val().trim());

        // Images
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

        // Services
        const services = [];
        $('.dynamic-item').each(function() {
            const index = $(this).data('service-index');
            const name = $(`input[name="services[${index}][name]"]`).val();
            const description = $(`input[name="services[${index}][description]"]`).val();

            if (name && name.trim() !== '') {
                services.push({
                    name: name.trim(),
                    description: description.trim()
                });
            }
        });
        if (services.length > 0) {
            formDataToSend.append('services', JSON.stringify(services));
        }

        // Contact info
        const contactInfo = {};
        const contactEmail = $('#contact-email').val().trim();
        const contactPhone = $('#contact-phone').val().trim();
        const contactWebsite = $('#contact-website').val().trim();

        if (contactEmail) contactInfo.email = contactEmail;
        if (contactPhone) contactInfo.phone = contactPhone;
        if (contactWebsite) contactInfo.website = contactWebsite;

        if (Object.keys(contactInfo).length > 0) {
            formDataToSend.append('contactInfo', JSON.stringify(contactInfo));
        }

        // Social media
        const socialMedia = {};
        const socialFacebook = $('#social-facebook').val().trim();
        const socialInstagram = $('#social-instagram').val().trim();
        const socialTwitter = $('#social-twitter').val().trim();
        const socialLinkedin = $('#social-linkedin').val().trim();

        if (socialFacebook) socialMedia.facebook = socialFacebook;
        if (socialInstagram) socialMedia.instagram = socialInstagram;
        if (socialTwitter) socialMedia.twitter = socialTwitter;
        if (socialLinkedin) socialMedia.linkedin = socialLinkedin;

        if (Object.keys(socialMedia).length > 0) {
            formDataToSend.append('socialMedia', JSON.stringify(socialMedia));
        }

        // Organization info
        formDataToSend.append('companyName', $('#company-name').val().trim());
        formDataToSend.append('companyWebsite', $('#company-website').val().trim());
        formDataToSend.append('companyContactEmail', $('#company-contact-email').val().trim());
        formDataToSend.append('companyContactPhone', $('#company-contact-phone').val().trim());
        formDataToSend.append('companyDescription', $('#company-description').val().trim());

        // Submit
        submitForm(formDataToSend);
    }

    function validateAllSteps() {
        for (let step = 1; step <= 8; step++) {
            if (!validateStep(step)) {
                goToStep(step);
                return false;
            }
        }
        return true;
    }

    function submitForm(formData) {
        const attractionId = $('#attraction-id').val();
        
        $('#loadingOverlay').addClass('show');
        $('#submitBtn').prop('disabled', true);

        console.log('Submitting form to API...');

        $.ajax({
            url: `/api/attractions/${attractionId}`,
            type: 'PUT',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                console.log('Success:', response);
                $('#loadingOverlay').removeClass('show');
                showNotification('Attraction updated successfully!', 'success');

                // Clear draft
                localStorage.removeItem('attractionDraft');

                // Redirect to attraction page
                setTimeout(() => {
                    window.location.href = `/attractions/${attractionId}`;
                }, 1500);
            },
            error: function(xhr) {
                console.error('Error updating attraction:', xhr);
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

    function deleteAttraction() {
        const attractionId = $('#attraction-id').val();
        
        $.ajax({
            url: `/api/attractions/${attractionId}`,
            method: 'DELETE',
            success: function(response) {
                showNotification('Attraction deleted successfully!', 'success');
                
                // Redirect to attractions list
                setTimeout(() => {
                    window.location.href = '/attractions';
                }, 1500);
            },
            error: function(xhr) {
                console.error('Error deleting attraction:', xhr);
                
                let error = 'Failed to delete attraction. Please try again.';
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
            formData: $('#addAttractionForm').serializeArray(),
            tags: tags,
            uploadedFiles: uploadedFiles,
            removedPhotoIds: removedPhotoIds,
            timestamp: new Date().toISOString()
        };

        try {
            localStorage.setItem('attractionDraft', JSON.stringify(draftData));
            console.log('Draft saved');
        } catch (e) {
            console.error('Error saving draft:', e);
        }
    }

    function loadDraftIfExists() {
        try {
            const draft = localStorage.getItem('attractionDraft');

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
                localStorage.removeItem('attractionDraft');
            }
        } catch (e) {
            console.error('Error loading draft:', e);
            localStorage.removeItem('attractionDraft');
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
        const hasContent = $('#addAttractionForm').find('input, textarea, select').filter(function() {
            return $(this).val() !== '';
        }).length > 0;

        if (hasContent) {
            saveDraft();
            console.log('Auto-saved draft');
        }
    }, 120000);

    // Save draft before page unload
    $(window).on('beforeunload', function(e) {
        const hasContent = $('#addAttractionForm').find('input, textarea, select').filter(function() {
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