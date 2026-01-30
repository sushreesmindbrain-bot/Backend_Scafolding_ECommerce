// Trigger watcher update
import * as userRepository from "../data/repositories/UserRepository";
import AppError from "../errors/AppError";
import jwt from "jsonwebtoken";
import config from "../config";

export const signup = async (data: { fullname: string; email: string; phone: string }) => {
    const existingPhone = await userRepository.getUserByPhone(data.phone);
    if (existingPhone) {
        throw AppError.conflict("Phone number already registered.");
    }

    const existingEmail = await userRepository.getUserByEmail(data.email);
    if (existingEmail) {
        throw AppError.conflict("Email already registered.");
    }

    return await userRepository.createUser(data);
};

export const login = async (phone: string) => {
    const user = await userRepository.getUserByPhone(phone);
    if (!user) {
        throw AppError.notFound("User not found with this phone number.");
    }

    // In a real application, we would generate a random OTP and send it via SMS
    // For this requirement, we use a fixed OTP: 111111
    return {
        message: "OTP sent successfully.",
        phone: user.phone,
        otp: "111111" // Returning it for testing as per requirement
    };
};

export const verifyOtp = async (phone: string, otp: string) => {
    if (otp !== "111111") {
        throw AppError.unauthorized("Invalid OTP.");
    }

    const user = await userRepository.getUserByPhone(phone);
    if (!user) {
        throw AppError.notFound("User not found.");
    }

    // Generate token for "Dashboard" access
    const accessToken = jwt.sign(
        { id: user.id, phone: user.phone },
        config.jwtAccessSecret,
        { expiresIn: "1h" }
    );

    return {
        message: "OTP verified successfully.",
        user: {
            id: user.id,
            fullname: user.fullname,
            email: user.email,
            phone: user.phone
        },
        accessToken
    };
};
