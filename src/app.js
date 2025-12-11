const express = require('express');
const path = require('path');
const requestLogger = require('./middleware/requestLogger');
const currencyRoutes = require('./routes/currencyRoutes');

const app = express();

// Middleware для парсинга JSON
app.use(express.json());

// Middleware для парсинга URL-encoded данных
app.use(express.urlencoded({ extended: true }));

// Кастомный middleware для логирования
app.use(requestLogger);

// Раздача статических файлов из папки 'public'
app.use(express.static(path.join(__dirname, '../public')));

// Маршруты API
app.use('/api', currencyRoutes);

// Простой HTML интерфейс для тестирования
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public', 'index.html'));
});

// Обработка 404 ошибок
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        error: "Route not found"
    });
});

// Обработка ошибок
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        error: "Internal server error"
    });
});

module.exports = app;