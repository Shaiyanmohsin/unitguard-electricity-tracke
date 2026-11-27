const express = require("express");
const path = require("path");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/estimate", (req, res) => {
    const units = Number(req.body.units);
    const rate = Number(req.body.rate);

    if (!Number.isFinite(units) || !Number.isFinite(rate) || units < 0 || rate <= 0 || units > 100000) {
        return res.status(400).json({ message: "Enter valid units and a positive rate." });
    }

    const total = units * rate;
    res.json({ units, rate, total: Number(total.toFixed(2)) });
});

app.post("/api/contact", async (req, res) => {
    const name = String(req.body.name || "").trim();
    const email = String(req.body.email || "").trim();
    const message = String(req.body.message || "").trim();

    if (!name || !email || !message || name.length > 80 || message.length > 2000 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ message: "Please provide a valid name, email and message." });
    }

    if (!process.env.GMAIL_USER || !process.env.GMAIL_APP_PASSWORD || !process.env.NOTIFICATION_EMAIL) {
        return res.status(503).json({ message: "The contact form is saved only after email delivery is configured by the site owner. Please try again later." });
    }

    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD
            }
        });

        await transporter.sendMail({
            from: process.env.GMAIL_USER,
            to: process.env.NOTIFICATION_EMAIL,
            replyTo: email,
            subject: "New UnitGuard message",
            text: "Name: " + name + "\nEmail: " + email + "\nMessage: " + message
        });

        res.json({ message: "Your message has been sent successfully." });
    } catch (error) {
        res.status(500).json({ message: "Email could not be sent. Check the server email settings." });
    }
});

app.listen(port, () => {
    console.log("UnitGuard is running at http://localhost:" + port);
});
