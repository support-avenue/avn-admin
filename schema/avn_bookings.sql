-- ========================================
-- AVN BOOKING DATABASE SCHEMA
-- Database: avn_booking
-- Purpose: Bookings, payments, tickets, and QR code management
-- ========================================

CREATE DATABASE IF NOT EXISTS avn_booking CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE avn_booking;

-- Main bookings table
CREATE TABLE bookings (
    booking_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    booking_reference VARCHAR(50) NOT NULL UNIQUE, -- e.g., "AVN-20240101-ABC123"
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    booking_type ENUM('event', 'activity', 'attraction', 'package') NOT NULL,
    status ENUM('pending', 'confirmed', 'cancelled', 'completed', 'refunded', 'no_show') DEFAULT 'pending',
    total_amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'NAD',
    discount_amount DECIMAL(10,2) DEFAULT 0.00,
    tax_amount DECIMAL(10,2) DEFAULT 0.00,
    final_amount DECIMAL(10,2) NOT NULL,
    payment_status ENUM('pending', 'processing', 'completed', 'failed', 'refunded', 'partial_refund') DEFAULT 'pending',
    booking_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    booking_for_date DATE NOT NULL, -- The date the event/activity is scheduled
    booking_for_time TIME,
    customer_info JSON, -- {"first_name": "", "last_name": "", "email": "", "phone": ""}
    special_requests TEXT,
    cancellation_reason TEXT,
    cancelled_at TIMESTAMP NULL,
    cancelled_by BIGINT UNSIGNED, -- user_id who cancelled
    completed_at TIMESTAMP NULL,
    refund_amount DECIMAL(10,2),
    refund_date TIMESTAMP NULL,
    notes TEXT, -- Internal notes
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_booking_reference (booking_reference),
    INDEX idx_user_id (user_id),
    INDEX idx_booking_type (booking_type),
    INDEX idx_status (status),
    INDEX idx_payment_status (payment_status),
    INDEX idx_booking_for_date (booking_for_date),
    INDEX idx_booking_date (booking_date)
) ENGINE=InnoDB;

-- Booking items (individual items within a booking)
CREATE TABLE booking_items (
    item_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    booking_id BIGINT UNSIGNED NOT NULL,
    item_type ENUM('event', 'activity', 'attraction') NOT NULL,
    item_id_reference BIGINT UNSIGNED NOT NULL, -- References ID from respective database
    item_name VARCHAR(255) NOT NULL, -- Cached name at time of booking
    item_description TEXT,
    quantity INT UNSIGNED NOT NULL DEFAULT 1,
    unit_price DECIMAL(10,2) NOT NULL,
    total_price DECIMAL(10,2) NOT NULL,
    ticket_type VARCHAR(100), -- e.g., "General", "VIP", "Early Bird"
    participant_info JSON, -- Array of participant details for each quantity
    date DATE NOT NULL,
    time TIME,
    status ENUM('active', 'cancelled', 'used', 'expired') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE,
    INDEX idx_booking_id (booking_id),
    INDEX idx_item_type_reference (item_type, item_id_reference),
    INDEX idx_status (status),
    INDEX idx_date (date)
) ENGINE=InnoDB;

-- Payments table (integrates with third-party payment API)
CREATE TABLE payments (
    payment_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    booking_id BIGINT UNSIGNED NOT NULL,
    payment_reference VARCHAR(100) NOT NULL UNIQUE, -- External payment gateway reference
    payment_method ENUM('credit_card', 'debit_card', 'mobile_money', 'bank_transfer', 'cash', 'other') NOT NULL,
    payment_provider VARCHAR(100), -- e.g., "Stripe", "PayPal", "PayStack"
    amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'NAD',
    status ENUM('pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded') DEFAULT 'pending',
    transaction_id VARCHAR(255), -- External transaction ID from payment provider
    payment_details JSON, -- Additional details from payment provider
    error_message TEXT,
    payer_info JSON, -- {"name": "", "email": "", "phone": ""}
    payment_date TIMESTAMP NULL,
    refund_amount DECIMAL(10,2),
    refund_date TIMESTAMP NULL,
    refund_reference VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE,
    INDEX idx_booking_id (booking_id),
    INDEX idx_payment_reference (payment_reference),
    INDEX idx_transaction_id (transaction_id),
    INDEX idx_status (status),
    INDEX idx_payment_date (payment_date)
) ENGINE=InnoDB;

-- Tickets table (generated after successful payment)
CREATE TABLE tickets (
    ticket_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    ticket_number VARCHAR(50) NOT NULL UNIQUE, -- e.g., "TKT-20240101-XYZ789"
    booking_id BIGINT UNSIGNED NOT NULL,
    booking_item_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    item_type ENUM('event', 'activity', 'attraction') NOT NULL,
    item_id_reference BIGINT UNSIGNED NOT NULL, -- References ID from respective database
    item_name VARCHAR(255) NOT NULL,
    ticket_type VARCHAR(100),
    attendee_name VARCHAR(255),
    attendee_email VARCHAR(255),
    attendee_phone VARCHAR(20),
    valid_from TIMESTAMP NOT NULL,
    valid_until TIMESTAMP NOT NULL,
    status ENUM('active', 'used', 'cancelled', 'expired', 'transferred') DEFAULT 'active',
    used_at TIMESTAMP NULL,
    scanned_by BIGINT UNSIGNED, -- user_id of person who scanned (organizer/staff)
    scan_location VARCHAR(255),
    is_transferable BOOLEAN DEFAULT FALSE,
    transferred_to_user_id BIGINT UNSIGNED, -- New owner if transferred
    transferred_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE,
    FOREIGN KEY (booking_item_id) REFERENCES booking_items(item_id) ON DELETE CASCADE,
    INDEX idx_ticket_number (ticket_number),
    INDEX idx_booking_id (booking_id),
    INDEX idx_booking_item_id (booking_item_id),
    INDEX idx_user_id (user_id),
    INDEX idx_status (status),
    INDEX idx_item_type_reference (item_type, item_id_reference)
) ENGINE=InnoDB;

-- QR Codes table (for ticket validation)
CREATE TABLE qr_codes (
    qr_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    ticket_id BIGINT UNSIGNED NOT NULL UNIQUE,
    qr_code_data TEXT NOT NULL, -- The actual QR code data/string
    qr_code_image_url VARCHAR(500), -- URL to generated QR code image
    is_valid BOOLEAN DEFAULT TRUE,
    scan_count INT UNSIGNED DEFAULT 0,
    max_scans INT UNSIGNED DEFAULT 1, -- How many times can this QR be scanned
    first_scan_at TIMESTAMP NULL,
    last_scan_at TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (ticket_id) REFERENCES tickets(ticket_id) ON DELETE CASCADE,
    INDEX idx_ticket_id (ticket_id),
    INDEX idx_is_valid (is_valid)
) ENGINE=InnoDB;

-- QR Code scan history
CREATE TABLE qr_scan_history (
    scan_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    qr_id BIGINT UNSIGNED NOT NULL,
    ticket_id BIGINT UNSIGNED NOT NULL,
    scanned_by_user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id (staff/organizer)
    scan_location VARCHAR(255),
    device_info VARCHAR(500),
    ip_address VARCHAR(45),
    scan_result ENUM('valid', 'already_used', 'expired', 'invalid', 'cancelled') NOT NULL,
    notes TEXT,
    scanned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (qr_id) REFERENCES qr_codes(qr_id) ON DELETE CASCADE,
    FOREIGN KEY (ticket_id) REFERENCES tickets(ticket_id) ON DELETE CASCADE,
    INDEX idx_qr_id (qr_id),
    INDEX idx_ticket_id (ticket_id),
    INDEX idx_scanned_by (scanned_by_user_id),
    INDEX idx_scanned_at (scanned_at)
) ENGINE=InnoDB;

-- Discount codes/coupons
CREATE TABLE discount_codes (
    discount_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    description VARCHAR(255),
    discount_type ENUM('percentage', 'fixed_amount') NOT NULL,
    discount_value DECIMAL(10,2) NOT NULL, -- Percentage (e.g., 10 for 10%) or fixed amount
    min_purchase_amount DECIMAL(10,2),
    max_discount_amount DECIMAL(10,2),
    applicable_to ENUM('all', 'events', 'activities', 'attractions') DEFAULT 'all',
    applicable_item_ids JSON, -- Array of specific item IDs if not all
    usage_limit INT UNSIGNED, -- Total times this code can be used
    usage_count INT UNSIGNED DEFAULT 0,
    usage_per_user INT UNSIGNED DEFAULT 1, -- Times a single user can use this code
    valid_from TIMESTAMP NOT NULL,
    valid_until TIMESTAMP NOT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    created_by BIGINT UNSIGNED, -- References avn_users.users.user_id
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_code (code),
    INDEX idx_is_active (is_active),
    INDEX idx_valid_from (valid_from),
    INDEX idx_valid_until (valid_until)
) ENGINE=InnoDB;

-- Discount code usage tracking
CREATE TABLE discount_code_usage (
    usage_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    discount_id BIGINT UNSIGNED NOT NULL,
    booking_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    discount_amount DECIMAL(10,2) NOT NULL,
    used_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (discount_id) REFERENCES discount_codes(discount_id) ON DELETE CASCADE,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE,
    INDEX idx_discount_id (discount_id),
    INDEX idx_booking_id (booking_id),
    INDEX idx_user_id (user_id)
) ENGINE=InnoDB;

-- Refunds table
CREATE TABLE refunds (
    refund_id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    booking_id BIGINT UNSIGNED NOT NULL,
    payment_id BIGINT UNSIGNED NOT NULL,
    refund_reference VARCHAR(100) NOT NULL UNIQUE,
    refund_amount DECIMAL(10,2) NOT NULL,
    currency VARCHAR(3) DEFAULT 'NAD',
    refund_reason TEXT NOT NULL,
    refund_type ENUM('full', 'partial') NOT NULL,
    status ENUM('pending', 'processing', 'completed', 'failed') DEFAULT 'pending',
    refund_method VARCHAR(100), -- Same as original payment method typically
    transaction_id VARCHAR(255), -- External refund transaction ID
    requested_by BIGINT UNSIGNED NOT NULL, -- References avn_users.users.user_id
    processed_by BIGINT UNSIGNED, -- References avn_users.users.user_id (admin/staff)
    requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    processed_at TIMESTAMP NULL,
    completed_at TIMESTAMP NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (booking_id) REFERENCES bookings(booking_id) ON DELETE CASCADE,
    FOREIGN KEY (payment_id) REFERENCES payments(payment_id) ON DELETE CASCADE,
    INDEX idx_booking_id (booking_id),
    INDEX idx_payment_id (payment_id),
    INDEX idx_refund_reference (refund_reference),
    INDEX idx_status (status)
) ENGINE=InnoDB;