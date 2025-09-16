const jwt = require('jsonwebtoken');
const secret_key = "roleBased";

function authJWT(req,res,next){
    const authHeader = req.headers.authorization;

    if(!authHeader){
        return res.status(401).json({msg:"Token not found"});
    }
    const token  = authHeader.split(" ")[1];

    jwt.verify(token,secret_key,(err,user)=>{
        if(err) return res.json({msg:"invalid token"})
        req.user = user;
        next();
    })
}

function authorizationRoles(...allowRoles){
    return (req,res,next)=>{
        if(!req.user || !allowRoles.includes(req.user.role)){
            return res.status(403).json({msg:"Access denied"})
        }
        next();
    }
}

module.exports = {authJWT,authorizationRoles};