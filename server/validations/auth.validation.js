import Joi from "joi";

export const registerValidation = Joi.object({
    name: Joi.string().trim().min(2).max(50).required(),
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().min(8).max(72).required(),
    phone: Joi.string().trim().min(9).max(15).allow(''),
});

export const loginValidation = Joi.object({
    email: Joi.string().trim().lowercase().email().required(),
    password: Joi.string().required(),
});