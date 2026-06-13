const nodemailer = require('nodemailer');

const createTransporter = () => {
  if (process.env.NODE_ENV === 'development' && !process.env.SMTP_USER) {
    // In development, just log emails
    return null;
  }
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  });
};

const sendEmail = async ({ to, subject, html }) => {
  const transporter = createTransporter();
  if (!transporter) {
    console.log(`📧 [DEV EMAIL] To: ${to} | Subject: ${subject}`);
    return true;
  }
  try {
    await transporter.sendMail({
      from: `"${process.env.FROM_NAME || 'SatLegal'}" <${process.env.FROM_EMAIL || 'noreply@satlegal.in'}>`,
      to, subject, html
    });
    return true;
  } catch (err) {
    console.error('Email send error:', err.message);
    return false;
  }
};

const emailTemplates = {
  welcome: (name) => ({
    subject: 'Welcome to SatLegal – Your Legal Analysis Platform',
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#1a1a2e;padding:20px;text-align:center">
        <h1 style="color:#e94560;margin:0">SatLegal</h1>
        <p style="color:#aaa;margin:5px 0">AI-Powered Legal Analysis</p>
      </div>
      <div style="padding:30px;background:#f9f9f9">
        <h2>Welcome, ${name}! 👋</h2>
        <p>Your SatLegal account is ready. You can now:</p>
        <ul>
          <li>Analyse your legal case across 50+ Indian laws</li>
          <li>Get AI-driven probability scores</li>
          <li>Connect with verified lawyers</li>
          <li>Track all your cases from your dashboard</li>
        </ul>
        <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}"
           style="display:inline-block;background:#e94560;color:#fff;padding:12px 30px;text-decoration:none;border-radius:5px;margin-top:15px">
          Start Your Analysis
        </a>
      </div>
      <div style="padding:15px;text-align:center;color:#888;font-size:12px">
        <p>SatLegal – For informational purposes only. Not a substitute for legal advice.</p>
      </div>
    </div>`
  }),

  lawyerLeadNotification: (lawyerName, lead) => ({
    subject: `New Lead: ${lead.caseTypes.join(', ')} – SatLegal`,
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#1a1a2e;padding:20px;text-align:center">
        <h1 style="color:#e94560;margin:0">SatLegal</h1>
      </div>
      <div style="padding:30px;background:#f9f9f9">
        <h2>New Lead for You, ${lawyerName}!</h2>
        <table style="width:100%;border-collapse:collapse">
          <tr><td style="padding:8px;font-weight:bold">Lead ID:</td><td>${lead.leadId}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Case Type:</td><td>${lead.caseTypes.join(', ')}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Urgency:</td><td style="text-transform:capitalize">${lead.urgency}</td></tr>
          <tr><td style="padding:8px;font-weight:bold">Client:</td><td>${lead.userName}</td></tr>
        </table>
        <a href="${process.env.FRONTEND_URL || 'http://localhost:3000'}/dashboard/lawyer-dashboard.html"
           style="display:inline-block;background:#e94560;color:#fff;padding:12px 30px;text-decoration:none;border-radius:5px;margin-top:20px">
          View Lead Details
        </a>
      </div>
    </div>`
  }),

  passwordReset: (name, resetUrl) => ({
    subject: 'SatLegal – Password Reset Request',
    html: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:0 auto">
      <div style="background:#1a1a2e;padding:20px;text-align:center">
        <h1 style="color:#e94560;margin:0">SatLegal</h1>
      </div>
      <div style="padding:30px;background:#f9f9f9">
        <h2>Password Reset, ${name}</h2>
        <p>You requested a password reset. Click below to set a new password (valid for 1 hour):</p>
        <a href="${resetUrl}"
           style="display:inline-block;background:#e94560;color:#fff;padding:12px 30px;text-decoration:none;border-radius:5px">
          Reset Password
        </a>
        <p style="margin-top:20px;color:#888;font-size:13px">If you didn't request this, ignore this email.</p>
      </div>
    </div>`
  })
};

module.exports = { sendEmail, emailTemplates };
