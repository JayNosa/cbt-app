const express = require("express");
const sql = require("mssql");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// 🔹 SQL SERVER CONNECTION CONFIG
const config = {
    user: "your_db_user",
    password: "your_password",
    server: "your_server_name", // e.g. localhost or IP
    database: "CBT_DB",
    options: {
        encrypt: false,
        trustServerCertificate: true
    }
};

// 🔹 API ROUTE
app.post("/api/saveScore", async (req, res) => {
    try {
        const { candidateNo, score, total, date } = req.body;

        await sql.connect(config);

        await sql.query`
            INSERT INTO Results (CandidateNo, Score, TotalQuestions, ExamDate)
            VALUES (${candidateNo}, ${score}, ${total}, ${date})
        `;

        res.json({ message: "Result saved successfully" });

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: "Database error" });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});