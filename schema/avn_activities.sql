-- ========================================
-- AVN ACTIVITIES DATABASE SCHEMA
-- Database: avn_activities
-- Purpose: Activities management, categories, reviews, and bookmarks
-- ========================================

CREATE DATABASE IF NOT EXISTS avn_activities CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE avn_activities;

-- Activities table
CREATE TABLE activities (
    activity_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    organizer_user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    long_description LONGTEXT,
    category_id INT UNSIGNED NOT NULL,
    images JSON, -- Array of image URLs with captions: [{"url": "", "caption": "", "is_primary": true}]
    meeting_point VARCHAR(500),
    meeting_point_address VARCHAR(500),
    city VARCHAR(100) NOT NULL,
    state_province VARCHAR(100),
    country VARCHAR(100) NOT NULL DEFAULT 'Namibia',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    duration_hours DECIMAL(4,2), -- Duration in hours (e.g., 2.5 for 2.5 hours)
    duration_text VARCHAR(100), -- Human readable (e.g., "4 hours", "Half day", "Full day")
    difficulty_level ENUM('easy', 'moderate', 'challenging', 'expert'),
    min_age INT UNSIGNED,
    max_group_size INT UNSIGNED,
    languages JSON, -- ["English", "Afrikaans", "German"]
    included_items JSON, -- ["Equipment", "Guide", "Snacks", "Transportation"]
    excluded_items JSON, -- ["Lunch", "Personal expenses"]
    what_to_bring JSON, -- ["Sunscreen", "Hat", "Water bottle"]
    pricing JSON, -- {"adult": 500, "child": 250, "group_discount": "10% for 4+", "currency": "NAD"}
    operating_hours JSON, -- {"monday": {"open": "08:00", "close": "17:00"}, "tuesday": {...}}
    availability ENUM('daily', 'weekdays', 'weekends', 'seasonal', 'on_request') DEFAULT 'daily',
    tags JSON, -- ["outdoor", "adventure", "family-friendly"]
    status ENUM('draft', 'published', 'suspended', 'archived') DEFAULT 'draft',
    featured BOOLEAN DEFAULT FALSE,
    instant_booking BOOLEAN DEFAULT TRUE,
    requires_approval BOOLEAN DEFAULT FALSE,
    cancellation_policy TEXT,
    terms_and_conditions TEXT,
    safety_requirements TEXT,
    accessibility_info TEXT,
    fitness_level_required VARCHAR(100),
    weather_dependent BOOLEAN DEFAULT FALSE,
    contact_info JSON, -- {"email": "", "phone": "", "website": ""}
    social_media JSON, -- {"facebook": "", "instagram": "", "twitter": ""}
    rating_average DECIMAL(3,2) DEFAULT 0.00,
    total_reviews INT UNSIGNED DEFAULT 0,
    total_bookings INT UNSIGNED DEFAULT 0,
    view_count INT UNSIGNED DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    published_at TIMESTAMP NULL,
    INDEX idx_organizer (organizer_user_id),
    INDEX idx_category (category_id),
    INDEX idx_city (city),
    INDEX idx_country (country),
    INDEX idx_status (status),
    INDEX idx_featured (featured),
    INDEX idx_rating (rating_average),
    INDEX idx_slug (slug),
    INDEX idx_difficulty (difficulty_level),
    FULLTEXT idx_search (title, description)
) ENGINE=InnoDB;

-- Activity categories
CREATE TABLE activity_categories (
    category_id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    icon_url VARCHAR(500),
    color_code VARCHAR(7), -- Hex color code
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_slug (slug),
    INDEX idx_is_active (is_active)
) ENGINE=InnoDB;

-- Add foreign key after category table is created
ALTER TABLE activities ADD FOREIGN KEY (category_id) REFERENCES activity_categories(category_id);

-- Activity reviews
CREATE TABLE activity_reviews (
    review_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    activity_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    booking_id BIGINT UNSIGNED, -- References avn_booking.bookings.booking_id (optional)
    rating TINYINT UNSIGNED NOT NULL CHECK (rating BETWEEN 1 AND 5),
    title VARCHAR(255),
    comment TEXT,
    images JSON, -- Array of image URLs uploaded by reviewer
    helpful_count INT UNSIGNED DEFAULT 0,
    status ENUM('pending', 'approved', 'rejected', 'flagged') DEFAULT 'pending',
    is_verified_participant BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (activity_id) REFERENCES activities(activity_id) ON DELETE CASCADE,
    INDEX idx_activity_id (activity_id),
    INDEX idx_user_id (user_id),
    INDEX idx_rating (rating),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    UNIQUE KEY unique_user_activity_review (activity_id, user_id)
) ENGINE=InnoDB;

-- Review helpful votes
CREATE TABLE review_helpful_votes (
    vote_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    review_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (review_id) REFERENCES activity_reviews(review_id) ON DELETE CASCADE,
    INDEX idx_review_id (review_id),
    INDEX idx_user_id (user_id),
    UNIQUE KEY unique_user_review_vote (review_id, user_id)
) ENGINE=InnoDB;

-- Activity FAQ
CREATE TABLE activity_faqs (
    faq_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    activity_id BIGINT UNSIGNED NOT NULL,
    question VARCHAR(500) NOT NULL,
    answer TEXT NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (activity_id) REFERENCES activities(activity_id) ON DELETE CASCADE,
    INDEX idx_activity_id (activity_id)
) ENGINE=InnoDB;

-- Activity time slots (for scheduling bookings)
CREATE TABLE activity_time_slots (
    slot_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    activity_id BIGINT UNSIGNED NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    max_participants INT UNSIGNED NOT NULL,
    current_bookings INT UNSIGNED DEFAULT 0,
    status ENUM('available', 'full', 'cancelled') DEFAULT 'available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (activity_id) REFERENCES activities(activity_id) ON DELETE CASCADE,
    INDEX idx_activity_id (activity_id),
    INDEX idx_date (date),
    INDEX idx_status (status)
) ENGINE=InnoDB;

-- Insert default categories
INSERT INTO activity_categories (name, slug, description, sort_order) VALUES
('Adventure', 'adventure', 'Thrilling outdoor adventures and extreme activities', 1),
('Water Sports', 'water-sports', 'Kayaking, surfing, diving, and water activities', 2),
('Cultural', 'cultural', 'Cultural tours, heritage experiences, and local traditions', 3),
('Educational', 'educational', 'Workshops, classes, and learning experiences', 4),
('Nature', 'nature', 'Wildlife tours, hiking, and nature exploration', 5),
('Historical', 'historical', 'Historical tours and heritage site visits', 6),
('Recreational', 'recreational', 'Leisure activities and relaxation experiences', 7),
('Food & Drink', 'food-drink', 'Cooking classes, food tours, and tasting experiences', 8);