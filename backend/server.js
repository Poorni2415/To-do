require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const port = 4000;  
const Recpath = require('./routes/path');

app.use(express.json());
app.use((req,res,next)=>{console.log(req.method,req.path);
    next();
})
//app.get("/",(req,res)=>{res.json({mssg :"Hello from Poornima"});})//
app.use('/api/path',Recpath);

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    app.listen(port, () => {
    console.log('Connected to DB and listening to port',process.env.PORT);
    });
}
).catch((error)=>{
    console.log(error);
});

