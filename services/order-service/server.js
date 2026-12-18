const express = require('express');
const app = express();
const port = 5003;

// sample data
const orders = [
    {
        id: 1,
        userId: 2,
        productId: 1,
        status: 'Delivered',
        quantity: 1,
        total: 80.7
    },

    {
        id: 2,
        userId: 3,
        productId: 2,
        status: 'processing',
        quantity: 2,
        total: 161.4
    },

    {
        id: 3,
        userId: 4,
        productId: 3,
        status: 'pending',
        quantity: 1,
        total: 80.7
    }
];

// endpoint
app.get('/orders', (req, res) => {
    console.log('Order Service: Returning', orders.length, 'orders');

    res.json({
        service: 'Orders Service',
        status: 'success',
        data: orders,
        time: new Date().toISOString()
    });
});

// Health Check: Get/ping
app.get('/ping', (req, res) => {
    res.json({
        status: 'Online',
        service: 'Orders Service'
    });
});

// Start the server
app.listen(port, () => {
    console.log('='.repeat(40));
    console.log('ORDERS SERVICE: Running on port');
    console.log('='.repeat(40));
    console.log(`port: ${port}`);
    console.log(`GET /orders - Returns ${orders.length} orders`);
    console.log('GET /ping - Health Check');
    console.log('='.repeat(40));
});