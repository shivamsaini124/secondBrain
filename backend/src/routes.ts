import {Router} from "express";
import {createContent, deleteContent, getSharedBrain, shareBrain, signIn, signUp, UserId} from "./zod.js"
import bcrypt from "bcrypt";
import { Content, Link, Tag, User } from "./db.js";
import z from "zod";
import {MongoServerError} from "mongodb";
import jwt from "jsonwebtoken";
import { auth } from "./middleware.js";
import mongoose from 'mongoose'
import crypto from 'crypto';

const router = Router();

router.post("/signup", async (req, res) => {
    try{
        const {username, password} = signUp.parse(req.body);
        const hashedPassword = await bcrypt.hash(password, 5);

        await User.create({
            username, 
            password: hashedPassword
        })

        return res.status(200).json({"message": "Signed Up"});

    }
    catch(err){
        if(err instanceof z.ZodError){
            return res.status(400).json(err);
        }
        else if(err instanceof MongoServerError && err.code === 11000){
            return res.status(403).json({message: "Username already exists"});
        }
        else{
            return res.status(500).json({message: "Server Error"});
        }
    }
})

router.post("/signin",async (req, res) => {
    try{
        const {username, password} = signIn.parse(req.body);
        const existingUser = await User.findOne({username});
        if(existingUser){
            const match = await bcrypt.compare(password, existingUser.password);
            if(!match){
                res.status(401).json({"message": "Entered Password is wrong"});
            }
            const secret = process.env.JWT_SECRET;
            if(!secret){
                console.log("Failed to load secret, exiting the request");
                return res.status(500).json({"message": "Failed to Signin, Try again"});
            } 
            const token = jwt.sign({userId: existingUser._id}, secret);
            
            res.json({message: "User signed in successfully", token: token});
        }
        else{
            return res.status(401).json({message: "User not found"});
        }
    }
    catch(err){
        if(err instanceof z.ZodError){
            return res.status(400).json(err.issues);
        }
        else{
            return res.status(500).json({message: "Server Error"});
        }
    }
})

router.post("/content", auth, async(req, res) => {
    try{
        const {title, link, type, tags} = createContent.parse(req.body);
        
        await Tag.bulkWrite(tags.map(tag => ({
            updateOne: {
                filter: {title: tag},
                update: {},
                upsert: true
            }
        })))

        const TagDocs = await Tag.find({
            title: {$in : tags}
        });
        const tagIds = TagDocs.map((tagobj) => tagobj._id);

        await Content.create({
            title, link, type,
            userId: new mongoose.Types.ObjectId(req.userId),
            tags: tagIds
        })  

        return res.json({message: "Content added successfully"});
    }
    catch(err){
        if(err instanceof z.ZodError){
            console.error(err)
            return res.status(400).json({"message": "Check the type of data you are sending"});
        }
        else{
            console.log(err);
            return res.status(500).json({message: "Server Error"});
        }
    }
})

router.get("/content",auth, async(req, res) => {
    const userId = UserId.parse(req.userId);

    try{
        const content = await Content.find({userId: userId});
        return res.json({message:"Content fetched successfully", content});
    }
    catch(err){
        console.log(err);
        return res.status(500).json({message: "Server Error"});
    }
})

router.post("/brain/share", auth, async (req, res) => {
    try{
        const userId = UserId.parse(req.userId);
        const {share} = shareBrain.parse(req.body);

        console.log(share);

        if(share){
            const hash = crypto.randomBytes(16).toString("hex");
            const result = await Link.updateOne({userId}, {hash, userId}, {upsert: true});

            console.log(result.modifiedCount);

            return res.json({message: "Link generated successfully", hash: hash});
        }

        await Link.deleteOne({userId});
        return res.json({message: "Brain was unshared successfully"});

        
    }
    catch(err){
        console.log(err);
        return res.status(500).json({message: "Server Error"});
    }
})

router.get("/brain/:shareHash", async(req, res) => {
    try{
        const {shareHash} = getSharedBrain.parse(req.params);
        const result = await Link.aggregate([
            {$match : {hash: shareHash}},
            {
                $lookup : {
                    from: "contents",
                    localField: "userId",
                    foreignField: "userId",
                    as: "brain"
                }
            },
            {
                $lookup: {
                    from: "users",
                    pipeline: [
                        {$project: {username:1, _id:1}}
                    ],
                    localField: "userId",
                    foreignField: "_id",
                    as: "user"
                }
            }
        ]);

        if(result.length == 0){
            return res.status(404).json({message: "Shared Brain is not found"});
        }
        
        return res.json({
            message: "Brain fetched successfully", 
            content: result[0].brain,
            user: result[0].user[0]
        });
    }
    catch(err){
        if(err instanceof z.ZodError){
            return res.status(400).json(err.issues);
        }
        else{
            console.log(err);
            return res.status(500).json({message: "Server error"});
        }
    }
})
router.delete("/content/:contentId", auth, async (req, res) => {
    try{
        const userId = UserId.parse(req.userId);
        const {contentId} = deleteContent.parse(req.params);
        
        await Content.deleteOne({
            _id: contentId,
            userId: userId
        });
        return res.json({message: "Content deleted Successfully"});
    }
    catch(err){
        if(err instanceof z.ZodError){
            return res.status(400).json(err.issues);
        }
        else{
            console.log(err);
            return res.status(500).json({message: "Server error"});
        }
    }
})


router.get("/tags", async (req, res) => {
    try{
        const tagDocs = await Tag.find({}).select("title");
        const tags = tagDocs.map((tagobj) => tagobj.title);
        return res.json({message: "Tag fetched successfully", tags});
    }
    catch(err){
        console.error(err);
        return res.status(500).json({message: "Server error"});
    }
})

export default router;