require("dotenv").config();
const express = require("express");
const cors = require("cors");
const formData = require("form-data");
const Mailgun = require("mailgun.js");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

const mailgun = new Mailgun(formData);
const mgClient = mailgun.client({
  username: "api",
  key: process.env.MAILGUN_API_KEY
});

app.post("/send-email", async (req, res) => {
  const { email, subject, message } = req.body;

  if (!email || !subject || !message) {
    return res.status(400).json({ error: "Missing email, subject or message" });
  }

  try {
    const result = await mgClient.messages.create(process.env.MAILGUN_DOMAIN, {
      from: `Mailgun Sandbox <postmaster@${process.env.MAILGUN_DOMAIN}>`,
      to: [email],
      subject: subject,
      text: message
    });

    console.log("Email sent:", result);

    res.status(200).json({
      success: true,
      result: {
        status: result.status,
        id: result.id,
        message: result.message
      }
    });
  } catch (error) {
    console.error('Mailgun error:', error.message || error);
    res.status(500).json({ 
      error: 'Error sending email.', 
      details: error.message || JSON.stringify(error) 
    });
  }
  
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
