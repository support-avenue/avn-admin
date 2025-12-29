# AVN (Activities, Venues & Nature) - Database Schema Documentation

## Overview

This is a distributed database system designed for an events, activities, and attractions booking platform for Namibia. The system is split into 7 independent databases that can operate autonomously while referencing each other via IDs only (no cross-database foreign keys).

## Database Structure

### 1. **avn_users** - User Management & Authentication
- **Purpose**: User accounts, profiles, authentication, settings, preferences, and notifications
- **Key Tables**:
  - `users` - Main user table (customers, organizers, admins)
  - `user_profiles` - Extended user information
  - `organizer_profiles` - Additional info for event/activity organizers
  - `user_settings` - User preferences (language, timezone, theme)
  - `user_preferences` - User interests and favorites
  - `notifications` - User notifications
  - `verification_codes` - Email/phone verification (6-digit codes)
  - `password_reset_tokens` - Password reset codes
  - `user_sessions` - Active user sessions
  - `user_favorites` - Bookmarked events/activities/attractions

**Email Verification**: Uses 6-digit codes sent to email (not clickable links)

---

### 2. **avn_events** - Events Management
- **Purpose**: Event listings, categories, reviews, and schedules
- **Key Tables**:
  - `events` - Main events table
  - `event_categories` - Event categories (Music, Business, Food, etc.)
  - `event_reviews` - User reviews and ratings
  - `review_helpful_votes` - Helpful review votes
  - `event_faqs` - Frequently asked questions
  - `event_schedules` - Multi-day/session event schedules

**JSON Fields**: images, pricing, tags, contact_info, social_media

---

### 3. **avn_activities** - Activities Management
- **Purpose**: Activity listings, categories, reviews, and time slots
- **Key Tables**:
  - `activities` - Main activities table
  - `activity_categories` - Activity categories (Adventure, Water Sports, etc.)
  - `activity_reviews` - User reviews and ratings
  - `review_helpful_votes` - Helpful review votes
  - `activity_faqs` - Frequently asked questions
  - `activity_time_slots` - Booking time slots with capacity management

**JSON Fields**: images, pricing, operating_hours, languages, included_items, excluded_items, what_to_bring

---

### 4. **avn_attractions** - Attractions Management
- **Purpose**: Tourist attractions, landmarks, and points of interest
- **Key Tables**:
  - `attractions` - Main attractions table
  - `attraction_categories` - Attraction categories (Natural, Wildlife, Historical, etc.)
  - `attraction_reviews` - User reviews and ratings
  - `review_helpful_votes` - Helpful review votes
  - `attraction_faqs` - Frequently asked questions
  - `attraction_activities` - Links attractions to related activities
  - `attraction_events` - Links attractions to events hosted/nearby
  - `nearby_attractions` - Nearby attraction recommendations

**JSON Fields**: images, entry_fees, opening_hours, seasonal_hours, facilities, guided_tour_info

**Special Features**: Can link to activities and events from other databases via ID references

---

### 5. **avn_booking** - Booking & Payment Management
- **Purpose**: Bookings, payments, tickets, QR codes, and refunds
- **Key Tables**:
  - `bookings` - Main bookings table
  - `booking_items` - Individual items in each booking
  - `payments` - Payment transactions (3rd party API integration)
  - `tickets` - Generated tickets after successful payment
  - `qr_codes` - QR codes for ticket validation
  - `qr_scan_history` - Scan history for validation
  - `discount_codes` - Discount/coupon codes
  - `discount_code_usage` - Usage tracking
  - `refunds` - Refund requests and processing

**Payment Integration**: Designed to work with third-party payment APIs (Stripe, PayPal, PayStack, etc.)

**QR Code System**: 
- Generated after successful payment
- Stored with image URL (using free/open-source QR generator)
- Scan tracking with validation
- Support for multiple scans if needed

---

### 6. **avn_data_analytics** - Analytics & Tracking
- **Purpose**: User behavior, performance metrics, and business intelligence
- **Key Tables**:
  - `page_views` - Page view tracking
  - `user_activity_logs` - User actions tracking
  - `search_queries` - Search term tracking and analytics
  - `popular_items` - Trending/popular items aggregation
  - `conversion_tracking` - Funnel analysis
  - `revenue_analytics` - Revenue reporting by period
  - `user_engagement_metrics` - User engagement analysis
  - `organizer_metrics` - Organizer performance metrics
  - `ab_test_experiments` - A/B testing framework
  - `ab_test_assignments` - User assignments to test variants
  - `ab_test_results` - Test results tracking

---

### 7. **avn_audit** - Audit & Security
- **Purpose**: Audit trails, security logs, and compliance
- **Key Tables**:
  - `audit_logs` - Comprehensive audit trail
  - `security_logs` - Authentication and security events
  - `failed_login_attempts` - Failed login tracking for rate limiting
  - `system_changes` - System configuration changes
  - `data_access_logs` - Sensitive data access tracking
  - `api_request_logs` - API request logging
  - `admin_actions` - Admin-level actions
  - `content_moderation_logs` - Content moderation tracking
  - `backup_logs` - Database backup tracking
  - `error_logs` - Application error logging
  - `compliance_logs` - GDPR and compliance tracking

---

## Cross-Database References

The system uses **ID-only references** between databases (no foreign keys). This allows each database to operate independently.

### Reference Pattern Example:
```sql
-- In avn_booking.bookings table
user_id BIGINT UNSIGNED NOT NULL -- References avn_users.users.user_id

-- In avn_booking.booking_items table
item_id_reference BIGINT UNSIGNED NOT NULL -- References ID from avn_events/avn_activities/avn_attractions
```

### Key Cross-Database Relationships:

1. **Users → Events/Activities/Attractions**
   - `events.organizer_user_id` → `users.user_id`
   - `activities.organizer_user_id` → `users.user_id`
   - `attractions.manager_user_id` → `users.user_id`

2. **Bookings → All Databases**
   - `bookings.user_id` → `users.user_id`
   - `booking_items.item_id_reference` → event_id/activity_id/attraction_id

3. **Analytics → All Databases**
   - Tracks user_id and item IDs from all other databases

4. **Audit → All Databases**
   - Logs actions across all databases with references

---

## JSON Field Usage

The schema uses JSON fields extensively for flexibility:

### Common JSON Patterns:

**Images:**
```json
[
  {"url": "https://...", "caption": "Main view", "is_primary": true},
  {"url": "https://...", "caption": "Side view", "is_primary": false}
]
```

**Pricing:**
```json
{
  "adult": 500,
  "child": 250,
  "senior": 300,
  "group_discount": "10% for 4+",
  "currency": "NAD"
}
```

**Operating Hours:**
```json
{
  "monday": {"open": "08:00", "close": "17:00", "closed": false},
  "tuesday": {"open": "08:00", "close": "17:00", "closed": false},
  "sunday": {"closed": true}
}
```

**Contact Info:**
```json
{
  "email": "info@example.com",
  "phone": "+264 61 123456",
  "website": "https://example.com"
}
```

---

## Security Features

### Authentication & Verification
- Email verification using 6-digit codes (not clickable links)
- Password reset using 6-digit codes
- Session management with expiration
- Failed login attempt tracking
- Account locking mechanisms

### Audit Trail
- Comprehensive logging of all user actions
- Security event tracking
- Admin action monitoring
- Data access logging for sensitive information

### Rate Limiting
- Failed login attempt tracking
- API request logging with rate limit tracking

---

## Best Practices

### 1. **Data Integrity**
- Always validate cross-database references in application code
- Handle missing references gracefully (items may be deleted)
- Use transactions where appropriate within single database

### 2. **Performance**
- Indexes are strategically placed on frequently queried columns
- JSON fields used for flexible, rarely-queried data
- Consider caching frequently accessed data
- Use pagination for large result sets

### 3. **Scalability**
- Each database can be scaled independently
- Consider read replicas for analytics and reporting
- Implement caching layer (Redis) for frequently accessed data

### 4. **Data Consistency**
- Implement eventual consistency patterns
- Use message queues for cross-database updates
- Handle stale data scenarios gracefully

### 5. **Backups**
- Each database should have independent backup strategy
- Track backups in avn_audit.backup_logs
- Test restore procedures regularly

---

## Implementation Sequence

Recommended order for implementing databases:

1. **avn_users** - Foundation for authentication
2. **avn_events** OR **avn_activities** OR **avn_attractions** - Pick one to start with
3. **avn_booking** - Once you have items to book
4. **avn_data_analytics** - Add as traffic grows
5. **avn_audit** - Add for compliance and security
6. Implement remaining event/activity/attraction databases as needed

---

## Migration Notes

### Initial Setup
```bash
# Create all databases
mysql -u root -p < avn_users_schema.sql
mysql -u root -p < avn_events_schema.sql
mysql -u root -p < avn_activities_schema.sql
mysql -u root -p < avn_attractions_schema.sql
mysql -u root -p < avn_booking_schema.sql
mysql -u root -p < avn_data_analytics_schema.sql
mysql -u root -p < avn_audit_schema.sql
```

### Environment Variables (Example)
```env
# Users DB
DB_USERS_HOST=localhost
DB_USERS_NAME=avn_users
DB_USERS_USER=avn_user
DB_USERS_PASS=secure_password

# Events DB
DB_EVENTS_HOST=localhost
DB_EVENTS_NAME=avn_events
DB_EVENTS_USER=avn_user
DB_EVENTS_PASS=secure_password

# ... repeat for each database
```

---

## Third-Party Integrations

### Payment API
- **Location**: avn_booking.payments table
- **Fields**: payment_provider, transaction_id, payment_details (JSON)
- **Suggested Providers**: Stripe, PayPal, PayStack, Flutterwave

### QR Code Generator
- **Location**: avn_booking.qr_codes table
- **Suggested Libraries**: 
  - PHP: `endroid/qr-code`
  - Node.js: `qrcode`, `node-qrcode`
  - Python: `qrcode`, `segno`

### Map Integration
- **Location**: Stored as latitude/longitude in events/activities/attractions
- **Suggested Services**: 
  - OpenStreetMap (free)
  - Leaflet.js (open-source)
  - Mapbox (freemium)

---

## Data Retention & GDPR

### User Data Deletion
When a user requests deletion (GDPR compliance):

1. **avn_users**: Anonymize or delete user data
2. **avn_events/activities/attractions**: Keep reviews but anonymize
3. **avn_booking**: Retain for legal/financial compliance (mark as anonymized)
4. **avn_analytics**: Anonymize personal data
5. **avn_audit**: Retain for compliance (mark as anonymized)

Track all GDPR actions in `avn_audit.compliance_logs`

---

## Support & Maintenance

### Monitoring Queries

**Active Users:**
```sql
SELECT COUNT(*) FROM avn_users.users WHERE status = 'active';
```

**Pending Bookings:**
```sql
SELECT COUNT(*) FROM avn_booking.bookings WHERE status = 'pending';
```

**System Errors (Last 24h):**
```sql
SELECT COUNT(*) FROM avn_audit.error_logs 
WHERE error_level IN ('error', 'critical') 
AND created_at >= NOW() - INTERVAL 24 HOUR;
```

---

## License & Credits

Database schema designed for AVN (Activities, Venues & Nature) platform for Namibia tourism and events.

**Key Features:**
- Distributed architecture for independent scaling
- JSON flexibility for dynamic content
- Comprehensive audit trails
- Built-in analytics framework
- GDPR compliance ready

---

## Contact & Support

For questions or issues with the database schema, please refer to your technical documentation or contact your development team.