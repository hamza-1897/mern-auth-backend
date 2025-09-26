let express = require('express');
let app = express();
require('dotenv').config();
let PORT= process.env.PORT;
require('./src/Models/db')
const cors= require('cors');
const bodyParse = require('body-parser');
const {authRoutes} = require('./src/Routes/authRouter')

app.use(bodyParse.json());
app.use(cors());



app.use("/mernAuth",authRoutes)

app.listen(PORT,()=>{
    console.log("app is listing");
})