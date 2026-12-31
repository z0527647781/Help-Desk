import mongoose from "mongoose";

const { ObjectId } = mongoose.Schema.Types;

const commentSchema = new mongoose.Schema({
    ticket: {
        type: ObjectId,
        ref: 'Ticket',
        required: true
    },
    user: {
        type: ObjectId,
        ref: 'User',
        required: true
    },
    message: {
        type: String,
        required: true,
        trim: true
    }
},
    { timestamps: { createdAt: true, updatedAt: false } }
);

export default mongoose.model('Comment', commentSchema);