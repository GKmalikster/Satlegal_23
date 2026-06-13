// ── Probability Score Calculator ─────────────────────────────────────────────
// Calculates case success probability based on assessment answers and documents

const LAWS_DATABASE = require('../laws-database');
const { analyzeMultipleLaws } = require('../laws-database');

/**
 * Calculate probability score for a given case assessment
 * @param {string} caseType - The type of case
 * @param {Array}  answers  - Array of { question, answer } objects
 * @param {Array}  documents - Array of { documentName, isUploaded } objects
 * @returns {Object} Score breakdown
 */
const calculateScore = (caseType, answers = [], documents = []) => {
  const lawData = LAWS_DATABASE.find(l => l.caseType === caseType);
  if (!lawData) return null;

  // ── Evidence Score (documents uploaded) ───────────────────────────
  const criticalDocs  = lawData.documents.filter(d => d.critical);
  const uploadedCritical = criticalDocs.filter(cd =>
    documents.some(ud => ud.documentName === cd.name && ud.isUploaded)
  );
  const totalDocs     = lawData.documents.length || 1;
  const uploadedTotal = documents.filter(d => d.isUploaded).length;

  const evidenceScore = Math.round(
    (uploadedCritical.length / Math.max(criticalDocs.length, 1)) * 60 +
    (uploadedTotal / totalDocs) * 40
  );

  // ── Legal Strength Score (based on answers) ────────────────────────
  let positiveAnswers = 0;
  const keywords = {
    strong_yes: ['yes', 'have', 'is', 'did', 'completed', 'written', 'registered', 'valid'],
    weak: ['no', 'don\'t', 'missing', 'not', 'unknown']
  };

  answers.forEach(({ answer }) => {
    const a = (answer || '').toLowerCase();
    if (keywords.strong_yes.some(k => a.includes(k))) positiveAnswers++;
  });

  const legalStrength = answers.length > 0
    ? Math.round((positiveAnswers / answers.length) * 100)
    : 50;

  // ── Procedural Score (limitation period, urgency) ─────────────────
  const urgencyBonus = lawData.urgency === 'high' ? 10 : lawData.urgency === 'medium' ? 5 : 0;
  const procedural = Math.min(100, 60 + urgencyBonus + (answers.length > 3 ? 15 : 0));

  // ── Precedent Score (based on law category) ───────────────────────
  const precedentMap = {
    'Property': 72, 'Family & Succession': 68, 'Criminal': 65,
    'Consumer': 78, 'Labour & Employment': 70, 'Civil': 65,
    'Motor Accident': 75, 'Family': 68
  };
  const precedent = precedentMap[lawData.lawCategory] || 65;

  // ── Overall Score (weighted average) ─────────────────────────────
  const overallScore = Math.round(
    evidenceScore * 0.35 +
    legalStrength * 0.30 +
    procedural   * 0.20 +
    precedent    * 0.15
  );

  return {
    overallScore: Math.min(95, Math.max(25, overallScore)), // Cap 25–95
    components: {
      evidence:      Math.min(100, evidenceScore),
      legalStrength: Math.min(100, legalStrength),
      procedural:    Math.min(100, procedural),
      precedent:     Math.min(100, precedent)
    }
  };
};

/**
 * Analyse a description and return matching laws with confidence scores.
 * Delegates to the improved multi-tier additive scoring engine in laws-database.js.
 */
const analyseLaws = (description, contextualAnswers = {}) => {
  return analyzeMultipleLaws(description, contextualAnswers);
};

module.exports = { calculateScore, analyseLaws };
