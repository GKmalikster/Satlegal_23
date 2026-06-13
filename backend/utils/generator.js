// Generate unique IDs for inquiries, leads, and transactions

const generateInquiryId = () => {
  const year = new Date().getFullYear();
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `INQ-${year}-${rand}`;
};

const generateLeadId = () => {
  const year = new Date().getFullYear();
  const rand = Math.floor(10000 + Math.random() * 90000);
  return `LEAD-${year}-${rand}`;
};

const generateTransactionId = () => {
  const year = new Date().getFullYear();
  const rand = Math.floor(100000 + Math.random() * 900000);
  return `TXN-${year}-${rand}`;
};

const generateToken = (length = 32) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  return Array.from({ length }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
};

module.exports = { generateInquiryId, generateLeadId, generateTransactionId, generateToken };
