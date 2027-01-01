import { Router } from 'express';
import { createTicket } from '../controllers/ticket.controller.js';
import { authenticate } from '../middlewares/authenticate.js';
import { authorize } from '../middlewares/authorize.js';
import { validate } from '../middlewares/validate.js';
import { createTicketValidation } from '../validations/ticket.validation.js';
import { ROLES } from '../constants/index.js';

const router = Router();

router.use(authenticate);

router.post('/', authorize(ROLES.EMPLOYEE), validate(createTicketValidation), createTicket);

export default router;