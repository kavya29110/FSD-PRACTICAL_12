const express = require('express');
const path = require('path');

const app = express();
const port = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// View engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
    res.render('calculator', { 
        result: null, 
        error: null,
        number1: '',
        number2: '',
        operation: 'add'
    });
});

app.post('/calculate', (req, res) => {
    const { number1, number2, operation } = req.body;
    let result = null;
    let error = null;

    // Input validation
    if (!number1 || !number2) {
        error = 'Please enter both numbers!';
    } else if (isNaN(number1) || isNaN(number2)) {
        error = 'Please enter valid numbers only!';
    } else {
        const num1 = parseFloat(number1);
        const num2 = parseFloat(number2);

        switch (operation) {
            case 'add':
                result = num1 + num2;
                break;
            case 'subtract':
                result = num1 - num2;
                break;
            case 'multiply':
                result = num1 * num2;
                break;
            case 'divide':
                if (num2 === 0) {
                    error = 'Oops! We cannot divide by zero!';
                } else {
                    result = num1 / num2;
                }
                break;
            default:
                error = 'Invalid operation!';
        }
    }

    res.render('calculator', { 
        result: result !== null ? result.toFixed(2) : null,
        error,
        number1,
        number2,
        operation
    });
});

// Start server
app.listen(port, () => {
    console.log(`Calculator app running at http://localhost:${port}`);
});