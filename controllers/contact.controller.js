const nodemailer = require("nodemailer");

exports.sendContactMessage = async (req, res) => {
  try {
    const { name, email, message , subject } = req.body;

    if (!name || !email || !message || !subject) {
      return res.status(400).json({ success: false, msg: "All fields are required" });
    }

    // Nodemailer transporter
    const transporter = nodemailer.createTransport({
      service: "gmail", // or configure SMTP if using custom domain
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Mail options
    const mailOptions = {
      from: `"Pak Classified Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // where you want to receive messages
      subject: `📩 New Contact Message from ${name}`,
     html: `
  <div style="font-family: Arial, sans-serif; background-color:#f4f4f4; padding:20px;">
    <div style="max-width:600px; margin:0 auto; background:#ffffff; border-radius:8px; overflow:hidden; box-shadow:0 2px 8px rgba(0,0,0,0.1);">
      
      <!-- Header -->
      <div style="background:#007BFF; padding:20px; text-align:center; color:#fff;">
        <h2 style="margin:0;">📩 New Contact Message</h2>
      </div>
      
      <!-- Body -->
      <div style="padding:20px; color:#333; line-height:1.6;">
        <p><b style="color:#007BFF;">Name:</b> ${name}</p>
        <p><b style="color:#007BFF;">Email:</b> ${email}</p>
        <p><b style="color:#007BFF;">Subject:</b> ${subject}</p>
        <p><b style="color:#007BFF;">Message:</b></p>
        <p style="background:#f9f9f9; padding:15px; border-left:4px solid #007BFF; border-radius:5px;">
          ${message}
        </p>
      </div>
      
      <!-- Footer -->
      <div style="background:#f1f1f1; padding:15px; text-align:center; font-size:12px; color:#777;">
        <p>Pak Classified Team</p>
      </div>
    </div>
  </div>
`

    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({
      success: true,
      msg: "Message sent successfully to admin email!",
    });
  } catch (err) {
    console.error("Error sending contact email:", err);
    res.status(500).json({ success: false, msg: "Failed to send message" });
  }
};
