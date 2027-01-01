import Joi from 'joi';
import { TICKET_CATEGORIES, TICKET_PRIORITIES } from '../constants/index.js';

export const createTicketValidation = Joi.object({
    title: Joi.string().trim().min(3).max(100).required(),
  description: Joi.string().trim().min(5).max(2000).required(),
  category: Joi.string().valid(...TICKET_CATEGORIES).required(),
  priority: Joi.string().valid(...TICKET_PRIORITIES),
});