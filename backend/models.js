const mongoose = require('mongoose');

// ═══════════════════════════════════════════════════════════════
// USER MODEL
// ═══════════════════════════════════════════════════════════════

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  role: { type: String, enum: ['user', 'lawyer', 'admin'], default: 'user' },
  // Demographics (for admin analytics)
  gender: { type: String, enum: ['male', 'female', 'other', 'prefer_not_to_say'], default: 'prefer_not_to_say' },
  state: { type: String, default: '' },
  city: { type: String, default: '' },
  userType: { type: String, enum: ['individual', 'business', 'ngo', 'student', 'other'], default: 'individual' },
  status: { type: String, enum: ['active', 'inactive', 'suspended'], default: 'active' },
  isVerified: { type: Boolean, default: false },
  verificationToken: String,
  resetPasswordToken: String,
  resetPasswordExpires: Date,
  createdAt: { type: Date, default: Date.now },
  lastLogin: Date,
  profileCompleted: { type: Boolean, default: false }
});

// ═══════════════════════════════════════════════════════════════
// LAWYER PROFILE MODEL
// ═══════════════════════════════════════════════════════════════

const LawyerProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  barCouncilNumber: { type: String, required: true, unique: true },
  barCouncilState: { type: String, required: true },
  yearsOfExperience: { type: Number, required: true },
  specializations: [{ type: String, required: true }], // Array of case types
  city: { type: String, required: true },
  state: { type: String, required: true },
  languages: [String],
  
  // Fee Structure
  feeStructure: {
    consultationFee: { type: Number, required: true }, // Per consultation
    hourlyRate: { type: Number },
    caseFilingFee: { type: Number },
    minimumFee: { type: Number },
    currency: { type: String, default: 'INR' }
  },
  
  // Availability
  availability: {
    days: [String], // ['Monday', 'Tuesday', ...]
    hours: String // '9 AM - 6 PM'
  },
  
  // Verification
  isVerified: { type: Boolean, default: false },
  verificationDocuments: [{
    type: { type: String }, // 'barCouncilCertificate', 'idProof', 'degreeCertificate'
    url: String,
    uploadedAt: Date
  }],
  
  // Statistics
  stats: {
    totalLeads: { type: Number, default: 0 },
    acceptedLeads: { type: Number, default: 0 },
    completedCases: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 }
  },
  
  // Bank Details (for payments)
  bankDetails: {
    accountNumber: String,
    ifscCode: String,
    accountHolderName: String,
    bankName: String
  },
  
  bio: String,
  profilePhoto: String,
  status: { type: String, enum: ['pending', 'approved', 'rejected', 'suspended'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// ═══════════════════════════════════════════════════════════════
// CASE INQUIRY MODEL
// ═══════════════════════════════════════════════════════════════

const CaseInquirySchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  inquiryId: { type: String, required: true, unique: true }, // INQ-2024-XXXXX
  
  // Original Input
  description: { type: String, required: true },
  
  // AI Analysis - MULTIPLE LAWS
  applicableLaws: [{
    caseType: { type: String, required: true },
    lawCategory: String, // 'Property', 'Family', 'Criminal', etc.
    confidence: { type: Number, required: true }, // 0-100
    lawSections: [String],
    actName: String, // 'Hindu Succession Act', 'IPC', 'CPC', etc.
    priority: { type: Number, default: 1 } // 1 = primary, 2 = secondary, 3 = tertiary
  }],
  
  // User's Selected Laws (user can choose multiple)
  selectedLaws: [{ type: String }], // Array of caseTypes selected by user
  
  // Probing Questions & Answers (per law)
  assessments: [{
    caseType: String,
    questions: [{
      question: String,
      answer: String,
      answeredAt: Date
    }],
    completedAt: Date
  }],
  
  // Documents (per law)
  documents: [{
    caseType: String,
    documentName: String,
    isUploaded: { type: Boolean, default: false },
    uploadedFile: String,
    uploadedAt: Date
  }],
  
  // Probability Scores (per law)
  probabilityScores: [{
    caseType: String,
    overallScore: Number,
    components: {
      evidence: Number,
      legalStrength: Number,
      procedural: Number,
      precedent: Number
    },
    calculatedAt: Date
  }],
  
  // Status
  status: { 
    type: String, 
    enum: ['draft', 'analyzing', 'assessed', 'lawyer_requested', 'completed', 'archived'],
    default: 'draft'
  },
  
  // Lawyer Connection
  lawyerRequested: { type: Boolean, default: false },
  requestedLawyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'LawyerProfile' },
  requestedAt: Date,
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// ═══════════════════════════════════════════════════════════════
// LAWYER LEAD MODEL
// ═══════════════════════════════════════════════════════════════

const LawyerLeadSchema = new mongoose.Schema({
  leadId: { type: String, required: true, unique: true }, // LEAD-2024-XXXXX
  lawyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'LawyerProfile', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  inquiryId: { type: mongoose.Schema.Types.ObjectId, ref: 'CaseInquiry', required: true },
  
  // Case Details
  caseTypes: [String], // Multiple applicable laws
  description: String,
  urgency: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
  
  // User Contact
  userName: String,
  userEmail: String,
  userPhone: String,
  userMessage: String,
  
  // Lead Status
  status: {
    type: String,
    enum: ['new', 'viewed', 'accepted', 'rejected', 'completed', 'cancelled'],
    default: 'new'
  },
  
  viewedAt: Date,
  respondedAt: Date,
  lawyerNotes: String,
  
  // Fee Quote
  quotedFee: {
    amount: Number,
    description: String,
    currency: { type: String, default: 'INR' }
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// ═══════════════════════════════════════════════════════════════
// TRANSACTION/ACTIVITY MODEL
// ═══════════════════════════════════════════════════════════════

const TransactionSchema = new mongoose.Schema({
  transactionId: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { 
    type: String, 
    enum: ['inquiry_created', 'lawyer_contacted', 'document_uploaded', 'assessment_completed', 'lead_received', 'lead_accepted'],
    required: true 
  },
  
  // References
  inquiryId: { type: mongoose.Schema.Types.ObjectId, ref: 'CaseInquiry' },
  leadId: { type: mongoose.Schema.Types.ObjectId, ref: 'LawyerLead' },
  
  description: String,
  metadata: mongoose.Schema.Types.Mixed, // Additional data
  
  createdAt: { type: Date, default: Date.now }
});

// ═══════════════════════════════════════════════════════════════
// ANALYTICS EVENT MODEL
// ═══════════════════════════════════════════════════════════════
const AnalyticsEventSchema = new mongoose.Schema({
  type: { type: String, required: true, enum: ['law_query','step_complete','step_abandon','unmatched_query','page_view','chat_query'] },
  data: { type: mongoose.Schema.Types.Mixed },
  sessionId: String,
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  page: String,
  ip: String,
  userAgent: String,
  ts: { type: Date, default: Date.now }
});
AnalyticsEventSchema.index({ ts: -1 });
AnalyticsEventSchema.index({ type: 1 });

// Create indexes
UserSchema.index({ email: 1 });
LawyerProfileSchema.index({ userId: 1, status: 1 });
CaseInquirySchema.index({ userId: 1, status: 1, createdAt: -1 });
LawyerLeadSchema.index({ lawyerId: 1, status: 1, createdAt: -1 });
TransactionSchema.index({ userId: 1, createdAt: -1 });

// ═══════════════════════════════════════════════════════════════
// SEARCH QUERY MODEL – market intelligence tracking
// ═══════════════════════════════════════════════════════════════
const SearchQuerySchema = new mongoose.Schema({
  // Raw text the user typed
  query:         { type: String, required: true, trim: true },
  // Laws detected by client-side analyzeMultipleLaws()
  detectedLaws:  [{ type: String }],            // caseType names
  lawCategories: [{ type: String }],            // e.g. 'Family', 'Criminal'
  topConfidence: { type: Number, default: 0 },  // confidence score of top match
  // Source of the search
  source:        { type: String, enum: ['wizard','legal_topics','chatbot','reference_page'], default: 'wizard' },
  // Optional user link
  userId:        { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
  sessionId:     { type: String, default: 'anon' },
  // Geo / device
  state:         { type: String, default: '' },
  userAgent:     { type: String, default: '' },
  ip:            { type: String, default: '' },
  ts:            { type: Date, default: Date.now }
});
SearchQuerySchema.index({ ts: -1 });
SearchQuerySchema.index({ detectedLaws: 1 });
SearchQuerySchema.index({ lawCategories: 1 });
SearchQuerySchema.index({ source: 1 });

// Export models
module.exports = {
  User: mongoose.model('User', UserSchema),
  LawyerProfile: mongoose.model('LawyerProfile', LawyerProfileSchema),
  CaseInquiry: mongoose.model('CaseInquiry', CaseInquirySchema),
  LawyerLead: mongoose.model('LawyerLead', LawyerLeadSchema),
  Transaction: mongoose.model('Transaction', TransactionSchema),
  AnalyticsEvent: mongoose.model('AnalyticsEvent', AnalyticsEventSchema),
  SearchQuery: mongoose.model('SearchQuery', SearchQuerySchema)
};
