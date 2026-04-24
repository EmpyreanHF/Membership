const express = require("express");
const sgMail = require("@sendgrid/mail");

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const app = express();
app.use(express.json());

// Endpoint to send email
app.post("/send-email", async (req, res) => {
  const { to, subject, text } = req.body;
  const msg = {
    to,
    from: "your_verified_email@domain.com", // must be verified in SendGrid
    subject,
    text
  };
  try {
    await sgMail.send(msg);
    res.status(200).send("Email sent successfully");
  } catch (error) {
    console.error(error);
    res.status(500).send(error.toString());
  }
});

// Use Render’s assigned port
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));