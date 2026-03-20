
const express = require("express"); //express import 
const app = express()
//middle ware 
app.use(express.json())

PORT =5000;
app.listen(PORT,()=>{
    console.log("server is running on port ",PORT)
})