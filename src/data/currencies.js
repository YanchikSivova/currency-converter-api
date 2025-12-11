// Имитация базы данных с курсами валют (базовая валюта - USD)
const currencies = {
    "USD": 1.0,     // Доллар США (базовая валюта)
    "EUR": 0.92,    // Евро
    "GBP": 0.79,    // Фунт стерлингов
    "JPY": 149.50,  // Японская йена
    "RUB": 92.50,   // Российский рубль
    "CNY": 7.28,    // Китайский юань
    "CAD": 1.36,    // Канадский доллар
    "AUD": 1.54,    // Австралийский доллар
    "CHF": 0.88,    // Швейцарский франк
    "INR": 83.12    // Индийская рупия
};

// Получить список всех валют
const getAllCurrencies = () => {
    return Object.keys(currencies).map(code => ({
        code,
        name: getCurrencyName(code),
        rate: currencies[code]
    }));
};

// Получить курс валюты
const getCurrencyRate = (code) => {
    return currencies[code.toUpperCase()];
};

// Получить название валюты
const getCurrencyName = (code) => {
    const names = {
        "USD": "US Dollar",
        "EUR": "Euro",
        "GBP": "British Pound",
        "JPY": "Japanese Yen",
        "RUB": "Russian Ruble",
        "CNY": "Chinese Yuan",
        "CAD": "Canadian Dollar",
        "AUD": "Australian Dollar",
        "CHF": "Swiss Franc",
        "INR": "Indian Rupee"
    };
    return names[code.toUpperCase()] || "Unknown Currency";
};

// Конвертировать сумму между валютами
const convertCurrency = (from, to, amount) => {
    const fromRate = getCurrencyRate(from);
    const toRate = getCurrencyRate(to);
    
    if (!fromRate || !toRate) {
        return null;
    }
    
    // Конвертация через USD (базовую валюту)
    const amountInUSD = amount / fromRate;
    const convertedAmount = amountInUSD * toRate;
    
    return {
        from,
        to,
        amount: parseFloat(amount),
        convertedAmount: parseFloat(convertedAmount.toFixed(2)),
        rate: parseFloat((toRate / fromRate).toFixed(6)),
        timestamp: new Date().toISOString()
    };
};

module.exports = {
    getAllCurrencies,
    getCurrencyRate,
    convertCurrency,
    getCurrencyName
};