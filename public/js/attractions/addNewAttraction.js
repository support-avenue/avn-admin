// addNewAttraction.js - Comprehensive logic for adding new attractions

$(document).ready(function() {
    // State management
    const state = {
        serviceIndex: 1,
        uploadedFiles: [],
        primaryImageIndex: 0
    };

    // Initialize the form
    initializeForm();

    function initializeForm() {
        setupImageUpload();
        setupServiceManagement();
        setupFormValidation();
        setupEventListeners();
    }

    // ========== IMAGE UPLOAD MANAGEMENT ==========
    function setupImageUpload() {
        $('#image-upload-area').on('click', function(e) {
            if ($(e.target).closest('.upload-placeholder').length > 0) {
                $('#attraction-images').click();
            }
        });

        $('#attraction-images').on('change', function(e) {
            handleImageUpload(e.target.files);
            this.value = '';
        });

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

        $(document).on('click', '.remove-image', function() {
            const fileIndex = parseInt($(this).data('file-index'));
            removeImage(fileIndex);
        });

        $(document).on('click', '.set-primary', function() {
            const fileIndex = parseInt($(this).data('file-index'));
            setPrimaryImage(fileIndex);
        });
    }

    function handleImageUpload(files) {
        const validFiles = [];
        
        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            
            if (!file.type.match('image.*')) {
                showNotification('error', `${file.name} is not an image file`);
                continue;
            }

            if (file.size > 5 * 1024 * 1024) {
                showNotification('error', `${file.name} exceeds 5MB limit`);
                continue;
            }

            validFiles.push(file);
        }

        validFiles.forEach(file => {
            const fileIndex = state.uploadedFiles.length;
            state.uploadedFiles.push(file);

            const reader = new FileReader();
            reader.onload = function(e) {
                addImagePreview(fileIndex, file, e.target.result);
            };
            reader.readAsDataURL(file);
        });

        updateImageValidation();
    }

    function addImagePreview(fileIndex, file, dataUrl) {
        const isPrimary = fileIndex === state.primaryImageIndex;
        
        const previewHtml = `
            <div class="uploaded-image-item" data-file-index="${fileIndex}">
                ${isPrimary ? '<span class="primary-badge">Primary</span>' : ''}
                <img src="${dataUrl}" alt="Preview" class="image-preview">
                <div class="image-info">
                    <span class="image-name">${truncateFileName(file.name, 20)}</span>
                    <span class="image-size">${formatFileSize(file.size)}</span>
                </div>
                <div class="image-actions">
                    ${!isPrimary ? `<button type="button" class="btn-secondary btn-sm set-primary" data-file-index="${fileIndex}">Set as Primary</button>` : ''}
                    <button type="button" class="btn-danger btn-sm remove-image" data-file-index="${fileIndex}">Remove</button>
                </div>
            </div>
        `;
        
        $('#uploaded-images-preview').append(previewHtml);
    }

    function removeImage(fileIndex) {
        state.uploadedFiles.splice(fileIndex, 1);
        
        if (state.primaryImageIndex === fileIndex) {
            state.primaryImageIndex = 0;
        } else if (state.primaryImageIndex > fileIndex) {
            state.primaryImageIndex--;
        }
        
        rebuildImagePreviews();
        updateImageValidation();
    }

    function setPrimaryImage(fileIndex) {
        state.primaryImageIndex = fileIndex;
        rebuildImagePreviews();
    }

    function rebuildImagePreviews() {
        $('#uploaded-images-preview').empty();
        
        state.uploadedFiles.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = function(e) {
                addImagePreview(index, file, e.target.result);
            };
            reader.readAsDataURL(file);
        });
    }

    function updateImageValidation() {
        const uploadArea = $('#image-upload-area');
        if (state.uploadedFiles.length > 0) {
            uploadArea.removeClass('has-error');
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
                        <input type="text" name="services[${serviceIndex}][name]" class="form-control" 
                               placeholder="e.g., Parking, Restrooms">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <input type="text" name="services[${serviceIndex}][description]" class="form-control" 
                               placeholder="e.g., Ample parking available">
                    </div>
                    <button type="button" class="btn-danger btn-sm remove-service">Remove</button>
                </div>
            </div>
        `;
        
        $('#services-section').append(serviceHtml);
        state.serviceIndex++;
        
        updateServiceRemoveButtons();
    }

    function removeService($serviceItem) {
        $serviceItem.remove();
        updateServiceNumbers();
        updateServiceRemoveButtons();
    }

    function updateServiceNumbers() {
        $('#services-section .service-item').each(function(index) {
            $(this).attr('data-service-index', index);
            
            $(this).find('input').each(function() {
                const $element = $(this);
                const name = $element.attr('name');
                if (name && name.includes('services[')) {
                    const newName = name.replace(/services\[\d+\]/, `services[${index}]`);
                    $element.attr('name', newName);
                }
            });
        });
    }

    function updateServiceRemoveButtons() {
        const serviceCount = $('#services-section .service-item').length;
        
        if (serviceCount <= 1) {
            $('.remove-service').hide();
        } else {
            $('.remove-service').show();
        }
    }

    // ========== FORM VALIDATION ==========
    function setupFormValidation() {
        $('#attraction-latitude').on('blur', function() {
            const value = parseFloat($(this).val());
            if (value && (value < -90 || value > 90)) {
                $(this).val('');
                showNotification('error', 'Latitude must be between -90 and 90');
            }
        });

        $('#attraction-longitude').on('blur', function() {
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
            { selector: '#attraction-title', name: 'Attraction Name' },
            { selector: '#attraction-category', name: 'Category' },
            { selector: '#attraction-description', name: 'Description' },
            { selector: '#attraction-location', name: 'Location Name' },
            { selector: '#attraction-address', name: 'Address' },
            { selector: '#attraction-city', name: 'City' },
            { selector: '#attraction-state', name: 'State/Province' },
            { selector: '#attraction-country', name: 'Country' },
            { selector: '#attraction-latitude', name: 'Latitude' },
            { selector: '#attraction-longitude', name: 'Longitude' },
            { selector: '#attraction-pricing', name: 'Entry Pricing' },
            { selector: '#attraction-best-times', name: 'Best Times to Visit' },
            { selector: '#attraction-transportation', name: 'Transportation & Access' },
            { selector: '#attraction-safety-rules', name: 'Safety Rules' },
            { selector: '#company-name', name: 'Organization Name' },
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

        // Validate coordinates
        const latitude = parseFloat($('#attraction-latitude').val());
        const longitude = parseFloat($('#attraction-longitude').val());
        
        if (latitude < -90 || latitude > 90) {
            errors.push('Latitude must be between -90 and 90');
            $('#attraction-latitude').addClass('input-error');
            isValid = false;
        }
        
        if (longitude < -180 || longitude > 180) {
            errors.push('Longitude must be between -180 and 180');
            $('#attraction-longitude').addClass('input-error');
            isValid = false;
        }

        // Validate images
        if (state.uploadedFiles.length === 0) {
            errors.push('At least one image is required');
            $('#image-upload-area').addClass('has-error');
            isValid = false;
        }

        if (!isValid) {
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
        $('#add-attraction-form').on('submit', function(e) {
            e.preventDefault();
            submitAttraction();
        });

        $(document).on('input change', '.input-error', function() {
            $(this).removeClass('input-error');
        });
    }

    // ========== FORM SUBMISSION ==========
    function submitAttraction() {
        if (!validateForm()) {
            return;
        }

        const formData = new FormData();
        
        // Add basic information
        formData.append('title', $('#attraction-title').val().trim());
        formData.append('categoryId', $('#attraction-category').val());
        formData.append('description', $('#attraction-description').val().trim());
        formData.append('theme', $('#attraction-theme').val().trim());
        
        // Add location information
        formData.append('locationName', $('#attraction-location').val().trim());
        formData.append('address', $('#attraction-address').val().trim());
        formData.append('city', $('#attraction-city').val().trim());
        formData.append('stateProvince', $('#attraction-state').val().trim());
        formData.append('country', $('#attraction-country').val().trim());
        formData.append('postalCode', $('#attraction-postal-code').val().trim());
        formData.append('latitude', $('#attraction-latitude').val());
        formData.append('longitude', $('#attraction-longitude').val());
        
        // Add visitor information
        formData.append('pricing', $('#attraction-pricing').val().trim());
        formData.append('bestTimesToVisit', $('#attraction-best-times').val().trim());
        formData.append('transportation', $('#attraction-transportation').val().trim());
        formData.append('whatToBring', $('#attraction-what-to-bring').val().trim());
        
        // Add safety information
        const safetyRules = $('#attraction-safety-rules').val().trim();
        formData.append('safetyRules', safetyRules);
        formData.append('healthSecurity', $('#attraction-health-security').val().trim());
        
        // Add services/amenities
        const services = [];
        $('#services-section .service-item').each(function() {
            const name = $(this).find('input[name*="[name]"]').val();
            const description = $(this).find('input[name*="[description]"]').val();
            
            if (name && name.trim() !== '') {
                services.push({
                    name: name.trim(),
                    description: description.trim()
                });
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
        
        // Add images
        state.uploadedFiles.forEach((file, index) => {
            formData.append('images', file);
            if (index === state.primaryImageIndex) {
                formData.append('primaryImageIndex', index);
            }
        });
        
        // Show loading state
        const submitBtn = $('#submit-btn');
        const originalHtml = submitBtn.html();
        submitBtn.html('<span class="spinner"></span> Creating Attraction...').prop('disabled', true);
        
        $('#add-attraction-form').find('input, select, textarea, button').prop('disabled', true);
        
        // Submit the form
        $.ajax({
            url: '/api/attractions',
            method: 'POST',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                showNotification('success', 'Attraction created successfully!');
                
                setTimeout(function() {
                    window.location.href = '/attractions/' + response.attractionId;
                }, 1500);
            },
            error: function(xhr, status, error) {
                console.error('Error creating attraction:', error);
                
                let errorMessage = 'Failed to create attraction. Please try again.';
                
                if (xhr.responseJSON && xhr.responseJSON.message) {
                    errorMessage = xhr.responseJSON.message;
                } else if (xhr.responseJSON && xhr.responseJSON.errors) {
                    errorMessage = 'Validation errors:\n' + 
                        xhr.responseJSON.errors.map(e => `- ${e.message}`).join('\n');
                }
                
                showNotification('error', errorMessage);
                
                $('#add-attraction-form').find('input, select, textarea, button').prop('disabled', false);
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

    function showNotification(type, message) {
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
        
        setTimeout(() => notification.addClass('show'), 10);
        
        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                notification.removeClass('show');
                setTimeout(() => notification.remove(), 300);
            }, 5000);
        }
        
        notification.find('.notification-close').on('click', function() {
            notification.removeClass('show');
            setTimeout(() => notification.remove(), 300);
        });
    }
});