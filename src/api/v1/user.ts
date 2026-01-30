import express from "express";
import * as userController from "../../controllers/UserController";
import validateRequest from "../../middleware/validate-request";
import Joi from "joi";

const router = express.Router();

const signupSchema = Joi.object({
    fullname: Joi.string().min(3).max(100).required(),
    email: Joi.string().email().required(),
    phone: Joi.string().min(10).max(15).required(),
});

const loginSchema = Joi.object({
    phone: Joi.string().required(),
});

const verifyOtpSchema = Joi.object({
    phone: Joi.string().required(),
    otp: Joi.string().length(6).required(),
});

router.post("/signup", validateRequest(signupSchema), userController.signup);
router.post("/login", validateRequest(loginSchema), userController.login);
router.post("/verify-otp", validateRequest(verifyOtpSchema), userController.verifyOtp);

export default router;
