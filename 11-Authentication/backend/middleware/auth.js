const jwt = require("jsonwebtoken");

// Use the environment variable, or fall back to the hardcoded key if .env fails
const SECRET_KEY = process.env.JWT_SECRET || "4fbc8c989c80131553eea2d20c3ffb9f322db01665dacdf9f68fd9112021d84c";

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;
    
    // FIX 1: Removed the accidental spaces inside "Bearer"
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({ message: "No token provided" });
    }

    // FIX 2: Fixed array syntax from (1) to [1]
    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        req.user = decoded; // Contains { id: userId, iat, exp }
        next();
    } catch (error) {
        return res.status(403).json({ message: "Invalid token" });
    }
};

// 2.Verifies if the logged-in user is an Admin
const adminMiddleware = (req, res, next) => {
    if (req.user && req.user.role === "admin"){
        next();
    } else {
        return res.status(403).json({ message: "Access denied. Admins only."})
    }
};

module.exports = {authMiddleware, adminMiddleware};
