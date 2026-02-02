const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try{
    //1. Get TOken from header
    const authHeader = req.headers.authorization;

    if(!authHeader || !authHeader.startsWith("Bearer ")){
      return res.status(401).json({message: "No token provided"});
    }

    const token = authHeader.split(" ")[1];

    //2. Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    //3. ATTACH USER ID TO REQ.
    req.userId = decoded.userId;

    //4. Move to next function
    next();
  }catch(error){
    return res.status(401).json({message: "Invalid token"});
  }
};

module.exports = authMiddleware;