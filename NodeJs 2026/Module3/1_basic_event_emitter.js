const EventEmitter = require('events');

// Create an instance of EventEmitter
const eventEmitter = new EventEmitter();

// Define an event listener
eventEmitter.on("event1", ()=>{
    console.log("logic to handle the event")
});

// Emit the event
eventEmitter.emit("event1");

