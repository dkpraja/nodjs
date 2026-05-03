const EventEmitter = require("events");

// Create an instance of EventEmitter
const eventEmitter = new EventEmitter();

// Define an event listener
eventEmitter.once("event1", (data) => {
    console.log("logic to handle event1: ", data);
});

// Emit the event
eventEmitter.emit("event1","some data1"); // Executes callback
// Emit the event
eventEmitter.emit("event1","some data2"); // Ignored
// Emit the event
eventEmitter.emit("event1","some data3"); // Ignored
