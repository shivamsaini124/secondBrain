import type {Request, Response, NextFunction} from "express";
import jwt, { type JwtPayload } from "jsonwebtoken"
import { TokenPayload } from "./zod.js";

export const auth = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers["authorization"];

    if(!token){
        return res.status(403).json({message: "You are not logged in"});
    }

    const secret = process.env.JWT_SECRET;
    if(!secret){
        console.log("Failed to load secret");
        return res.status(500).json({message: "Unexpected error occured"});
    }
    const payload = jwt.verify(token, secret);

    const verifiedPayload = TokenPayload.parse(payload);
    if(verifiedPayload){
        req.userId = verifiedPayload.userId;
    }
    next();
}