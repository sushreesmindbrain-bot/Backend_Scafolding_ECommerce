import { Request, Response, NextFunction } from "express";
import * as userService from "../services/UserService";

export const signup = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const user = await userService.signup(req.body);
        res.status(201).json({
            success: true,
            message: "User registered successfully. Redirecting to signin...",
            data: user
        });
    } catch (error) {
        next(error);
    }
};

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { phone } = req.body;
        const result = await userService.login(phone);
        res.status(200).json({
            success: true,
            message: result.message,
            data: {
                phone: result.phone,
                otp: result.otp // Included as per requirement for testing
            }
        });
    } catch (error) {
        next(error);
    }
};

export const verifyOtp = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { phone, otp } = req.body;
        const result = await userService.verifyOtp(phone, otp);
        res.status(200).json({
            success: true,
            message: result.message,
            data: {
                user: result.user,
                accessToken: result.accessToken
            }
        });
    } catch (error) {
        next(error);
    }
};
