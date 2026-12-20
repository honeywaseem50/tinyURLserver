 
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const signJWT = (payload) => {
    try {
        const token = jwt.sign(
            payload,
            process.env.JWT_SECRET,
            { expiresIn: "1min" }
        );

        return token;

    } catch (error) {
        console.error("Error signing JWT:", error.message);
        return null;
    }
};

export const verifyJWT = (token) => {
    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        return decoded;

    } catch (error) {
        console.error("JWT Verification Error:", error.message);
        return false;
    }
};
