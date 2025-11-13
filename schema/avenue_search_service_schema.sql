-- Search Service Database
CREATE DATABASE avenue_search_service;
USE avenue_search_service;

-- Search index for unified search across all services
CREATE TABLE search_index (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    item_type ENUM('event', 'activity', 'attraction', 'accommodation', 'transport') NOT NULL,
    item_id BIGINT NOT NULL,
    provider_id BIGINT NOT NULL,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    tags JSON, -- Array of tags for filtering
    location_city VARCHAR(100),
    location_country VARCHAR(100),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    price_from DECIMAL(10, 2),
    price_to DECIMAL(10, 2),
    currency VARCHAR(3) DEFAULT 'USD',
    rating DECIMAL(3, 2) DEFAULT 0.00,
    review_count INT DEFAULT 0,
    is_featured BOOLEAN DEFAULT FALSE,
    is_active BOOLEAN DEFAULT TRUE,
    search_vector TEXT, -- Full-text search content
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY unique_item (item_type, item_id)
);

-- Search queries log (for analytics and improving search)
CREATE TABLE search_queries (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    user_id BIGINT NULL, -- NULL for anonymous searches
    query_text VARCHAR(500) NOT NULL,
    filters JSON, -- Applied filters as JSON
    result_count INT DEFAULT 0,
    clicked_item_type VARCHAR(50) NULL,
    clicked_item_id BIGINT NULL,
    search_datetime TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Popular searches
CREATE TABLE popular_searches (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    search_term VARCHAR(255) UNIQUE NOT NULL,
    search_count INT DEFAULT 1,
    last_searched TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Search filters configuration
CREATE TABLE search_filters (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    filter_type ENUM('category', 'price_range', 'rating', 'location', 'amenity', 'difficulty') NOT NULL,
    filter_name VARCHAR(100) NOT NULL,
    filter_value VARCHAR(255) NOT NULL,
    applicable_to JSON, -- Array of item types this filter applies to
    sort_order INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE FULLTEXT INDEX idx_search_vector ON search_index(search_vector);
CREATE INDEX idx_search_index_type ON search_index(item_type);
CREATE INDEX idx_search_index_category ON search_index(category);
CREATE INDEX idx_search_index_location ON search_index(location_city, location_country);
CREATE INDEX idx_search_index_coordinates ON search_index(latitude, longitude);
CREATE INDEX idx_search_index_price ON search_index(price_from, price_to);
CREATE INDEX idx_search_index_rating ON search_index(rating);
CREATE INDEX idx_search_index_featured ON search_index(is_featured);
CREATE INDEX idx_search_index_active ON search_index(is_active);
CREATE INDEX idx_search_queries_user_id ON search_queries(user_id);
CREATE INDEX idx_search_queries_datetime ON search_queries(search_datetime);
CREATE INDEX idx_popular_searches_count ON popular_searches(search_count);
CREATE INDEX idx_search_filters_type ON search_filters(filter_type);