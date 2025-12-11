const currencyData = require('../data/currencies');

// Получить все доступные валюты
const getAllCurrencies = (req, res) => {
    try {
        const currencies = currencyData.getAllCurrencies();
        res.json({
            success: true,
            count: currencies.length,
            data: currencies,
            timestamp: new Date().toISOString()
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Internal server error"
        });
    }
};

// Получить конкретную валюту по коду
const getCurrency = (req, res) => {
    try {
        const { code } = req.params;
        const rate = currencyData.getCurrencyRate(code);
        
        if (!rate) {
            return res.status(404).json({
                success: false,
                error: `Currency with code '${code}' not found`
            });
        }
        
        res.json({
            success: true,
            data: {
                code: code.toUpperCase(),
                name: currencyData.getCurrencyName(code),
                rate: rate,
                timestamp: new Date().toISOString()
            }
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Internal server error"
        });
    }
};

// Конвертировать валюту
const convert = (req, res) => {
    try {
        // Получаем параметры из query string
        const { from, to, amount = 1 } = req.query;
        
        // Валидация входных данных
        if (!from || !to) {
            return res.status(400).json({
                success: false,
                error: "Parameters 'from' and 'to' are required"
            });
        }
        
        const amountNum = parseFloat(amount);
        if (isNaN(amountNum) || amountNum <= 0) {
            return res.status(400).json({
                success: false,
                error: "Parameter 'amount' must be a positive number"
            });
        }
        
        // Выполняем конвертацию
        const result = currencyData.convertCurrency(from, to, amountNum);
        
        if (!result) {
            return res.status(400).json({
                success: false,
                error: "Invalid currency code(s)"
            });
        }
        
        res.json({
            success: true,
            data: result
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Internal server error"
        });
    }
};

// Конвертировать валюту через POST запрос
const convertPost = (req, res) => {
    try {
        // Получаем данные из тела запроса
        const { from, to, amount = 1 } = req.body;
        
        // Валидация входных данных
        if (!from || !to) {
            return res.status(400).json({
                success: false,
                error: "Parameters 'from' and 'to' are required"
            });
        }
        
        const amountNum = parseFloat(amount);
        if (isNaN(amountNum) || amountNum <= 0) {
            return res.status(400).json({
                success: false,
                error: "Parameter 'amount' must be a positive number"
            });
        }
        
        // Выполняем конвертацию
        const result = currencyData.convertCurrency(from, to, amountNum);
        
        if (!result) {
            return res.status(400).json({
                success: false,
                error: "Invalid currency code(s)"
            });
        }
        
        res.json({
            success: true,
            data: result
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Internal server error"
        });
    }
};

// Обновить курс валюты (имитация)
const updateCurrencyRate = (req, res) => {
    try {
        const { code } = req.params;
        const { rate } = req.body;
        
        if (!currencyData.getCurrencyRate(code)) {
            return res.status(404).json({
                success: false,
                error: `Currency with code '${code}' not found`
            });
        }
        
        if (!rate || isNaN(parseFloat(rate)) || parseFloat(rate) <= 0) {
            return res.status(400).json({
                success: false,
                error: "Valid 'rate' parameter is required"
            });
        }
        
        // В реальном приложении здесь была бы запись в базу данных
        res.json({
            success: true,
            message: `Rate for ${code} would be updated to ${rate}`,
            data: {
                code: code.toUpperCase(),
                oldRate: currencyData.getCurrencyRate(code),
                newRate: parseFloat(rate),
                timestamp: new Date().toISOString()
            }
        });
        
    } catch (error) {
        res.status(500).json({
            success: false,
            error: "Internal server error"
        });
    }
};

module.exports = {
    getAllCurrencies,
    getCurrency,
    convert,
    convertPost,
    updateCurrencyRate
};