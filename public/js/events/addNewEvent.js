// Add Event Form JavaScript - Enhanced Version
$(document).ready(function() {
    // State management
    let currentStep = 1;
    const totalSteps = 7;
    let uploadedImages = [];
    let tags = [];
    let scheduleItems = [];
    let faqItems = [];
    let formData = {};

    // Initialize
    init();

    function init() {
        setupEventListeners();
        updateProgress();
        loadDraftIfExists();
        console.log('Form initialized');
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
        $('#addEventForm').on('submit', handleSubmit);

        // Character counters
        $('#title').on('input', function() {
            updateCharCount(this, 'titleCount');
        });

        $('#description').on('input', function() {
            updateCharCount(this, 'descCount');
        });

        // Date validation
        $('#start_date, #end_date').on('change', validateDates);

        // Auto-fill available tickets from capacity
        $('#capacity').on('change', function() {
            const capacity = $(this).val();
            if (capacity && !$('#available_tickets').val()) {
                $('#available_tickets').val(capacity);
            }
        });

        // Image upload
        setupImageUpload();

        // Tags input
        setupTagsInput();
        
        // Schedule items
        $('#addScheduleItem').on('click', addScheduleItem);
        
        // FAQ items
        $('#addFaqItem').on('click', addFaqItem);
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
                isValid = validateDateTime() && isValid;
                break;
            case 3:
                isValid = validateTicketing() && isValid;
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
        const title = $('#title').val();
        if (title.length < 5) {
            showFieldError($('#title'), 'Title must be at least 5 characters');
            isValid = false;
        }

        // Description length
        const description = $('#description').val();
        if (description.length < 20) {
            showFieldError($('#description'), 'Description must be at least 20 characters');
            isValid = false;
        }

        // Category selected
        if (!$('#category_id').val()) {
            showFieldError($('#category_id'), 'Please select a category');
            isValid = false;
        }

        return isValid;
    }

    function validateDateTime() {
        let isValid = true;

        const startDate = $('#start_date').val();
        const endDate = $('#end_date').val();
        const today = new Date().toISOString().split('T')[0];

        // Start date must be today or future
        if (startDate < today) {
            showFieldError($('#start_date'), 'Start date cannot be in the past');
            isValid = false;
        }

        // End date must be >= start date
        if (endDate < startDate) {
            showFieldError($('#end_date'), 'End date must be after or equal to start date');
            isValid = false;
        }

        // If times are provided, validate them
        const startTime = $('#start_time').val();
        const endTime = $('#end_time').val();

        if (startTime && endTime && startDate === endDate) {
            if (endTime <= startTime) {
                showFieldError($('#end_time'), 'End time must be after start time');
                isValid = false;
            }
        }

        // City is required
        if (!$('#city').val()) {
            showFieldError($('#city'), 'City is required');
            isValid = false;
        }

        return isValid;
    }

    function validateTicketing() {
        let isValid = true;

        const capacity = parseInt($('#capacity').val());
        const availableTickets = parseInt($('#available_tickets').val());

        // If available tickets is set, it cannot exceed capacity
        if (capacity && availableTickets && availableTickets > capacity) {
            showFieldError($('#available_tickets'), 'Available tickets cannot exceed capacity');
            isValid = false;
        }

        return isValid;
    }

    function validateDates() {
        const startDate = $('#start_date').val();
        const endDate = $('#end_date').val();
        const today = new Date().toISOString().split('T')[0];

        $('#start_date').removeClass('error');
        $('#end_date').removeClass('error');
        $('#startDateError, #endDateError').removeClass('show');

        if (startDate && startDate < today) {
            showFieldError($('#start_date'), 'Start date cannot be in the past');
        }

        if (startDate && endDate && endDate < startDate) {
            showFieldError($('#end_date'), 'End date must be after or equal to start date');
        }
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

    // Image Upload - FIXED VERSION
    function setupImageUpload() {
        const $uploadZone = $('#uploadZone');
        const $fileInput = $('#eventImages');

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
    }

    function handleImageFiles(files) {
        const maxFiles = 10;
        const maxSize = 5 * 1024 * 1024; // 5MB
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];

        console.log('Processing', files.length, 'files');

        // Check if would exceed max files
        if (uploadedImages.length + files.length > maxFiles) {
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
                    isPrimary: uploadedImages.length === 0, // First image is primary
                    caption: ''
                };

                uploadedImages.push(imageData);
                processedCount++;

                // Render after all files processed
                if (processedCount === filesToProcess.length) {
                    renderImagePreview();
                    showNotification(`${uploadedImages.length} image(s) ready`, 'success');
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
        const $container = $('#imagePreviewContainer');
        $container.empty();

        console.log('Rendering', uploadedImages.length, 'images');

        if (uploadedImages.length === 0) {
            $container.html(`
                <div class="empty-state" style="grid-column: 1/-1;">
                    <i class="fas fa-images"></i>
                    <p>No images uploaded yet</p>
                </div>
            `);
            return;
        }

        uploadedImages.forEach((image, index) => {
            const $preview = $(`
                <div class="image-preview-item" data-index="${index}" draggable="true">
                    <img src="${image.url}" alt="Preview ${index + 1}">
                    <div class="drag-handle" title="Drag to reorder">
                        <i class="fas fa-grip-vertical"></i>
                    </div>
                    <button type="button" class="remove-image" data-index="${index}" title="Remove image">
                        <i class="fas fa-times"></i>
                    </button>
                    ${image.isPrimary ? 
                        '<span class="primary-badge"><i class="fas fa-star"></i> Primary</span>' : 
                        `<button type="button" class="set-primary" data-index="${index}">Set as Primary</button>`
                    }
                    <div class="image-overlay">
                        <input type="text" class="caption-input" data-index="${index}" 
                               placeholder="Add caption (optional)" value="${image.caption}">
                    </div>
                </div>
            `);

            $container.append($preview);
        });

        // Remove image
        $('.remove-image').on('click', function(e) {
            e.stopPropagation();
            const index = $(this).data('index');
            removeImage(index);
        });

        // Set primary
        $('.set-primary').on('click', function(e) {
            e.stopPropagation();
            const index = $(this).data('index');
            setPrimaryImage(index);
        });

        // Caption input
        $('.caption-input').on('change', function() {
            const index = $(this).data('index');
            uploadedImages[index].caption = $(this).val();
        });

        // Drag and drop reordering
        setupImageDragDrop();
    }

    function removeImage(index) {
        console.log('Removing image at index:', index);
        uploadedImages.splice(index, 1);
        
        // If removed image was primary and there are still images, make first one primary
        if (uploadedImages.length > 0 && !uploadedImages.some(img => img.isPrimary)) {
            uploadedImages[0].isPrimary = true;
        }
        
        renderImagePreview();
        showNotification('Image removed', 'info');
    }

    function setPrimaryImage(index) {
        console.log('Setting primary image:', index);
        uploadedImages.forEach((img, i) => {
            img.isPrimary = (i === index);
        });
        renderImagePreview();
        showNotification('Primary image updated', 'success');
    }

    function setupImageDragDrop() {
        let draggedIndex = null;

        $('.image-preview-item').on('dragstart', function(e) {
            draggedIndex = $(this).data('index');
            $(this).addClass('dragging');
        });

        $('.image-preview-item').on('dragend', function() {
            $(this).removeClass('dragging');
        });

        $('.image-preview-item').on('dragover', function(e) {
            e.preventDefault();
        });

        $('.image-preview-item').on('drop', function(e) {
            e.preventDefault();
            const dropIndex = $(this).data('index');
            
            if (draggedIndex !== null && draggedIndex !== dropIndex) {
                // Reorder images
                const draggedImage = uploadedImages[draggedIndex];
                uploadedImages.splice(draggedIndex, 1);
                uploadedImages.splice(dropIndex, 0, draggedImage);
                
                renderImagePreview();
                showNotification('Images reordered', 'info');
            }
        });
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
        $('.tag-item button').on('click', function() {
            const index = $(this).data('index');
            tags.splice(index, 1);
            renderTags();
            showNotification('Tag removed', 'info');
        });
    }

    // Schedule Items Management
    function addScheduleItem() {
        const itemNumber = scheduleItems.length + 1;
        const item = {
            id: Date.now(),
            date: '',
            start_time: '',
            end_time: '',
            title: '',
            description: '',
            location: '',
            performers_speakers: ''
        };

        scheduleItems.push(item);
        renderScheduleItems();
        showNotification('Schedule item added', 'success');
    }

    function renderScheduleItems() {
        const $container = $('#scheduleItemsContainer');
        $container.empty();

        if (scheduleItems.length === 0) {
            $container.html(`
                <div class="empty-state">
                    <i class="fas fa-calendar-alt"></i>
                    <p>No schedule items yet. Click "Add Schedule Item" to get started.</p>
                </div>
            `);
            return;
        }

        scheduleItems.forEach((item, index) => {
            const $item = $(`
                <div class="dynamic-item" data-id="${item.id}">
                    <div class="dynamic-item-header">
                        <span class="dynamic-item-number">Schedule Item #${index + 1}</span>
                        <button type="button" class="btn-remove-item" data-index="${index}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                    <div class="form-grid">
                        <div class="form-group">
                            <label>Date</label>
                            <input type="date" class="form-control schedule-date" 
                                   data-index="${index}" value="${item.date}">
                        </div>
                        <div class="form-group">
                            <label>Start Time</label>
                            <input type="time" class="form-control schedule-start-time" 
                                   data-index="${index}" value="${item.start_time}">
                        </div>
                        <div class="form-group">
                            <label>End Time</label>
                            <input type="time" class="form-control schedule-end-time" 
                                   data-index="${index}" value="${item.end_time}">
                        </div>
                        <div class="form-group">
                            <label>Location</label>
                            <input type="text" class="form-control schedule-location" 
                                   data-index="${index}" placeholder="Specific location" 
                                   value="${item.location}">
                        </div>
                        <div class="form-group full-width">
                            <label>Title</label>
                            <input type="text" class="form-control schedule-title" 
                                   data-index="${index}" placeholder="Session title" 
                                   value="${item.title}">
                        </div>
                        <div class="form-group full-width">
                            <label>Description</label>
                            <textarea class="form-control schedule-description" 
                                      data-index="${index}" rows="2" 
                                      placeholder="Session details">${item.description}</textarea>
                        </div>
                        <div class="form-group full-width">
                            <label>Performers/Speakers</label>
                            <input type="text" class="form-control schedule-performers" 
                                   data-index="${index}" 
                                   placeholder="Comma-separated names" 
                                   value="${item.performers_speakers}">
                        </div>
                    </div>
                </div>
            `);

            $container.append($item);
        });

        // Remove item
        $('.btn-remove-item').on('click', function() {
            const index = $(this).data('index');
            scheduleItems.splice(index, 1);
            renderScheduleItems();
            showNotification('Schedule item removed', 'info');
        });

        // Update values
        $('.schedule-date').on('change', function() {
            scheduleItems[$(this).data('index')].date = $(this).val();
        });
        $('.schedule-start-time').on('change', function() {
            scheduleItems[$(this).data('index')].start_time = $(this).val();
        });
        $('.schedule-end-time').on('change', function() {
            scheduleItems[$(this).data('index')].end_time = $(this).val();
        });
        $('.schedule-title').on('input', function() {
            scheduleItems[$(this).data('index')].title = $(this).val();
        });
        $('.schedule-description').on('input', function() {
            scheduleItems[$(this).data('index')].description = $(this).val();
        });
        $('.schedule-location').on('input', function() {
            scheduleItems[$(this).data('index')].location = $(this).val();
        });
        $('.schedule-performers').on('input', function() {
            scheduleItems[$(this).data('index')].performers_speakers = $(this).val();
        });
    }

    // FAQ Items Management
    function addFaqItem() {
        const item = {
            id: Date.now(),
            question: '',
            answer: '',
            sort_order: faqItems.length
        };

        faqItems.push(item);
        renderFaqItems();
        showNotification('FAQ added', 'success');
    }

    function renderFaqItems() {
        const $container = $('#faqItemsContainer');
        $container.empty();

        if (faqItems.length === 0) {
            $container.html(`
                <div class="empty-state">
                    <i class="fas fa-question-circle"></i>
                    <p>No FAQs yet. Click "Add FAQ" to get started.</p>
                </div>
            `);
            return;
        }

        faqItems.forEach((item, index) => {
            const $item = $(`
                <div class="dynamic-item" data-id="${item.id}">
                    <div class="dynamic-item-header">
                        <span class="dynamic-item-number">FAQ #${index + 1}</span>
                        <button type="button" class="btn-remove-item" data-index="${index}">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                    <div class="form-grid">
                        <div class="form-group full-width">
                            <label>Question</label>
                            <input type="text" class="form-control faq-question" 
                                   data-index="${index}" 
                                   placeholder="What is your question?" 
                                   value="${item.question}">
                        </div>
                        <div class="form-group full-width">
                            <label>Answer</label>
                            <textarea class="form-control faq-answer" 
                                      data-index="${index}" rows="3" 
                                      placeholder="Provide a detailed answer">${item.answer}</textarea>
                        </div>
                    </div>
                </div>
            `);

            $container.append($item);
        });

        // Remove item
        $('.btn-remove-item').on('click', function() {
            const index = $(this).data('index');
            faqItems.splice(index, 1);
            renderFaqItems();
            showNotification('FAQ removed', 'info');
        });

        // Update values
        $('.faq-question').on('input', function() {
            faqItems[$(this).data('index')].question = $(this).val();
        });
        $('.faq-answer').on('input', function() {
            faqItems[$(this).data('index')].answer = $(this).val();
        });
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
        if (uploadedImages.length === 0) {
            showNotification('Please upload at least one image', 'error');
            goToStep(4);
            return false;
        }

        // Prepare form data
        const formDataToSend = new FormData();

        // Basic info
        formDataToSend.append('title', $('#title').val().trim());
        formDataToSend.append('description', $('#description').val().trim());
        formDataToSend.append('long_description', $('#long_description').val().trim());
        formDataToSend.append('category_id', $('#category_id').val());
        formDataToSend.append('status', $('#status').val());

        // Generate slug from title
        const slug = $('#title').val().trim().toLowerCase()
            .replace(/[^a-z0-9]+/g, '-')
            .replace(/^-+|-+$/g, '');
        formDataToSend.append('slug', slug);

        // Date & time
        formDataToSend.append('start_date', $('#start_date').val());
        formDataToSend.append('end_date', $('#end_date').val());
        formDataToSend.append('start_time', $('#start_time').val() || null);
        formDataToSend.append('end_time', $('#end_time').val() || null);
        formDataToSend.append('timezone', $('#timezone').val());

        // Location
        formDataToSend.append('venue_name', $('#venue_name').val().trim());
        formDataToSend.append('venue_address', $('#venue_address').val().trim());
        formDataToSend.append('city', $('#city').val().trim());
        formDataToSend.append('state_province', $('#state_province').val().trim());
        formDataToSend.append('country', $('#country').val().trim());
        
        const latitude = $('#latitude').val();
        const longitude = $('#longitude').val();
        if (latitude) formDataToSend.append('latitude', latitude);
        if (longitude) formDataToSend.append('longitude', longitude);

        // Tickets & capacity
        const capacity = $('#capacity').val();
        const availableTickets = $('#available_tickets').val();
        if (capacity) formDataToSend.append('capacity', capacity);
        if (availableTickets) formDataToSend.append('available_tickets', availableTickets);
        
        // Pricing JSON
        const pricing = {
            currency: 'NAD'
        };
        const priceGeneral = $('#price_general').val();
        const priceVip = $('#price_vip').val();
        const priceEarlyBird = $('#price_early_bird').val();
        
        if (priceGeneral) pricing.general = parseFloat(priceGeneral);
        if (priceVip) pricing.vip = parseFloat(priceVip);
        if (priceEarlyBird) pricing.early_bird = parseFloat(priceEarlyBird);
        
        formDataToSend.append('pricing', JSON.stringify(pricing));

        const ageRestriction = $('#age_restriction').val();
        if (ageRestriction) formDataToSend.append('age_restriction', ageRestriction);
        formDataToSend.append('featured', $('#featured').is(':checked') ? 1 : 0);

        // Tags JSON
        if (tags.length > 0) {
            formDataToSend.append('tags', JSON.stringify(tags));
        }

        // Images JSON array
        const imagesData = uploadedImages.map((img, index) => ({
            url: '', // Will be filled by backend after upload
            caption: img.caption,
            is_primary: img.isPrimary
        }));
        formDataToSend.append('images_data', JSON.stringify(imagesData));

        // Actual image files
        uploadedImages.forEach((image, index) => {
            formDataToSend.append(`image_${index}`, image.file);
        });
        formDataToSend.append('images_count', uploadedImages.length);

        // Schedule items (if any)
        if (scheduleItems.length > 0) {
            formDataToSend.append('schedule_items', JSON.stringify(scheduleItems));
        }

        // FAQ items (if any)
        if (faqItems.length > 0) {
            formDataToSend.append('faq_items', JSON.stringify(faqItems));
        }

        // Additional info
        const cancellationPolicy = $('#cancellation_policy').val().trim();
        const termsConditions = $('#terms_and_conditions').val().trim();
        const accessibilityInfo = $('#accessibility_info').val().trim();
        const parkingInfo = $('#parking_info').val().trim();
        const publicTransportInfo = $('#public_transport_info').val().trim();
        
        if (cancellationPolicy) formDataToSend.append('cancellation_policy', cancellationPolicy);
        if (termsConditions) formDataToSend.append('terms_and_conditions', termsConditions);
        if (accessibilityInfo) formDataToSend.append('accessibility_info', accessibilityInfo);
        if (parkingInfo) formDataToSend.append('parking_info', parkingInfo);
        if (publicTransportInfo) formDataToSend.append('public_transport_info', publicTransportInfo);

        // Contact info JSON
        const contactInfo = {};
        const contactEmail = $('#contact_email').val().trim();
        const contactPhone = $('#contact_phone').val().trim();
        const contactWebsite = $('#contact_website').val().trim();
        
        if (contactEmail) contactInfo.email = contactEmail;
        if (contactPhone) contactInfo.phone = contactPhone;
        if (contactWebsite) contactInfo.website = contactWebsite;
        
        if (Object.keys(contactInfo).length > 0) {
            formDataToSend.append('contact_info', JSON.stringify(contactInfo));
        }

        // Social media JSON
        const socialMedia = {};
        const socialFacebook = $('#social_facebook').val().trim();
        const socialInstagram = $('#social_instagram').val().trim();
        const socialTwitter = $('#social_twitter').val().trim();
        
        if (socialFacebook) socialMedia.facebook = socialFacebook;
        if (socialInstagram) socialMedia.instagram = socialInstagram;
        if (socialTwitter) socialMedia.twitter = socialTwitter;
        
        if (Object.keys(socialMedia).length > 0) {
            formDataToSend.append('social_media', JSON.stringify(socialMedia));
        }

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
        $('#loadingOverlay').addClass('show');
        $('#submitBtn').prop('disabled', true);

        console.log('Submitting form to API...');

        $.ajax({
            url: '/api/events/create',
            type: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                console.log('Success:', response);
                $('#loadingOverlay').removeClass('show');
                showNotification('Event created successfully!', 'success');
                
                // Clear draft
                localStorage.removeItem('eventDraft');
                
                // Redirect to event page
                setTimeout(() => {
                    if (response.event_id) {
                        window.location.href = '/events/' + response.event_id;
                    } else {
                        window.location.href = '/events';
                    }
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

    // Draft Management
    function saveDraft() {
        const draftData = {
            step: currentStep,
            formData: $('#addEventForm').serializeArray(),
            tags: tags,
            scheduleItems: scheduleItems,
            faqItems: faqItems,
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

                // Restore schedule items
                if (draftData.scheduleItems) {
                    scheduleItems = draftData.scheduleItems;
                    renderScheduleItems();
                }

                // Restore FAQ items
                if (draftData.faqItems) {
                    faqItems = draftData.faqItems;
                    renderFaqItems();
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
        const hasContent = $('#addEventForm').find('input, textarea, select').filter(function() {
            return $(this).val() !== '';
        }).length > 0;

        if (hasContent) {
            saveDraft();
            console.log('Auto-saved draft');
        }
    }, 120000);

    // Save draft before page unload
    $(window).on('beforeunload', function(e) {
        const hasContent = $('#addEventForm').find('input, textarea, select').filter(function() {
            return $(this).val() !== '';
        }).length > 0;

        if (hasContent) {
            saveDraft();
        }
    });

    // Initialize empty states
    renderScheduleItems();
    renderFaqItems();
});