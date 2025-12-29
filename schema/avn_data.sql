-- ========================================
-- AVN DATA ANALYTICS DATABASE SCHEMA
-- Database: avn_data_analytics
-- Purpose: Analytics, tracking, and reporting
-- ========================================

CREATE DATABASE IF NOT EXISTS avn_data_analytics CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE avn_data_analytics;

-- Page views tracking
CREATE TABLE page_views (
    view_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (NULL for anonymous)
    session_id VARCHAR(255),
    page_type ENUM('home', 'events', 'event_detail', 'activities', 'activity_detail', 'attractions', 'attraction_detail', 'profile', 'booking', 'other') NOT NULL,
    page_url VARCHAR(1000) NOT NULL,
    item_type ENUM('event', 'activity', 'attraction', 'other'),
    item_id BIGINT UNSIGNED, -- References ID from respective database
    referrer_url VARCHAR(1000),
    device_type ENUM('desktop', 'mobile', 'tablet', 'other'),
    browser VARCHAR(100),
    operating_system VARCHAR(100),
    ip_address VARCHAR(45),
    country VARCHAR(100),
    city VARCHAR(100),
    duration_seconds INT UNSIGNED, -- Time spent on page
    viewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_session_id (session_id),
    INDEX idx_page_type (page_type),
    INDEX idx_item_type_id (item_type, item_id),
    INDEX idx_viewed_at (viewed_at),
    INDEX idx_device_type (device_type)
) ENGINE=InnoDB;

-- User activity logs
CREATE TABLE user_activity_logs (
    activity_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    activity_type VARCHAR(100) NOT NULL, -- 'view', 'search', 'favorite', 'unfavorite', 'review', 'booking', 'share'
    entity_type ENUM('event', 'activity', 'attraction', 'user', 'booking', 'review', 'other') NOT NULL,
    entity_id BIGINT UNSIGNED, -- References ID from respective database
    activity_data JSON, -- Additional context data
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_activity_type (activity_type),
    INDEX idx_entity_type_id (entity_type, entity_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Search queries tracking
CREATE TABLE search_queries (
    query_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (NULL for anonymous)
    session_id VARCHAR(255),
    search_term VARCHAR(500) NOT NULL,
    search_type ENUM('events', 'activities', 'attractions', 'all') NOT NULL,
    filters_applied JSON, -- {"category": "Music", "city": "Windhoek", "date_range": {...}}
    results_count INT UNSIGNED,
    clicked_result_id BIGINT UNSIGNED, -- ID of item that was clicked from results
    clicked_result_type ENUM('event', 'activity', 'attraction'),
    clicked_result_position INT, -- Position in search results (1-based)
    no_results BOOLEAN DEFAULT FALSE,
    searched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_session_id (session_id),
    INDEX idx_search_type (search_type),
    INDEX idx_searched_at (searched_at),
    INDEX idx_no_results (no_results),
    FULLTEXT idx_search_term (search_term)
) ENGINE=InnoDB;

-- Popular items (aggregated data for trending/popular items)
CREATE TABLE popular_items (
    popular_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    item_type ENUM('event', 'activity', 'attraction') NOT NULL,
    item_id BIGINT UNSIGNED NOT NULL, -- References ID from respective database
    period_type ENUM('daily', 'weekly', 'monthly', 'all_time') NOT NULL,
    period_date DATE NOT NULL, -- Start date of the period
    view_count INT UNSIGNED DEFAULT 0,
    unique_view_count INT UNSIGNED DEFAULT 0,
    favorite_count INT UNSIGNED DEFAULT 0,
    booking_count INT UNSIGNED DEFAULT 0,
    search_count INT UNSIGNED DEFAULT 0, -- Times appeared in search results
    click_through_rate DECIMAL(5,2), -- Percentage
    conversion_rate DECIMAL(5,2), -- Views to bookings percentage
    popularity_score DECIMAL(10,2), -- Calculated popularity score
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_item_type_id (item_type, item_id),
    INDEX idx_period_type_date (period_type, period_date),
    INDEX idx_popularity_score (popularity_score),
    UNIQUE KEY unique_item_period (item_type, item_id, period_type, period_date)
) ENGINE=InnoDB;

-- Conversion tracking (funnel analysis)
CREATE TABLE conversion_tracking (
    conversion_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (NULL for anonymous)
    session_id VARCHAR(255) NOT NULL,
    item_type ENUM('event', 'activity', 'attraction') NOT NULL,
    item_id BIGINT UNSIGNED NOT NULL,
    step ENUM('view', 'add_to_cart', 'checkout_initiated', 'payment_initiated', 'booking_completed') NOT NULL,
    booking_id BIGINT UNSIGNED, -- References avn_booking.bookings.booking_id (for completed bookings)
    referrer_source VARCHAR(255), -- Where user came from (organic, social, email, etc.)
    device_type ENUM('desktop', 'mobile', 'tablet', 'other'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_session_id (session_id),
    INDEX idx_item_type_id (item_type, item_id),
    INDEX idx_step (step),
    INDEX idx_booking_id (booking_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Revenue analytics
CREATE TABLE revenue_analytics (
    revenue_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    period_type ENUM('daily', 'weekly', 'monthly', 'yearly') NOT NULL,
    period_date DATE NOT NULL, -- Start date of the period
    item_type ENUM('event', 'activity', 'attraction', 'all') NOT NULL,
    item_id BIGINT UNSIGNED, -- NULL for 'all' type
    category VARCHAR(100),
    city VARCHAR(100),
    total_bookings INT UNSIGNED DEFAULT 0,
    total_revenue DECIMAL(12,2) DEFAULT 0.00,
    total_refunds DECIMAL(12,2) DEFAULT 0.00,
    net_revenue DECIMAL(12,2) DEFAULT 0.00,
    average_booking_value DECIMAL(10,2) DEFAULT 0.00,
    currency VARCHAR(3) DEFAULT 'NAD',
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_period_type_date (period_type, period_date),
    INDEX idx_item_type_id (item_type, item_id),
    INDEX idx_category (category),
    INDEX idx_city (city),
    UNIQUE KEY unique_revenue_record (period_type, period_date, item_type, item_id)
) ENGINE=InnoDB;

-- User engagement metrics
CREATE TABLE user_engagement_metrics (
    metric_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    period_type ENUM('daily', 'weekly', 'monthly', 'all_time') NOT NULL,
    period_date DATE NOT NULL,
    page_views INT UNSIGNED DEFAULT 0,
    unique_sessions INT UNSIGNED DEFAULT 0,
    total_session_duration INT UNSIGNED DEFAULT 0, -- In seconds
    searches_performed INT UNSIGNED DEFAULT 0,
    items_viewed INT UNSIGNED DEFAULT 0,
    items_favorited INT UNSIGNED DEFAULT 0,
    reviews_written INT UNSIGNED DEFAULT 0,
    bookings_made INT UNSIGNED DEFAULT 0,
    total_spent DECIMAL(10,2) DEFAULT 0.00,
    last_activity_at TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_period_type_date (period_type, period_date),
    UNIQUE KEY unique_user_metric (user_id, period_type, period_date)
) ENGINE=InnoDB;

-- Organizer performance metrics
CREATE TABLE organizer_metrics (
    metric_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    organizer_user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    period_type ENUM('daily', 'weekly', 'monthly', 'all_time') NOT NULL,
    period_date DATE NOT NULL,
    total_items INT UNSIGNED DEFAULT 0, -- Total events/activities/attractions
    active_items INT UNSIGNED DEFAULT 0,
    total_views INT UNSIGNED DEFAULT 0,
    total_bookings INT UNSIGNED DEFAULT 0,
    total_revenue DECIMAL(12,2) DEFAULT 0.00,
    average_rating DECIMAL(3,2) DEFAULT 0.00,
    total_reviews INT UNSIGNED DEFAULT 0,
    cancellation_rate DECIMAL(5,2) DEFAULT 0.00, -- Percentage
    repeat_customer_rate DECIMAL(5,2) DEFAULT 0.00, -- Percentage
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_organizer_user_id (organizer_user_id),
    INDEX idx_period_type_date (period_type, period_date),
    UNIQUE KEY unique_organizer_metric (organizer_user_id, period_type, period_date)
) ENGINE=InnoDB;

-- A/B testing experiments
CREATE TABLE ab_test_experiments (
    experiment_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    variant_a_name VARCHAR(100) DEFAULT 'Control',
    variant_b_name VARCHAR(100) DEFAULT 'Test',
    variant_a_config JSON, -- Configuration for variant A
    variant_b_config JSON, -- Configuration for variant B
    target_metric VARCHAR(100), -- What we're measuring (e.g., 'conversion_rate', 'click_through_rate')
    status ENUM('draft', 'running', 'paused', 'completed') DEFAULT 'draft',
    start_date TIMESTAMP,
    end_date TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_start_date (start_date)
) ENGINE=InnoDB;

-- A/B test user assignments
CREATE TABLE ab_test_assignments (
    assignment_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    experiment_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (NULL for anonymous)
    session_id VARCHAR(255),
    variant ENUM('A', 'B') NOT NULL,
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (experiment_id) REFERENCES ab_test_experiments(experiment_id) ON DELETE CASCADE,
    INDEX idx_experiment_id (experiment_id),
    INDEX idx_user_id (user_id),
    INDEX idx_session_id (session_id),
    UNIQUE KEY unique_user_experiment (experiment_id, user_id)
) ENGINE=InnoDB;

-- A/B test results
CREATE TABLE ab_test_results (
    result_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    experiment_id BIGINT UNSIGNED NOT NULL,
    assignment_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id
    event_type VARCHAR(100) NOT NULL, -- 'page_view', 'click', 'conversion', 'booking'
    event_value DECIMAL(10,2), -- Optional numeric value (e.g., revenue amount)
    event_data JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (experiment_id) REFERENCES ab_test_experiments(experiment_id) ON DELETE CASCADE,
    FOREIGN KEY (assignment_id) REFERENCES ab_test_assignments(assignment_id) ON DELETE CASCADE,
    INDEX idx_experiment_id (experiment_id),
    INDEX idx_assignment_id (assignment_id),
    INDEX idx_event_type (event_type)
) ENGINE=InnoDB;