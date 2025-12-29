# AVN Database System - Relationships & Structure Summary

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────────────┐
│                        AVN Distributed Database System                   │
│                                                                           │
│  Independent databases connected via ID references (no FK constraints)   │
└─────────────────────────────────────────────────────────────────────────┘

                                    ┌──────────────┐
                                    │  avn_users   │
                                    │              │
                                    │  - users     │
                                    │  - profiles  │
                                    │  - settings  │
                                    └──────┬───────┘
                                           │
                    ┌──────────────────────┼──────────────────────┐
                    │                      │                      │
                    ▼                      ▼                      ▼
            ┌──────────────┐      ┌──────────────┐      ┌──────────────┐
            │  avn_events  │      │avn_activities│      │avn_attractions│
            │              │      │              │      │              │
            │  - events    │      │ - activities │      │ - attractions│
            │  - reviews   │      │ - reviews    │      │ - reviews    │
            │  - categories│      │ - categories │      │ - categories │
            └──────┬───────┘      └──────┬───────┘      └──────┬───────┘
                   │                     │                      │
                   └─────────────────────┼──────────────────────┘
                                         │
                                         ▼
                                ┌──────────────┐
                                │avn_booking   │
                                │              │
                                │  - bookings  │
                                │  - payments  │
                                │  - tickets   │
                                │  - qr_codes  │
                                └──────┬───────┘
                                       │
                    ┌──────────────────┼──────────────────┐
                    │                                     │
                    ▼                                     ▼
            ┌──────────────┐                    ┌──────────────┐
            │avn_analytics │                    │  avn_audit   │
            │              │                    │              │
            │ - page_views │                    │ - audit_logs │
            │ - user_logs  │                    │ - security   │
            │ - revenue    │                    │ - compliance │
            └──────────────┘                    └──────────────┘
```

## Database Size Estimates (Per Table)

### avn_users
- users: ~10K rows (typical platform)
- user_profiles: ~10K rows
- notifications: ~500K rows (grows with activity)
- verification_codes: ~50K rows (regular cleanup needed)

### avn_events
- events: ~1-5K rows
- event_reviews: ~10-50K rows
- event_categories: ~10-20 rows (static)

### avn_activities
- activities: ~500-2K rows
- activity_reviews: ~5-20K rows
- activity_time_slots: ~50-100K rows (grows over time)

### avn_attractions
- attractions: ~100-500 rows (relatively static)
- attraction_reviews: ~5-15K rows
- attraction_activities: ~500-1K rows (links)

### avn_booking
- bookings: ~50-200K rows (grows rapidly)
- tickets: ~100-500K rows
- payments: ~50-200K rows
- qr_codes: ~100-500K rows

### avn_data_analytics
- page_views: ~1-5M rows (archive old data)
- search_queries: ~500K-2M rows
- conversion_tracking: ~200K-1M rows

### avn_audit
- audit_logs: ~500K-5M rows (archive regularly)
- security_logs: ~100K-500K rows
- error_logs: ~50K-200K rows

## Cross-Database Reference Matrix

| Source DB          | Target DB          | Reference Field              | Target Field        |
|--------------------|--------------------|------------------------------|---------------------|
| avn_events         | avn_users          | organizer_user_id            | user_id             |
| avn_events         | avn_users          | (reviews) user_id            | user_id             |
| avn_activities     | avn_users          | organizer_user_id            | user_id             |
| avn_activities     | avn_users          | (reviews) user_id            | user_id             |
| avn_attractions    | avn_users          | manager_user_id              | user_id             |
| avn_attractions    | avn_users          | (reviews) user_id            | user_id             |
| avn_attractions    | avn_activities     | (links) activity_id          | activity_id         |
| avn_attractions    | avn_events         | (links) event_id             | event_id            |
| avn_booking        | avn_users          | user_id                      | user_id             |
| avn_booking        | avn_events         | item_id_reference            | event_id            |
| avn_booking        | avn_activities     | item_id_reference            | activity_id         |
| avn_booking        | avn_attractions    | item_id_reference            | attraction_id       |
| avn_analytics      | avn_users          | user_id                      | user_id             |
| avn_analytics      | avn_events         | item_id                      | event_id            |
| avn_analytics      | avn_activities     | item_id                      | activity_id         |
| avn_analytics      | avn_attractions    | item_id                      | attraction_id       |
| avn_audit          | avn_users          | user_id                      | user_id             |
| avn_audit          | ALL                | entity_id                    | *_id                |

## Key Indices Summary

### Critical Performance Indices

**avn_users:**
```sql
- users: (email), (user_type), (status)
- user_profiles: (user_id), (country)
- notifications: (user_id), (is_read), (created_at)
- verification_codes: (user_id), (code), (expires_at)
```

**avn_events:**
```sql
- events: (organizer_user_id), (category_id), (city), (status), (start_date), (rating_average), (slug)
- event_reviews: (event_id), (user_id), (rating), (status)
```

**avn_activities:**
```sql
- activities: (organizer_user_id), (category_id), (city), (status), (rating_average), (slug)
- activity_time_slots: (activity_id), (date), (status)
```

**avn_attractions:**
```sql
- attractions: (manager_user_id), (category_id), (city), (type), (status), (slug)
- attraction_activities: (attraction_id), (activity_id)
- attraction_events: (attraction_id), (event_id)
```

**avn_booking:**
```sql
- bookings: (booking_reference), (user_id), (booking_type), (status), (payment_status), (booking_for_date)
- tickets: (ticket_number), (user_id), (status), (item_type, item_id_reference)
- qr_codes: (ticket_id), (is_valid)
```

**avn_analytics:**
```sql
- page_views: (user_id), (item_type, item_id), (viewed_at)
- search_queries: (user_id), (search_type), (searched_at)
- popular_items: (item_type, item_id), (period_type, period_date), (popularity_score)
```

**avn_audit:**
```sql
- audit_logs: (user_id), (action), (entity_type, entity_id), (created_at)
- security_logs: (user_id), (event_type), (ip_address), (created_at)
```

## Data Flow Patterns

### User Registration Flow
```
1. User submits registration → INSERT into avn_users.users
2. Generate verification code → INSERT into avn_users.verification_codes
3. Send email with 6-digit code
4. User enters code → UPDATE avn_users.users (email_verified = true)
5. Create profile → INSERT into avn_users.user_profiles
6. Create settings → INSERT into avn_users.user_settings
7. Log action → INSERT into avn_audit.audit_logs
```

### Booking Flow
```
1. User selects event/activity/attraction
2. Add to cart → Session/temp storage
3. Checkout initiated → INSERT into avn_booking.bookings (status='pending')
4. Process payment → INSERT into avn_booking.payments (via 3rd party API)
5. Payment success:
   a. UPDATE avn_booking.bookings (status='confirmed', payment_status='completed')
   b. INSERT into avn_booking.booking_items
   c. INSERT into avn_booking.tickets
   d. Generate QR codes → INSERT into avn_booking.qr_codes
   e. UPDATE event/activity availability
6. Send notification → INSERT into avn_users.notifications
7. Track analytics → INSERT into avn_analytics.conversion_tracking
8. Log transaction → INSERT into avn_audit.audit_logs
```

### Review Submission Flow
```
1. User submits review → INSERT into avn_events/activities/attractions.reviews (status='pending')
2. Moderate (auto/manual) → UPDATE review (status='approved/rejected')
3. If approved:
   a. UPDATE event/activity/attraction (rating_average, total_reviews)
   b. Notify organizer → INSERT into avn_users.notifications
4. Log moderation → INSERT into avn_audit.content_moderation_logs
```

### Analytics Aggregation Flow
```
1. Hourly/Daily jobs:
   a. Aggregate page views → UPDATE avn_analytics.popular_items
   b. Calculate conversion rates
   c. Update revenue analytics → UPDATE avn_analytics.revenue_analytics
   d. Update user engagement → UPDATE avn_analytics.user_engagement_metrics
   e. Update organizer metrics → UPDATE avn_analytics.organizer_metrics
```

## JSON Field Structure Details

### Event/Activity/Attraction Images
```json
[
  {
    "url": "https://cdn.example.com/img1.jpg",
    "caption": "Main entrance view",
    "is_primary": true,
    "order": 1,
    "width": 1920,
    "height": 1080
  },
  {
    "url": "https://cdn.example.com/img2.jpg",
    "caption": "Interior view",
    "is_primary": false,
    "order": 2,
    "width": 1920,
    "height": 1080
  }
]
```

### Pricing Structure
```json
{
  "currency": "NAD",
  "adult": 500,
  "child": 250,
  "student": 350,
  "senior": 300,
  "family_4": 1200,
  "group_discount": {
    "min_people": 4,
    "percentage": 10,
    "description": "10% off for groups of 4 or more"
  },
  "early_bird": {
    "price": 400,
    "valid_until": "2024-12-31"
  }
}
```

### Operating Hours
```json
{
  "monday": {
    "open": "08:00",
    "close": "17:00",
    "closed": false
  },
  "tuesday": {
    "open": "08:00",
    "close": "17:00",
    "closed": false
  },
  "wednesday": {
    "open": "08:00",
    "close": "17:00",
    "closed": false
  },
  "thursday": {
    "open": "08:00",
    "close": "17:00",
    "closed": false
  },
  "friday": {
    "open": "08:00",
    "close": "20:00",
    "closed": false
  },
  "saturday": {
    "open": "09:00",
    "close": "18:00",
    "closed": false
  },
  "sunday": {
    "closed": true
  }
}
```

### Contact Information
```json
{
  "email": "info@example.com",
  "phone": "+264 61 123456",
  "whatsapp": "+264 81 234567",
  "website": "https://example.com",
  "booking_email": "bookings@example.com"
}
```

### Social Media Links
```json
{
  "facebook": "https://facebook.com/example",
  "instagram": "https://instagram.com/example",
  "twitter": "https://twitter.com/example",
  "youtube": "https://youtube.com/example",
  "tiktok": "https://tiktok.com/@example"
}
```

### Booking Participant Info
```json
[
  {
    "participant_number": 1,
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "+264 81 123456",
    "age_group": "adult",
    "special_requirements": "Wheelchair access needed"
  },
  {
    "participant_number": 2,
    "first_name": "Jane",
    "last_name": "Doe",
    "email": "jane@example.com",
    "phone": "+264 81 234567",
    "age_group": "child",
    "special_requirements": null
  }
]
```

## Maintenance & Cleanup Queries

### Cleanup Old Verification Codes (Run Daily)
```sql
DELETE FROM avn_users.verification_codes 
WHERE expires_at < NOW() - INTERVAL 7 DAY 
AND used = true;
```

### Cleanup Old Password Reset Tokens (Run Daily)
```sql
DELETE FROM avn_users.password_reset_tokens 
WHERE expires_at < NOW() - INTERVAL 7 DAY;
```

### Archive Old Page Views (Run Monthly)
```sql
-- Move to archive table or delete
DELETE FROM avn_analytics.page_views 
WHERE viewed_at < NOW() - INTERVAL 6 MONTH;
```

### Cleanup Expired Sessions (Run Hourly)
```sql
DELETE FROM avn_users.user_sessions 
WHERE expires_at < NOW();
```

### Update Popular Items (Run Hourly/Daily)
```sql
-- Example aggregation query
INSERT INTO avn_analytics.popular_items 
(item_type, item_id, period_type, period_date, view_count, unique_view_count)
SELECT 
    item_type,
    item_id,
    'daily' as period_type,
    CURDATE() as period_date,
    COUNT(*) as view_count,
    COUNT(DISTINCT user_id) as unique_view_count
FROM avn_analytics.page_views
WHERE DATE(viewed_at) = CURDATE()
AND item_type IS NOT NULL
GROUP BY item_type, item_id
ON DUPLICATE KEY UPDATE
    view_count = VALUES(view_count),
    unique_view_count = VALUES(unique_view_count);
```

## Security Considerations

### Password Hashing
- Use bcrypt with cost factor 12+
- Never store plain text passwords
- Implement password strength requirements

### API Rate Limiting
- Track in avn_audit.api_request_logs
- Implement per-user and per-IP limits
- Use failed_login_attempts for brute force protection

### Data Access Control
- Log all admin actions in avn_audit.admin_actions
- Track sensitive data access in avn_audit.data_access_logs
- Implement role-based access control (RBAC)

### SQL Injection Prevention
- Always use prepared statements
- Validate and sanitize all inputs
- Never concatenate user input into queries

### XSS Prevention
- Sanitize all user-generated content before display
- Especially important for reviews, comments, descriptions
- Use proper escaping in templates

## Backup Strategy

### Full Backups
```bash
# Daily full backup (all databases)
mysqldump --all-databases > backup_$(date +%Y%m%d).sql

# Track in audit
INSERT INTO avn_audit.backup_logs 
(database_name, backup_type, backup_location, status, started_at)
VALUES ('all', 'full', '/backups/backup_20240101.sql', 'completed', NOW());
```

### Incremental Backups
```bash
# Hourly incremental (binary logs)
mysqlbinlog --start-datetime="2024-01-01 12:00:00" > incremental.sql
```

### Backup Retention
- Daily: Keep 30 days
- Weekly: Keep 12 weeks
- Monthly: Keep 12 months
- Yearly: Keep 7 years (for compliance)

## Performance Optimization Tips

1. **Use Connection Pooling**: Reuse database connections
2. **Implement Caching**: Redis/Memcached for frequently accessed data
3. **Optimize Queries**: Use EXPLAIN to analyze slow queries
4. **Archive Old Data**: Move historical data to archive tables
5. **Monitor Slow Queries**: Enable slow query log
6. **Optimize JSON Queries**: Use generated columns for frequently queried JSON fields
7. **Partition Large Tables**: Consider partitioning tables like page_views, audit_logs
8. **Use Read Replicas**: For analytics and reporting queries

## Monitoring Queries

### System Health Check
```sql
-- Active users last 24h
SELECT COUNT(DISTINCT user_id) FROM avn_analytics.user_activity_logs 
WHERE created_at >= NOW() - INTERVAL 24 HOUR;

-- Pending bookings
SELECT COUNT(*) FROM avn_booking.bookings WHERE status = 'pending';

-- Failed payments last hour
SELECT COUNT(*) FROM avn_booking.payments 
WHERE status = 'failed' AND created_at >= NOW() - INTERVAL 1 HOUR;

-- System errors last hour
SELECT COUNT(*) FROM avn_audit.error_logs 
WHERE error_level IN ('error', 'critical') 
AND created_at >= NOW() - INTERVAL 1 HOUR;
```

---

## Implementation Checklist

- [ ] Create all 7 databases
- [ ] Set up database users and permissions
- [ ] Configure backup automation
- [ ] Implement cleanup scripts (cron jobs)
- [ ] Set up monitoring and alerting
- [ ] Test cross-database queries
- [ ] Implement caching layer
- [ ] Set up read replicas (if needed)
- [ ] Configure SSL for database connections
- [ ] Document API endpoints
- [ ] Implement rate limiting
- [ ] Set up logging aggregation
- [ ] Test disaster recovery procedures
- [ ] Implement GDPR compliance tools
- [ ] Set up analytics dashboard

---

This completes the database schema documentation for the AVN platform.