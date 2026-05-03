const eventEmitter = require("./emitter")

eventEmitter.on("event1", () => {
    console.log("Handle event1 from handler2");
});




