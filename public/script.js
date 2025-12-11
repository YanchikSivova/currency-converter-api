// Основные функции для работы с API

// Базовый URL API
const API_BASE_URL = '/api';

// Тестирование получения всех валют
async function testGetCurrencies() {
    try {
        const response = await fetch(`${API_BASE_URL}/currencies`);
        const data = await response.json();
        displayResponse(data);
    } catch (error) {
        displayResponse({ error: error.message });
    }
}

// Тестирование получения конкретной валюты
async function testGetCurrency(code) {
    try {
        const response = await fetch(`${API_BASE_URL}/currencies/${code}`);
        const data = await response.json();
        displayResponse(data);
    } catch (error) {
        displayResponse({ error: error.message });
    }
}

// Тестирование конвертации через GET
async function testConvert() {
    try {
        const response = await fetch(`${API_BASE_URL}/convert?from=USD&to=EUR&amount=100`);
        const data = await response.json();
        displayResponse(data);
    } catch (error) {
        displayResponse({ error: error.message });
    }
}

// Отображение ответа API
function displayResponse(data) {
    const apiResponse = document.getElementById('apiResponse');
    apiResponse.textContent = JSON.stringify(data, null, 2);
    apiResponse.style.color = 'white';
}

// Функционал конвертера на странице
document.addEventListener('DOMContentLoaded', function() {
    const amountInput = document.getElementById('amount');
    const fromSelect = document.getElementById('from');
    const toSelect = document.getElementById('to');
    const swapBtn = document.getElementById('swap');
    const convertBtn = document.getElementById('convertBtn');
    const resultDiv = document.getElementById('result');
    
    // Кнопка обмена валют
    swapBtn.addEventListener('click', function() {
        const fromValue = fromSelect.value;
        const toValue = toSelect.value;
        
        fromSelect.value = toValue;
        toSelect.value = fromValue;
    });
    
    // Кнопка конвертации
    convertBtn.addEventListener('click', async function() {
        const amount = amountInput.value;
        const from = fromSelect.value;
        const to = toSelect.value;
        
        if (!amount || amount <= 0) {
            alert('Please enter a valid amount');
            return;
        }
        
        try {
            const response = await fetch(`${API_BASE_URL}/convert?from=${from}&to=${to}&amount=${amount}`);
            const data = await response.json();
            
            if (data.success) {
                const conversion = data.data;
                resultDiv.innerHTML = `
                    <h3><i class="fas fa-check-circle"></i> Conversion Result</h3>
                    <p>${conversion.amount} ${conversion.from} = <strong>${conversion.convertedAmount} ${conversion.to}</strong></p>
                    <p>Exchange Rate: 1 ${conversion.from} = ${conversion.rate} ${conversion.to}</p>
                    <p class="timestamp">As of ${new Date(conversion.timestamp).toLocaleString()}</p>
                `;
                resultDiv.classList.add('show');
            } else {
                resultDiv.innerHTML = `
                    <h3><i class="fas fa-exclamation-triangle"></i> Error</h3>
                    <p>${data.error}</p>
                `;
                resultDiv.classList.add('show');
            }
        } catch (error) {
            resultDiv.innerHTML = `
                <h3><i class="fas fa-exclamation-triangle"></i> Error</h3>
                <p>${error.message}</p>
            `;
            resultDiv.classList.add('show');
        }
    });
});