10 separate microservices. Here's a summary of what's included:
Microservices Overview:

User Service - Manages all user accounts, authentication, and provider profiles
Events Service - Handles time-specific events with venue and scheduling details
Attractions Service - Manages permanent places of interest and points of attraction
Activities Service - Bookable experiences that can be linked to attractions
Accommodation Service - Hotels, hostels, and lodging with room availability
Transport Service - Various transportation options including schedules and routes
Booking Service - Central booking system with QR code generation and scanning
Chat Service - Unified messaging system between explorers and providers
Search Service - Unified search index across all services with filters
Notification Service - Email, SMS, and push notifications with templates
Reviews Service - Review and rating system with verification
Analytics Service - Business metrics and user activity tracking

Key Features Implemented:
QR Code System: The booking service includes:

booking_qr_codes table with configurable scan limits
qr_scan_logs for tracking when/where QR codes are scanned
Support for single-use or multiple-use QR codes
Expiration dates and active/inactive status

Microservice Architecture: Each service has its own database with clear separation of concerns, allowing for independent scaling and deployment.
Unified Experience: Despite separation, the services work together through shared user IDs and service IDs, enabling features like unified search, consolidated dashboards, and cross-service analytics.
The schema is production-ready with proper indexing, foreign key constraints, and includes all the core functionality described in your Avenue platform documentation.



# Avenue Platform Database Architecture - Detailed Summary

## Overview
The Avenue platform uses a **microservices architecture** with 12 separate MySQL databases, each serving a specific domain. This design ensures scalability, maintainability, and allows independent deployment of services.

## Database Services Breakdown

### 1. User Service Database (`avenue_user_service`)
**Purpose**: Central identity and authentication management

**Core Tables**:
- `users` - Universal user table for all user types (explorers, providers, admins)
- `provider_profiles` - Extended business information for providers
- `user_sessions` - Active session management
- `password_reset_tokens` - Secure password recovery

**Key Features**:
- Unified user system with role-based access
- Provider verification workflow
- Session management with token expiration
- Extensible user profile system

**Future Expansions**:
- OAuth integration tables (Google, Facebook, Apple)
- Two-factor authentication setup
- User preferences and settings
- Account linking for multiple provider types
- GDPR compliance tables (data export/deletion logs)

### 2. Events Service Database (`avenue_events_service`)
**Purpose**: Time-bound happenings and gatherings

**Core Tables**:
- `events` - Main events with venue and timing
- `event_images` - Multiple images per event
- `event_tags` - Flexible tagging system

**Key Features**:
- Timezone-aware scheduling
- Capacity management
- Geographic positioning
- Multi-image support

**Future Expansions**:
- Recurring events pattern tables
- Event categories hierarchy
- Ticketing tiers (VIP, General, etc.)
- Event dependencies (prerequisite events)
- Waitlist management
- Event streaming/virtual event support

### 3. Attractions Service Database (`avenue_attractions_service`)
**Purpose**: Permanent places and points of interest

**Core Tables**:
- `attractions` - Physical locations and venues
- `attraction_images` - Visual content management
- `attraction_amenities` - Feature listings
- `attraction_categories` - Hierarchical categorization

**Key Features**:
- Geographic indexing for location-based searches
- Operating hours stored as JSON for flexibility
- Rating aggregation system
- Multi-level categorization

**Future Expansions**:
- Attraction opening hours variations (seasonal, holiday)
- Accessibility information tables
- Virtual tours and 360° content
- Attraction relationships (nearby attractions, combos)
- Real-time capacity/crowd levels
- Weather impact on attraction availability

### 4. Activities Service Database (`avenue_activities_service`)
**Purpose**: Bookable experiences and guided sessions

**Core Tables**:
- `activities` - Experience definitions
- `activity_sessions` - Scheduled time slots
- `activity_images` - Visual content
- `activity_tags` - Categorization
- `activity_requirements` - Prerequisites and equipment

**Key Features**:
- Session-based booking system
- Difficulty level classification
- Attraction linking (bidirectional relationship)
- Capacity management per session

**Future Expansions**:
- Group vs. private session types
- Multi-day activity packages
- Equipment rental integration
- Instructor/guide profiles and ratings
- Activity progression tracking (beginner → advanced)
- Weather dependency and automatic rescheduling
- Activity certification/completion badges

### 5. Accommodation Service Database (`avenue_accommodation_service`)
**Purpose**: Lodging and overnight stays

**Core Tables**:
- `accommodations` - Property information
- `room_types` - Different room categories
- `room_availability` - Date-based availability tracking
- `accommodation_images` - Property and room visuals
- `accommodation_amenities` - Feature listings

**Key Features**:
- Dynamic pricing with date overrides
- Room type management
- Availability calendar system
- Multi-currency support

**Future Expansions**:
- Bed configuration details
- Rate plans (breakfast included, etc.)
- Loyalty program integration
- Group booking discounts
- Property management system integration
- Smart pricing algorithms
- Damage deposit tracking
- Guest check-in/out automation

### 6. Transport Service Database (`avenue_transport_service`)
**Purpose**: Movement and logistics

**Core Tables**:
- `transport_services` - Vehicle and service definitions
- `transport_routes` - Fixed route management
- `transport_schedules` - Timetables
- `transport_images` - Vehicle photos
- `transport_amenities` - Service features

**Key Features**:
- Multiple transport types support
- Route and schedule management
- Dynamic and fixed pricing models
- Service area definitions

**Future Expansions**:
- Real-time vehicle tracking
- Driver profiles and ratings
- Fuel type and environmental impact
- Multi-leg journey planning
- Integration with public transport APIs
- Carbon footprint calculation
- Vehicle maintenance scheduling
- Dynamic routing based on traffic

### 7. Booking Service Database (`avenue_booking_service`)
**Purpose**: Central reservation and payment management

**Core Tables**:
- `bookings` - Main reservation records
- `booking_qr_codes` - Verification system
- `qr_scan_logs` - Usage tracking
- `booking_participants` - Multi-person bookings
- `payments` - Financial transactions
- `booking_cancellations` - Refund management

**Key Features**:
- **QR Code System** with configurable scan limits
- Cross-service booking support
- Payment processor integration
- Cancellation and refund workflows

**Future Expansions**:
- Group booking management
- Installment payment plans
- Booking modifications/changes
- Insurance integration
- Loyalty points and rewards
- Corporate booking accounts
- Booking templates for repeat customers
- Advanced QR features (dynamic content, location-based validation)

### 8. Chat Service Database (`avenue_chat_service`)
**Purpose**: Communication between users

**Core Tables**:
- `conversations` - Chat sessions
- `messages` - Individual messages
- `message_read_receipts` - Read status tracking
- `quick_responses` - Provider templates

**Key Features**:
- Context-aware routing
- Message type support (text, images, files)
- Read receipt system
- Template responses for efficiency

**Future Expansions**:
- Video/voice call integration
- Message translation services
- Chatbot/AI assistant integration
- File sharing and document exchange
- Message encryption for privacy
- Conversation archiving and search
- Automated response suggestions
- Integration with booking modifications

### 9. Search Service Database (`avenue_search_service`)
**Purpose**: Unified discovery across all services

**Core Tables**:
- `search_index` - Consolidated searchable content
- `search_queries` - Analytics and improvement
- `popular_searches` - Trending content
- `search_filters` - Dynamic filtering system

**Key Features**:
- Full-text search capabilities
- Geographic search support
- Cross-service result aggregation
- Search analytics and optimization

**Future Expansions**:
- AI-powered search recommendations
- Voice search support
- Image-based search
- Personalized search results
- Search result ranking algorithms
- Autocomplete and suggestion engine
- Search performance optimization
- Semantic search capabilities

### 10. Notification Service Database (`avenue_notification_service`)
**Purpose**: Multi-channel communication system

**Core Tables**:
- `notifications` - Message queue
- `email_templates` - HTML/text templates
- `sms_templates` - SMS content
- `notification_preferences` - User settings
- `push_tokens` - Mobile device registration

**Key Features**:
- Multi-channel delivery (email, SMS, push, in-app)
- Template-based messaging
- User preference management
- Scheduled notifications

**Future Expansions**:
- WhatsApp integration
- Voice call notifications
- Rich push notifications
- A/B testing for message content
- Notification analytics and delivery tracking
- Smart send time optimization
- Notification categorization and bundling
- Integration with calendar applications

### 11. Reviews Service Database (`avenue_reviews_service`)
**Purpose**: Feedback and rating management

**Core Tables**:
- `reviews` - User feedback
- `review_images` - Photo reviews
- `review_votes` - Helpfulness ratings
- `review_aspects` - Detailed ratings
- `review_flags` - Content moderation

**Key Features**:
- Verified review system (linked to bookings)
- Multi-aspect rating support
- Community moderation features
- Provider response capabilities

**Future Expansions**:
- Video reviews
- Review sentiment analysis
- Automated spam detection
- Review incentive programs
- Comparative review features
- Review syndication to external platforms
- Anonymous review options
- Review translation services

### 12. Analytics Service Database (`avenue_analytics_service`)
**Purpose**: Business intelligence and metrics

**Core Tables**:
- `user_activities` - Behavioral tracking
- `daily_metrics` - Aggregated performance data
- `item_popularity` - Trending content
- `location_metrics` - Geographic insights
- `revenue_analytics` - Financial tracking

**Key Features**:
- Real-time activity tracking
- Geographic analytics
- Revenue attribution
- Performance metrics aggregation

**Future Expansions**:
- Predictive analytics tables
- Customer lifetime value tracking
- Cohort analysis data
- A/B testing framework
- Machine learning model outputs
- Fraud detection metrics
- Competitive analysis data
- Custom dashboard configurations

## Cross-Service Integration Patterns

### Service Communication
- **User ID propagation** across all services for unified user experience
- **Event-driven architecture** for real-time updates between services
- **API gateway pattern** for centralized access control
- **Saga pattern** for distributed transactions (bookings across multiple services)

### Data Consistency
- **Eventually consistent** model with event sourcing
- **Distributed transactions** for critical operations
- **Data replication** for read-heavy operations (search index)
- **Audit logging** across all services for compliance

## Scalability Considerations

### Database Level
- **Read replicas** for query-heavy services (search, analytics)
- **Sharding strategies** for large tables (user activities, bookings)
- **Archival policies** for historical data
- **Index optimization** for performance

### Infrastructure Level
- **Container orchestration** (Kubernetes) for service deployment
- **Message queues** (RabbitMQ/Apache Kafka) for async communication
- **Caching layers** (Redis) for frequently accessed data
- **CDN integration** for image and static content delivery

## Security and Compliance

### Data Protection
- **Encryption at rest** for sensitive data
- **API authentication** using JWT tokens
- **Role-based access control** across all services
- **GDPR compliance** with data portability and deletion

### Monitoring and Observability
- **Distributed tracing** across service calls
- **Centralized logging** for debugging and audit
- **Health checks** and alerting systems
- **Performance monitoring** and optimization

## Future Platform Expansions

### New Service Opportunities
1. **Payment Service** - Separate financial processing with multiple gateways
2. **Content Management Service** - Blog, guides, and editorial content
3. **Social Service** - User following, content sharing, and community features
4. **Loyalty Service** - Points, rewards, and membership programs
5. **Integration Service** - Third-party API management and external data sync
6. **AI/ML Service** - Recommendations, personalization, and intelligent matching
7. **Inventory Service** - Real-time availability management across all bookable items
8. **Pricing Service** - Dynamic pricing algorithms and revenue optimization

### Technology Evolution
- **GraphQL federation** for unified API layer
- **Blockchain integration** for transparent reviews and bookings
- **IoT integration** for real-time attraction data
- **AR/VR support** for immersive previews
- **Voice assistant integration** for hands-free booking
- **Progressive Web App** features for mobile optimization

This architecture provides a solid foundation for the Avenue platform while maintaining flexibility for future growth and technological advancement.