import mongoose from 'mongoose';    
import { TICKET_STATUS, TICKET_PRIORITIES, TICKET_CATEGORIES } from '../constants/index.js';
const { ObjectId } = mongoose.Schema.Types;

const ticketSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        enum: TICKET_CATEGORIES,
        required: true
    },
    priority: {
        type: String,
        enum: TICKET_PRIORITIES,
        default: 'Medium'
    },
    status: {
        type: String,
        enum: TICKET_STATUS,
        default: 'Open'
    },
    employee: {
        type: ObjectId,
        ref: 'User',
        required: true
    },
    technician: {
        type: ObjectId,
        ref: 'User',
        default: null
    },
    attachments: [{ originalName: String, path: String }],
    history: [{
        action: {type: String, required: true},
        user: {type: ObjectId, ref: 'User', required: true},
        createdAt: {type: Date, default: Date.now}
    }]
},
    { timestamps: true }
);

export default mongoose.model('Ticket', ticketSchema);