const fs = require("fs");

// Synchronous
// try {
//     fs.writeFileSync('output.txt', 'xYZ', 'utf8');
//     console.log("File written successfully (Sync)");
// } catch (err) {
//     console.error(err);
// }

// Asynchronous
fs.writeFile('output.txt', 'Testing...', 'utf8', (err) => {
    if (err) {
        console.error(err);
        return;
    }
    console.log("File written successfully (Async)");
});
console.log("apple")
console.log("apple2")