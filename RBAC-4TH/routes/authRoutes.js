const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const { findUser } = require('../users/user');
const secret_key="acharya"

router.post('/login',(req,res)=>{
    const {username,password} = req.body;


    const user = findUser(username,password)
    if(!user){
        res.status(401).json({msg:"Invalid credentials"})
    }

    const payload = {
        id:user.id,
        username:user.username,
        password:user.password,
        role:user.role
    }

    const token = jwt.sign(payload,secret_key,{expiresIn:"1h"})

    res.json({token});

})

module.exports = router