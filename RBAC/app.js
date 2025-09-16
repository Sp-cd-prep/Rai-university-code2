const express = require('express');
const app = express();
const protectedRoutes = require("./routes/protectedRoutes");
const authRoutes = require("./routes/authRoutes")


app.use(express.json());

app.use('/api/auth',authRoutes);
app.use('/api',protectedRoutes);

app.listen(3000,()=>{
    console.log("Server is running in 3000");
})