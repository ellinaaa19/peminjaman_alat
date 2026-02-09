const jwt = require("jsonwebtoken");

const auth = (req, res, next) => {
    const header = req.headers.authorization;

    if (!header) {
        return res.status(401).json({
            message: "Token tidak ada"
        });
    }

    const token = header.split(" ")[1];

    jwt.verify(token, "SECRET_UKK", (err, decoded) => {
        if (err) {
            return res.status(403).json({
                message: "Token tidak valid"
            });
        }

        req.user = decoded; 
        

        next();
    });
};

module.exports = auth;
