-- ========================================
-- AVN EVENTS DATABASE SCHEMA
-- Database: avn_events
-- Purpose: Events management, categories, reviews, and bookmarks
-- ========================================

CREATE DATABASE IF NOT EXISTS avn_events CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE avn_events;

-- Events table
CREATE TABLE events (
    event_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    organizer_user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    long_description LONGTEXT,
    category_id INT UNSIGNED NOT NULL,
    images JSON, -- Array of image URLs with captions: [{"url": "", "caption": "", "is_primary": true}]
    venue_name VARCHAR(255),
    venue_address VARCHAR(500),
    city VARCHAR(100) NOT NULL,
    state_province VARCHAR(100),
    country VARCHAR(100) NOT NULL DEFAULT 'Namibia',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    start_time TIME,
    end_time TIME,
    timezone VARCHAR(50) DEFAULT 'Africa/Windhoek',
    capacity INT UNSIGNED,
    available_tickets INT UNSIGNED,
    pricing JSON, -- {"general": 100, "vip": 500, "early_bird": 75, "currency": "NAD"}
    tags JSON, -- ["music", "outdoor", "family-friendly"]
    status ENUM('draft', 'published', 'cancelled', 'completed', 'postponed') DEFAULT 'draft',
    featured BOOLEAN DEFAULT FALSE,
    age_restriction VARCHAR(50), -- "18+", "All ages", "21+"
    contact_info JSON, -- {"email": "", "phone": "", "website": ""}
    social_media JSON, -- {"facebook": "", "instagram": "", "twitter": ""}
    terms_and_conditions TEXT,
    cancellation_policy TEXT,
    accessibility_info TEXT,
    parking_info TEXT,
    public_transport_info TEXT,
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
    INDEX idx_start_date (start_date),
    INDEX idx_featured (featured),
    INDEX idx_rating (rating_average),
    INDEX idx_slug (slug),
    FULLTEXT idx_search (title, description)
) ENGINE=InnoDB;

-- Event categories
CREATE TABLE event_categories (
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
ALTER TABLE events ADD FOREIGN KEY (category_id) REFERENCES event_categories(category_id);

-- Event reviews
CREATE TABLE event_reviews (
    review_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    event_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    booking_id BIGINT UNSIGNED, -- References avn_booking.bookings.booking_id (optional - only verified attendees)
    rating TINYINT UNSIGNED NOT NULL CHECK (rating BETWEEN 1 AND 5),
    title VARCHAR(255),
    comment TEXT,
    images JSON, -- Array of image URLs uploaded by reviewer
    helpful_count INT UNSIGNED DEFAULT 0,
    status ENUM('pending', 'approved', 'rejected', 'flagged') DEFAULT 'pending',
    is_verified_attendee BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
    INDEX idx_event_id (event_id),
    INDEX idx_user_id (user_id),
    INDEX idx_rating (rating),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    UNIQUE KEY unique_user_event_review (event_id, user_id)
) ENGINE=InnoDB;

-- Review helpful votes (users can mark reviews as helpful)
CREATE TABLE review_helpful_votes (
    vote_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    review_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (review_id) REFERENCES event_reviews(review_id) ON DELETE CASCADE,
    INDEX idx_review_id (review_id),
    INDEX idx_user_id (user_id),
    UNIQUE KEY unique_user_review_vote (review_id, user_id)
) ENGINE=InnoDB;

-- Event FAQ
CREATE TABLE event_faqs (
    faq_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    event_id BIGINT UNSIGNED NOT NULL,
    question VARCHAR(500) NOT NULL,
    answer TEXT NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
    INDEX idx_event_id (event_id)
) ENGINE=InnoDB;

-- Event schedule (for multi-day or multi-session events)
CREATE TABLE event_schedules (
    schedule_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    event_id BIGINT UNSIGNED NOT NULL,
    date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME NOT NULL,
    title VARCHAR(255),
    description TEXT,
    location VARCHAR(255),
    performers_speakers JSON, -- Array of names or details
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (event_id) REFERENCES events(event_id) ON DELETE CASCADE,
    INDEX idx_event_id (event_id),
    INDEX idx_date (date)
) ENGINE=InnoDB;

-- Insert default categories
INSERT INTO event_categories (name, slug, description, sort_order) VALUES
('Music', 'music', 'Concerts, festivals, and music performances', 1),
('Business', 'business', 'Conferences, networking events, and seminars', 2),
('Food', 'food', 'Food festivals, wine tasting, and culinary events', 3),
('Arts', 'arts', 'Art exhibitions, gallery openings, and creative showcases', 4),
('Sports', 'sports', 'Sporting events, championships, and competitions', 5),
('Cultural', 'cultural', 'Cultural festivals and heritage celebrations', 6),
('Educational', 'educational', 'Workshops, lectures, and learning events', 7),
('Entertainment', 'entertainment', 'Shows, performances, and entertainment events', 8);