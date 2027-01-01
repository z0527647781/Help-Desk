import { AppError } from "../utils/AppError.js";

export const notFound = (req, res, next) => {
    next(new AppError('Route not found', 404));
};

export const errorHandler = (err, req, res, next) => {
    const statusCode = err.statusCode || 500;
    const message = statusCode === 500 ? 'Internal server error' : err.message;
    if (statusCode === 500) {
        console.error(err);
    }

    res.status(statusCode).json({
        success: false,
        message
    });
}