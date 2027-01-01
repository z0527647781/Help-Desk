import * as ticketService from '../services/ticket.service.js';

export const createTicket = async (req, res, next) => {
    try {
        const data = await ticketService.createTicket(req.body, req.user);
        res.status(201).json({ success: true, data });
    } catch (error) {
        next(error);
    }
};