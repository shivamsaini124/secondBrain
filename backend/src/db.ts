import {model, Schema, Types} from "mongoose";
import { contentTypes } from "./config.js";

const userSchema = new Schema({
    username: {type: String, required: true, unique: true},
    password: {type: String, required: true}
})
export const User = model("User", userSchema);

const tagSchema = new Schema({
    title: {type: String, required: true, unique: true}
})
export const Tag = model("Tag", tagSchema);

const contentSchema = new Schema({
    title: {type: String, required: true},
    link: {type: String, required: true},
    type: {type: String, enum: contentTypes, required: true},
    tags: [{type: Types.ObjectId, ref: "Tag"}],
    userId: {type: Types.ObjectId, ref: "User", required: true}, 
},{
    timestamps: true
})
export const Content = model("Content", contentSchema);

const linkSchema = new Schema({
    hash: {type:String, required: true, unique: true},
    userId: {type: Types.ObjectId, ref: "User", required: true, unique: true}
})
export const Link = model("Link", linkSchema);
