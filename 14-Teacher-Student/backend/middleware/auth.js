const jwt = require("jsonwebtoken");
const SECRET = "4b9313043c3536b85af541b6101d28beb7a89f57bcc050567db2376a62f323cc";

const authMiddleware = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ msg: "No token" });

    try {
        const decoded = jwt.verify(token, SECRET);
        req.user = decoded;
        next();
    } catch {
        res.status(401).json({ msg: "Invalid token" });
    }
};

const roleMiddleware = (role) => (req, res, next) => {
    if (req.user.role !== role) {
        return res.status(403).json({ msg: "Access denied" });
    }
    next();
};

module.exports = { authMiddleware, roleMiddleware, SECRET };
