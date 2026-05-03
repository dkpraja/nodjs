const fs = require('fs').promises;

// Synchronous
try {
    fs.readFile('example.txt', 'utf8')
    .then((content)=>{
        console.log(content)
    })
} catch (err) {
    console.error(err);
}

