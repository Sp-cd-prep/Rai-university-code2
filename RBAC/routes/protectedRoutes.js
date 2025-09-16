const express = require('express');
const { authJWT, authorizationRoles } = require('../middleware/auth');
const router = express.Router();
const ROLES = require("../config/roles");

router.get('/admin',authJWT,authorizationRoles(ROLES.ADMIN),(req,res)=>{
    res.json({msg:`Hello Admin ${req.user.username}`})
})

router.get('/user',authJWT,authorizationRoles(ROLES.USER),(req,res)=>{
    res.json({msg:`Hello User ${req.user.username}`})
})

router.get('/public',(req,res)=>{
    res.json({msg:"Hello Public"})
})

module.exports = router;