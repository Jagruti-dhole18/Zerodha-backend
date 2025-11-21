const {Schema}=require("mongoose");

const AuditLogSchema=new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    action: {
        type: String,
        required: true,
        enum: ['CREATE', 'READ', 'UPDATE', 'DELETE', 'LOGIN', 'LOGOUT']
    },
    resource: {
        type: String,
        required: true,
        enum: ['Order', 'Holding', 'Position', 'Watchlist', 'Profile', 'Auth']
    },
    resourceId: Schema.Types.ObjectId,
    details: Schema.Types.Mixed,
    ipAddress: String,
    userAgent: String,
    status: {
        type: String,
        enum: ['Success', 'Failed'],
        default: 'Success'
    },
    errorMessage: String,
    createdAt: {
        type: Date,
        default: Date.now,
        index: true
    }
});

module.exports={AuditLogSchema};
