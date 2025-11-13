-- Reviews Service Database
CREATE DATABASE avenue_reviews_service;
USE avenue_reviews_service;

-- Reviews table
CREATE TABLE reviews (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    reviewer_id BIGINT NOT NULL, -- References user_id from User Service
    provider_id BIGINT NOT NULL, -- References provider user_id from User Service
    booking_id BIGINT NULL, -- References booking_id (ensures verified reviews)
    item_type ENUM('event', 'activity', 'attraction', 'accommodation', 'transport') NOT NULL,
    item_id BIGINT NOT NULL, -- References the specific service reviewed
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    title VARCHAR(255),
    review_text TEXT,
    pros TEXT,
    cons TEXT,
    would_recommend BOOLEAN DEFAULT TRUE,
    status ENUM('pending', 'approved', 'rejected', 'flagged') DEFAULT 'pending',
    is_verified BOOLEAN DEFAULT FALSE, -- True if reviewer actually used the service
    helpful_count INT DEFAULT 0,
    unhelpful_count INT DEFAULT 0,
    provider_response TEXT NULL,
    provider_responded_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Review images
CREATE TABLE review_images (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    review_id BIGINT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    caption VARCHAR(255),
    sort_order INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE
);

-- Review helpfulness votes
CREATE TABLE review_votes (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    review_id BIGINT NOT NULL,
    voter_id BIGINT NOT NULL, -- References user_id from User Service
    vote_type ENUM('helpful', 'unhelpful') NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE,
    UNIQUE KEY unique_voter_review (review_id, voter_id)
);

-- Review categories/aspects (for detailed ratings)
CREATE TABLE review_aspects (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    review_id BIGINT NOT NULL,
    aspect_name VARCHAR(100) NOT NULL, -- e.g., 'cleanliness', 'value', 'service'
    rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE
);

-- Review flags/reports
CREATE TABLE review_flags (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    review_id BIGINT NOT NULL,
    flagger_id BIGINT NOT NULL, -- References user_id from User Service
    flag_reason ENUM('inappropriate', 'spam', 'fake', 'offensive', 'other') NOT NULL,
    flag_details TEXT,
    status ENUM('pending', 'reviewed', 'dismissed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE
);

CREATE INDEX idx_reviews_reviewer_id ON reviews(reviewer_id);
CREATE INDEX idx_reviews_provider_id ON reviews(provider_id);
CREATE INDEX idx_reviews_booking_id ON reviews(booking_id);
CREATE INDEX idx_reviews_item ON reviews(item_type, item_id);
CREATE INDEX idx_reviews_rating ON reviews(rating);
CREATE INDEX idx_reviews_status ON reviews(status);
CREATE INDEX idx_reviews_verified ON reviews(is_verified);
CREATE INDEX idx_reviews_created_at ON reviews(created_at);
CREATE INDEX idx_review_images_review_id ON review_images(review_id);
CREATE INDEX idx_review_votes_review_id ON review_votes(review_id);
CREATE INDEX idx_review_aspects_review_id ON review_aspects(review_id);
CREATE INDEX idx_review_flags_review_id ON review_flags(review_id);
CREATE INDEX idx_review_flags_status ON review_flags(status);