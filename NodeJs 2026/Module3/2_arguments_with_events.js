const EventEmitter = require("events");

// Create an instance of EventEmitter
const eventEmitter = new EventEmitter();

// Define an event listener
eventEmitter.on("event1", (data) => {
    console.log("logic to handle the event", data);
});

// Emit the event
eventEmitter.emit("event1","Some info related to event1");
