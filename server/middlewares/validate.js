import { AppError } from "../utils/AppError.js";

export const validate = (schema) => (req, res, next) => {
    const { error, value } = schema.validate(req.body ?? {}, { stripUnknown: true });

    if (error) {
        return next(new AppError(error.details[0].message, 400));
    }

    req.body = value;
    next();
}