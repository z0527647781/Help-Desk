import { getUserFromToken } from '../services/auth.service.js';

export const authenticate = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        req.user = await getUserFromToken(token);
        next();
    } catch (error) {
        next(error);
    }
};