import dotenv from 'dotenv';    
import crypto from "crypto";
import jwt from "jsonwebtoken";

dotenv.config();

const accessSecret = process.env.ACCESS_TOKEN_SECRET!;

export function generateAccessToken(userId: string) {
    return jwt.sign(
        {
            sub: userId
        },
        accessSecret,
        {
            expiresIn: "15m"
        },
        
    );
}

export function verifyAccessToken(token: string){
    return jwt.verify(
        token,
        accessSecret
    );
}

export function generateRefreshToken(){
    return crypto.randomBytes(64).toString("hex");
}

export function generateFamilyId(){
    return crypto.randomBytes(32).toString("hex");
}