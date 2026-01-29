import { Schema, model } from "mongoose";
import type { UserProps } from "../types/types.ts";

const UserSchema = new Schema<UserProps>({
    name: {
        type: String,
        required: [true, "الاسم مطلوب"],
        trim: true,
    },
    email: {
        type: String,
        required: [true, "البريد الإلكتروني مطلوب"],
        unique: true,
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: [true, "كلمة المرور مطلوبة"],
        minlength: 6,
    },
    avatar: {
        type: String,
        default: "",
    },
    created: {
        type: Date,
        default: Date.now,
    },
}, {
    timestamps: true
});

export default model<UserProps>("User", UserSchema);