const express = require('express');
const app = express();
const port = 3000;
const bodyparser = require('body-parser');

app.use(function(req,res,next){
    console.log("middleware worked");
    next();
})

app.get('/', (req,res)=>{
    res.send('index page');
});

app.get("/students", function(req,res){
    console.log(req.body);
    res.send("students");
});

app.listen(port,() =>{
    console.log(`App listening to the port: ${port}`);
});