const jwt = require('jsonwebtoken')
const secret_key="acharya"

const authJWT=(req,res,next)=>{
    const authHeader = req.headers.authorization ;

    if(!authHeader){
        return res.status(401).json({msg:"Token missing"});
    }

    const token  = authHeader.split(" ")[1];

    jwt.verify(token,secret_key,(err,user)=>{
        if(err){
            res.status(403).json({msg:'invalid token'})
        }
        req.user = user;
        next();
    })
}

function authorizeRole(...allowRoles){
    return (req,res,next)=>{
        if(!req.user || !allowRoles.includes(req.user.role)){
            return res.status(403).json({msg:"Access Denied"})
        }
        next();
    }
}
module.exports = {authJWT,authorizeRole};

