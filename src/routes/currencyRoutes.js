const express = require('express');
const router = express.Router();
const currencyController = require('../controllers/currencyController');

// @route   GET /api/currencies
// @desc    Получить все доступные валюты
router.get('/currencies', currencyController.getAllCurrencies);

// @route   GET /api/currencies/:code
// @desc    Получить конкретную валюту по коду
router.get('/currencies/:code', currencyController.getCurrency);

// @route   GET /api/convert
// @desc    Конвертировать валюту (через query parameters)
// @access  Public
// @example /api/convert?from=USD&to=EUR&amount=100
router.get('/convert', currencyController.convert);

// @route   POST /api/convert
// @desc    Конвертировать валюту (через body)
// @access  Public
router.post('/convert', currencyController.convertPost);

// @route   PUT /api/currencies/:code
// @desc    Обновить курс валюты
router.put('/currencies/:code', currencyController.updateCurrencyRate);

module.exports = router;