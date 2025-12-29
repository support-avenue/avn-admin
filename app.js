// Main Avenue Application Entry Point
const express = require('express');
const { engine } = require('express-handlebars');
const path = require('path');
const bodyParser = require('body-parser');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT;

// Set up Handlebars with custom helpers
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: 'main',
    layoutsDir: path.join(__dirname, 'views/layouts'),
    partialsDir: path.join(__dirname, 'views/partials'),
    helpers: {
        eq: function(a, b) {
            return a === b;
        },
        ne: function(a, b) {
            return a !== b;
        },
        gt: function(a, b) {
            return a > b;
        },
        gte: function(a, b) {
            return a >= b;
        },
        lt: function(a, b) {
            return a < b;
        },
        lte: function(a, b) {
            return a <= b;
        },
        or: function() {
            return Array.prototype.slice.call(arguments, 0, -1).some(Boolean);
        },
        and: function() {
            return Array.prototype.slice.call(arguments, 0, -1).every(Boolean);
        },
        formatDate: function(date) {
            if (!date) return '';
            return new Date(date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long', 
                day: 'numeric'
            });
        },
        formatEventDateTime: function(startDate, endDate) {
            if (!startDate) return '';
            const start = new Date(startDate);
            const end = endDate ? new Date(endDate) : null;
            
            const dateStr = start.toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            const startTime = start.toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            });
            
            if (end && start.toDateString() !== end.toDateString()) {
                const endTime = end.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
                return `${dateStr} at ${startTime} - ${end.toLocaleDateString('en-US', {
                    month: 'short',
                    day: 'numeric'
                })} at ${endTime}`;
            } else if (end) {
                const endTime = end.toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                });
                return `${dateStr}, ${startTime} - ${endTime}`;
            }
            
            return `${dateStr} at ${startTime}`;
        },
        formatTime: function(datetime) {
            if (!datetime) return '';
            return new Date(datetime).toLocaleTimeString('en-US', {
                hour: '2-digit',
                minute: '2-digit'
            });
        },
        formatDuration: function(minutes) {
            if (!minutes) return '';
            const hours = Math.floor(minutes / 60);
            const mins = minutes % 60;
            if (hours > 0) {
                return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
            }
            return `${mins}m`;
        },
        formatPrice: function(price) {
            if (price == null) return '0.00';
            return parseFloat(price).toFixed(2);
        },
        formatNumber: function(num) {
            if (num == null) return '0';
            return parseInt(num).toLocaleString();
        },
        timeAgo: function(date) {
            if (!date) return '';
            const now = new Date();
            const past = new Date(date);
            const diffMs = now - past;
            const diffMins = Math.floor(diffMs / 60000);
            const diffHours = Math.floor(diffMins / 60);
            const diffDays = Math.floor(diffHours / 24);
            const diffWeeks = Math.floor(diffDays / 7);
            const diffMonths = Math.floor(diffDays / 30);
            
            if (diffMonths > 0) return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
            if (diffWeeks > 0) return `${diffWeeks} week${diffWeeks > 1 ? 's' : ''} ago`;
            if (diffDays > 0) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
            if (diffHours > 0) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
            if (diffMins > 0) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
            return 'Just now';
        },
        capitalize: function(str) {
            if (!str) return '';
            return str.charAt(0).toUpperCase() + str.slice(1);
        },
        truncate: function(str, length) {
            if (!str) return '';
            if (str.length <= length) return str;
            return str.substring(0, length) + '...';
        },
        join: function(array, separator) {
            if (!array) return '';
            return Array.isArray(array) ? array.join(separator || ', ') : '';
        },
        times: function(n, block) {
            let result = '';
            for (let i = 0; i < n; i++) {
                result += block.fn({ index: i });
            }
            return result;
        },
        add: function(a, b) {
            return parseInt(a) + parseInt(b);
        },
        subtract: function(a, b) {
            return parseInt(a) - parseInt(b);
        },
        min: function(a, b) {
            return Math.min(parseInt(a), parseInt(b));
        },
        max: function(a, b) {
            return Math.max(parseInt(a), parseInt(b));
        },
        percentage: function(value, total) {
            if (!total || total === 0) return 0;
            return Math.round((value / total) * 100);
        },
        isBefore: function(date1, date2) {
            if (!date1 || !date2) return false;
            return new Date(date1) < new Date(date2);
        },
        isAfter: function(date1, date2) {
            if (!date1 || !date2) return false;
            return new Date(date1) > new Date(date2);
        },
        array: function() {
            return Array.prototype.slice.call(arguments, 0, -1);
        },
        reverse: function(array) {
            if (!Array.isArray(array)) return [];
            return array.slice().reverse();
        },
        lookup: function(obj, key) {
            if (!obj || !key) return null;
            return obj[key];
        },
        concat: function(str1, str2) {
            return (str1 || '') + (str2 || '');
        },
        groupBy: function(array, key) {
            if (!Array.isArray(array)) return {};
            return array.reduce((groups, item) => {
                const group = item[key] || 'other';
                if (!groups[group]) {
                    groups[group] = [];
                }
                groups[group].push(item);
                return groups;
            }, {});
        },
        each: function(context, options) {
            if (!context) return options.inverse(this);
            let ret = '';
            for (let key in context) {
                ret += options.fn({ key: key, value: context[key] });
            }
            return ret;
        },
        // ADD THE MISSING CONTAINS HELPER HERE
        contains: function(array, value) {
            if (!Array.isArray(array)) return false;
            return array.includes(value);
        },
        // Helper to determine active navigation state
        isActiveNav: function(currentPath, navPage) {
            switch(navPage) {
                case 'activities':
                    return currentPath.startsWith('/activities');
                case 'events':
                    return currentPath.startsWith('/events');
                case 'attractions':
                    return currentPath.startsWith('/attractions');
                case 'profile':
                    return currentPath.startsWith('/profile') && !currentPath.includes('/user-management');
                case 'user-management':
                    return currentPath.includes('/user-management');
                default:
                    return false;
            }
        },
        // Helper to serialize data as JSON
        json: function(context) {
            return JSON.stringify(context);
        }
    }
}));

app.set('view engine', 'hbs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to make current path available in templates
app.use((req, res, next) => {
    res.locals.path = req.path;
    next();
});

// Import routes
const indexRouter = require('./routes/index');
const eventsRouter = require('./routes/events');
const activitiesRouter = require('./routes/activities');
const attractionsRouter = require('./routes/attractions');
const profileRouter = require('./routes/profile');

// Use routes
app.use('/', indexRouter);
app.use('/events', eventsRouter);
app.use('/activities', activitiesRouter);
app.use('/attractions', attractionsRouter);
app.use('/profile', profileRouter);

// Auth route
app.get('/auth', (req, res) => {
    res.render('auth', { 
        title: 'Sign In - Avenue',
        layout: false // Use no layout for full-page auth
    });
});

// Root-level signup and forgot-password redirects
app.get('/signup', (req, res) => {
    res.redirect('/profile/signup');
});

app.get('/forgot-password', (req, res) => {
    res.redirect('/profile/forgot-password');
});

app.get('/login', (req, res) => {
    res.redirect('/profile');
});

app.listen(PORT, () => {
    console.log(`Avenue server running on port ${PORT}`);
});

module.exports = app;