$(document).ready(function() {
    // Notification dropdown toggle
    $('#notificationBtn').click(function(e) {
        e.stopPropagation();
        $('.profile-dropdown').removeClass('active');
        $('#notificationDropdown').toggleClass('active');
    });
    
    // Profile dropdown toggle
    $('#profileBtn').click(function(e) {
        e.stopPropagation();
        $('.notification-dropdown').removeClass('active');
        $('#profileDropdown').toggleClass('active');
    });
    
    // Close dropdowns when clicking outside
    $(document).click(function() {
        $('.notification-dropdown').removeClass('active');
        $('.profile-dropdown').removeClass('active');
    });
    
    // Prevent dropdowns from closing when clicking inside
    $('.notification-dropdown, .profile-dropdown').click(function(e) {
        e.stopPropagation();
    });
    
    // Mark all notifications as read
    $('.mark-all-read').click(function() {
        $('.notification-item').removeClass('unread');
        $('.notification-badge').text('0').fadeOut(200);
    });
    
    // Bottom navigation active state
    $('.nav-item').click(function(e) {
        e.preventDefault();
        const $this = $(this);
        
        $('.nav-item').removeClass('active');
        $this.addClass('active');
        
        // Navigate to the href after a short delay for visual feedback
        setTimeout(() => {
            window.location.href = $this.attr('href');
        }, 150);
    });
    
    // Initialize active state
    function initActiveState() {
        // This will be handled by server-side template variables
        // but we can add client-side logic if needed
    }
    
    initActiveState();
    
    // Smooth scrolling for anchor links
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 500);
        }
    });
    
    // Close dropdowns on escape key
    $(document).keydown(function(e) {
        if (e.key === 'Escape') {
            $('.notification-dropdown').removeClass('active');
            $('.profile-dropdown').removeClass('active');
        }
    });
    
    // Add hover effects to nav items
    $('.nav-item').hover(
        function() {
            if (!$(this).hasClass('active')) {
                $(this).css({
                    'background': 'rgba(40, 59, 137, 0.05)',
                    'transform': 'translateY(-2px)'
                });
                $(this).find('.nav-icon').css({
                    'background': 'rgba(40, 59, 137, 0.1)',
                    'transform': 'scale(1.05)'
                });
            }
        },
        function() {
            if (!$(this).hasClass('active')) {
                $(this).css({
                    'background': 'transparent',
                    'transform': 'translateY(0)'
                });
                $(this).find('.nav-icon').css({
                    'background': 'transparent',
                    'transform': 'scale(1)'
                });
            }
        }
    );
    
    // Add ripple effect to buttons
    $('.nav-icon-btn, .btn-text, .btn-link, .menu-item').on('click', function(e) {
        const ripple = $('<span class="ripple"></span>');
        const offset = $(this).offset();
        const x = e.pageX - offset.left;
        const y = e.pageY - offset.top;
        
        ripple.css({
            top: y,
            left: x
        });
        
        $(this).append(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});