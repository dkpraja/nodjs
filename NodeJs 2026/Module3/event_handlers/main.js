const eventEmitter = require("./emitter")
require("./handler1.js")
require("./handler2.js")
eventEmitter.emit("event1")

