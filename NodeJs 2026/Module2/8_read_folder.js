const fs  = require('fs')
fs.readdir('./newDir', (err, files) => {
    console.log("Directory contents:", files);
});
