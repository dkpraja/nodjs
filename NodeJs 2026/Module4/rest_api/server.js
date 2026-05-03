const express = require("express");
const app = express();

app.use(express.json());

app.get("/add", (req, res) => {
    const {num1,num2} = req.query
    const result = parseInt(num1) + parseInt(num2);
    res.status(200).send(String(result));
});

app.post("/add", (req, res) => {
    const {num1,num2} = req.body
    const result = parseInt(num1) + parseInt(num2);
    res.status(200).send(String(result));
});

app.listen(5000, function(){
    console.log("server started to listen")
});















