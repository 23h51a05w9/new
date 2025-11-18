// Import modules
const http = require('http');
const os = require('os');
const path = require('path');
const EventEmitter = require('events');

// Create event emitter
const event = new EventEmitter();

// Simple event
event.on("hello", () => {
    console.log("Hello event triggered!");
});

// Trigger event once
event.emit("hello");

// Create a very simple server
const server = http.createServer((req, res) => {
    console.log("Someone visited the server!");

    res.write("Welcome to my simple Node server!");
    res.end();

    // Using os, path just console
    console.log("Platform:", os.platform());
    console.log("File Name:", path.basename(__filename));
});

// Start the server
server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
