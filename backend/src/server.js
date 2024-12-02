// Import required modules
const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');


const app = express(); // Initialize Express app
app.use(bodyParser.json()); // Middleware to parse incoming JSON data
app.use(cors());
const port = 3000;

// Configure Nodemailer transporter for Gmail
const transporter = nodemailer.createTransport({
  service: 'Gmail',
  auth: {
    user: 'h81004304@gmail.com',     // Your email address
    pass: 'hmqrfqpgwvvbeijr',        // Your password
  },
});

// Endpoint to handle meeting request emails
app.post('/send-meeting-request', (req, res) => {
  const { email, description, date } = req.body;  // Destructure the request data

  const mailOptions = {
    from: email,                     // Sender's email (client's input)
    to: 'xyhjobs@gmail.com',      // Your business email address
    subject: 'New Meeting Request',  // Email subject
    text: `Meeting Request Details:\n\nEmail: ${email}\nDescription: ${description}\nDate: ${date}`, // Email body
  };

  // Send the email using Nodemailer
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      res.status(500).send('Failed to send email');  // Handle errors
    } else {
      res.send('Meeting request sent!');             // Success response
    }
  });
});

// Start the server on port 3000
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
