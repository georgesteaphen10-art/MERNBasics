// server file
const express = require('express');
const app = new express();
app.use(express.json());
const port = 3000;
require('./connection')
const productData = require('./model/productData')
// API to read the data
app.get('/products',async(req,res)=>{
    const data =await productData.find();
    res.send(data);
})
//API for creating a new document
app.post('/newproduct',async(req,res)=>{
    var item =req.body;
    const data = new productData(item);
    const saveitem = data.save();
    res.send("post successful")
    })
// server in listening mode
app.listen(port,()=>{
    console.log("server is listening at port 3000")
})