const express = require('express');
const app = express();
const port = 5001;

// sample data
const users = [
    {
        id: 1,
        name: 'Lyndel Carpio',
        email: 'lyndelcarpio@gmail.com',
        role: 'admin'
    },
    {
        id: 2,
        name: 'Denzel Senobio',
        email: 'lyndelcarpio@gmail.com',
        role: 'frontdesk'
    },
    {
        id: 3,
        name: 'Barth Mengote',
        email: 'lyndelcarpio@gmail.com',
        role: 'housekeeper'
    }
];

// endpoint
app.get('/users', (req, res) => {
    console.log('User Service: Returning', users.length, 'users');

    res.json({
        service: 'User Service',
        status: 'success',
        data: users,
        time: new Date().toISOString()
    });
});

// Health Check: Get/ping
app.get('/ping', (req, res) => {
    res.json({
        status: 'Online',
        service: 'User Service'
    });
});

// Start the server
app.listen(port, () => {
    console.log('='.repeat(40));
    console.log('USER SERVICE: Running on port');
    console.log('='.repeat(40));
    console.log(`port: ${port}`);
    console.log(`GET /users - Returns ${users.length} users`);
    console.log('GET /ping - Health Check');
    console.log('='.repeat(40));
});