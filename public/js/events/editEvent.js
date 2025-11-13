// editEvent.js - Comprehensive logic for editing events

$(document).ready(function() {
    // State management
    const state = {
        ticketIndex: 0,
        agendaIndex: 0,
        sponsorIndex: 0,
        serviceIndex: 0,
        uploadedFiles: [],
        primaryImageIndex: 0,
        existingImages: [],
        removedImageIds: []
    };

    // Event ID from URL
    const eventId = window.location.pathname.split('/').pop();

    // Initialize the form
    initializeForm();

    function initializeForm() {
        // Load existing event data
        loadEventData();
        
        setupImageUpload();
        setupTicketManagement();
        setupAgendaManagement();
        setupSponsorManagement();
        setupServiceManagement();
        setupFormValidation();
        setupDateValidation();
        setupEventListeners();
    }

    // ========== LOAD EXISTING EVENT DATA ==========
    function loadEventData() {
        $.ajax({
            url: `/api/events/${eventId}`,
            method: 'GET',
            success: function(response) {
                const event = response.event;
                populateFormData(event);
                setupInitialTickets(event.tickets);
                setupInitialAgenda(event.agenda);
                setupInitialSponsors(event.sponsors || []);
                setupInitialServices(event.servicesAmenities || []);
                setupInitialImages(event.photos);
            },
            error: function(xhr, status, error) {
                console.error('Error loading event data:', error);
                showNotification('error', 'Failed to load event data. Please try again.');
            }
        });
    }

    function populateFormData(event) {
        // Basic Information
        $('#event-title').val(event.title);
        $('#event-category').val(event.categoryId);
        $('#event-description').val(event.description);
        $('#event-theme').val(event.theme || '');
        $('#event-age-restriction').val(event.ageRestriction || 'All ages welcome');
        $('#event-dress-code').val(event.dressCode || '');
        $('#event-organizer').val(event.organizer || '');
        
        // Location Information
        $('#event-location').val(event.location.locationName);
        $('#event-address').val(event.location.address);
        $('#event-city').val(event.location.city);
        $('#event-state').val(event.location.stateProvince || '');
        $('#event-country').val(event.location.country);
        $('#event-postal-code').val(event.location.postalCode || '');
        $('#event-latitude').val(event.location.latitude || '');
        $('#event-longitude').val(event.location.longitude || '');
        
        // Date & Time Information
        $('#event-start-date').val(event.startingDate.split('T')[0]);
        $('#event-end-date').val(event.endingDate.split('T')[0]);
        $('#event-start-time').val(event.startTime);
        $('#event-end-time').val(event.endTime);
        
        // Health & Security
        $('#event-health-security').val(event.healthSecurity || '');
        
        // Organizer Information
        $('#company-name').val(event.company.companyName);
        $('#company-website').val(event.company.website || '');
        $('#company-email').val(event.company.contactEmail);
        $('#company-phone').val(event.company.contactPhone);
        $('#company-description').val(event.company.description || '');
    }

    function setupInitialTickets(tickets) {
        // Clear existing tickets
        $('#tickets-section').empty();
        
        if (tickets && tickets.length > 0) {
            tickets.forEach((ticket, index) => {
                addTicketWithData(ticket, index);
            });
        } else {
            // Add at least one empty ticket
            addTicket();
        }
        
        updateTicketRemoveButtons();
    }

    function setupInitialAgenda(agenda) {
        // Clear existing agenda
        $('#agenda-section').empty();
        
        if (agenda && agenda.length > 0) {
            agenda.forEach((item, index) => {
                addAgendaItemWithData(item, index);
            });
        } else {
            // Add at least one empty agenda item
            addAgenda();
        }
        
        updateAgendaRemoveButtons();
    }

    function setupInitialSponsors(sponsors) {
        // Clear existing sponsors
        $('#sponsors-section').empty();
        
        if (sponsors && sponsors.length > 0) {
            sponsors.forEach((sponsor, index) => {
                addSponsorWithData(sponsor, index);
            });
        } else {
            // Add at least one empty sponsor
            addSponsor();
        }
        
        updateSponsorRemoveButtons();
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
        $('#image-upload-area').on('click', function(e) {
            if ($(e.target).closest('.upload-placeholder').length > 0) {
                $('#event-images').click();
            }
        });

        $('#event-images').on('change', function(e) {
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
            const dataType = $(this).data('type');
            const dataIndex = parseInt($(this).data('index'));
            
            if (dataType === 'existing') {
                removeExistingImage(dataIndex);
            } else {
                removeNewImage(dataIndex);
            }
        });

        $(document).on('click', '.set-primary', function() {
            const dataType = $(this).data('type');
            const dataIndex = parseInt($(this).data('index'));
            setPrimaryImage(dataType, dataIndex);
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
                addNewImagePreview(fileIndex, file, e.target.result);
            };
            reader.readAsDataURL(file);
        });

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
            
            $(`.uploaded-image-item[data-photo-index="${photoIndex}"][data-file-type="existing"]`).remove();
            
            updateExistingImageIndices();
        }
    }

    function removeNewImage(fileIndex) {
        state.uploadedFiles.splice(fileIndex, 1);
        
        $(`.uploaded-image-item[data-file-index="${fileIndex}"][data-file-type="new"]`).remove();
        
        updateNewImageIndices();
    }

    function setPrimaryImage(dataType, dataIndex) {
        if (dataType === 'existing') {
            state.existingImages.forEach((photo, index) => {
                photo.isPrimary = index === dataIndex;
            });
        } else {
            state.primaryImageIndex = dataIndex;
        }
        
        rebuildImagePreviews();
    }

    function rebuildImagePreviews() {
        $('#uploaded-images-preview').empty();
        
        state.existingImages.forEach((photo, index) => {
            addExistingImagePreview(photo, index);
        });
        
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

    // ========== TICKET MANAGEMENT ==========
    function setupTicketManagement() {
        $('#add-ticket-btn').on('click', addTicket);
        $(document).on('click', '.remove-ticket', function() {
            removeTicket($(this).closest('.package-item'));
        });
    }

    function addTicket() {
        const ticketIndex = state.ticketIndex;
        
        const ticketHtml = `
            <div class="package-item" data-ticket-index="${ticketIndex}">
                <div class="package-header">
                    <h4>Ticket Type #${ticketIndex + 1}</h4>
                    <button type="button" class="btn-danger btn-sm remove-ticket">Remove</button>
                </div>
                
                <div class="form-row">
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
                
                <div class="form-row">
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
                
                <div class="form-group">
                    <label>Ticket Description *</label>
                    <textarea name="tickets[${ticketIndex}][description]" class="form-control ticket-description" 
                              rows="2" placeholder="e.g., Access to all stages and activities" required></textarea>
                </div>
            </div>
        `;
        
        $('#tickets-section').append(ticketHtml);
        state.ticketIndex++;
        
        updateTicketRemoveButtons();
    }

    function addTicketWithData(ticket, index) {
        const ticketHtml = `
            <div class="package-item" data-ticket-index="${index}">
                <input type="hidden" name="tickets[${index}][id]" value="${ticket.id || ''}">
                <div class="package-header">
                    <h4>Ticket Type #${index + 1}</h4>
                    <button type="button" class="btn-danger btn-sm remove-ticket" 
                            ${index === 0 ? 'style="display: none;"' : ''}>Remove</button>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Ticket Type *</label>
                        <input type="text" name="tickets[${index}][ticketType]" class="form-control ticket-type" 
                               value="${ticket.ticketType || ''}" placeholder="e.g., 3-Day Pass, VIP Pass" required>
                    </div>
                    <div class="form-group">
                        <label>Price (NAD) *</label>
                        <input type="number" name="tickets[${index}][price]" class="form-control ticket-price" 
                               min="0" step="0.01" value="${ticket.price || ''}" placeholder="e.g., 350.00" required>
                    </div>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Age Group *</label>
                        <select name="tickets[${index}][ageGroup]" class="form-control ticket-age-group" required>
                            <option value="all" ${ticket.ageGroup === 'all' ? 'selected' : ''}>All Ages</option>
                            <option value="adults" ${ticket.ageGroup === 'adults' ? 'selected' : ''}>Adults Only</option>
                            <option value="children" ${ticket.ageGroup === 'children' ? 'selected' : ''}>Children Only</option>
                            <option value="seniors" ${ticket.ageGroup === 'seniors' ? 'selected' : ''}>Seniors Only</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>Status</label>
                        <select name="tickets[${index}][isActive]" class="form-control">
                            <option value="true" ${ticket.isActive ? 'selected' : ''}>Active</option>
                            <option value="false" ${!ticket.isActive ? 'selected' : ''}>Inactive</option>
                        </select>
                    </div>
                </div>
                
                <div class="form-group">
                    <label>Ticket Description *</label>
                    <textarea name="tickets[${index}][description]" class="form-control ticket-description" 
                              rows="2" placeholder="e.g., Access to all stages and activities" required>${ticket.description || ''}</textarea>
                </div>
            </div>
        `;
        
        $('#tickets-section').append(ticketHtml);
        state.ticketIndex = index + 1;
    }

    function removeTicket($ticketItem) {
        const ticketCount = $('#tickets-section .package-item').length;
        
        if (ticketCount <= 1) {
            showNotification('warning', 'At least one ticket type is required');
            return;
        }
        
        $ticketItem.remove();
        updateTicketNumbers();
        updateTicketRemoveButtons();
    }

    function updateTicketNumbers() {
        $('#tickets-section .package-item').each(function(index) {
            $(this).attr('data-ticket-index', index);
            $(this).find('h4').text(`Ticket Type #${index + 1}`);
            
            $(this).find('input, select, textarea').each(function() {
                const $element = $(this);
                const name = $element.attr('name');
                if (name && name.includes('tickets[')) {
                    const newName = name.replace(/tickets\[\d+\]/, `tickets[${index}]`);
                    $element.attr('name', newName);
                }
            });
        });
        
        state.ticketIndex = $('#tickets-section .package-item').length;
    }

    function updateTicketRemoveButtons() {
        const ticketCount = $('#tickets-section .package-item').length;
        
        if (ticketCount <= 1) {
            $('.remove-ticket').hide();
        } else {
            $('.remove-ticket').show();
        }
    }

    // ========== AGENDA MANAGEMENT ==========
    function setupAgendaManagement() {
        $('#add-agenda-btn').on('click', addAgenda);
        $(document).on('click', '.remove-agenda', function() {
            removeAgenda($(this).closest('.agenda-item-form'));
        });
    }

    function addAgenda() {
        const agendaIndex = state.agendaIndex;
        
        const agendaHtml = `
            <div class="agenda-item-form" data-agenda-index="${agendaIndex}">
                <div class="package-header">
                    <h4>Agenda Item #${agendaIndex + 1}</h4>
                    <button type="button" class="btn-danger btn-sm remove-agenda">Remove</button>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Time *</label>
                        <input type="time" name="agenda[${agendaIndex}][agendaTime]" class="form-control" required>
                    </div>
                    <div class="form-group">
                        <label>Location *</label>
                        <input type="text" name="agenda[${agendaIndex}][location]" class="form-control" 
                               placeholder="e.g., Main Stage, Food Court" required>
                    </div>
                </div>
                
                <div class="form-group">
                    <label>Description *</label>
                    <textarea name="agenda[${agendaIndex}][description]" class="form-control" rows="2" 
                              placeholder="e.g., Main Stage Opening Performance" required></textarea>
                </div>
                
                <div class="form-group">
                    <label>Speaker/Performer (Optional)</label>
                    <input type="text" name="agenda[${agendaIndex}][speaker]" class="form-control" 
                           placeholder="e.g., The Namibian Band">
                </div>
            </div>
        `;
        
        $('#agenda-section').append(agendaHtml);
        state.agendaIndex++;
        
        updateAgendaRemoveButtons();
    }

    function addAgendaItemWithData(agendaItem, index) {
        const agendaHtml = `
            <div class="agenda-item-form" data-agenda-index="${index}">
                <input type="hidden" name="agenda[${index}][id]" value="${agendaItem.id || ''}">
                <div class="package-header">
                    <h4>Agenda Item #${index + 1}</h4>
                    <button type="button" class="btn-danger btn-sm remove-agenda" 
                            ${index === 0 ? 'style="display: none;"' : ''}>Remove</button>
                </div>
                
                <div class="form-row">
                    <div class="form-group">
                        <label>Time *</label>
                        <input type="time" name="agenda[${index}][agendaTime]" class="form-control" 
                               value="${agendaItem.agendaTime || ''}" required>
                    </div>
                    <div class="form-group">
                        <label>Location *</label>
                        <input type="text" name="agenda[${index}][location]" class="form-control" 
                               value="${agendaItem.location || ''}" placeholder="e.g., Main Stage, Food Court" required>
                    </div>
                </div>
                
                <div class="form-group">
                    <label>Description *</label>
                    <textarea name="agenda[${index}][description]" class="form-control" rows="2" 
                              placeholder="e.g., Main Stage Opening Performance" required>${agendaItem.description || ''}</textarea>
                </div>
                
                <div class="form-group">
                    <label>Speaker/Performer (Optional)</label>
                    <input type="text" name="agenda[${index}][speaker]" class="form-control" 
                           value="${agendaItem.speaker || ''}" placeholder="e.g., The Namibian Band">
                </div>
            </div>
        `;
        
        $('#agenda-section').append(agendaHtml);
        state.agendaIndex = index + 1;
    }

    function removeAgenda($agendaItem) {
        const agendaCount = $('#agenda-section .agenda-item-form').length;
        
        if (agendaCount <= 1) {
            showNotification('warning', 'At least one agenda item is required');
            return;
        }
        
        $agendaItem.remove();
        updateAgendaNumbers();
        updateAgendaRemoveButtons();
    }

    function updateAgendaNumbers() {
        $('#agenda-section .agenda-item-form').each(function(index) {
            $(this).attr('data-agenda-index', index);
            $(this).find('h4').text(`Agenda Item #${index + 1}`);
            
            $(this).find('input, select, textarea').each(function() {
                const $element = $(this);
                const name = $element.attr('name');
                if (name && name.includes('agenda[')) {
                    const newName = name.replace(/agenda\[\d+\]/, `agenda[${index}]`);
                    $element.attr('name', newName);
                }
            });
        });
        
        state.agendaIndex = $('#agenda-section .agenda-item-form').length;
    }

    function updateAgendaRemoveButtons() {
        const agendaCount = $('#agenda-section .agenda-item-form').length;
        
        if (agendaCount <= 1) {
            $('.remove-agenda').hide();
        } else {
            $('.remove-agenda').show();
        }
    }

    // ========== SPONSOR MANAGEMENT ==========
    function setupSponsorManagement() {
        $('#add-sponsor-btn').on('click', addSponsor);
        $(document).on('click', '.remove-sponsor', function() {
            removeSponsor($(this).closest('.service-item'));
        });
    }

    function addSponsor() {
        const sponsorIndex = state.sponsorIndex;
        
        const sponsorHtml = `
            <div class="service-item" data-sponsor-index="${sponsorIndex}">
                <div class="form-row">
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
                    <button type="button" class="btn-danger btn-sm remove-sponsor">Remove</button>
                </div>
            </div>
        `;
        
        $('#sponsors-section').append(sponsorHtml);
        state.sponsorIndex++;
        
        updateSponsorRemoveButtons();
    }

    function addSponsorWithData(sponsor, index) {
        const sponsorHtml = `
            <div class="service-item" data-sponsor-index="${index}">
                <input type="hidden" name="sponsors[${index}][id]" value="${sponsor.id || ''}">
                <div class="form-row">
                    <div class="form-group">
                        <label>Company Name</label>
                        <input type="text" name="sponsors[${index}][companyName]" class="form-control" 
                               value="${sponsor.companyName || ''}" placeholder="e.g., Namibia Breweries">
                    </div>
                    <div class="form-group">
                        <label>Website</label>
                        <input type="url" name="sponsors[${index}][website]" class="form-control" 
                               value="${sponsor.website || ''}" placeholder="e.g., www.company.com">
                    </div>
                    <button type="button" class="btn-danger btn-sm remove-sponsor" 
                            ${index === 0 ? 'style="display: none;"' : ''}>Remove</button>
                </div>
            </div>
        `;
        
        $('#sponsors-section').append(sponsorHtml);
        state.sponsorIndex = index + 1;
    }

    function removeSponsor($sponsorItem) {
        $sponsorItem.remove();
        updateSponsorNumbers();
        updateSponsorRemoveButtons();
    }

    function updateSponsorNumbers() {
        $('#sponsors-section .service-item').each(function(index) {
            $(this).attr('data-sponsor-index', index);
            
            $(this).find('input').each(function() {
                const $element = $(this);
                const name = $element.attr('name');
                if (name && name.includes('sponsors[')) {
                    const newName = name.replace(/sponsors\[\d+\]/, `sponsors[${index}]`);
                    $element.attr('name', newName);
                }
            });
        });
        
        state.sponsorIndex = $('#sponsors-section .service-item').length;
    }

    function updateSponsorRemoveButtons() {
        const sponsorCount = $('#sponsors-section .service-item').length;
        
        if (sponsorCount <= 1) {
            $('.remove-sponsor').hide();
        } else {
            $('.remove-sponsor').show();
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
                               placeholder="e.g., Food Vendors, Parking">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <input type="text" name="services[${serviceIndex}][description]" class="form-control" 
                               placeholder="e.g., Multiple food options available">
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
                        <input type="text" name="services[${index}][name]" class="form-control" 
                               value="${service.name || ''}" placeholder="e.g., Food Vendors, Parking">
                    </div>
                    <div class="form-group">
                        <label>Description</label>
                        <input type="text" name="services[${index}][description]" class="form-control" 
                               value="${service.description || ''}" placeholder="e.g., Multiple food options available">
                    </div>
                    <button type="button" class="btn-danger btn-sm remove-service" 
                            ${index === 0 ? 'style="display: none;"' : ''}>Remove</button>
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

    // ========== DATE VALIDATION ==========
    function setupDateValidation() {
        $('#event-start-date, #event-end-date').on('change', function() {
            validateDates();
        });
    }

    function validateDates() {
        const startDate = $('#event-start-date').val();
        const endDate = $('#event-end-date').val();
        
        if (startDate && endDate) {
            const start = new Date(startDate);
            const end = new Date(endDate);
            
            if (end < start) {
                showNotification('error', 'End date cannot be before start date');
                $('#event-end-date').val('');
                $('#event-end-date').addClass('input-error');
            } else {
                $('#event-end-date').removeClass('input-error');
            }
        }
    }

    // ========== FORM VALIDATION ==========
    function setupFormValidation() {
        $(document).on('input', '.ticket-price', function() {
            const value = parseFloat($(this).val());
            if (value < 0) {
                $(this).val('');
                showNotification('error', 'Price cannot be negative');
            }
        });

        $('#event-latitude').on('blur', function() {
            const value = parseFloat($(this).val());
            if (value && (value < -90 || value > 90)) {
                $(this).val('');
                showNotification('error', 'Latitude must be between -90 and 90');
            }
        });

        $('#event-longitude').on('blur', function() {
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
            { selector: '#event-title', name: 'Event Title' },
            { selector: '#event-category', name: 'Category' },
            { selector: '#event-description', name: 'Description' },
            { selector: '#event-organizer', name: 'Organizer Name' },
            { selector: '#event-location', name: 'Location Name' },
            { selector: '#event-address', name: 'Address' },
            { selector: '#event-city', name: 'City' },
            { selector: '#event-country', name: 'Country' },
            { selector: '#event-start-date', name: 'Start Date' },
            { selector: '#event-end-date', name: 'End Date' },
            { selector: '#event-start-time', name: 'Start Time' },
            { selector: '#event-end-time', name: 'End Time' },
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

        // Validate dates
        const startDate = new Date($('#event-start-date').val());
        const endDate = new Date($('#event-end-date').val());
        
        if (endDate < startDate) {
            errors.push('End date cannot be before start date');
            $('#event-end-date').addClass('input-error');
            isValid = false;
        }

        // Validate tickets
        const tickets = $('#tickets-section .package-item');
        if (tickets.length === 0) {
            errors.push('At least one ticket type is required');
            isValid = false;
        } else {
            tickets.each(function(index) {
                const $ticket = $(this);
                const type = $ticket.find('.ticket-type').val();
                const price = $ticket.find('.ticket-price').val();
                const ageGroup = $ticket.find('.ticket-age-group').val();
                const description = $ticket.find('.ticket-description').val();
                
                if (!type || type.trim() === '') {
                    errors.push(`Ticket #${index + 1}: Ticket type is required`);
                    $ticket.find('.ticket-type').addClass('input-error');
                    isValid = false;
                }
                
                if (!price || parseFloat(price) <= 0) {
                    errors.push(`Ticket #${index + 1}: Valid price is required`);
                    $ticket.find('.ticket-price').addClass('input-error');
                    isValid = false;
                }
                
                if (!ageGroup) {
                    errors.push(`Ticket #${index + 1}: Age group is required`);
                    $ticket.find('.ticket-age-group').addClass('input-error');
                    isValid = false;
                }
                
                if (!description || description.trim() === '') {
                    errors.push(`Ticket #${index + 1}: Description is required`);
                    $ticket.find('.ticket-description').addClass('input-error');
                    isValid = false;
                }
            });
        }

        // Validate agenda
        const agendaItems = $('#agenda-section .agenda-item-form');
        if (agendaItems.length === 0) {
            errors.push('At least one agenda item is required');
            isValid = false;
        } else {
            agendaItems.each(function(index) {
                const $agenda = $(this);
                const time = $agenda.find('input[name*="[agendaTime]"]').val();
                const location = $agenda.find('input[name*="[location]"]').val();
                const description = $agenda.find('textarea[name*="[description]"]').val();
                
                if (!time) {
                    errors.push(`Agenda Item #${index + 1}: Time is required`);
                    $agenda.find('input[name*="[agendaTime]"]').addClass('input-error');
                    isValid = false;
                }
                
                if (!location || location.trim() === '') {
                    errors.push(`Agenda Item #${index + 1}: Location is required`);
                    $agenda.find('input[name*="[location]"]').addClass('input-error');
                    isValid = false;
                }
                
                if (!description || description.trim() === '') {
                    errors.push(`Agenda Item #${index + 1}: Description is required`);
                    $agenda.find('textarea[name*="[description]"]').addClass('input-error');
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
        $('#add-event-form').on('submit', function(e) {
            e.preventDefault();
            submitEvent();
        });

        $('#delete-event-btn').on('click', function() {
            if (confirm('Are you sure you want to delete this event? This action cannot be undone.')) {
                deleteEvent();
            }
        });

        $(document).on('input change', '.input-error', function() {
            $(this).removeClass('input-error');
        });
    }

    // ========== FORM SUBMISSION ==========
    function submitEvent() {
        if (!validateForm()) {
            return;
        }

        const formData = new FormData();
        
        // Add basic information
        formData.append('title', $('#event-title').val().trim());
        formData.append('categoryId', $('#event-category').val());
        formData.append('description', $('#event-description').val().trim());
        formData.append('theme', $('#event-theme').val().trim());
        formData.append('ageRestriction', $('#event-age-restriction').val().trim());
        formData.append('dressCode', $('#event-dress-code').val().trim());
        formData.append('organizer', $('#event-organizer').val().trim());
        
        // Add location information
        formData.append('locationName', $('#event-location').val().trim());
        formData.append('address', $('#event-address').val().trim());
        formData.append('city', $('#event-city').val().trim());
        formData.append('stateProvince', $('#event-state').val().trim());
        formData.append('country', $('#event-country').val().trim());
        formData.append('postalCode', $('#event-postal-code').val().trim());
        
        const latitude = $('#event-latitude').val();
        const longitude = $('#event-longitude').val();
        if (latitude) formData.append('latitude', latitude);
        if (longitude) formData.append('longitude', longitude);
        
        // Add date and time information
        formData.append('startingDate', $('#event-start-date').val());
        formData.append('endingDate', $('#event-end-date').val());
        formData.append('startTime', $('#event-start-time').val());
        formData.append('endTime', $('#event-end-time').val());
        
        // Add tickets
        const tickets = [];
        $('#tickets-section .package-item').each(function() {
            const $ticket = $(this);
            const ticketId = $ticket.find('input[name*="[id]"]').val();
            const ticketData = {
                ticketType: $ticket.find('.ticket-type').val().trim(),
                price: parseFloat($ticket.find('.ticket-price').val()),
                ageGroup: $ticket.find('.ticket-age-group').val(),
                isActive: $ticket.find('select[name*="[isActive]"]').val() === 'true',
                description: $ticket.find('.ticket-description').val().trim()
            };
            
            // Include ID if it exists (for updates)
            if (ticketId) {
                ticketData.id = ticketId;
            }
            
            tickets.push(ticketData);
        });
        formData.append('tickets', JSON.stringify(tickets));
        
        // Add agenda
        const agenda = [];
        $('#agenda-section .agenda-item-form').each(function() {
            const $agenda = $(this);
            const agendaId = $agenda.find('input[name*="[id]"]').val();
            const agendaData = {
                agendaTime: $agenda.find('input[name*="[agendaTime]"]').val(),
                location: $agenda.find('input[name*="[location]"]').val().trim(),
                description: $agenda.find('textarea[name*="[description]"]').val().trim(),
                speaker: $agenda.find('input[name*="[speaker]"]').val().trim() || null
            };
            
            // Include ID if it exists (for updates)
            if (agendaId) {
                agendaData.id = agendaId;
            }
            
            agenda.push(agendaData);
        });
        formData.append('agenda', JSON.stringify(agenda));
        
        // Add sponsors
        const sponsors = [];
        $('#sponsors-section .service-item').each(function() {
            const companyName = $(this).find('input[name*="[companyName]"]').val();
            const website = $(this).find('input[name*="[website]"]').val();
            
            if (companyName && companyName.trim() !== '') {
                const sponsorId = $(this).find('input[name*="[id]"]').val();
                const sponsorData = {
                    companyName: companyName.trim(),
                    website: website.trim()
                };
                
                // Include ID if it exists (for updates)
                if (sponsorId) {
                    sponsorData.id = sponsorId;
                }
                
                sponsors.push(sponsorData);
            }
        });
        if (sponsors.length > 0) {
            formData.append('sponsors', JSON.stringify(sponsors));
        }
        
        // Add services/amenities
        const services = [];
        $('#services-section .service-item').each(function() {
            const name = $(this).find('input[name*="[name]"]').val();
            const description = $(this).find('input[name*="[description]"]').val();
            
            if (name && name.trim() !== '') {
                const serviceId = $(this).find('input[name*="[id]"]').val();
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
        
        // Add health & security
        formData.append('healthSecurity', $('#event-health-security').val().trim());
        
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
        submitBtn.html('<span class="spinner"></span> Updating Event...').prop('disabled', true);
        
        $('#add-event-form').find('input, select, textarea, button').prop('disabled', true);
        
        // Submit the form
        $.ajax({
            url: `/api/events/${eventId}`,
            method: 'PUT',
            data: formData,
            processData: false,
            contentType: false,
            success: function(response) {
                showNotification('success', 'Event updated successfully!');
                
                setTimeout(function() {
                    window.location.href = `/events/${eventId}`;
                }, 1500);
            },
            error: function(xhr, status, error) {
                console.error('Error updating event:', error);
                
                let errorMessage = 'Failed to update event. Please try again.';
                
                if (xhr.responseJSON && xhr.responseJSON.message) {
                    errorMessage = xhr.responseJSON.message;
                } else if (xhr.responseJSON && xhr.responseJSON.errors) {
                    errorMessage = 'Validation errors:\n' + 
                        xhr.responseJSON.errors.map(e => `- ${e.message}`).join('\n');
                }
                
                showNotification('error', errorMessage);
                
                $('#add-event-form').find('input, select, textarea, button').prop('disabled', false);
                submitBtn.html(originalHtml).prop('disabled', false);
            }
        });
    }

    // ========== DELETE EVENT ==========
    function deleteEvent() {
        $.ajax({
            url: `/api/events/${eventId}`,
            method: 'DELETE',
            success: function(response) {
                showNotification('success', 'Event deleted successfully!');
                
                setTimeout(function() {
                    window.location.href = '/events';
                }, 1500);
            },
            error: function(xhr, status, error) {
                console.error('Error deleting event:', error);
                showNotification('error', 'Failed to delete event. Please try again.');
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