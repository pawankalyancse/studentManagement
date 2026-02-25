import { Schema, model } from "mongoose";

const userSchema = new Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        DOB: {
            type: String,
            required: true,
            trim: true,
        },
        rollNumber: {
            type: String,
            required: true,
            trim: true,
        },
        branch: {
            type: String,
            required: true,
            enum: ["CSE", "ECE", "MECH", "EEE", "CIVIL"],
        },
        phoneNumber: {
            type: String,
            trim: true,
        },
        role: {
            type: String,
            default: "Student",
            enum: ["Student", "Admin"],
        },
        email: {
            type: String,
            required: true,
            trim: true,
        },
        profileImage: {
            type: String,
            trim: true,
        },
        address: {
            type: String,
            trim: true,
        },
        bloodGroup: {
            type: String,
            enum: ["O+", "O-", "B+", "B-", "A+", "A-", "AB+", "AB-", "other"],
        },
        specificBloodGroup: {
            type: String,
        },
    },
    {
        timestamps: true,
        collection: "User",
    }
);

const userModel = model("User", userSchema, "Users");

export default userModel;