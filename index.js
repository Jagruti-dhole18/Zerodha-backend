const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const routes = require("./routes");

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const PORT = process.env.PORT || 8080;
const url = process.env.MONGO_URL ;


app.use('/', routes);

app.listen(PORT, async () => {
  console.log(`Server is running at port ${PORT}`);
  try {
    await mongoose.connect(url, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("database connected successfully!!");
  } catch (err) {
    console.log(err);
  }
});
