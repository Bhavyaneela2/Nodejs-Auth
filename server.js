let dotenv = require("dotenv");
dotenv.config();

let app = require("./app.js");
let db = require("./config/db.js");

let port = process.env.PORT || 3001; // ✅ fallback port

app.listen(port, "localhost", (err) => {
    if (err) {
        console.log("error in starting app ❌", err.message); // ✅ show actual error
    } else {
        console.log(`app is started at ${port} ✅`);
    }
});