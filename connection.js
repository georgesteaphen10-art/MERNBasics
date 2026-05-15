const mangoose = require('mongoose');
mangoose.connect('mongodb+srv://George-user-11:georgeuser11@cluster0.1lx8egd.mongodb.net/productDB?appName=Cluster0').
then(
    (res)=>{console.log("connection successful")},
)
.catch(
    (err)=>{console.log("connection failed")}
)
