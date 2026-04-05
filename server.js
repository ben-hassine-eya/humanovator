const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// This line makes sure all your HTML/CSS files are visible to the network
app.use(express.static(__dirname));

io.on('connection', (socket) => {
    console.log('A user connected to the Smart192 Network');

    // Listen for the Commander deploying an ambulance
    socket.on('new_emergency', (data) => {
        console.log('New Emergency Logged:', data.address);
        io.emit('dispatch_to_driver', data); // Sends to Driver
        io.emit('notify_hospital', data);    // Sends to Hospital
    });

    // Listen for the Driver arriving at the patient
    socket.on('driver_reached_scene', (data) => {
        io.emit('clear_commander_card', data); // Removes card from Commander
        io.emit('update_hospital_inbound', data); // Updates Hospital ETA
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`
    🚀 Smart192 Backend is Running!
    -------------------------------------------
    Commander: http://localhost:${PORT}/commander.html
    Hospital:  http://localhost:${PORT}/hospital.html
    Driver:    http://localhost:${PORT}/driver.html
    -------------------------------------------
    `);
});