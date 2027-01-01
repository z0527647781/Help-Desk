import Ticket from '../models/Ticket.js';

export const createTicket = (data) => Ticket.create(data);