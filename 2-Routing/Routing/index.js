const express = require('express');
const app = express();
const port=3000;

app.get('/',(req,res) => {
    res.send('Home Page');
});

app.get('/product', (req,res) => {
    res.send('Product Page');
});
app.get('/about', (req,res) => {
    res.send('About Page');
});
app.get('/contact', (req,res) => {
    res.send('Condact Page');
});
app.listen(port,() => {
    console.log(`App listening on port: ${port}`);
});