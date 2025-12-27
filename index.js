const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== "test") {
  connectDB();
}

if (process.env.NODE_ENV !== "test") {
    require("./config/db")()
    app.listen(3000, () => {
        console.log("Server running")
    })
}