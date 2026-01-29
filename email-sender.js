// email-sender.js
const nodemailer = require("nodemailer");

// ⚠️ Remplace par tes infos (et supprime-les avant GitHub)
let transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "ton.email@gmail.com", // ton email
    pass: "tonMotDePasse",       // ton mot de passe ou App Password
  },
});

let mailOptions = {
  from: "ton.email@gmail.com",
  to: "destinataire@example.com",
  subject: "Test Node.js Email",
  text: "Hello from Node.js using Nodemailer!",
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log(error);
  }
  console.log("Email envoyé: " + info.response);
});
