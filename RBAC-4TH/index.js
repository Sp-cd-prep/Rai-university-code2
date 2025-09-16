const express = require('express');
const app = express();
const authRoutes = require("./routes/authRoutes");
const protectedRoutes = require("./routes/protectedRoutes")


app.use(express.json());

app.use('/api/auth',authRoutes);
app.use('/api',protectedRoutes);

app.listen(3100,()=>{
    console.log("server is running in 3100")
})