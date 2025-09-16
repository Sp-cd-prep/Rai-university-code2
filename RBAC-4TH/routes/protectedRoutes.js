const express = require('express');
const { authJWT, authorizeRole } = require('../middleware/auth');
const routes = express.Router();
const ROLES = require("../config/roles")

routes.get('/admin',authJWT,authorizeRole(ROLES.ADMIN),(req,res)=>{
    res.json({msg:`Hello Admin ${req.user.username}`})
})

routes.get('/user',authJWT,authorizeRole(ROLES.USER),(req,res)=>{
    res.json({msg:`Hello User ${req.user.username}`})
})

routes.get('/public',(req,res)=>{
    res.json({msg:"Hello public"});
})

module.exports = routes;