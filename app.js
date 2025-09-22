const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
require('dotenv').config();

const userRoutes = require('./Routes/userRoutes.js')

const app = express();

const corsOptions = {
  origin: 'http://localhost:4200'
};

// Enable CORS with the specified options
app.use(cors(corsOptions));app.use(express.json());
app.use('/user', userRoutes)


const PORT = process.env.PORT || 3000;

app.get('/', (req,res) => {
    res.json({message: "Success"});
})

app.listen(PORT, (error) => {
    if (!error)
        console.log("🚀 Server successfully running at",PORT);

    else
        console.log("Error occures!!!", error);
});

mongoose.connect('mongodb://localhost:27017/E-commerce')
.then(() => { 
    console.log("✅ Connected to the database!");
    
}).catch((error) => {
    console.error("❌ Connection failed:",error.message)

    
})