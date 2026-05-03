const fs = require("fs");

// Synchronous
try {
  fs.appendFileSync("output.txt", "\nvikram.", "utf8");
  console.log("Appended text (Sync)");
} catch (err) {
  console.error(err);
}