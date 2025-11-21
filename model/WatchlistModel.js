const { model } = require("mongoose");
const { WatchlistSchema } = require("../schemas/WatchlistSchema.js");

const WatchlistModel = model("Watchlist", WatchlistSchema);
module.exports = { WatchlistModel };
