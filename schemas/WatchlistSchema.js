const {Schema}=require("mongoose");

const WatchlistSchema=new Schema({
    userId: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index: true
    },
    stockSymbol: {
        type: String,
        required: true,
        uppercase: true
    },
    stockName: String,
    currentPrice: {
        type: Number,
        min: 0
    },
    priceChange: Number,
    percentChange: Number,
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports={WatchlistSchema};
