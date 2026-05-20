const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {

  try {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        message: "No Token"
      });
    }

    const token = authHeader.replace("Bearer ", "");

    console.log(token);

    const decoded = jwt.verify(
      token.trim(),
      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();

  } catch (error) {

    console.log(error);

    return res.status(401).json({
      message: "Token Failed"
    });
  }

};

module.exports = protect;