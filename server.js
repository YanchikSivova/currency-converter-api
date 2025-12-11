const app = require('./src/app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`=== Currency Converter API ===`);
    console.log(`Server is running on port ${PORT}`);
    console.log(`Web Interface: http://localhost:${PORT}`);
    console.log(`API Base URL: http://localhost:${PORT}/api`);
    console.log(`=============================`);
});