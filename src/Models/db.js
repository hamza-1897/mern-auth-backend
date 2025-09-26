const mongoose = require('mongoose');
const BDURL= process.env.DBURL;

mongoose.connect(BDURL).then(()=>{
    console.log("Mongo Connected")
}).catch((er)=>{
    console.log("Mongo Connection eror",er)
})