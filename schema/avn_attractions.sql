-- ========================================
-- AVN ATTRACTIONS DATABASE SCHEMA
-- Database: avn_attractions
-- Purpose: Attractions management, categories, reviews, and associations
-- ========================================

CREATE DATABASE IF NOT EXISTS avn_attractions CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE avn_attractions;

-- Attractions table
CREATE TABLE attractions (
    attraction_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    manager_user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    long_description LONGTEXT,
    category_id INT UNSIGNED NOT NULL,
    images JSON, -- Array of image URLs with captions: [{"url": "", "caption": "", "is_primary": true}]
    address VARCHAR(500) NOT NULL,
    city VARCHAR(100) NOT NULL,
    state_province VARCHAR(100),
    country VARCHAR(100) NOT NULL DEFAULT 'Namibia',
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    postal_code VARCHAR(20),
    type ENUM('natural', 'historical', 'cultural', 'entertainment', 'religious', 'educational', 'architectural') NOT NULL,
    best_time_to_visit VARCHAR(100), -- "Sunrise", "Early Morning", "Anytime", "Sunset"
    suggested_duration VARCHAR(100), -- "2-3 hours", "Half day", "Full day"
    entry_fees JSON, -- {"adult": 50, "child": 25, "senior": 30, "family": 150, "currency": "NAD", "free_entry": false}
    opening_hours JSON, -- {"monday": {"open": "08:00", "close": "17:00", "closed": false}, ...}
    seasonal_hours JSON, -- {"summer": {...}, "winter": {...}}
    facilities JSON, -- ["Parking", "Restrooms", "Gift Shop", "Restaurant", "Wheelchair Access"]
    guided_tours_available BOOLEAN DEFAULT FALSE,
    guided_tour_info JSON, -- {"available": true, "languages": [], "duration": "", "price": ""}
    tags JSON, -- ["unesco_heritage", "kid_friendly", "wheelchair_accessible"]
    status ENUM('draft', 'published', 'closed', 'under_maintenance', 'archived') DEFAULT 'draft',
    featured BOOLEAN DEFAULT FALSE,
    unesco_site BOOLEAN DEFAULT FALSE,
    national_monument BOOLEAN DEFAULT FALSE,
    entrance_requirements TEXT, -- Age limits, dress code, etc.
    photography_rules TEXT,
    accessibility_info TEXT,
    parking_info TEXT,
    public_transport_info TEXT,
    nearby_accommodations JSON, -- Array of accommodation IDs or names
    contact_info JSON, -- {"email": "", "phone": "", "website": ""}
    social_media JSON, -- {"facebook": "", "instagram": "", "twitter": ""}
    rating_average DECIMAL(3,2) DEFAULT 0.00,
    total_reviews INT UNSIGNED DEFAULT 0,
    view_count INT UNSIGNED DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    published_at TIMESTAMP NULL,
    INDEX idx_manager (manager_user_id),
    INDEX idx_category (category_id),
    INDEX idx_city (city),
    INDEX idx_country (country),
    INDEX idx_type (type),
    INDEX idx_status (status),
    INDEX idx_featured (featured),
    INDEX idx_rating (rating_average),
    INDEX idx_slug (slug),
    FULLTEXT idx_search (title, description)
) ENGINE=InnoDB;

-- Attraction categories
CREATE TABLE attraction_categories (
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
ALTER TABLE attractions ADD FOREIGN KEY (category_id) REFERENCES attraction_categories(category_id);

-- Attraction reviews
CREATE TABLE attraction_reviews (
    review_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    attraction_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    rating TINYINT UNSIGNED NOT NULL CHECK (rating BETWEEN 1 AND 5),
    title VARCHAR(255),
    comment TEXT,
    images JSON, -- Array of image URLs uploaded by reviewer
    visit_date DATE,
    helpful_count INT UNSIGNED DEFAULT 0,
    status ENUM('pending', 'approved', 'rejected', 'flagged') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (attraction_id) REFERENCES attractions(attraction_id) ON DELETE CASCADE,
    INDEX idx_attraction_id (attraction_id),
    INDEX idx_user_id (user_id),
    INDEX idx_rating (rating),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at),
    UNIQUE KEY unique_user_attraction_review (attraction_id, user_id)
) ENGINE=InnoDB;

-- Review helpful votes
CREATE TABLE review_helpful_votes (
    vote_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    review_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (review_id) REFERENCES attraction_reviews(review_id) ON DELETE CASCADE,
    INDEX idx_review_id (review_id),
    INDEX idx_user_id (user_id),
    UNIQUE KEY unique_user_review_vote (review_id, user_id)
) ENGINE=InnoDB;

-- Attraction FAQ
CREATE TABLE attraction_faqs (
    faq_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    attraction_id BIGINT UNSIGNED NOT NULL,
    question VARCHAR(500) NOT NULL,
    answer TEXT NOT NULL,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (attraction_id) REFERENCES attractions(attraction_id) ON DELETE CASCADE,
    INDEX idx_attraction_id (attraction_id)
) ENGINE=InnoDB;

-- Attraction to Activities association (attractions can have associated activities)
CREATE TABLE attraction_activities (
    association_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    attraction_id BIGINT UNSIGNED NOT NULL,
    activity_id BIGINT UNSIGNED NOT NULL, -- References avn_activities.activities.activity_id
    description TEXT, -- Description of how the activity relates to the attraction
    is_featured BOOLEAN DEFAULT FALSE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (attraction_id) REFERENCES attractions(attraction_id) ON DELETE CASCADE,
    INDEX idx_attraction_id (attraction_id),
    INDEX idx_activity_id (activity_id),
    UNIQUE KEY unique_attraction_activity (attraction_id, activity_id)
) ENGINE=InnoDB;

-- Attraction to Events association (attractions can host or be related to events)
CREATE TABLE attraction_events (
    association_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    attraction_id BIGINT UNSIGNED NOT NULL,
    event_id BIGINT UNSIGNED NOT NULL, -- References avn_events.events.event_id
    relationship_type ENUM('hosted_at', 'nearby', 'related') DEFAULT 'hosted_at',
    description TEXT,
    is_featured BOOLEAN DEFAULT FALSE,
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (attraction_id) REFERENCES attractions(attraction_id) ON DELETE CASCADE,
    INDEX idx_attraction_id (attraction_id),
    INDEX idx_event_id (event_id),
    INDEX idx_relationship_type (relationship_type),
    UNIQUE KEY unique_attraction_event (attraction_id, event_id)
) ENGINE=InnoDB;

-- Nearby attractions (for recommendations)
CREATE TABLE nearby_attractions (
    nearby_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    attraction_id BIGINT UNSIGNED NOT NULL,
    nearby_attraction_id BIGINT UNSIGNED NOT NULL,
    distance_km DECIMAL(6,2), -- Distance in kilometers
    travel_time_minutes INT UNSIGNED, -- Approximate travel time
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (attraction_id) REFERENCES attractions(attraction_id) ON DELETE CASCADE,
    FOREIGN KEY (nearby_attraction_id) REFERENCES attractions(attraction_id) ON DELETE CASCADE,
    INDEX idx_attraction_id (attraction_id),
    INDEX idx_nearby_attraction_id (nearby_attraction_id),
    UNIQUE KEY unique_nearby_pair (attraction_id, nearby_attraction_id)
) ENGINE=InnoDB;

-- Insert default categories
INSERT INTO attraction_categories (name, slug, description, sort_order) VALUES
('Natural', 'natural', 'Natural wonders, parks, and landscapes', 1),
('Wildlife', 'wildlife', 'Wildlife reserves, sanctuaries, and viewing areas', 2),
('Historical', 'historical', 'Historical sites, monuments, and heritage locations', 3),
('Cultural', 'cultural', 'Cultural centers, museums, and heritage sites', 4),
('Adventure', 'adventure', 'Adventure spots and thrill-seeking locations', 5),
('Beaches', 'beaches', 'Coastal areas, beaches, and waterfront attractions', 6),
('Museums', 'museums', 'Museums, galleries, and exhibition spaces', 7),
('Religious', 'religious', 'Religious sites, churches, and spiritual locations', 8);