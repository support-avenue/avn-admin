-- Activities Service Database
CREATE DATABASE avenue_activities_service;
USE avenue_activities_service;

-- Activities table
CREATE TABLE activities (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    provider_id BIGINT NOT NULL, -- References user_id from User Service
    attraction_id BIGINT NULL, -- References attraction from Attractions Service (optional)
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    duration_minutes INT NOT NULL,
    difficulty_level ENUM('beginner', 'intermediate', 'advanced', 'family_friendly') DEFAULT 'beginner',
    max_participants INT NOT NULL,
    min_age INT DEFAULT 0,
    price_per_person DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'USD',
    what_included TEXT,
    what_to_bring TEXT,
    meeting_point TEXT,
    cancellation_policy TEXT,
    status ENUM('active', 'inactive', 'pending_approval') DEFAULT 'pending_approval',
    featured BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Activity sessions (scheduled time slots)
CREATE TABLE activity_sessions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    activity_id BIGINT NOT NULL,
    session_datetime TIMESTAMP NOT NULL,
    available_spots INT NOT NULL,
    status ENUM('available', 'full', 'cancelled') DEFAULT 'available',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (activity_id) REFERENCES activities(id) ON DELETE CASCADE
);

-- Activity images
CREATE TABLE activity_images (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    activity_id BIGINT NOT NULL,
    image_url VARCHAR(500) NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE,
    sort_order INT DEFAULT 0,
    caption VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (activity_id) REFERENCES activities(id) ON DELETE CASCADE
);

-- Activity tags
CREATE TABLE activity_tags (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    activity_id BIGINT NOT NULL,
    tag VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (activity_id) REFERENCES activities(id) ON DELETE CASCADE
);

-- Activity requirements (equipment, fitness level, etc.)
CREATE TABLE activity_requirements (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    activity_id BIGINT NOT NULL,
    requirement VARCHAR(255) NOT NULL,
    is_mandatory BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (activity_id) REFERENCES activities(id) ON DELETE CASCADE
);

CREATE INDEX idx_activities_provider_id ON activities(provider_id);
CREATE INDEX idx_activities_attraction_id ON activities(attraction_id);
CREATE INDEX idx_activities_category ON activities(category);
CREATE INDEX idx_activities_difficulty ON activities(difficulty_level);
CREATE INDEX idx_activities_status ON activities(status);
CREATE INDEX idx_activity_sessions_activity_id ON activity_sessions(activity_id);
CREATE INDEX idx_activity_sessions_datetime ON activity_sessions(session_datetime);
CREATE INDEX idx_activity_images_activity_id ON activity_images(activity_id);
CREATE INDEX idx_activity_tags_activity_id ON activity_tags(activity_id);