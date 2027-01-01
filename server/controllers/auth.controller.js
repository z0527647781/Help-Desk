import * as authService from '../services/auth.service.js';

export const register = async (req, res, next) => {
    try {
        const data = await authService.register(req.body);
        res.status(201).json({ success: true, data });
    } catch (error) {
        next(error);
    }
};

export const login = async (req, res, next) => {
    try {
        const data = await authService.login(req.body);
        res.json({ success: true, data });
    } catch (error) {
        next(error);
    }
};

export const getMe = async (req, res) => {
    res.json({ success: true, data: req.user });
};
