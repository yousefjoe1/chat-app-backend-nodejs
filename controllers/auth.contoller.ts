import type { Request, Response } from "express";
import Users from "../modals/Users.ts";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/tokens.ts";


export const registerUser = async (req: Request, res: Response): Promise<void> => {
    console.log("🚀 ~ registerUser ~ eq:", req.body)
    const { email, password, name, avatar } = req.body;

    try {
        // check if already exists
        let user = await Users.findOne({ email });

        if (user) {
            res.status(400).json({ success: false, msg: "User already exists" });
            return;
        }

        // create new user
        user = new Users({
            email,
            password,
            name,
            avatar: avatar || "",
        });

        // hash the password
        // TODO: Implement hashing here (e.g., bcrypt.hash)
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(password, salt);

        await user.save();

        const token = generateToken(user)

        res.status(200).json({ success: true, msg: "User registered successfully", token: token });

    } catch (error) {
        console.log('error: ', error);
        res.status(500).json({ success: false, msg: "Server error" });
    }
};

// login user
export const loginUser = async (req: Request, res: Response): Promise<void> => {
    const { email, password } = req.body;

    try {
        // check if user exists
        const user = await Users.findOne({ email });

        if (!user) {
            res.status(400).json({ success: false, msg: "User not found" });
            return;
        }

        // check password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            res.status(400).json({ success: false, msg: "Invalid credentials" });
            return;
        }

        // generate token
        const token = generateToken(user);

        res.status(200).json({ success: true, msg: "User logged in successfully", token: token });

    } catch (error) {
        console.log('error: ', error);
        res.status(500).json({ success: false, msg: "Server error" });
    }
};