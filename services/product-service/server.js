const express = require('express');
const app = express();
const port = 5002;

// sample data
const product = [
    {
        id: 1,
        name: 'Lyndel Carpio',
        category:'Beverage',
        price: 80.7,
        inStock: true
    },

    {
        id: 2,
        name: 'Denzel Senobio',
        category:'Beverage',
        price: 80.7,
        inStock: true
    },

    {
        id: 3,
        name: 'Barth Mengote',
        category:'Beverage',
        price: 80.7,
        inStock: true
    }
];

// endpoint
app.get('/products', (req, res) => {
    console.log('Product Service: Returning', product.length, 'products');

    res.json({
        service: 'Products Service',
        status: 'success',
        data: product,
        time: new Date().toISOString()
    });
});

// Health Check: Get/ping
app.get('/ping', (req, res) => {
    res.json({
        status: 'Online',
        service: 'Products Service'
    });
});

// Start the server
app.listen(port, () => {
    console.log('='.repeat(40));
    console.log('PRODUCTS SERVICE: Running on port');
    console.log('='.repeat(40));
    console.log(`port: ${port}`);
    console.log(`GET /products - Returns ${product.length} products`);
    console.log('GET /ping - Health Check');
    console.log('='.repeat(40));
});