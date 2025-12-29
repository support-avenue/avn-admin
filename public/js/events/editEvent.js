// Multi-step Edit Event Form JavaScript

$(document).ready(function() {
    // State management
    let currentStep = 1;
    const totalSteps = 8;
    let uploadedFiles = [];
    let ticketIndex = 0;
    let agendaIndex = 0;
    let sponsorIndex = 0;
    let serviceIndex = 0;
    let tags = [];
    let formData = {};
    let existingPhotos = [];
    let removedPhotoIds = [];

    // Initialize
    init();

    function init() {
        // Load existing event data
        loadEventData();
        
        setupEventListeners();
        updateProgress();
        loadDraftIfExists();
        console.log('Multi-step edit form initialized');
    }

    function loadEventData() {
        const eventId = window.location.pathname.split('/').pop();
        
        $.ajax({
            url: `/api/events/${eventId}`,
            method: 'GET',
            success: function(response) {
                const event = response.event;
                
                // Initialize existing photos
                existingPhotos = event.photos || [];
                
                // Initialize tags
                if (event.tags && Array.isArray(event.tags)) {
                    tags = event.tags;
                    renderTags();
                }
                
                // Initialize tickets
                if (event.tickets && event.tickets.length > 0) {
                    ticketIndex = event.tickets.length;
                }
                
                // Initialize agenda
                if (event.agenda && event.agenda.length > 0) {
                    agendaIndex = event.agenda.length;
                }
                
                // Initialize sponsors
                if (event.sponsors && event.sponsors.length > 0) {
                    sponsorIndex = event.sponsors.length;
                }
                
                // Initialize services
                if (event.servicesAmenities && event.servicesAmenities.length > 0) {
                    serviceIndex = event.servicesAmenities.length;
                }
                
                // Update character counts
                updateCharCount($('#event-title'), 'titleCount');
                updateCharCount($('#event-description'), 'descCount');
            },
            error: function(xhr, status, error) {
                console.error('Error loading event data:', error);
                showNotification('Failed to load event data. Please try again.', 'error');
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
        $('#editEventForm').on('submit', handleSubmit);

        // Delete event
        $('#deleteEventBtn').on('click', function() {
            if (confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
                deleteEvent();
            }
        });

        // Character counters
        $('#event-title').on('input', function() {
            updateCharCount(this, 'titleCount');
        });

        $('#event-description').on('input', function() {
            updateCharCount(this, 'descCount');
        });

        // Image upload
        setupImageUpload();

        // Tags input
        setupTagsInput();

        // Ticket management
        setupTicketManagement();

        // Agenda management
        setupAgendaManagement();

        // Sponsor management
        setupSponsorManagement();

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
                isValid = validateDateTime() && isValid;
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
        const title = $('#event-title').val();
        if (title.length < 5) {
            showFieldError($('#event-title'), 'Title must be at least 5 characters');
            isValid = false;
        }

        // Description length
        const description = $('#event-description').val();
        if (description.length < 20) {
            showFieldError($('#event-description'), 'Description must be at least 20 characters');
            isValid = false;
        }

        // Category selected
        if (!$('#event-category').val()) {
            showFieldError($('#event-category'), 'Please select a category');
            isValid = false;
        }

        return isValid;
    }

    function validateLocation() {
        let isValid = true;

        // City is required
        if (!$('#event-city').val()) {
            showFieldError($('#event-city'), 'City is required');
            isValid = false;
        }

        return isValid;
    }

    function validateDateTime() {
        let isValid = true;

        const startDate = $('#event-start-date').val();
        const endDate = $('#event-end-date').val();
        const startTime = $('#event-start-time').val();
        const endTime = $('#event-end-time').val();

        // Start date must be provided
        if (!startDate) {
            showFieldError($('#event-start-date'), 'Start date is required');
            isValid = false;
        }

        // End date must be provided
        if (!endDate) {
            showFieldError($('#event-end-date'), 'End date is required');
            isValid = false;
        }

        // If both dates are provided, end date must be >= start date
        if (startDate && endDate && endDate < startDate) {
            showFieldError($('#event-end-date'), 'End date must be after or equal to start date');
            isValid = false;
        }

        // Start time is required
        if (!startTime) {
            showFieldError($('#event-start-time'), 'Start time is required');
            isValid = false;
        }

        // End time is required
        if (!endTime) {
            showFieldError($('#event-end-time'), 'End time is required');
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
        const $fileInput = $('#event-images');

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

    // Ticket Management
    function setupTicketManagement() {
        $('#addTicketBtn').on('click', addTicket);
    }

    function addTicket() {
        const ticketIndex = window.ticketIndex;

        const ticketHtml = `
            <div class="dynamic-item" data-ticket-index="${ticketIndex}">
                <div class="dynamic-item-header">
                    <span class="dynamic-item-number">Ticket Type #${ticketIndex + 1}</span>
                    <button type="button" class="btn-remove-item" data-index="${ticketIndex}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>

                <div class="form-grid">
                    <div class="form-group">
                        <label>Ticket Type *</label>
                        <input type="text" name="tickets[${ticketIndex}][ticketType]" class="form-control ticket-type"
                               placeholder="e.g., 3-Day Pass, VIP Pass" required>
                    </div>
                    <div class="form-group">
                        <label>Price (NAD) *</label>
                        <input type="number" name="tickets[${ticketIndex}][price]" class="form-control ticket-price"
                               min="0" step="0.01" placeholder="e.g., 350.00" required>
                    </div>
                </div>

                <div class="form-grid">
                    <div class="form-group">
                        <label>Age Group *</label>
                        <select name="tickets[${ticketIndex}][ageGroup]" class="form-control ticket-age-group" required>
                            <option value="all">All Ages</option>
                            <option value="adults">Adults Only</option>
                            <option value="children">Children Only</option>
                            <option value="seniors">Seniors Only</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Status</label>
                        <select name="tickets[${ticketIndex}][isActive]" class="form-control">
                            <option value="true">Active</option>
                            <option value="false">Inactive</option>
                        </select>
                    </div>
                </div>

                <div class="form-group full-width">
                    <label>Ticket Description *</label>
                    <textarea name="tickets[${ticketIndex}][description]" class="form-control ticket-description"
                              rows="2" placeholder="e.g., Access to all stages and activities" required></textarea>
                </div>
            </div>
        `;

        $('#tickets-section').append(ticketHtml);
        window.ticketIndex++;

        // Remove item
        $(`.dynamic-item[data-ticket-index="${ticketIndex}"] .btn-remove-item`).off('click').on('click', function() {
            const index = $(this).data('index');
            removeTicket(index);
        });

        showNotification('Ticket type added', 'success');
    }

    function removeTicket(index) {
        $(`.dynamic-item[data-ticket-index="${index}"]`).remove();
        showNotification('Ticket type removed', 'info');
    }

    // Agenda Management
    function setupAgendaManagement() {
        $('#addAgendaBtn').on('click', addAgendaItem);
    }

    function addAgendaItem() {
        const agendaIndex = window.agendaIndex;

        const agendaHtml = `
            <div class="dynamic-item" data-agenda-index="${agendaIndex}">
                <div class="dynamic-item-header">
                    <span class="dynamic-item-number">Agenda Item #${agendaIndex + 1}</span>
                    <button type="button" class="btn-remove-item" data-index="${agendaIndex}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>

                <div class="form-grid">
                    <div class="form-group">
                        <label>Time *</label>
                        <input type="time" name="agenda[${agendaIndex}][agendaTime]" class="form-control"
                               required>
                    </div>
                    <div class="form-group">
                        <label>Location *</label>
                        <input type="text" name="agenda[${agendaIndex}][location]" class="form-control"
                               placeholder="e.g., Main Stage, Food Court" required>
                    </div>
                </div>

                <div class="form-group full-width">
                    <label>Description *</label>
                    <textarea name="agenda[${agendaIndex}][description]" class="form-control" rows="2"
                              placeholder="e.g., Main Stage Opening Performance" required></textarea>
                </div>

                <div class="form-group full-width">
                    <label>Speaker/Performer (Optional)</label>
                    <input type="text" name="agenda[${agendaIndex}][speaker]" class="form-control"
                           placeholder="e.g., The Namibian Band">
                </div>
            </div>
        `;

        $('#agenda-section').append(agendaHtml);
        window.agendaIndex++;

        // Remove item
        $(`.dynamic-item[data-agenda-index="${agendaIndex}"] .btn-remove-item`).off('click').on('click', function() {
            const index = $(this).data('index');
            removeAgendaItem(index);
        });

        showNotification('Agenda item added', 'success');
    }

    function removeAgendaItem(index) {
        $(`.dynamic-item[data-agenda-index="${index}"]`).remove();
        showNotification('Agenda item removed', 'info');
    }

    // Sponsor Management
    function setupSponsorManagement() {
        $('#addSponsorBtn').on('click', addSponsor);
    }

    function addSponsor() {
        const sponsorIndex = window.sponsorIndex;

        const sponsorHtml = `
            <div class="dynamic-item" data-sponsor-index="${sponsorIndex}">
                <div class="dynamic-item-header">
                    <span class="dynamic-item-number">Sponsor #${sponsorIndex + 1}</span>
                    <button type="button" class="btn-remove-item" data-index="${sponsorIndex}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>

                <div class="form-grid">
                    <div class="form-group">
                        <label>Company Name</label>
                        <input type="text" name="sponsors[${sponsorIndex}][companyName]" class="form-control"
                               placeholder="e.g., Namibia Breweries">
                    </div>
                    <div class="form-group">
                        <label>Website</label>
                        <input type="url" name="sponsors[${sponsorIndex}][website]" class="form-control"
                               placeholder="e.g., www.company.com">
                    </div>
                </div>
            </div>
        `;

        $('#sponsors-section').append(sponsorHtml);
        window.sponsorIndex++;

        // Remove item
        $(`.dynamic-item[data-sponsor-index="${sponsorIndex}"] .btn-remove-item`).off('click').on('click', function() {
            const index = $(this).data('index');
            removeSponsor(index);
        });

        showNotification('Sponsor added', 'success');
    }

    function removeSponsor(index) {
        $(`.dynamic-item[data-sponsor-index="${index}"]`).remove();
        showNotification('Sponsor removed', 'info');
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
        const eventId = window.location.pathname.split('/').pop();
        formDataToSend.append('id', eventId);
        formDataToSend.append('title', $('#event-title').val().trim());
        formDataToSend.append('categoryId', $('#event-category').val());
        formDataToSend.append('description', $('#event-description').val().trim());
        formDataToSend.append('longDescription', $('#event-long-description').val().trim());
        formDataToSend.append('theme', $('#event-theme').val().trim());
        formDataToSend.append('ageRestriction', $('#event-age-restriction').val().trim());
        formDataToSend.append('dressCode', $('#event-dress-code').val().trim());
        formDataToSend.append('status', $('#event-status').val());
        formDataToSend.append('featured', $('#event-featured').is(':checked') ? 1 : 0);

        // Generate slug from title
        const slug = $('#event-title').val().trim().toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
        formDataToSend.append('slug', slug);

        // Location info
        formDataToSend.append('locationName', $('#event-location').val().trim());
        formDataToSend.append('address', $('#event-address').val().trim());
        formDataToSend.append('city', $('#event-city').val().trim());
        formDataToSend.append('stateProvince', $('#event-state').val().trim());
        formDataToSend.append('country', $('#event-country').val().trim());
        formDataToSend.append('postalCode', $('#event-postal-code').val().trim());

        const latitude = $('#event-latitude').val();
        const longitude = $('#event-longitude').val();
        if (latitude) formDataToSend.append('latitude', latitude);
        if (longitude) formDataToSend.append('longitude', longitude);

        // Date & time
        formDataToSend.append('startingDate', $('#event-start-date').val());
        formDataToSend.append('endingDate', $('#event-end-date').val());
        formDataToSend.append('startTime', $('#event-start-time').val());
        formDataToSend.append('endTime', $('#event-end-time').val());
        formDataToSend.append('timezone', $('#event-timezone').val());

        // Capacity and tickets
        const capacity = $('#event-capacity').val();
        const availableTickets = $('#event-available-tickets').val();
        if (capacity) formDataToSend.append('capacity', capacity);
        if (availableTickets) formDataToSend.append('availableTickets', availableTickets);

        // Pricing
        const pricing = {
            currency: 'NAD'
        };
        const priceGeneral = $('#price-general').val();
        const priceVip = $('#price-vip').val();
        const priceEarlyBird = $('#price-early-bird').val();

        if (priceGeneral) pricing.general = parseFloat(priceGeneral);
        if (priceVip) pricing.vip = parseFloat(priceVip);
        if (priceEarlyBird) pricing.early_bird = parseFloat(priceEarlyBird);

        formDataToSend.append('pricing', JSON.stringify(pricing));

        // Tickets
        const tickets = [];
        $('.dynamic-item[data-ticket-index]').each(function() {
            const index = $(this).data('ticket-index');
            const id = $(`input[name="tickets[${index}][id]"]`).val(); // Get existing ticket ID if it exists
            const ticketData = {
                ticketType: $(`input[name="tickets[${index}][ticketType]"]`).val().trim(),
                price: parseFloat($(`input[name="tickets[${index}][price]"]`).val()),
                ageGroup: $(`select[name="tickets[${index}][ageGroup]"]`).val(),
                isActive: $(`select[name="tickets[${index}][isActive]"]`).val() === 'true',
                description: $(`textarea[name="tickets[${index}][description]"]`).val().trim()
            };
            
            // Include ID if it's an existing ticket
            if (id) {
                ticketData.id = id;
            }
            
            tickets.push(ticketData);
        });
        formDataToSend.append('tickets', JSON.stringify(tickets));

        // Agenda
        const agenda = [];
        $('.dynamic-item[data-agenda-index]').each(function() {
            const index = $(this).data('agenda-index');
            const id = $(`input[name="agenda[${index}][id]"]`).val(); // Get existing agenda ID if it exists
            const agendaData = {
                agendaTime: $(`input[name="agenda[${index}][agendaTime]"]`).val(),
                location: $(`input[name="agenda[${index}][location]"]`).val().trim(),
                description: $(`textarea[name="agenda[${index}][description]"]`).val().trim(),
                speaker: $(`input[name="agenda[${index}][speaker]"]`).val().trim() || null
            };
            
            // Include ID if it's an existing agenda item
            if (id) {
                agendaData.id = id;
            }
            
            agenda.push(agendaData);
        });
        formDataToSend.append('agenda', JSON.stringify(agenda));

        // Tags
        if (tags.length > 0) {
            formDataToSend.append('tags', JSON.stringify(tags));
        }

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

        // Sponsors
        const sponsors = [];
        $('.dynamic-item[data-sponsor-index]').each(function() {
            const index = $(this).data('sponsor-index');
            const id = $(`input[name="sponsors[${index}][id]"]`).val(); // Get existing sponsor ID if it exists
            const sponsorData = {
                companyName: $(`input[name="sponsors[${index}][companyName]"]`).val().trim(),
                website: $(`input[name="sponsors[${index}][website]"]`).val().trim()
            };
            
            // Include ID if it's an existing sponsor
            if (id) {
                sponsorData.id = id;
            }
            
            if (sponsorData.companyName) {
                sponsors.push(sponsorData);
            }
        });
        if (sponsors.length > 0) {
            formDataToSend.append('sponsors', JSON.stringify(sponsors));
        }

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

        // Terms & policies
        formDataToSend.append('termsAndConditions', $('#event-terms').val().trim());
        formDataToSend.append('cancellationPolicy', $('#event-cancellation').val().trim());

        // Accessibility & transportation
        formDataToSend.append('accessibilityInfo', $('#event-accessibility').val().trim());
        formDataToSend.append('parkingInfo', $('#event-parking').val().trim());
        formDataToSend.append('publicTransportInfo', $('#event-transport').val().trim());

        // Safety info
        formDataToSend.append('healthSecurity', $('#event-health-security').val().trim());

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
        const eventId = window.location.pathname.split('/').pop();
        
        $('#loadingOverlay').addClass('show');
        $('#submitBtn').prop('disabled', true);

        console.log('Submitting form to API...');

        $.ajax({
            url: `/api/events/${eventId}`,
            type: 'PUT',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                console.log('Success:', response);
                $('#loadingOverlay').removeClass('show');
                showNotification('Event updated successfully!', 'success');

                // Clear draft
                localStorage.removeItem('eventDraft');

                // Redirect to event page
                setTimeout(() => {
                    window.location.href = `/events/${eventId}`;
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

    function deleteEvent() {
        const eventId = window.location.pathname.split('/').pop();
        
        $.ajax({
            url: `/api/events/${eventId}`,
            type: 'DELETE',
            success: function(response) {
                showNotification('Event deleted successfully!', 'success');
                
                // Redirect to events list
                setTimeout(() => {
                    window.location.href = '/events';
                }, 1500);
            },
            error: function(xhr) {
                console.error('Error deleting event:', xhr);
                
                let error = 'Failed to delete event. Please try again.';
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
            formData: $('#editEventForm').serializeArray(),
            tags: tags,
            uploadedFiles: uploadedFiles,
            removedPhotoIds: removedPhotoIds,
            timestamp: new Date().toISOString()
        };

        try {
            localStorage.setItem('eventDraft', JSON.stringify(draftData));
            console.log('Draft saved');
        } catch (e) {
            console.error('Error saving draft:', e);
        }
    }

    function loadDraftIfExists() {
        try {
            const draft = localStorage.getItem('eventDraft');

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
                localStorage.removeItem('eventDraft');
            }
        } catch (e) {
            console.error('Error loading draft:', e);
            localStorage.removeItem('eventDraft');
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
        const hasContent = $('#editEventForm').find('input, textarea, select').filter(function() {
            return $(this).val() !== '';
        }).length > 0;

        if (hasContent) {
            saveDraft();
            console.log('Auto-saved draft');
        }
    }, 120000);

    // Save draft before page unload
    $(window).on('beforeunload', function(e) {
        const hasContent = $('#editEventForm').find('input, textarea, select').filter(function() {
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