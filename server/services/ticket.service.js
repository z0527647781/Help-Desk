import * as ticketRepository from '../repositories/ticket.repository.js';

export const createTicket = (data, user) =>
  ticketRepository.createTicket({
    ...data,
    employee: user._id,
    history: [{ action: 'Ticket created', user: user._id }],
  });