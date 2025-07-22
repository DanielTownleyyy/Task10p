require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const formData = require('form-data');
const Mailgun = require('mailgun.js');

const app = express();
const PORT = process.env.PORT || 3000;

// Setup mailgun
const mailgun = new Mailgun(formData);
const mg = mailgun.client({
  username: 'api',
  key: process.env.MAILGUN_API_KEY,
});

// Middleware
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Serve HTML form
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// Handle form submission
app.post('/send-email', async (req, res) => {
  const { name, email, message } = req.body;

  try {
    await mg.messages.create(process.env.MAILGUN_DOMAIN, {
        from: `DEV@Deakin <postmaster@${process.env.MAILGUN_DOMAIN}>`,
        to: process.env.RECIPIENT_EMAIL,
        subject: 'Welcome to DEV@Deakin!',
        text: 'Thanks for subscribing to DEV@Deakin!',
        html: '<h3>Welcome to DEV@Deakin!</h3><p>We’re excited to have you join us.</p>',
      });
      

    res.send('Email sent successfully!');
  } catch (error) {
    console.error(error);
    res.status(500).send('Error sending email.');
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
