-- ========================================
-- AVN AUDIT DATABASE SCHEMA
-- Database: avn_audit
-- Purpose: Audit trails, security logs, and system change tracking
-- ========================================

CREATE DATABASE IF NOT EXISTS avn_audit CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE avn_audit;

-- Comprehensive audit logs
CREATE TABLE audit_logs (
    audit_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (NULL for system actions)
    user_type ENUM('customer', 'organizer', 'admin', 'system') NOT NULL,
    action VARCHAR(100) NOT NULL, -- 'create', 'update', 'delete', 'login', 'logout', etc.
    entity_type VARCHAR(100) NOT NULL, -- 'user', 'event', 'booking', 'payment', etc.
    entity_id BIGINT UNSIGNED, -- ID of affected entity
    database_name VARCHAR(50), -- Which database was affected (avn_users, avn_events, etc.)
    table_name VARCHAR(100), -- Which table was affected
    old_values JSON, -- Previous state of the record
    new_values JSON, -- New state of the record
    changes JSON, -- Specific fields that changed
    description TEXT, -- Human-readable description
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    session_id VARCHAR(255),
    request_method VARCHAR(10), -- GET, POST, PUT, DELETE
    request_url VARCHAR(1000),
    response_status INT,
    severity ENUM('low', 'medium', 'high', 'critical') DEFAULT 'low',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_action (action),
    INDEX idx_entity_type_id (entity_type, entity_id),
    INDEX idx_database_table (database_name, table_name),
    INDEX idx_severity (severity),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Security logs (authentication, authorization, suspicious activities)
CREATE TABLE security_logs (
    security_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (NULL for failed attempts)
    event_type VARCHAR(100) NOT NULL, -- 'login_success', 'login_failed', 'password_reset', 'account_locked', etc.
    status ENUM('success', 'failed', 'suspicious', 'blocked') NOT NULL,
    description TEXT,
    attempted_email VARCHAR(255), -- For failed login attempts
    ip_address VARCHAR(45) NOT NULL,
    user_agent VARCHAR(500),
    location_country VARCHAR(100),
    location_city VARCHAR(100),
    device_fingerprint VARCHAR(255),
    session_id VARCHAR(255),
    failure_reason VARCHAR(500), -- Why authentication failed
    risk_level ENUM('low', 'medium', 'high', 'critical') DEFAULT 'low',
    requires_review BOOLEAN DEFAULT FALSE,
    reviewed_by BIGINT UNSIGNED, -- References avn_users.users.user_id (admin who reviewed)
    reviewed_at TIMESTAMP NULL,
    review_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_event_type (event_type),
    INDEX idx_status (status),
    INDEX idx_ip_address (ip_address),
    INDEX idx_risk_level (risk_level),
    INDEX idx_requires_review (requires_review),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Failed login attempts tracking (for rate limiting and security)
CREATE TABLE failed_login_attempts (
    attempt_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255),
    ip_address VARCHAR(45) NOT NULL,
    user_agent VARCHAR(500),
    attempt_count INT UNSIGNED DEFAULT 1,
    last_attempt_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    locked_until TIMESTAMP NULL, -- Account/IP locked until this time
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_email (email),
    INDEX idx_ip_address (ip_address),
    INDEX idx_last_attempt_at (last_attempt_at),
    INDEX idx_locked_until (locked_until)
) ENGINE=InnoDB;

-- System changes and configuration changes
CREATE TABLE system_changes (
    change_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    changed_by BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id (admin)
    change_type ENUM('config', 'permission', 'feature_flag', 'system_setting', 'maintenance', 'deployment', 'other') NOT NULL,
    component VARCHAR(100), -- Which system component was changed
    old_value JSON,
    new_value JSON,
    description TEXT NOT NULL,
    reason TEXT, -- Why this change was made
    approval_required BOOLEAN DEFAULT FALSE,
    approved_by BIGINT UNSIGNED, -- References avn_users.users.user_id (approver)
    approved_at TIMESTAMP NULL,
    status ENUM('pending', 'approved', 'rejected', 'applied', 'rolled_back') DEFAULT 'pending',
    applied_at TIMESTAMP NULL,
    rollback_at TIMESTAMP NULL,
    rollback_reason TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_changed_by (changed_by),
    INDEX idx_change_type (change_type),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Data access logs (sensitive data access tracking)
CREATE TABLE data_access_logs (
    access_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    accessed_user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (if accessing another user's data)
    access_type ENUM('view', 'export', 'modify', 'delete') NOT NULL,
    data_type VARCHAR(100) NOT NULL, -- 'personal_info', 'payment_info', 'booking_history', etc.
    database_name VARCHAR(50),
    table_name VARCHAR(100),
    record_ids JSON, -- Array of record IDs accessed
    reason TEXT, -- Business reason for access
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_accessed_user_id (accessed_user_id),
    INDEX idx_access_type (access_type),
    INDEX idx_data_type (data_type),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- API request logs (for external API calls and rate limiting)
CREATE TABLE api_request_logs (
    request_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (NULL for public API)
    api_key_id VARCHAR(255), -- If using API keys
    endpoint VARCHAR(500) NOT NULL,
    http_method VARCHAR(10) NOT NULL,
    request_headers JSON,
    request_body JSON,
    response_status INT,
    response_body JSON,
    response_time_ms INT UNSIGNED, -- Response time in milliseconds
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    error_message TEXT,
    rate_limited BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_api_key_id (api_key_id),
    INDEX idx_endpoint (endpoint),
    INDEX idx_response_status (response_status),
    INDEX idx_rate_limited (rate_limited),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Admin actions log (specific high-level admin actions)
CREATE TABLE admin_actions (
    action_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    admin_user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    action_type VARCHAR(100) NOT NULL, -- 'user_suspend', 'user_delete', 'content_moderate', 'refund_approve', etc.
    target_entity_type VARCHAR(100), -- 'user', 'event', 'booking', 'review', etc.
    target_entity_id BIGINT UNSIGNED,
    affected_user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (user affected by action)
    action_details JSON,
    reason TEXT NOT NULL,
    notes TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_admin_user_id (admin_user_id),
    INDEX idx_action_type (action_type),
    INDEX idx_target_entity_type_id (target_entity_type, target_entity_id),
    INDEX idx_affected_user_id (affected_user_id),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Content moderation logs
CREATE TABLE content_moderation_logs (
    moderation_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    moderator_user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (NULL for automated)
    content_type VARCHAR(100) NOT NULL, -- 'event', 'review', 'comment', 'profile', etc.
    content_id BIGINT UNSIGNED NOT NULL,
    content_owner_id BIGINT UNSIGNED, -- References avn_users.users.user_id
    action ENUM('approved', 'rejected', 'flagged', 'removed', 'edited') NOT NULL,
    reason VARCHAR(255),
    details TEXT,
    is_automated BOOLEAN DEFAULT FALSE, -- Was this automated moderation?
    automation_confidence DECIMAL(5,2), -- Confidence score if automated
    reviewed_by_human BOOLEAN DEFAULT FALSE,
    original_content TEXT,
    moderated_content TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_moderator_user_id (moderator_user_id),
    INDEX idx_content_type_id (content_type, content_id),
    INDEX idx_content_owner_id (content_owner_id),
    INDEX idx_action (action),
    INDEX idx_is_automated (is_automated),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Database backup logs
CREATE TABLE backup_logs (
    backup_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    database_name VARCHAR(50) NOT NULL,
    backup_type ENUM('full', 'incremental', 'differential') NOT NULL,
    backup_location VARCHAR(500) NOT NULL,
    backup_size_mb DECIMAL(10,2),
    status ENUM('started', 'completed', 'failed') NOT NULL,
    started_at TIMESTAMP NOT NULL,
    completed_at TIMESTAMP NULL,
    duration_seconds INT UNSIGNED,
    error_message TEXT,
    initiated_by VARCHAR(100), -- 'scheduled', 'manual', user_id
    retention_days INT UNSIGNED, -- How long to keep this backup
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_database_name (database_name),
    INDEX idx_backup_type (backup_type),
    INDEX idx_status (status),
    INDEX idx_started_at (started_at)
) ENGINE=InnoDB;

-- Error logs (application errors for debugging)
CREATE TABLE error_logs (
    error_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id (NULL if not user-related)
    error_level ENUM('debug', 'info', 'warning', 'error', 'critical') NOT NULL,
    error_code VARCHAR(50),
    error_message TEXT NOT NULL,
    stack_trace TEXT,
    request_url VARCHAR(1000),
    request_method VARCHAR(10),
    request_data JSON,
    database_name VARCHAR(50),
    query_text TEXT, -- If database error
    file_path VARCHAR(500), -- Source file where error occurred
    line_number INT UNSIGNED,
    function_name VARCHAR(255),
    ip_address VARCHAR(45),
    user_agent VARCHAR(500),
    session_id VARCHAR(255),
    additional_context JSON,
    resolved BOOLEAN DEFAULT FALSE,
    resolved_by BIGINT UNSIGNED, -- References avn_users.users.user_id (developer/admin)
    resolved_at TIMESTAMP NULL,
    resolution_notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_error_level (error_level),
    INDEX idx_error_code (error_code),
    INDEX idx_resolved (resolved),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;

-- Compliance logs (GDPR, data retention, etc.)
CREATE TABLE compliance_logs (
    compliance_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED, -- References avn_users.users.user_id
    compliance_type VARCHAR(100) NOT NULL, -- 'gdpr_export', 'gdpr_delete', 'data_retention', 'consent_update', etc.
    action VARCHAR(100) NOT NULL,
    data_categories JSON, -- Categories of data affected
    reason TEXT,
    request_date TIMESTAMP,
    completed_date TIMESTAMP NULL,
    status ENUM('pending', 'in_progress', 'completed', 'failed') NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_user_id (user_id),
    INDEX idx_compliance_type (compliance_type),
    INDEX idx_status (status),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB;