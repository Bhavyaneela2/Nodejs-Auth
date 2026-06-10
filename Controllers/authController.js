const db = require("../config/db.js");

let login = async (req, res, next) => {
    try {
        console.log("login hit ✅");
        console.log("body:", req.body);

        let { email, password } = req.body;

        // ✅ Validation
        if (!email || !password) {
            return res.status(400).json({
                status: "failed ❌",
                message: "Email and password are required"
            });
        }

        // ✅ Find user
        let [rows] = await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        console.log("DB Result:", rows);

        // ✅ User not found
        if (rows.length === 0) {
            console.log("User not found ❌");
            return res.status(404).json({
                status: "failed ❌",
                message: "User not found"
            });
        }

        // ✅ Wrong password check
        if (rows[0].password !== password) {
            console.log("Wrong password ❌");
            return res.status(401).json({
                status: "failed ❌",
                message: "Wrong password"
            });
        }

        // ✅ Success
        return res.status(200).json({
            message: "Login successful ✅",
            user: rows[0],
        });

    } catch(error) {
        console.log(error);
        next(error);
    }
}

// ✅ ACTUAL SIGNUP FUNCTION - NOT A COMMENT!
let signup = async (req, res, next) => {
    try {
        console.log("signup hit ✅");
        console.log("body:", req.body);

        let { name, email, password } = req.body;

        // ✅ Validation
        if (!name || !email || !password) {
            return res.status(400).json({
                status: "failed ❌",
                message: "Name, email and password are required"
            });
        }

        // ✅ Insert into database
        let [result] = await db.query(
            "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
            [name, email, password]
        );

        console.log("DB Result:", result);

        return res.status(201).json({
            message: "Signup successful ✅",
            userId: result.insertId
        });

    } catch(error) {
        console.log(error);
        next(error);
    }
}

// ✅ Export both functions
module.exports = { login, signup };