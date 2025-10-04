const EventEmitter = require("events");
const emitter = new EventEmitter();

emitter.on("call", ({name, age}) =>{
    console.log("call me", name, age);
})
emitter.emit("call", {
    name: "murad",
    age: 22
});