// Import the configured app
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Avenue server running on port ${PORT}`);
});