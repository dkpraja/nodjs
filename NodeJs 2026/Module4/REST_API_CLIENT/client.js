const axios = require('axios');


async function makeAPICall(){
 const response = await axios.post('http://localhost:5000/add',{
    "num2":60,
    "num1":50
 });
 console.log("response:",response.data)
}
makeAPICall()