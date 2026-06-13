// SatLegal Laws Client - Browser Version
// This file runs entirely client-side - no API call needed
// jshint esversion:6

// ═══════════════════════════════════════════════════════════════════════════
// SatLegal – Laws Database v5.0  (Training Set v3 — 1042 scenarios)
// 51 case types  ·  Hinglish + English  ·  Section-code routing
// New v5: Muslim Maintenance, Christian/Parsi/SMA/HAMA, Senior Citizens,
//         NDPS, PMLA, SARFAESI, IBC, IP Rights, DPDP, Arbitration, GST,
//         Companies/NCLT, Disabilities, Anti-Corruption, NGT, Street Vendors,
//         Transgender, MTP/PCPNDT, Mental Healthcare
// ═══════════════════════════════════════════════════════════════════════════

const LAWS_DATABASE = [

  // HINDU MARRIAGE ACT & DIVORCE
  {
    caseType: 'Family – Divorce (Contested)',
    lawCategory: 'Family',
    actName: 'Hindu Marriage Act, 1955 – Sec 13',
    quickTip: 'File a contested divorce petition in the Family Court of the city where you or your spouse last lived together.',
    keywords: {
      exact: ['file for divorce','want to get divorced','divorce my husband','divorce my wife','husband wants divorce','wife wants divorce','seeking divorce','grounds for divorce','divorce petition','contested divorce','cruelty by husband','cruelty by wife','mental cruelty in marriage','husband abandoned me','wife abandoned me','desertion for two years','husband having affair','wife having affair','talaaq','talaq','divorce under hindu marriage act','section 13 hma','hma sec 13','sec 13 divorce'],
      strong: ['divorce','separation','cruelty','adultery','desertion','impotency','mental cruelty','physical cruelty','matrimonial home','marital discord','broken marriage','failed marriage','petition','respondent spouse','matrimonial','conjugal rights','husband abusive','wife abusive','domestic violence','dowry harassment','bigamy','annulment','void marriage','voidable marriage','irretrievable breakdown','convert religion marriage'],
      weak: ['marriage','husband','wife','spouse','marital','wed','separated','unhappy','fighting','abuse','problem','relationship','split','pati','patni','shadi','vivah','shaadi']
    },
    sections: ['Sec 13 HMA (Grounds for Divorce)','Sec 9 (Restitution of Conjugal Rights)','Sec 10 (Judicial Separation)','Sec 24 (Maintenance pendente lite)','Sec 25 (Permanent Alimony)','Sec 26 (Custody of children)'],
    documents: [
      { name: 'Marriage Certificate / Registration', critical: true },
      { name: 'Proof of Cruelty (medical records, photos, FIR, messages)', critical: true },
      { name: 'Proof of Residence (Aadhaar / utility bills)', critical: true },
      { name: 'Wedding photographs and invitation', critical: false },
      { name: 'Income proof (salary slips / ITR) for maintenance', critical: false },
      { name: 'Bank statements', critical: false },
      { name: 'Evidence of adultery (if applicable)', critical: false }
    ],
    probingQuestions: [
      { q: 'What is the ground for divorce? (Cruelty/Adultery/Desertion/Conversion/Other)', tip: 'Each ground has specific evidence requirements. Cruelty is most commonly cited.' },
      { q: 'How long have you been married and how long separated?', tip: 'For desertion: must be 2+ years. Separation strengthens the case.' },
      { q: 'Have children been born of the marriage?', tip: 'Child custody and maintenance become key issues when children are involved.' },
      { q: 'Is there any ongoing domestic violence or FIR filed?', tip: 'FIR under DV Act or BNS greatly strengthens divorce grounds.' },
      { q: 'Is there a matrimonial home dispute or property involved?', tip: 'Property settlement is often linked to divorce proceedings.' },
      { q: 'Have you attempted mediation or marriage counselling?', tip: 'Courts often direct mediation first. Prior attempts help the petition.' }
    ],
    contextualQuestions: ['family'],
    limitation: 'No limitation – but file promptly',
    urgency: 'medium',
    multiLawCompatible: ['Family – Mutual Consent Divorce','Family – Maintenance / Alimony','Family – Child Custody / Guardianship']
  },

  {
    caseType: 'Family – Mutual Consent Divorce',
    lawCategory: 'Family',
    actName: 'Hindu Marriage Act Sec 13B / Special Marriage Act Sec 28',
    keywords: {
      exact: ['mutual consent divorce','both agree to divorce','we both want divorce','amicable divorce','friendly divorce','uncontested divorce','divorce by mutual agreement','both parties want to separate','joint petition for divorce','consensual divorce'],
      strong: ['mutual divorce','both agree','no dispute','settlement agreement','divorce settlement','alimony agreed','custody agreed','cooling period divorce','first motion second motion','living separately one year','separated by agreement','cooling period'],
      weak: ['divorce','agree','both','settlement','separated','marriage ended','together decide','no children issue','no property dispute']
    },
    sections: ['Sec 13B HMA (Mutual Consent Divorce)','Sec 28 Special Marriage Act','Sec 24 HMA (Maintenance pendente lite)'],
    documents: [
      { name: 'Marriage Certificate', critical: true },
      { name: 'Proof of Separation (affidavit / correspondence)', critical: true },
      { name: 'Divorce Settlement Agreement (signed by both)', critical: true },
      { name: 'Proof of Residence (both spouses)', critical: true },
      { name: 'Property / Asset list and agreed division', critical: false },
      { name: 'Children custody agreement (if applicable)', critical: false }
    ],
    probingQuestions: [
      { q: 'Have you been living separately for at least one year?', tip: 'Mandatory for Sec 13B HMA. The 1-year separation is a pre-condition.' },
      { q: 'Have you reached a settlement on alimony/property/custody?', tip: 'A signed settlement agreement greatly speeds the process.' },
      { q: 'Are there minor children? What is the agreed custody arrangement?', tip: 'Court will scrutinise the custody arrangement for the welfare of the child.' },
      { q: 'Are both spouses willing to appear in court twice (first + second motion)?', tip: 'Mutual consent divorce requires two court hearings 6 months apart (unless waived).' }
    ],
    contextualQuestions: ['family'],
    limitation: '1 year separation minimum',
    urgency: 'low',
    multiLawCompatible: ['Family – Divorce (Contested)','Family – Maintenance / Alimony','Family – Child Custody / Guardianship']
  },

  {
    caseType: 'Family – Child Custody / Guardianship',
    lawCategory: 'Family',
    actName: 'Guardians and Wards Act, 1890 + Hindu Minority and Guardianship Act, 1956',
    keywords: {
      exact: ['child custody dispute','custody of my child','want custody of children','husband taking away children','wife not letting me see children','visitation rights for child','guardian of child','custody battle','parental rights','access to child denied','child abducted by spouse','overseas child custody'],
      strong: ['custody','child custody','children custody','guardianship','minor child','visitation','visitation rights','access rights','parenting plan','child welfare','best interests of child','physical custody','legal custody','primary caregiver','custody order','custody petition','ward','guardian'],
      weak: ['child','children','kids','son','daughter','minor','baby','separated','divorce','parent','father','mother','access','see']
    },
    sections: ['Guardians and Wards Act Sec 7, 8, 17, 25','Hindu Minority and Guardianship Act Sec 6, 13','Sec 26 Hindu Marriage Act','POCSO Act (if abuse involved)','BNS (if abduction)'],
    documents: [
      { name: "Child's Birth Certificate", critical: true },
      { name: 'Marriage Certificate of Parents', critical: true },
      { name: 'Proof of Income/Ability to Care for Child', critical: true },
      { name: 'Proof of Residence', critical: true },
      { name: 'School Records of Child', critical: false },
      { name: 'Medical Records (if health issue)', critical: false },
      { name: 'FIR Copy (if abduction or violence involved)', critical: false }
    ],
    probingQuestions: [
      { q: 'What is the age and gender of the child?', tip: 'For children below 5, courts typically prefer maternal custody.' },
      { q: 'Is there any allegation of abuse or neglect against either parent?', tip: 'POCSO or DV Act complaints change the nature of the case significantly.' },
      { q: 'What is the current living arrangement of the child?', tip: 'Courts prefer continuity and stability for the child.' },
      { q: 'Are you seeking interim (temporary) custody or permanent custody?', tip: 'Interim custody can be obtained quickly while the main case proceeds.' },
      { q: 'Is the other parent in a different city or country?', tip: 'If abroad, Hague Convention (if applicable) or NRI custody laws may apply.' },
      { q: 'Does the child express any preference? (for children above 9-10 years)', tip: "Courts consider child's preference when the child is old enough to express one." }
    ],
    contextualQuestions: ['family'],
    limitation: 'File at earliest – urgent for child welfare',
    urgency: 'high',
    multiLawCompatible: ['Family – Divorce (Contested)','Family – Mutual Consent Divorce','Family – Maintenance / Alimony']
  },

  {
    caseType: 'Family – Maintenance / Alimony',
    lawCategory: 'Family',
    actName: 'Hindu Marriage Act Sec 24 & 25 / BNSS Sec 144 (formerly CrPC Sec 125)',
    keywords: {
      exact: ['claiming maintenance from husband','wife claiming alimony','husband not paying maintenance','monthly maintenance order','interim maintenance','alimony not paid','child maintenance not given','maintenance under 125 crpc','permanent alimony','maintenance from ex husband'],
      strong: ['maintenance','alimony','interim maintenance','monthly support','financial support','not maintained','refusing maintenance','maintenance petition','maintenance order','neglected wife','dependent children','breadwinner','destitute','unable to maintain herself'],
      weak: ['money','support','husband','wife','children','financial','monthly','not giving','refusing','separated','abandoned']
    },
    sections: ['BNSS Sec 144 (formerly CrPC Sec 125)','HMA Sec 24 (pendente lite)','HMA Sec 25 (permanent alimony)','DV Act Sec 20 (monetary relief)','Muslim Women Protection Act (for Muslim)'],
    documents: [
      { name: 'Marriage Certificate', critical: true },
      { name: "Proof of Income (salary / ITR of spouse)", critical: true },
      { name: "Proof of Applicant's Inability to Maintain (affidavit)", critical: true },
      { name: "Child's Birth Certificate (if claiming for children)", critical: false },
      { name: 'Bank statements (to show financial need)', critical: false }
    ],
    probingQuestions: [
      { q: 'Are you currently separated or divorced?', tip: 'Section 144 BNSS maintenance can be claimed even during marriage if desertion/cruelty proven.' },
      { q: 'Does your spouse have income / assets? What is approximate monthly income?', tip: 'Courts award maintenance as a % of spouse\'s income (typically 15-25%).' },
      { q: 'Do you have minor children who need support?', tip: "Children's maintenance is in addition to spousal maintenance." },
      { q: 'Has a maintenance order been passed before?', tip: 'You can apply to vary/enhance an earlier maintenance order.' }
    ],
    contextualQuestions: ['family'],
    limitation: 'File within 3 years from denial',
    urgency: 'high',
    multiLawCompatible: ['Family – Divorce (Contested)','Family – Child Custody / Guardianship','Family – Domestic Violence']
  },

  {
    caseType: 'Family – Domestic Violence',
    lawCategory: 'Family',
    actName: 'Protection of Women from Domestic Violence Act, 2005',
    quickTip: 'A Protection Officer or Magistrate under the DV Act can issue a same-day Protection Order. Filing an FIR is optional but helpful.',
    keywords: {
      exact: ['husband beating me','physical violence by husband','domestic violence complaint','abused by husband','husband threatening to kill','in-laws harassing','protection order against husband','thrown out of home by husband','mental torture by in-laws','dowry demand','dowry harassment','dowry torture','498a','section 498a','498 a','498-a','pwdva complaint','dv act complaint','domestic violence act','sec 498','husband hits me','husband beats me','pati maar raha hai'],
      strong: ['domestic violence','physical abuse','mental abuse','emotional abuse','dowry','harassment','threatened','violence at home','beaten','assault','shelter home','protection order','restraining order','in-laws','father-in-law','mother-in-law','marital rape','economic abuse','isolation','controlling behaviour','stridhan','jewellery taken','residence order','dv case','cruelty by husband'],
      weak: ['abuse','violence','hurt','fear','safe','scared','beaten','husband','in-laws','home','threat','dowry','unsafe','maar','peet','dhak','maar raha','darr','dara','peeta']
    },
    sections: ['DV Act Sec 12 (Application)','Sec 18 (Protection Order)','Sec 19 (Residence Order)','Sec 20 (Monetary Relief)','Sec 21 (Custody Order)','BNS Sec 85 (Dowry Demand)','BNS Sec 86 (Cruelty)'],
    documents: [
      { name: 'Medical reports (injuries)', critical: true },
      { name: 'Photographs of injuries / property damage', critical: true },
      { name: 'Police complaint / FIR copy', critical: false },
      { name: 'Domestic Incident Report (DIR)', critical: false },
      { name: 'Proof of Residence in matrimonial home', critical: true },
      { name: 'Messages/call logs showing threats', critical: false }
    ],
    probingQuestions: [
      { q: 'Is the violence ongoing or has it stopped?', tip: 'Ongoing violence: approach Protection Officer / Magistrate immediately for emergency relief.' },
      { q: 'What type of abuse? (Physical / Mental / Economic / Sexual)', tip: 'DV Act covers all forms of abuse including economic deprivation and verbal threats.' },
      { q: 'Do you have a place to stay safely right now?', tip: 'You have the right to remain in the matrimonial/shared household under Sec 19.' },
      { q: 'Have you filed an FIR or police complaint?', tip: 'FIR is optional but strengthens the DV case. You can also directly approach Magistrate.' },
      { q: 'Are children involved? Are they safe?', tip: 'Custody and protection of children can be sought simultaneously under DV Act.' }
    ],
    contextualQuestions: ['family'],
    limitation: 'No strict limitation – file as soon as possible',
    urgency: 'high',
    multiLawCompatible: ['Family – Divorce (Contested)','Family – Maintenance / Alimony','Criminal – BNS (Assault/Cruelty)']
  },

  {
    caseType: 'Family – Judicial Separation / Restitution of Conjugal Rights',
    lawCategory: 'Family',
    actName: 'Hindu Marriage Act Sec 9 & 10',
    keywords: {
      exact: ['restitution of conjugal rights','judicial separation petition','husband left matrimonial home','wife refusing to come back','spouse not returning home','legal separation without divorce','petition for conjugal rights'],
      strong: ['judicial separation','conjugal rights','matrimonial home abandoned','refused to cohabit','refusing to live together','withdrawn from society','without reasonable excuse','separated but not divorced'],
      weak: ['separation','living apart','not coming home','refused','left home','separate maintenance','wife left','husband left']
    },
    sections: ['HMA Sec 9 (Restitution of Conjugal Rights)','HMA Sec 10 (Judicial Separation)','CPC Order 21 (Execution of decree)'],
    documents: [
      { name: 'Marriage Certificate', critical: true },
      { name: 'Proof of Last Residence Together', critical: true },
      { name: 'Correspondence / Messages showing refusal', critical: false },
      { name: 'Witness Affidavits', critical: false }
    ],
    probingQuestions: [
      { q: 'How long has the separation been going on?', tip: 'For Sec 9 (restitution): must show withdrawal without reasonable excuse.' },
      { q: 'Has the other spouse given any reason for not returning?', tip: 'Cruelty, adultery, or other reasonable cause is a defence to Sec 9 petition.' },
      { q: 'Are you seeking to continue the marriage or use this as a step toward divorce?', tip: 'Sec 9 decree can convert into divorce if not complied with within 1 year.' }
    ],
    contextualQuestions: ['family'],
    limitation: 'File promptly',
    urgency: 'medium',
    multiLawCompatible: ['Family – Divorce (Contested)','Family – Maintenance / Alimony']
  },

  // SUCCESSION LAWS
  {
    caseType: 'Property – Hindu Succession / Inheritance Dispute',
    lawCategory: 'Family & Succession',
    actName: 'Hindu Succession Act, 1956 (Amended 2005)',
    keywords: {
      exact: ['father died without a will','mother died without will','no will was left','died intestate','ancestral property dispute','daughter right in property','son refusing to give share','brothers not giving share','sisters not giving share','father passed away no will','inheritance dispute','coparcenary rights','equal share in property','hindu succession','property after father death','property after mother death','property after husband death'],
      strong: ['father died','mother died','husband died','parent died','passed away','no will','without will','died without','ancestral property','ancestral land','grandfather property','grandmother property','family property','joint family','inherited property','huf','hindu undivided family','coparcener','daughter share','daughter rights','legal heir','legal heirs','property distribution','property division after death','share in property','succession','inherit','inheritance','intestate','class i heir','brothers denying','relatives claiming','vineeta sharma'],
      weak: ['died','death','property','land','house','plot','share','family','father','mother','brother','sister','uncle','relative','dispute','claiming','right','entitled','unfair','not giving']
    },
    sections: ['Sec 6 (Daughter as Coparcener)','Sec 8 (General Rules of Succession)','Sec 14 (Property of Hindu Female)','Sec 15 (Female Intestate Succession)','Sec 30 (Testamentary Succession)'],
    documents: [
      { name: 'Death Certificate of Deceased', critical: true },
      { name: 'Property Documents / Sale Deed / Title Deed', critical: true },
      { name: 'Family Tree / Succession Certificate', critical: true },
      { name: 'Proof of Relationship (Birth/Marriage Certificates)', critical: true },
      { name: 'Will (if any)', critical: false },
      { name: 'Mutation Records', critical: false },
      { name: 'Property Tax Receipts', critical: false }
    ],
    probingQuestions: [
      { q: 'Was the deceased Hindu (includes Buddhist, Jain, Sikh)?', tip: 'Hindu Succession Act applies to Hindus. Other religions have separate succession laws.' },
      { q: 'Did the deceased die without leaving a Will (intestate)?', tip: 'If no Will, intestate succession rules under HSA 1956 apply.' },
      { q: 'Is the property ancestral or self-acquired by the deceased?', tip: 'Post-2005: daughters have equal rights in ancestral (coparcenary) property as sons.' },
      { q: 'Who are the Class I legal heirs? (Sons, daughters, widow, mother)', tip: 'Class I heirs inherit equally.' },
      { q: 'Did the death occur before or after 9th September 2005?', tip: 'The 2005 Amendment gave daughters equal coparcenary rights.' },
      { q: 'Are you a daughter claiming equal share that brothers are denying?', tip: 'Under Sec 6 (post-2005), daughters are coparceners with the same rights as sons.' }
    ],
    contextualQuestions: ['property','succession'],
    limitation: '12 years from the date right to property accrues',
    urgency: 'medium',
    multiLawCompatible: ['Civil – Partition Suit','Succession – Will Dispute / Probate']
  },

  {
    caseType: 'Succession – Will Dispute / Probate',
    lawCategory: 'Succession',
    actName: 'Indian Succession Act, 1925 + Hindu Succession Act, 1956',
    keywords: {
      exact: ['will is being challenged','will is disputed','contesting the will','suspicious will','forged will','fake will','will probate','probate of will','letters of administration','executor of will','will not genuine','undue influence in will','will made under pressure','successor certificate','legal heir certificate','succession certificate'],
      strong: ['will','probate','executor','testator','bequest','inheritance','contested will','challenge will','letters of administration','succession certificate','legal heir','disputed will','forged','codicil','testamentary','intestate succession','grant of probate','undue influence','mental capacity','signature on will'],
      weak: ['property','death','died','estate','assets','left behind','father died','mother died','grandmother','grandfather','document']
    },
    sections: ['Indian Succession Act Sec 57 (Probate)','Sec 212 (Right to obtain certificate)','Sec 213 (Right as executor)','Hindu Succession Act Sec 30','CPC Sec 276–295 (Probate procedure)'],
    documents: [
      { name: 'Original Will', critical: true },
      { name: 'Death Certificate of Testator', critical: true },
      { name: 'Proof of Relationship to Deceased', critical: true },
      { name: 'Property Documents mentioned in Will', critical: true },
      { name: 'Medical records (testamentary capacity)', critical: false },
      { name: 'Witness statements (attesting witnesses)', critical: false },
      { name: 'Registration certificate of Will (if registered)', critical: false }
    ],
    probingQuestions: [
      { q: 'Is the will registered or unregistered?', tip: 'Registered wills are harder to challenge. Unregistered wills are still valid but easier to dispute.' },
      { q: 'On what ground is the will being challenged? (Forgery / Undue influence / Mental incapacity)', tip: 'Each ground requires specific evidence.' },
      { q: 'Were proper witnesses present when the will was signed?', tip: 'Two witnesses must attest the will under Indian Succession Act Sec 63.' },
      { q: 'Was the testator of sound mind at the time of making the will?', tip: 'Medical records, bank transactions, and witness testimony used to establish mental capacity.' },
      { q: 'Is probate required for this property?', tip: 'Probate is mandatory in some states (e.g., Maharashtra, West Bengal) for immovable property.' }
    ],
    contextualQuestions: ['succession','property'],
    limitation: '12 years from death of testator',
    urgency: 'medium',
    multiLawCompatible: ['Property – Hindu Succession / Inheritance Dispute','Civil – Partition Suit']
  },

  // IT ACT / CYBER FRAUDS
  {
    caseType: 'Cyber – Online Fraud / Financial Cyber Crime',
    lawCategory: 'Cyber & IT',
    actName: 'IT Act 2000 (Amended 2008) + BNS 2023',
    quickTip: 'Report immediately at cybercrime.gov.in or call 1930. Freeze beneficiary account within 24 hours for best recovery chance.',
    keywords: {
      exact: ['online fraud','cyber fraud','lost money online','cheated online','phishing attack','upi fraud','bank fraud online','otp fraud','fake investment scheme','ponzi scheme online','online scam','crypto fraud','digital payment fraud','sim swapping fraud','vishing call fraud','aadhaar otp misused','money transferred by fraud','1930 cyber helpline','cybercrime.gov.in','paytm fraud','google pay fraud','phonepe fraud','bhim upi fraud','neft fraud','rtgs fraud','imps fraud','net banking fraud'],
      strong: ['cyber fraud','online fraud','internet fraud','digital fraud','phishing','upi','bank hacked','account hacked','otp shared','scam','fake website','impersonation','identity theft','cloned card','card skimming','account drained','money stolen online','cybercrime','cyber police','national cyber crime helpline','freeze account','beneficiary fraud','transaction fraud','voice cloning fraud','deepfake fraud','it act 66c','it act 66d','section 66c','section 66d','1930 helpline'],
      weak: ['cheated','fraud','scam','stolen','lost money','online','internet','digital','bank','money','transfer','hack','paise gaye','thagi','nakli','fake call']
    },
    sections: ['IT Act Sec 43 (Damage to computer)','Sec 66 (Computer related offences)','Sec 66C (Identity theft)','Sec 66D (Cheating by impersonation)','BNS Sec 316 (Cheating)','BNS Sec 318 (Cheating by personation)'],
    documents: [
      { name: 'Bank statements showing fraudulent transactions', critical: true },
      { name: 'Screenshots of fake website/messages/calls', critical: true },
      { name: 'Transaction ID / UTR number', critical: true },
      { name: 'Phone call logs', critical: false },
      { name: 'Cybercrime complaint acknowledgement (cybercrime.gov.in)', critical: false }
    ],
    probingQuestions: [
      { q: 'What amount was lost and through which platform (UPI/Bank/Crypto)?', tip: 'Different platforms have different reversal and complaint mechanisms.' },
      { q: 'When did the fraud occur? (Within 24 hours is critical)', tip: 'Report to bank and cybercrime within 24 hours for highest chance of reversal.' },
      { q: 'Have you reported at cybercrime.gov.in or helpline 1930?', tip: 'National Cyber Crime Reporting Portal (NCCRP) is the official channel. Helpline: 1930.' },
      { q: 'Did you share OTP/password voluntarily or was your device compromised?', tip: 'Voluntarily sharing OTP reduces bank\'s liability but still constitutes fraud by the caller.' },
      { q: 'Can you identify the fraudster (name/account number/phone)?', tip: 'Even partial details can help trace. Bank can freeze beneficiary account on complaint.' }
    ],
    contextualQuestions: ['cyber'],
    limitation: 'Report within 24 hours to bank; FIR within 3 years',
    urgency: 'high',
    multiLawCompatible: ['Criminal – BNS (Fraud / Cheating)']
  },

  {
    caseType: 'Cyber – Online Harassment / Cyberstalking / Defamation',
    lawCategory: 'Cyber & IT',
    actName: 'IT Act 2000 Sec 66A, 67 + BNS 2023',
    keywords: {
      exact: ['online harassment','cyber bullying','cyberstalking','trolling harassment','morphed photos circulated','deepfake misuse','revenge porn','intimate images shared without consent','online defamation','fake news spread about me','impersonating me online','fake social media profile of me','threats on social media'],
      strong: ['cyberstalking','online harassment','cyber harassment','digital harassment','social media harassment','fake profile','impersonation online','defamation online','morphed images','intimate images','revenge porn','non-consensual sharing','obscene content','threatening messages online','bullying online','trolling','doxing'],
      weak: ['harassed','stalked','threatened','defamed','fake','images','social media','online','photos','messages','threatening']
    },
    sections: ['IT Act Sec 66A (Offensive messages)','Sec 67 (Obscene material)','Sec 67A (Sexually explicit)','BNS Sec 356(2) (Criminal intimidation)','BNS Sec 351 (Defamation)','BNS Sec 77 (Voyeurism)','POCSO (if minor)'],
    documents: [
      { name: 'Screenshots of harassing messages/posts', critical: true },
      { name: 'URL links of defamatory content', critical: true },
      { name: 'Proof of Identity of Victim', critical: true },
      { name: 'Profile screenshots before deletion', critical: true },
      { name: 'Chat history / email threads', critical: false }
    ],
    probingQuestions: [
      { q: 'Is the harasser known to you or anonymous?', tip: 'If known: direct FIR possible. If anonymous: Cyber Cell can trace via IP address.' },
      { q: 'What is the nature of the content? (Defamatory/Obscene/Threatening)', tip: 'Different sections apply depending on the nature of content.' },
      { q: 'Have you preserved all evidence (screenshots, URLs)?', tip: 'Take screenshots immediately – content may be deleted. Note date/time stamps.' },
      { q: 'Has the content been reported to the platform (Facebook/Instagram/Google)?', tip: 'Platforms must take down content within 72 hours of government order.' }
    ],
    contextualQuestions: ['cyber'],
    limitation: '3 years',
    urgency: 'high',
    multiLawCompatible: ['Criminal – BNS (Assault/Cruelty)','Family – Domestic Violence']
  },

  {
    caseType: 'Cyber – Data Theft / Hacking / Corporate Espionage',
    lawCategory: 'Cyber & IT',
    actName: 'IT Act 2000 Sec 43, 66, 72 + BNS 2023',
    keywords: {
      exact: ['company data stolen','employee stole data','database hacked','server hacked','ransomware attack','malware attack','confidential data leaked','trade secrets stolen','intellectual property stolen online','unauthorized access to systems','ddos attack on website'],
      strong: ['hacking','hacked','data breach','data theft','ransomware','malware','corporate espionage','unauthorized access','computer crime','data leaked','trade secret','confidential info stolen','password hacked','network intrusion','cyber attack business'],
      weak: ['stolen','hacked','breach','data','server','system','access','leaked','compromised','attack','intrusion']
    },
    sections: ['IT Act Sec 43 (Computer damage)','Sec 43A (Data protection)','Sec 66 (Hacking)','Sec 66B (Stolen computer resource)','Sec 72 (Breach of confidentiality)','BNS Sec 316 (Cheating)'],
    documents: [
      { name: 'IT Audit Report showing breach', critical: true },
      { name: 'Server logs / Access logs', critical: true },
      { name: 'Evidence of data stolen (file names, database records)', critical: true },
      { name: 'Forensic report from IT team', critical: false }
    ],
    probingQuestions: [
      { q: 'Is this an individual attack or organised cybercrime gang?', tip: 'Organised attacks may involve state actors or criminal networks – escalate to CERT-In.' },
      { q: 'Have you reported to CERT-In (Indian Computer Emergency Response Team)?', tip: 'CERT-In must be notified of all data breaches under IT Rules 2013.' },
      { q: 'Is there financial loss or reputational harm?', tip: 'Quantify the loss for claim under IT Act Sec 43A.' }
    ],
    contextualQuestions: ['cyber','business'],
    limitation: '3 years',
    urgency: 'high',
    multiLawCompatible: ['Criminal – BNS (Fraud / Cheating)']
  },

  // BNS / BNSS – CRIMINAL
  {
    caseType: 'Criminal – BNS (Fraud / Cheating)',
    lawCategory: 'Criminal',
    actName: 'Bharatiya Nyaya Sanhita, 2023 (Sec 316–318) – replaces IPC Sec 415–420',
    quickTip: 'File an FIR at the nearest police station. Also file a civil suit for recovery simultaneously — both can run in parallel.',
    keywords: {
      exact: ['cheated by contractor','builder cheated me','fraud by company','cheating case','fraud case','section 420','section 316 bns','deceived me and took money','promised goods never delivered','took advance and ran away','fraudulent misrepresentation','fake investment scam','ponzi scheme','chit fund fraud','advance taken and no work done','contract fraud','ipc 420','420 case','dhoka','fraud fir','thag liya','cheat case','bns 316','bns 318'],
      strong: ['cheating','fraud','deceived','misrepresentation','false promise','dishonest','took money','no delivery','fake documents','forged signature','dishonoured cheque','ni act','matri­monial fraud','investment fraud','multi-level marketing fraud','pyramid scheme','real estate fraud','job fraud','advance fee fraud','cheating by impersonation','cheque bounce','bounced cheque'],
      weak: ['cheated','lied','fraud','scam','money taken','not returned','promise broken','fake','forged','dishonest','deceit','thagi','dhoka','nakli','jhoota','paisa liya']
    },
    sections: ['BNS Sec 316 (Cheating)','BNS Sec 317 (Cheating by false personation)','BNS Sec 318 (Cheating – enhanced punishment)','NI Act Sec 138 (Dishonoured cheque)','BNS Sec 303 (Theft)','BNS Sec 308 (Extortion)'],
    documents: [
      { name: 'Agreement / Contract (written proof of promise)', critical: true },
      { name: 'Payment Receipts / Bank Transfer proof', critical: true },
      { name: 'Communications (emails/WhatsApp/letters)', critical: true },
      { name: 'Bounced Cheque + Bank Return Memo (if NI Act)', critical: false },
      { name: 'Witness statements', critical: false }
    ],
    probingQuestions: [
      { q: 'What was the fraudulent act? (False promise / Fake documents / Impersonation)', tip: 'BNS Sec 318: cheating with fraudulent intent to cause wrongful loss carries 7 years imprisonment.' },
      { q: 'What is the total amount of loss?', tip: 'Amount determines whether to go to Magistrate Court or Sessions Court.' },
      { q: 'Is there a cheque that has bounced?', tip: 'Dishonoured cheque: mandatory legal notice within 30 days; complaint within 1 month thereafter.' },
      { q: 'Do you have written evidence of the transaction?', tip: 'Written contract, receipts, and messages are critical for cheating cases.' }
    ],
    contextualQuestions: ['criminal'],
    limitation: '3 years (civil); no limitation for serious criminal cases',
    urgency: 'high',
    multiLawCompatible: ['Cyber – Online Fraud / Financial Cyber Crime']
  },

  {
    caseType: 'Criminal – BNS (Assault / Hurt / Grievous Hurt)',
    lawCategory: 'Criminal',
    actName: 'Bharatiya Nyaya Sanhita, 2023 Sec 74, 115, 117, 118',
    keywords: {
      exact: ['physically assaulted','beaten up badly','grievous hurt','acid attack','stabbed','knife attack','gang attack','mob lynching','road rage attack','hit and run assault','communal violence','section 323','assault complaint'],
      strong: ['assault','beaten','attacked','hurt','injury','fracture','grievous hurt','bodily harm','physical attack','violence','battered','acid','burn','stabbed','shot','threat of violence'],
      weak: ['attacked','hit','hurt','injured','pain','hospital','medical','police complaint','fir','assault','fight','altercation']
    },
    sections: ['BNS Sec 115 (Voluntarily causing hurt)','BNS Sec 117 (Voluntarily causing grievous hurt)','BNS Sec 118 (Grievous hurt by dangerous weapons)','BNS Sec 74 (Assault or criminal force)','BNS Sec 127 (Attempt to murder)','BNSS Sec 173 (FIR)'],
    documents: [
      { name: 'FIR Copy', critical: true },
      { name: 'Medical Certificate / Hospital Records', critical: true },
      { name: 'Photographs of injuries', critical: true },
      { name: 'Witness Names and Statements', critical: false },
      { name: 'CCTV footage (if available)', critical: false }
    ],
    probingQuestions: [
      { q: 'Has an FIR been registered? Which police station?', tip: 'FIR should be registered at the nearest police station. If refused, approach Magistrate.' },
      { q: 'What is the nature and severity of injuries?', tip: 'Grievous hurt (fracture, loss of sense, disfigurement) carries higher punishment up to 7 years.' },
      { q: 'Are the attackers known to you?', tip: 'Known attackers: Section 160 BNSS allows police to arrest. Unknown: investigation with CCTV etc.' },
      { q: 'Were there any witnesses to the attack?', tip: 'Eyewitness testimony combined with medical evidence is crucial.' }
    ],
    contextualQuestions: ['criminal'],
    limitation: 'File FIR immediately; limitation 3 years for civil claim',
    urgency: 'high',
    multiLawCompatible: ['Family – Domestic Violence','Criminal – BNS (Fraud / Cheating)']
  },

  {
    caseType: 'Criminal – BNSS (Bail / Anticipatory Bail / Criminal Procedure)',
    lawCategory: 'Criminal',
    actName: 'Bharatiya Nagarik Suraksha Sanhita, 2023 – replaces CrPC',
    quickTip: 'For anticipatory bail, approach the Sessions Court urgently. If no chargesheet in 60/90 days, apply for default bail under BNSS Sec 479.',
    keywords: {
      exact: ['anticipatory bail','regular bail','bail application','arrested by police','police arrested my relative','sent to judicial custody','remand extended','chargesheet filed against me','accused in criminal case','wrongly arrested','false case filed','bail hearing','bnss 482','crpc 438','section 482 bnss','bnss 479','crpc 436','crpc 437','default bail','zero fir','giraftari','giraftaar','police ne pakda','false fir','jhooth case'],
      strong: ['bail','anticipatory bail','regular bail','arrested','custody','police custody','judicial custody','remand','chargesheet','accused','fir filed','criminal case','trial','acquittal','bailable offence','non-bailable','sessions court','high court bail','police torture','illegal detention','habeas corpus','surety','personal bond','cashless bail','sec 187 bnss','24 hours production','magistrate production'],
      weak: ['arrested','jail','prison','custody','police','case','court','criminal','accused','bail','charge','offence','pakda','phand','giraft','thana','daroga','fir likhi']
    },
    sections: ['BNSS Sec 479 (Bail)','Sec 482 (Anticipatory Bail)','Sec 187 (Police custody limit 24h)','Sec 173 (FIR)','Sec 223 (Chargesheet)','Sec 528 (Inherent powers of HC)','Sec 360 (Discharge)','Sec 432 (Acquittal)'],
    documents: [
      { name: 'FIR Copy', critical: true },
      { name: 'Arrest Memo', critical: true },
      { name: 'Remand Order', critical: false },
      { name: 'Chargesheet (if filed)', critical: false },
      { name: 'Identity Proof of Accused', critical: true },
      { name: 'Character Certificates', critical: false },
      { name: 'Surety documents (for bail)', critical: false }
    ],
    probingQuestions: [
      { q: 'Is the person arrested or just summoned/noticed?', tip: 'If only summoned, anticipatory bail may still be sought as a precaution.' },
      { q: 'What is the offence alleged? Is it bailable or non-bailable?', tip: 'Bailable offences: bail as of right. Non-bailable: at court discretion.' },
      { q: 'Which court is handling the case?', tip: 'Regular bail: Magistrate Court. Anticipatory bail: Sessions Court or High Court.' },
      { q: 'Has the chargesheet been filed or is the investigation ongoing?', tip: 'Default bail available under BNSS Sec 479 if chargesheet not filed within 60/90 days.' }
    ],
    contextualQuestions: ['criminal'],
    limitation: 'Anticipatory bail: before arrest; Regular bail: no limitation',
    urgency: 'high',
    multiLawCompatible: ['Criminal – BNS (Fraud / Cheating)','Criminal – BNS (Assault / Hurt)']
  },

  // TRANSFER OF PROPERTY ACT
  {
    caseType: 'Property – Transfer of Property / Sale Deed Dispute',
    lawCategory: 'Property',
    actName: 'Transfer of Property Act, 1882 + Registration Act, 1908',
    keywords: {
      exact: ['sale deed dispute','property transfer cheated','unregistered sale deed','property sold without my consent','fraudulent property transfer','forged sale deed','signature forged on property document','power of attorney misused','property registered without payment','gift deed dispute','relinquishment deed challenged','specific performance of sale','seller backing out of deal'],
      strong: ['sale deed','transfer of property','registration','property fraud','power of attorney','gift deed','property dispute','title deed','conveyance deed','possession not given','money paid property not transferred','property agreement','sale agreement','token money dispute','specific performance','agreement to sell','seller defaulting'],
      weak: ['property','land','plot','flat','house','transfer','sale','buy','registration','stamp duty','document','deed','agreement']
    },
    sections: ['TPA Sec 54 (Sale)','Sec 55 (Rights / Duties of Buyer & Seller)','Sec 58 (Mortgage)','Sec 105 (Lease)','Registration Act Sec 17 (Compulsory registration)','Specific Relief Act Sec 10 (Specific performance)','BNS Sec 316 (Cheating)'],
    documents: [
      { name: 'Sale Agreement / Agreement to Sell', critical: true },
      { name: 'Title Deed / Mother Deed', critical: true },
      { name: 'Payment Receipts (tokens, installments)', critical: true },
      { name: 'Registration documents', critical: true },
      { name: 'Encumbrance Certificate', critical: false },
      { name: 'Khata / Patta records', critical: false },
      { name: 'Power of Attorney (if involved)', critical: false }
    ],
    probingQuestions: [
      { q: 'Was there a registered Sale Agreement / Agreement to Sell?', tip: 'Unregistered agreements: enforceable but weaker in court. Registration is crucial.' },
      { q: 'What portion of the sale price has been paid?', tip: 'Full payment with proof strengthens specific performance claim.' },
      { q: 'Has the sale deed been registered at Sub-Registrar\'s office?', tip: 'Transfer of immovable property above ₹100 must be registered to be valid (Sec 17).' },
      { q: 'Is there a Power of Attorney (PoA) involved?', tip: 'PoA can be revoked. Check if PoA is valid and not cancelled.' },
      { q: 'Is the title clear? Any prior encumbrances or loans on the property?', tip: 'Title search + Encumbrance Certificate (EC) from Sub-Registrar office is mandatory.' }
    ],
    contextualQuestions: ['property'],
    limitation: '3 years from breach (Specific Performance); 12 years (Possession)',
    urgency: 'high',
    multiLawCompatible: ['Property – Hindu Succession / Inheritance Dispute','Criminal – BNS (Fraud / Cheating)','Civil – Specific Performance / Declaration']
  },

  // PROPERTY
  {
    caseType: 'Property – Boundary Dispute / Encroachment',
    lawCategory: 'Property',
    actName: 'Transfer of Property Act, 1882 + CPC Order 39',
    keywords: {
      exact: ['neighbour encroached','neighbour built wall on my land','illegal construction on my land','boundary dispute with neighbour','encroachment on my property','land grabbing','neighbour crossed boundary','boundary wall dispute'],
      strong: ['encroachment','encroached','boundary','boundary wall','neighbour dispute','trespassing','illegal construction','unauthorized construction','wall on my property','land grabbing','occupied my land','my land taken','disputed land','survey report','mutation','neighbour','boundary stone'],
      weak: ['wall','construction','fence','property line','plot','land','neighbour','dispute','my land','my property','adjacent','next door','boundary']
    },
    sections: ['Sec 6 TPA','Order 39 Rule 1 & 2 CPC (Temporary Injunction)','Specific Relief Act Sec 38','Easements Act'],
    documents: [
      { name: 'Property Deed / Sale Deed', critical: true },
      { name: 'Survey Report / Mutation Record', critical: true },
      { name: 'Photographs of Encroachment', critical: true },
      { name: 'Property Tax Receipts', critical: false },
      { name: 'Municipal Map / Approved Layout', critical: false }
    ],
    probingQuestions: [
      { q: 'Is the construction ongoing or already completed?', tip: 'Ongoing construction: emergency injunction possible under Order 39 CPC within days.' },
      { q: 'Do you have a recent survey report confirming boundaries?', tip: 'A survey report from a government-licensed surveyor is the strongest evidence.' },
      { q: 'Have you sent a legal notice to the neighbour?', tip: 'A legal notice is usually the first step before approaching the court.' }
    ],
    contextualQuestions: ['property'],
    limitation: '12 years from date of encroachment',
    urgency: 'high',
    multiLawCompatible: ['Property – Hindu Succession / Inheritance Dispute']
  },

  {
    caseType: 'Property – Rent Dispute / Tenant Eviction',
    lawCategory: 'Property',
    actName: 'Rent Control Acts (State-specific) + Transfer of Property Act',
    keywords: {
      exact: ['tenant not paying rent','tenant refusing to vacate','evict tenant','landlord not returning deposit','landlord harassing tenant','illegal eviction','rent agreement dispute','security deposit not returned'],
      strong: ['tenant','landlord','eviction','rent arrears','rental agreement','lease agreement','lease violation','vacate','deposit','security deposit','rent not paid','illegal subletting','evict','notice to vacate','tenancy'],
      weak: ['flat','house','apartment','renting','rent','monthly','paying','not paying','not vacating','contract','notice','lease']
    },
    sections: ['State Rent Control Act','Sec 106 TPA (Notice of termination)','Order 21 Rule 35 CPC (Execution)'],
    documents: [
      { name: 'Rental Agreement / Lease Deed', critical: true },
      { name: 'Rent Receipts / Bank Statements', critical: true },
      { name: 'Notice to Vacate', critical: true },
      { name: 'Property Ownership Proof', critical: true }
    ],
    probingQuestions: [
      { q: 'How many months of rent are pending?', tip: 'Arrears strengthen the eviction case considerably.' },
      { q: 'Is there a written registered rental agreement?', tip: 'A registered agreement is the strongest evidence in court.' },
      { q: 'Have you sent a legal notice to vacate?', tip: 'Mandatory notice period (15–30 days) must be given before filing eviction suit.' }
    ],
    contextualQuestions: ['property'],
    limitation: '3 years from cause of action',
    urgency: 'medium',
    multiLawCompatible: ['Civil – Money Recovery / Debt Recovery','Property – RERA Disputes / Builder Fraud']
  },

  {
    caseType: 'Property – RERA Disputes / Builder Fraud',
    lawCategory: 'Property',
    actName: 'Real Estate (Regulation and Development) Act, 2016',
    keywords: {
      exact: ['builder not giving possession','flat not delivered on time','builder fraud','rera complaint','builder delaying construction','builder took money and disappeared','promised possession date not met','builder changed specifications','construction stopped'],
      strong: ['builder','developer','rera','possession delay','flat not delivered','apartment not ready','construction delay','builder cheating','booking cancelled','refund from builder','under-construction','real estate fraud','allotment letter','builder-buyer agreement'],
      weak: ['apartment','flat','property','booking','advance','construction','project','real estate','delayed','cheated','payment made']
    },
    sections: ['RERA Sec 18 (Penalty for delay)','Sec 31 (Complaints to Authority)','Sec 71 (Penalty for fraud)','Consumer Protection Act Sec 35'],
    documents: [
      { name: 'Booking Receipt / Allotment Letter', critical: true },
      { name: 'Builder-Buyer Agreement', critical: true },
      { name: 'Payment Receipts / Bank Statements', critical: true },
      { name: 'RERA Registration Certificate of Project', critical: true }
    ],
    probingQuestions: [
      { q: 'Is the project registered under RERA?', tip: 'RERA jurisdiction requires project registration.' },
      { q: 'What is the agreed possession date vs actual delay?', tip: 'Delay >2 months: entitled to refund with 10.75% interest, or compensation.' },
      { q: 'Total amount paid so far?', tip: 'You can claim full refund + interest for delayed possession.' }
    ],
    contextualQuestions: ['property'],
    limitation: '3 years from cause of action',
    urgency: 'medium',
    multiLawCompatible: ['Criminal – BNS (Fraud / Cheating)']
  },


  // CIVIL
  {
    caseType: 'Civil – Money Recovery / Debt Recovery',
    lawCategory: 'Civil',
    actName: 'Civil Procedure Code, 1908 + Recovery of Debts Act, 1993',
    keywords: {
      exact: ['money not returned','loan not repaid','friend borrowed money not returning','partner took money and left','debt recovery','personal loan not paid','promissory note not honoured','cheque bounced for loan','business partner took money','advance not refunded'],
      strong: ['money recovery','debt recovery','loan recovery','unpaid loan','borrower defaulted','promissory note','money owed','cheque bounced','dishonoured cheque','emi default','principal not returned','guarantor liability','surety','recovery suit'],
      weak: ['money','loan','borrowed','lent','owe','debt','repay','default','not returned','not paid','recover','due']
    },
    sections: ['CPC Order 37 (Summary Suit for cheque)','CPC Sec 9 (Civil court jurisdiction)','NI Act Sec 138 (Cheque bounce)','Recovery of Debts Act Sec 19','Limitation Act Sec 3'],
    documents: [
      { name: 'Promissory Note / Loan Agreement', critical: true },
      { name: 'Bank Statements (showing loan transfer)', critical: true },
      { name: 'Bounced Cheque + Bank Return Memo', critical: false },
      { name: 'Messages/Emails acknowledging the debt', critical: false }
    ],
    probingQuestions: [
      { q: 'Is there a written agreement (promissory note / loan agreement)?', tip: 'Written evidence dramatically improves success. Oral loans require other proof.' },
      { q: 'What is the total amount including interest?', tip: 'Include interest at agreed rate or 6% per annum if not agreed.' },
      { q: 'Has a legal notice been sent?', tip: 'Legal notice is mandatory before filing for cheque bounce (NI Act Sec 138).' }
    ],
    contextualQuestions: ['civil'],
    limitation: '3 years from due date',
    urgency: 'medium',
    multiLawCompatible: ['Criminal – BNS (Fraud / Cheating)']
  },

  {
    caseType: 'Civil – Partition Suit',
    lawCategory: 'Civil',
    actName: 'Partition Act, 1893 + Hindu Succession Act, 1956',
    keywords: {
      exact: ['partition of property','want my share of property','joint property division','co-owner wants partition','property to be divided','partition deed','partition among brothers','family property partition','ancestral property partition'],
      strong: ['partition','co-owner','joint ownership','share in property','divided','property distribution','equal share','co-heir','partition suit','physical partition','sale of joint property','joint family property'],
      weak: ['share','property','divided','family','brothers','sisters','ownership','co-owner','relatives']
    },
    sections: ['Partition Act 1893','Order 20 Rule 18 CPC','Hindu Succession Act Sec 6','Specific Relief Act'],
    documents: [
      { name: 'Property Documents / Title Deeds', critical: true },
      { name: 'Proof of Co-ownership', critical: true },
      { name: 'Legal Heir Certificate / Family Tree', critical: true },
      { name: 'Mutation Records', critical: false }
    ],
    probingQuestions: [
      { q: 'How many co-owners / sharers are there?', tip: 'All co-owners must be made parties to the partition suit.' },
      { q: 'Is the property physically divisible or must it be sold?', tip: 'Court orders partition-in-kind if possible; else orders sale and division of proceeds.' },
      { q: 'Are all co-owners agreeable to partition?', tip: 'Mutual partition by registered deed is faster and cheaper than court partition.' }
    ],
    contextualQuestions: ['property'],
    limitation: '12 years',
    urgency: 'low',
    multiLawCompatible: ['Property – Hindu Succession / Inheritance Dispute','Succession – Will Dispute / Probate']
  },

  // ── NEW LAWS v4.0 ──────────────────────────────────────────────────────────

  // CHEQUE BOUNCE (standalone – high volume in India)
  {
    caseType: 'Criminal – Cheque Bounce (NI Act Sec 138)',
    lawCategory: 'Criminal',
    actName: 'Negotiable Instruments Act, 1881 – Section 138',
    quickTip: 'Send a legal notice within 30 days of dishonour. If no payment in 15 days, file complaint before Magistrate within 1 month.',
    keywords: {
      exact: ['cheque bounced','cheque dishonoured','cheque returned unpaid','cheque bounce case','section 138','ni act notice','dishonoured cheque','cheque returned by bank','insufficient funds cheque','cheque bounce notice','cheque not cleared','post dated cheque bounced','account closed cheque','stop payment cheque','cheque sec 138','138 ni act','negotiable instrument act 138','cheque wapas aaya','cheque nahi hua','sec 143a','143a interim compensation','section 138 ni act','cheque returned','legal notice cheque bounce','cheque case complaint','ni act case'],
      strong: ['cheque bounce','bounced cheque','dishonoured','insufficient funds','account closed','payment stopped','return memo','cheque return','legal notice 30 days','cheque complaint','138 notice','negotiable instrument','drawer','drawee','payee','cheque recovery','criminal complaint cheque','post-dated cheque','pdc','ecs bounce','nach bounce','mandate bounce','cheque issued for loan','section 138','ni act 138','cheque return memo','demand notice cheque'],
      weak: ['cheque','bounce','payment','returned','bank','money','recover','dishonour','demand notice','complaint','cheque wapas','cheque fail','cheque gaya','legal notice']
    },
    sections: ['NI Act Sec 138 (Dishonour of cheque)','Sec 139 (Presumption)','Sec 141 (Company liability)','Sec 142 (Cognizance)','Sec 143A (Interim compensation)','Sec 148 (Appellate court order)'],
    documents: [
      { name: 'Original Dishonoured Cheque', critical: true },
      { name: 'Bank Return Memo with reason', critical: true },
      { name: 'Legal Notice (sent within 30 days of dishonour)', critical: true },
      { name: 'Proof of Notice Delivery (courier/postal receipt)', critical: true },
      { name: 'Underlying Agreement / Invoice (basis for cheque)', critical: false },
      { name: 'Bank Statement showing deposit attempt', critical: false }
    ],
    probingQuestions: [
      { q: 'When was the cheque dishonoured and what was the reason given by bank?', tip: 'You must file complaint within 1 month of cause of action arising (after 15-day notice period expires).' },
      { q: 'Have you sent the mandatory 15-day legal notice?', tip: 'Legal notice must be sent within 30 days of dishonour. Failure to pay within 15 days creates the cause of action.' },
      { q: 'What is the cheque amount?', tip: 'Magistrate court jurisdiction regardless of amount. Interim compensation of 20% of cheque value available under Sec 143A.' },
      { q: 'Is the drawer an individual, partnership, or company?', tip: 'For company cheques, all directors who are in charge of business are liable under Sec 141.' }
    ],
    contextualQuestions: ['criminal','civil'],
    limitation: '1 month from expiry of 15-day notice period',
    urgency: 'high',
    multiLawCompatible: ['Civil – Money Recovery / Debt Recovery','Criminal – BNS (Fraud / Cheating)']
  },

  // PIL / WRIT PETITIONS
  {
    caseType: 'Constitutional – PIL / Writ Petition (High Court / Supreme Court)',
    lawCategory: 'Constitutional & Livelihood',
    actName: 'Constitution of India – Articles 226 & 32',
    keywords: {
      exact: ['file a pil','public interest litigation','writ petition high court','writ petition supreme court','article 226 petition','article 32 petition','fundamental right violated','habeas corpus','mandamus petition','certiorari petition','government authority not acting','illegal government order','contempt of court','constitutional challenge','challenge government policy'],
      strong: ['pil','public interest litigation','writ','habeas corpus','mandamus','certiorari','prohibition','quo warranto','fundamental rights','article 21','article 14','article 19','article 32','article 226','high court writ','supreme court','constitutional remedy','state action illegal','government inaction','violation of rights','arbitrary order','mala fide','natural justice','audi alteram partem'],
      weak: ['rights','government','illegal','arbitrary','court','high court','supreme court','fundamental','unconstitutional','authority','state']
    },
    sections: ['Article 32 (Right to Constitutional Remedies – SC)','Article 226 (High Court Writ Jurisdiction)','Article 21 (Life and Liberty)','Article 14 (Equality)','Article 19 (Freedom of Speech)','Contempt of Courts Act 1971'],
    documents: [
      { name: 'Impugned Government Order / Notification', critical: true },
      { name: 'Proof of Locus Standi (your standing/connection)', critical: true },
      { name: 'Prior Representations Made to Authority', critical: true },
      { name: 'Authority\'s Rejection / Non-response', critical: true },
      { name: 'Relevant Government Documents / RTI Reply', critical: false },
      { name: 'News Reports / Evidence of Public Interest (for PIL)', critical: false }
    ],
    probingQuestions: [
      { q: 'Is this a personal grievance (writ) or a matter of public interest (PIL)?', tip: 'PIL: no personal grievance needed; anyone can file for public interest. Writ: your rights must be personally affected.' },
      { q: 'Which authority / state actor has violated your rights?', tip: 'Only actions of the State (government/public authority) can be challenged under Art 226/32.' },
      { q: 'Have you exhausted all alternative remedies (admin appeals etc.)?', tip: 'Courts usually insist on exhausting alternative remedies before entertaining a writ petition.' },
      { q: 'Which court: High Court or Supreme Court?', tip: 'High Court: Art 226 (broader jurisdiction, faster). Supreme Court: Art 32 (only for FR violations, last resort).' }
    ],
    contextualQuestions: ['civil','criminal'],
    limitation: 'No fixed limitation but unreasonable delay is a ground for rejection',
    urgency: 'medium',
    multiLawCompatible: ['RTI – Right to Information Act']
  },

  // NRI / OVERSEAS INDIAN LAWS
  {
    caseType: 'NRI / OCI – Overseas Indian Legal Issues',
    lawCategory: 'NRI & International',
    actName: 'FEMA 1999 + Hindu Marriage Act + NRI Policy + Transfer of Property Act',
    keywords: {
      exact: ['nri property dispute','nri divorce india','overseas indian property','indian property abroad','nri investment india','fema violation','foreign exchange violation','oci card issues','nri bank account','nri wife abandoned','nri husband left india','property grabbed while nri was abroad','power of attorney misused by relative while nri','nri inheritance claim','nri maintenance claim india'],
      strong: ['nri','non resident indian','oci','overseas citizen','fema','foreign exchange','nre account','nro account','remittance india','property india nri','nri divorce','nri custody','nri maintenance','nri fraud','relative grabbed property','poa misused','power of attorney abuse','nri legal notice india','hague convention','child taken abroad','parental child abduction','international custody'],
      weak: ['abroad','overseas','foreign','usa','uk','canada','australia','gulf','dubai','nri','settled abroad','living outside india','visa','passport','foreign national']
    },
    sections: ['FEMA Sec 3, 6 (Foreign exchange transactions)','HMA Sec 13 (Divorce – NRI)','BNSS Sec 94 (Summons abroad)','Transfer of Property Act (property transactions)','Hindu Succession Act (NRI inheritance)','Hague Convention on Child Abduction (if applicable)'],
    documents: [
      { name: 'Passport / OCI Card', critical: true },
      { name: 'Property Documents (India)', critical: true },
      { name: 'Power of Attorney (if any given)', critical: true },
      { name: 'NRE/NRO Account Statements', critical: false },
      { name: 'FEMA/RBI Approval (for property transactions)', critical: false },
      { name: 'Marriage Certificate (for NRI matrimonial)', critical: false }
    ],
    probingQuestions: [
      { q: 'Which country are you currently residing in?', tip: 'Jurisdiction and service of summons/notices vary by bilateral treaties.' },
      { q: 'Is this a property matter, matrimonial matter, or FEMA/tax matter?', tip: 'Each area has specific rules for NRIs. Property: FEMA restrictions apply. Matrimonial: Indian courts have jurisdiction if marriage registered in India.' },
      { q: 'Has a Power of Attorney been misused in India?', tip: 'PoA fraud by relatives is extremely common for NRIs. File FIR + civil suit for cancellation immediately.' },
      { q: 'Is a child involved (NRI custody dispute)?', tip: 'Child taken abroad without consent: Hague Convention and urgent writ petition in India.' }
    ],
    contextualQuestions: ['property','family'],
    limitation: 'Varies by matter – act promptly given distance complications',
    urgency: 'high',
    multiLawCompatible: ['Property – Transfer of Property / Sale Deed Dispute','Family – Divorce (Contested)','Family – Child Custody / Guardianship']
  },

  // INTELLECTUAL PROPERTY
  {
    caseType: 'IP – Trademark / Copyright / Patent Dispute',
    lawCategory: 'Intellectual Property',
    actName: 'Trade Marks Act, 1999 + Copyright Act, 1957 + Patents Act, 1970',
    keywords: {
      exact: ['trademark infringement','my trademark copied','brand name copied','logo copied','copyright violation','my content stolen','my music copied','my book copied','patent infringement','design stolen','trade secret misappropriation','passing off','counterfeit goods','fake brand products','register trademark india','trademark registration','copyright registration','trademark passing off','design copied','tm registration challenge','copyright takedown','software piracy','online infringement'],
      strong: ['trademark','copyright','patent','intellectual property','ip infringement','brand name','logo','trade dress','counterfeit','piracy','plagiarism','design registration','geographical indication','passing off','trade secret','confidential information','ndas','licensing','royalty','infringement notice','cease and desist','ip court','dipp','ipab','design','infringement','deceptively similar','substantial similarity','registered trademark','patent claim','john doe order'],
      weak: ['brand','name','logo','design','content','music','book','invention','product','copy','stolen','plagiarised','fake','counterfeit','original','piracy']
    },
    sections: ['Trade Marks Act Sec 29 (Infringement)','Sec 134 (Jurisdiction)','Sec 135 (Relief)','Copyright Act Sec 51 (Infringement)','Sec 55 (Civil remedies)','Sec 63 (Criminal liability)','Patents Act Sec 48 (Rights of patentee)','Sec 104 (Suit for infringement)'],
    documents: [
      { name: 'Trademark Registration Certificate (if registered)', critical: true },
      { name: 'Proof of Prior Use (invoices, ads, social media dated)', critical: true },
      { name: 'Evidence of Infringement (photos, URLs, product samples)', critical: true },
      { name: 'Copyright Registration Certificate (if registered)', critical: false },
      { name: 'Patent Certificate / Publication Number', critical: false },
      { name: 'C&D Notice sent to infringer', critical: false }
    ],
    probingQuestions: [
      { q: 'Is the IP registered (trademark/copyright/patent)?', tip: 'Registration creates a presumption of ownership and enables infringement suits. Unregistered: passing-off or copyright suit possible.' },
      { q: 'What type of IP is involved? (Trademark/Copyright/Patent/Design)', tip: 'Each has a different forum, time limit, and remedy. All can claim injunction + damages.' },
      { q: 'Who is the infringer – a competitor, online marketplace, or individual?', tip: 'Online: DMCA / platform takedown + suit. Competitor: District Court/HC suit + injunction.' },
      { q: 'Are counterfeit/fake products being sold?', tip: 'Counterfeit goods: simultaneous criminal FIR (BNS Sec 418 – cheating by personation) and civil injunction.' }
    ],
    contextualQuestions: ['business','cyber'],
    limitation: '3 years from knowledge of infringement (civil); no limitation for criminal',
    urgency: 'medium',
    multiLawCompatible: ['Criminal – BNS (Fraud / Cheating)','Cyber – Data Theft / Hacking / Corporate Espionage']
  },

  // CIVIL – SPECIFIC PERFORMANCE / DECLARATION (commonly searched)
  {
    caseType: 'Civil – Specific Performance / Declaration',
    lawCategory: 'Civil',
    actName: 'Specific Relief Act, 1963 + Civil Procedure Code, 1908',
    keywords: {
      exact: ['specific performance of contract','seller refusing to execute sale deed','seller backing out of agreement','buyer refuses to complete deal','declaratory suit','declaration of title','injunction against construction','temporary injunction','permanent injunction','stay order property','injunction application','declaration of ownership'],
      strong: ['specific performance','declaratory relief','injunction','interim injunction','stay','status quo','agreement to sell','sale agreement breach','contract enforcement','decree for possession','suit for declaration','cloud on title','title dispute','illegal dispossession','trespass','ejectment','eviction suit','suit for possession'],
      weak: ['agreement','contract','sell','purchase','refused','breach','title','possession','injunction','court order','stay','dispute']
    },
    sections: ['Specific Relief Act Sec 10 (Specific performance)','Sec 34 (Declaratory decree)','Sec 37 (Temporary injunction)','Sec 38 (Perpetual injunction)','CPC Order 39 (Temporary injunctions)','CPC Order 21 (Execution)'],
    documents: [
      { name: 'Agreement to Sell / Contract', critical: true },
      { name: 'Payment Receipts / Proof of Part Performance', critical: true },
      { name: 'Legal Notice to Defaulting Party', critical: true },
      { name: 'Property Documents', critical: false },
      { name: 'Correspondence Showing Breach', critical: false }
    ],
    probingQuestions: [
      { q: 'Is there a written, signed agreement to sell?', tip: 'Specific performance requires a valid, enforceable contract. Oral agreements are harder to enforce.' },
      { q: 'Have you paid part or full consideration?', tip: 'Part performance under TPA Sec 53A gives equitable rights even without registered deed.' },
      { q: 'Is urgency needed (construction ongoing / seller approaching third party)?', tip: 'File for Temporary Injunction (Order 39 CPC) immediately to freeze the situation.' }
    ],
    contextualQuestions: ['property','civil'],
    limitation: '3 years from date of breach (Specific Relief)',
    urgency: 'high',
    multiLawCompatible: ['Property – Transfer of Property / Sale Deed Dispute','Property – Boundary Dispute / Encroachment']
  },

  // ── v4.0 NEW LAWS ─────────────────────────────────────────────────────────

  // MUSLIM PERSONAL LAW – DIVORCE / TRIPLE TALAQ
  {
    caseType: 'Family – Muslim Divorce / Triple Talaq / Nikah Dissolution',
    lawCategory: 'Family',
    actName: 'Muslim Personal Law (Shariat) Application Act, 1937 + Muslim Women (Protection of Rights on Marriage) Act, 2019',
    quickTip: 'Triple talaq (talaq-e-biddat) is now a criminal offence since 2019. A Muslim woman can also seek Khula (divorce by wife) through a court.',
    keywords: {
      exact: ['triple talaq','talaq e biddat','instant talaq','muslim divorce','nikah dissolution','khul divorce','khula','muta marriage','mehr not paid','mahr not given','iddat period maintenance','muslim wife abandoned','muslim woman divorce','muslim marriage act','muslim personal law divorce','shariat divorce','section 2 muslim women act','muslim women act 2019','talaq talaq talaq'],
      strong: ['muslim divorce','triple talaq','talaq','nikah','mehr','mahr','iddat','khula','zihar','ila','mubarat','lian','faskh','qazi','muslim marriage','shariat','masjid','mosque','halala','nikah halala','muslim woman rights','darul qaza','personal law board','all india muslim personal law board'],
      weak: ['muslim','islam','islamic','nikah','talaq','mosque','maulana','qazi','masjid','mehr','mahr','nikahnama','iddat','shariat']
    },
    // NOTE: Remove generic 'divorce','marriage','separation' from weak to prevent false positives on Hindu/civil cases
    sections: ['Muslim Women (Protection of Rights on Marriage) Act 2019 Sec 3, 4, 5','Muslim Personal Law (Shariat) Application Act 1937','Muslim Women (Protection of Rights on Divorce) Act 1986','BNSS Sec 144 (Maintenance – applicable to Muslim women)','CrPC Sec 125 (Maintenance)'],
    documents: [
      { name: 'Nikahnama (Marriage Certificate)', critical: true },
      { name: 'Proof of Triple Talaq (written/electronic message)', critical: true },
      { name: 'Evidence of Mahr / Mehr agreed in Nikahnama', critical: true },
      { name: 'Proof of Children (Birth Certificate)', critical: false },
      { name: 'Income proof of husband', critical: false }
    ],
    probingQuestions: [
      { q: 'Was the talaq pronounced orally, in writing, or via SMS/WhatsApp?', tip: 'Triple talaq by any mode (oral, written, electronic) in one sitting is now a criminal offence under 2019 Act.' },
      { q: 'Has the husband paid the agreed Mahr (dower)?', tip: 'Mahr is a legal debt. Unpaid mahr is recoverable through a civil suit or DV Act proceedings.' },
      { q: 'Has the wife been provided maintenance during iddat period?', tip: 'Muslim Women Act 1986 and BNSS Sec 144 both provide for maintenance during iddat and beyond.' },
      { q: 'Is the wife seeking Khula (dissolution at her initiative)?', tip: 'A Muslim wife can seek dissolution of marriage through court if husband refuses to grant talaq.' }
    ],
    contextualQuestions: ['family'],
    limitation: 'Triple talaq complaint: file promptly; Mahr recovery: 3 years',
    urgency: 'high',
    multiLawCompatible: ['Family – Maintenance / Alimony','Family – Child Custody / Guardianship','Family – Domestic Violence']
  },

  // LAND ACQUISITION / COMPULSORY ACQUISITION / COMPENSATION
  {
    caseType: 'Property – Land Acquisition / Compulsory Acquisition / Compensation',
    lawCategory: 'Property',
    actName: 'Right to Fair Compensation and Transparency in Land Acquisition Act, 2013 (RFCTLARR)',
    quickTip: 'Under the 2013 Act you are entitled to 2× market value (rural) or 1× market value (urban) plus a solatium of 100% on top. Object to the Award within 60 days.',
    keywords: {
      exact: ['land acquisition','government taking my land','forced land acquisition','compulsory acquisition','land acquired by government','collector notice for land','section 4 land acquisition','section 11 land acquisition','larr act','rfctlarr','land acquisition compensation','fair compensation land','nhq corridor land','highway land taken','metro rail land acquisition','smart city land acquisition','compensation for acquired land','nhpc land','sez land acquisition','defence acquisition land'],
      strong: ['land acquisition','acquisition notice','collector notice','award under land acquisition','section 11 award','section 19 declaration','section 4 notification','land loser','displaced person','right to compensation','rehabilitation resettlement','r&r package','solatium','enhanced compensation','reference land acquisition','market value land','guideline value','stamp duty value land','green tribunal acquisition','road widening'],
      weak: ['government','land','acquired','notice','collector','compensation','displaced','village','plot','survey number','patta','khasra','khatian','chitta']
    },
    sections: ['RFCTLARR Sec 11 (Social Impact Assessment)','Sec 19 (Declaration of acquisition)','Sec 23 (Compensation determination)','Sec 25 (Amount of compensation)','Sec 64 (Reference to court)','Sec 75 (Appeals)','NH Act Sec 3 (National Highways)','Article 300A Constitution (Right to property)'],
    documents: [
      { name: 'Title Deed / Sale Deed of Land', critical: true },
      { name: 'Acquisition Notice / Section 11 Award copy', critical: true },
      { name: 'Survey / Revenue Records (Khasra/Khatauni)', critical: true },
      { name: 'Registration Details and Market Value evidence', critical: true },
      { name: 'Proof of Possession / Cultivation', critical: false },
      { name: 'Valuation Report from Registered Valuer', critical: false }
    ],
    probingQuestions: [
      { q: 'Has a Section 11 Notification been issued and award been announced?', tip: 'After award, you have 60 days to file a Reference to the Land Acquisition Court for higher compensation.' },
      { q: 'Is the acquisition for a public purpose or private project?', tip: '2013 Act requires 70% (for private PPP) or 80% (for private company) landowner consent.' },
      { q: 'Has consent been obtained and SIA (Social Impact Assessment) conducted?', tip: 'If these steps were skipped, the entire acquisition can be challenged as invalid.' },
      { q: 'What compensation has been offered vs what you believe the market rate is?', tip: 'Engage a registered land valuer. Enhanced compensation cases often get 3-5× the initial award in court.' }
    ],
    contextualQuestions: ['property'],
    limitation: '60 days from award to file a Reference; 3 years for writ in High Court',
    urgency: 'high',
    multiLawCompatible: ['Constitutional – PIL / Writ Petition (High Court / Supreme Court)','Property – Boundary Dispute / Encroachment']
  },

  // SC/ST (PREVENTION OF ATROCITIES) ACT
  {
    caseType: 'Criminal – SC/ST (Prevention of Atrocities) Act',
    lawCategory: 'Criminal',
    actName: 'Scheduled Castes and Scheduled Tribes (Prevention of Atrocities) Act, 1989 (Amended 2015)',
    quickTip: 'An FIR under the SC/ST Act must be registered immediately by the SHO — refusal is itself an offence. Cases go to a Special Court.',
    keywords: {
      exact: ['sc st act','scheduled caste atrocities','scheduled tribe atrocities','caste discrimination complaint','atrocity complaint','untouchability','dalit atrocity','adivasi harassment','sc st prevention of atrocities','poa act','poa complaint','sc/st atrocity','section 3 sc st act','sc st act case','caste slur','caste abuse','caste violence','discrimination against dalit','discrimination against adivasi','forcible dispossession sc st','sexual assault on sc/st woman','humiliation because of caste','called by caste name','sc st atrocities','dalit abused','tribal harassed','caste slur fir','sec 3 sc st poa','social boycott of dalits','honour killing','refused entry temple caste'],
      strong: ['sc st','scheduled caste','scheduled tribe','dalit','adivasi','tribal','untouchability','caste atrocity','caste discrimination','caste slur','casteist abuse','social boycott','bonded labour','forced labour','parade naked','garland with footwear','deny water source','deny access','wrongful occupation sc land','dedicate to deity','atrocity act','special court sc st','investigation officer sc st','relief compensation sc st','poa act','reservation','caste certificate','honour killing'],
      weak: ['caste','discrimination','dalit','sc','st','scheduled','tribal','backward','atrocity','abuse','humiliation','oppression','untouchable','reservation','community','village']
    },
    sections: ['SC/ST Act Sec 3 (Atrocities)','Sec 3(1) (Specific atrocities)','Sec 3(2) (Enhanced punishment)','Sec 14 (Special Court)','Sec 15A (Rights of victims)','Sec 17 (Externment)','Sec 18A (No anticipatory bail default)','Amendment Act 2015 (Sec 3(2)(v))'],
    documents: [
      { name: 'FIR Copy (mandatory under SC/ST Act)', critical: true },
      { name: 'Caste Certificate of Victim', critical: true },
      { name: 'Medical Certificate (if physical injury)', critical: true },
      { name: 'Witness Statements', critical: false },
      { name: 'Photographs / Video Evidence', critical: false },
      { name: 'Land Records (if dispossession case)', critical: false }
    ],
    probingQuestions: [
      { q: 'Has the victim provided proof of belonging to SC/ST community?', tip: 'Caste certificate is mandatory. Without this, the SC/ST Act does not apply.' },
      { q: 'Did the offender know about the victim\'s caste at the time of the offence?', tip: 'Supreme Court ruling: awareness of caste is essential to establish the offence.' },
      { q: 'Has an FIR been registered? (If police refuse, file complaint to SP)', tip: 'Refusing to register FIR under SC/ST Act is itself an offence punishable under Sec 4.' },
      { q: 'Is the accused applying for anticipatory bail?', tip: 'Under Sec 18A (2018), anticipatory bail is not available for accused under SC/ST Act as a default rule.' }
    ],
    contextualQuestions: ['criminal'],
    limitation: 'No limitation for serious offences; file FIR immediately',
    urgency: 'high',
    multiLawCompatible: ['Criminal – BNS (Assault / Hurt / Grievous Hurt)','Constitutional – PIL / Writ Petition (High Court / Supreme Court)']
  },

  // MOTOR ACCIDENT
  {
    caseType: 'Motor Accident Claims / Personal Injury',
    lawCategory: 'Motor Accident',
    actName: 'Motor Vehicles Act, 1988 (Amended 2019)',
    keywords: {
      exact: ['motor accident claim','accident compensation','vehicle hit me','met with accident','road accident injury','motor accident tribunal','mact claim','insurance company not paying','third party claim','accident death compensation','permanent disability due to accident','hit and run compensation'],
      strong: ['accident','road accident','vehicle accident','compensation','injury','insurance claim','motor vehicle','mact','tribunal','death in accident','disability','permanent disability','medical expenses accident','hit and run','drunk driver','negligent driving'],
      weak: ['accident','injured','vehicle','car','bus','truck','bike','road','hit','compensation','insurance','hospital']
    },
    sections: ['MV Act Sec 140 (No-fault liability)','Sec 163A (Structured formula compensation)','Sec 166 (Application to Claims Tribunal)','Sec 185 (Driving under influence)'],
    documents: [
      { name: 'FIR Copy (from police)', critical: true },
      { name: 'Medical Records / Hospital Bills', critical: true },
      { name: 'Insurance Policy of Offending Vehicle', critical: true },
      { name: 'Vehicle Registration Certificate', critical: false },
      { name: 'Disability Certificate (if applicable)', critical: false },
      { name: 'Income Proof (for loss of income claim)', critical: false },
      { name: 'Death Certificate (if fatality)', critical: false }
    ],
    probingQuestions: [
      { q: 'What is the nature and extent of injury? (Minor/Major/Permanent disability/Death)', tip: 'Compensation amount varies greatly based on injury severity and income.' },
      { q: 'Was the vehicle insured? (Third party / Comprehensive)', tip: 'Third party insurance is mandatory. Compensation from insurer even if driver unidentified.' },
      { q: 'Was an FIR registered? Was the driver arrested?', tip: 'FIR essential for MACT claim. Hit-and-run: solatium from government fund available.' },
      { q: 'What is your monthly income? (for loss of earning calculation)', tip: 'Structured compensation = income × multiplier factor based on age.' }
    ],
    contextualQuestions: ['criminal','civil'],
    limitation: '3 years from accident',
    urgency: 'high',
    multiLawCompatible: ['Criminal – BNS (Assault / Hurt)']
  },

  // ═══════════════════════════════════════════════════════════════════
  // TRAINING DATA v3 — 22 NEW CASE TYPES  (from satlegal training set)
  // ═══════════════════════════════════════════════════════════════════

  // FAMILY – MUSLIM MAINTENANCE (MWPA / IDDAT / MAHR)
  {
    caseType: 'Family – Muslim Maintenance (MWPA / Iddat / Mahr)',
    lawCategory: 'Family (Muslim)',
    actName: 'Muslim Women (Protection of Rights on Divorce) Act, 1986 + BNSS Sec 144',
    keywords: {
      exact: ['muslim wife maintenance','mahr not paid','iddat maintenance','mwpa','muslim women protection act','muslim divorcee maintenance','talaq ke baad kharcha','mahr recovery'],
      strong: ['mwpa','muslim women act','iddat','mahr','nikah maintenance','muslim husband refusing maintenance','danial latifi','talaqshuda','muslim divorcee'],
      weak: ['muslim','maintenance','alimony','divorce','husband','wife']
    },
    sections: [],
    documents: [
      { name: 'Nikahnama', critical: true },
      { name: 'Talaqnama', critical: true },
      { name: 'Mahr Receipt / Stipulation', critical: true },
      { name: 'Iddat Residence Proof', critical: true },
      { name: 'Husband\'s Income Proof', critical: true },
      { name: 'Children\'s Birth Certificates', critical: false },
      { name: 'Bank Statements', critical: false },
      { name: 'Affidavit of Need', critical: false },
    ],
    probingQuestions: [
      { q: 'Was the wife divorced or is the marriage subsisting?', tip: 'MWPA applies post-divorce; BNSS 144 also available.' },
      { q: 'Has iddat period (3 months) ended?', tip: 'MWPA Sec 3: maintenance during iddat + fair and reasonable provision for life (Danial Latifi).' },
      { q: 'Has the husband paid mahr (dower) — prompt or deferred?', tip: 'Unpaid mahr is recoverable as debt against husband\'s estate.' },
      { q: 'Does the wife have means of self-support or has she remarried?', tip: 'Remarriage may end her maintenance; self-support is a defence factor.' },
      { q: 'Are minor children involved? Custody and their maintenance separate.', tip: 'Father is liable to maintain biological minor children regardless of personal law.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Iddat 3 months; MWPA fair provision within iddat; BNSS 144 — no strict limitation (recurring cause)',
    urgency: 'High',
    multiLawCompatible: []
  },
  // FAMILY – CHRISTIAN MARRIAGE & DIVORCE (INDIAN DIVORCE ACT)
  {
    caseType: 'Family – Christian Marriage & Divorce (Indian Divorce Act)',
    lawCategory: 'Family (Christian)',
    actName: 'Indian Divorce Act, 1869 + Indian Christian Marriage Act, 1872 + Indian Succession Act, 1925',
    keywords: {
      exact: ['christian divorce','indian divorce act','christian marriage','church marriage divorce','christian husband adultery','christian wife cruelty','sec 10 idea','christian mutual divorce','10a divorce'],
      strong: ['indian divorce act','ida','christian marriage','christian divorce','church wedding','icma','christian succession'],
      weak: ['christian','church','catholic','protestant','marriage','divorce','pastor','parish']
    },
    sections: [],
    documents: [
      { name: 'Christian Marriage Certificate (church or registrar)', critical: true },
      { name: 'Proof of Ground (medical/FIR/messages/affidavits)', critical: true },
      { name: 'Residence Proof', critical: true },
      { name: 'Reconciliation attempt records', critical: false },
      { name: 'Income proof for maintenance', critical: false },
      { name: 'Children\'s birth certificates', critical: false },
    ],
    probingQuestions: [
      { q: 'On what ground is Christian divorce sought? (Adultery, cruelty, desertion 2+ yrs, conversion, insanity)', tip: 'Indian Divorce Act Sec 10 lists grounds; need ONLY one for either spouse since 2001 amendment.' },
      { q: 'Was the marriage solemnised under Indian Christian Marriage Act 1872?', tip: 'Church / registrar marriage; certificate is primary evidence.' },
      { q: 'Are you seeking contested divorce or mutual (Sec 10A)?', tip: 'Mutual divorce requires 2 years\' separation (not 1 year as in HMA).' },
      { q: 'Has reconciliation through the parish/community been attempted?', tip: 'Courts often expect community mediation before petition.' },
      { q: 'Are minor children involved? Christian custody is welfare-based.', tip: 'ISA + GWA principles; church input non-binding.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Mutual divorce: 2-yr separation (IDA Sec 10A); contested: file promptly after ground arises',
    urgency: 'Medium',
    multiLawCompatible: []
  },
  // FAMILY – PARSI MARRIAGE & DIVORCE (PMDA)
  {
    caseType: 'Family – Parsi Marriage & Divorce (PMDA)',
    lawCategory: 'Family (Parsi)',
    actName: 'Parsi Marriage and Divorce Act, 1936 + Indian Succession Act, 1925',
    keywords: {
      exact: ['parsi divorce','parsi marriage','parsi chief matrimonial court','zoroastrian marriage','parsi husband adultery','pmda','parsi mutual divorce','parsi family law'],
      strong: ['pmda','parsi marriage','zoroastrian','parsi matrimonial','parsi divorce act','navjote','agiary'],
      weak: ['parsi','zoroastrian','bombay','matrimonial']
    },
    sections: [],
    documents: [
      { name: 'Parsi Marriage Certificate', critical: true },
      { name: 'Proof of ground', critical: true },
      { name: 'Residence proof', critical: true },
      { name: 'Navjote certificate', critical: false },
      { name: 'Income proof', critical: false },
      { name: 'Children\'s birth certificates', critical: false },
    ],
    probingQuestions: [
      { q: 'Are both spouses Parsi Zoroastrians?', tip: 'PMDA applies if at least one spouse is Parsi; child of Parsi father generally Parsi.' },
      { q: 'On what ground is divorce sought? (Cruelty / Adultery / Desertion 2+ yrs / Insanity / Bigamy / Conversion)', tip: 'Sec 32 PMDA grounds; Parsi Chief Matrimonial Court has exclusive jurisdiction.' },
      { q: 'Where was the marriage solemnised — under PMDA?', tip: 'Marriage must be in accordance with Zoroastrian rites and registered.' },
      { q: 'Mutual divorce (Sec 32B) — 1 year separation?', tip: 'Cooling-off and procedure similar to HMA 13B.' },
      { q: 'Children involved? Custody decided by Parsi Matrimonial Court.', tip: 'Welfare of child paramount.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Sec 32: file within 2 yrs of knowledge for most grounds; mutual: 1 yr separation',
    urgency: 'Medium',
    multiLawCompatible: []
  },
  // FAMILY – SPECIAL MARRIAGE ACT (COURT MARRIAGE)
  {
    caseType: 'Family – Special Marriage Act (Court Marriage)',
    lawCategory: 'Family (SMA)',
    actName: 'Special Marriage Act, 1954',
    keywords: {
      exact: ['special marriage act','court marriage','civil marriage divorce','sma 27','sma 28','sma mutual','inter-religious marriage','love marriage court','registered marriage divorce','marriage officer'],
      strong: ['special marriage act','sma','court marriage','civil marriage','marriage officer','30-day notice','inter-faith marriage','inter-religious marriage','love marriage','registrar marriage'],
      weak: ['court','civil','registered','marriage','inter-religious','inter-faith','inter-caste']
    },
    sections: [],
    documents: [
      { name: 'SMA Marriage Certificate', critical: true },
      { name: 'Notice of intended marriage', critical: true },
      { name: 'Residence proof of both spouses', critical: true },
      { name: 'Settlement deed if mutual divorce', critical: false },
      { name: 'Witness statements (3 witnesses signed register)', critical: false },
      { name: 'Police protection orders if any', critical: false },
    ],
    probingQuestions: [
      { q: 'Was the marriage solemnised under Special Marriage Act 1954?', tip: 'SMA = civil marriage; commonly used for inter-religious couples or registration.' },
      { q: 'Was the 30-day notice published before solemnisation?', tip: 'Sec 5 mandatory notice; objections heard before Marriage Officer.' },
      { q: 'Contested or mutual divorce? Grounds under Sec 27?', tip: 'SMA grounds mirror HMA but jurisdiction is District Court.' },
      { q: 'Are spouses of different religions / castes? Any harassment?', tip: 'Inter-religious couples often face family/societal pressure — police protection may be needed.' },
      { q: 'Are you seeking maintenance Sec 36 / 37 SMA?', tip: 'Interim and permanent maintenance available; same principles as HMA.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Contested: file promptly; mutual: 1-year separation (Sec 28)',
    urgency: 'Medium',
    multiLawCompatible: []
  },
  // FAMILY – HINDU ADOPTION & MAINTENANCE (HAMA)
  {
    caseType: 'Family – Hindu Adoption & Maintenance (HAMA)',
    lawCategory: 'Family',
    actName: 'Hindu Adoptions and Maintenance Act, 1956 + JJ Act, 2015 (for non-Hindu)',
    keywords: {
      exact: ['hindu adoption','hama adoption','hama maintenance','adoption deed challenge','adopted son rights','adopted child inheritance','hindu adoption maintenance act','maintenance of parents hindu'],
      strong: ['hama','hindu adoption and maintenance act','adoption deed','adopted child','hama sec 18','biological parents','adoptive parents','cara'],
      weak: ['adoption','adopted','parents','child','hindu']
    },
    sections: [],
    documents: [
      { name: 'Adoption Deed (registered)', critical: true },
      { name: 'Birth Certificate of child', critical: true },
      { name: 'Consent of both spouses (Sec 7 HAMA)', critical: true },
      { name: 'Proof of Hindu religion', critical: true },
      { name: 'Affidavit of biological parents giving in adoption', critical: false },
      { name: 'Income proof of adoptive parents', critical: false },
      { name: 'Custody records if disputed', critical: false },
    ],
    probingQuestions: [
      { q: 'Are both adoptive parent(s) and biological parent(s) Hindu?', tip: 'HAMA applies to Hindus only; inter-religious/non-Hindu = JJ Act + CARA process.' },
      { q: 'Is the adoption deed registered?', tip: 'Adoption deed registered = strong presumption of validity (Sec 16 HAMA).' },
      { q: 'Was the child below 15 years and not married at adoption?', tip: 'Sec 10 HAMA conditions; same-sex adoption (boy-to-boy by male) requires no daughter etc.' },
      { q: 'Is the maintenance claim against parents/in-laws/dependents?', tip: 'HAMA Sec 18-22 covers maintenance of wife/parents/widowed daughter-in-law/dependents.' },
      { q: 'Any challenge to validity of adoption? (e.g., forced/fake giving in adoption)', tip: 'Sec 5 HAMA — validity can be challenged on legal grounds within limitation.' },
    ],
    contextualQuestions: ['family'],
    limitation: 'No strict limitation; maintenance recurring cause; adoption challenged within 3 yrs (Limitation Act Art 137)',
    urgency: 'Medium',
    multiLawCompatible: []
  },
  // FAMILY – SENIOR CITIZENS MAINTENANCE & WELFARE
  {
    caseType: 'Family – Senior Citizens Maintenance & Welfare',
    lawCategory: 'Family',
    actName: 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007',
    keywords: {
      exact: ['senior citizen maintenance','parent neglected','son not maintaining mother','daughter not caring father','senior citizen evicted from house','gift to son cancelled','sec 23 senior citizens','maintenance tribunal senior citizen','old age maintenance'],
      strong: ['senior citizens act','parents maintenance','maintenance tribunal','gift cancellation','sec 23 sr citizens','abandonment','neglected parent','sdm tribunal'],
      weak: ['senior','parents','old age','mother','father','elderly','neglect']
    },
    sections: [],
    documents: [
      { name: 'Age Proof (Aadhaar/passport)', critical: true },
      { name: 'Proof of neglect / abandonment', critical: true },
      { name: 'Property documents (if transfer challenged)', critical: true },
      { name: 'Affidavit of need', critical: true },
      { name: 'Medical records', critical: false },
      { name: 'Police complaint copy', critical: false },
      { name: 'Income proof of children', critical: false },
    ],
    probingQuestions: [
      { q: 'Is the applicant a senior citizen (60+) or parent (any age)?', tip: 'Act covers parents (any age, even if not 60) and senior citizens.' },
      { q: 'Are children / heirs neglecting or abandoning the parent?', tip: 'Neglect/refusal to provide basic amenities/maintenance triggers tribunal jurisdiction.' },
      { q: 'Has any gift / transfer of property been made to children?', tip: 'Sec 23: transfer can be voided if recipient subsequently neglects parent.' },
      { q: 'Is the parent being evicted from her own home?', tip: 'Residential rights of senior citizens in own / matrimonial home protected.' },
      { q: 'Has Maintenance Tribunal been approached?', tip: 'First forum: Maintenance Tribunal at SDM/DM level; faster than civil court.' },
    ],
    contextualQuestions: ['family'],
    limitation: 'File anytime; tribunal must decide within 90 days; transfer of property challenge — 3 yrs from neglect (Sec 23)',
    urgency: 'High',
    multiLawCompatible: []
  },
  // CRIMINAL – NDPS (DRUG OFFENCES)
  {
    caseType: 'Criminal – NDPS (Drug Offences)',
    lawCategory: 'Criminal (Drugs)',
    actName: 'Narcotic Drugs and Psychotropic Substances Act, 1985',
    keywords: {
      exact: ['ndps case','drugs case','charas seized','ganja arrest','cocaine case','heroin seizure','commercial quantity ndps','bail under ndps','section 37 ndps','ncb arrest','mdma case','lsd seized'],
      strong: ['ndps','narcotic','psychotropic','commercial quantity','intermediate quantity','small quantity','ncb','fsl','sec 37 ndps','sec 50 ndps','sec 67 ndps','drug peddling'],
      weak: ['drugs','narcotic','charas','ganja','cocaine','heroin','arrested','quantity']
    },
    sections: [],
    documents: [
      { name: 'FIR / Seizure Memo', critical: true },
      { name: 'Sec 50 Compliance Memo', critical: true },
      { name: 'FSL / Chemical Analysis Report', critical: true },
      { name: 'Arrest Memo + Remand Papers', critical: true },
      { name: 'Statement under Sec 67 (now contested admissibility — Tofan Singh)', critical: true },
      { name: 'Panch witness statements', critical: false },
      { name: 'Phone call data records', critical: false },
      { name: 'Bank statements (for proceeds)', critical: false },
    ],
    probingQuestions: [
      { q: 'What is the alleged drug and quantity? (Small / Intermediate / Commercial)', tip: 'Punishment scales sharply with quantity; commercial quantity triggers Sec 37 bail bar.' },
      { q: 'Was Sec 50 NDPS procedure followed (option to be searched before gazetted officer/Magistrate)?', tip: 'Non-compliance = acquittal grounds (Vijaysinh Chandubha Jadeja).' },
      { q: 'Is there independent witness / panch witness at seizure?', tip: 'Sec 100(4) CrPC equivalent; absence creates serious doubt.' },
      { q: 'Was the seizure memo prepared on the spot?', tip: 'Contemporaneous documentation is critical evidence.' },
      { q: 'Is there an FSL chemical analysis report confirming the substance?', tip: 'Without FSL report, prosecution cannot succeed.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'FIR/seizure immediate; trial within 2 yrs target; bail under Sec 37 stringent for commercial qty',
    urgency: 'High',
    multiLawCompatible: []
  },
  // CRIMINAL – PMLA (MONEY LAUNDERING)
  {
    caseType: 'Criminal – PMLA (Money Laundering)',
    lawCategory: 'Criminal (Financial)',
    actName: 'Prevention of Money Laundering Act, 2002',
    keywords: {
      exact: ['pmla case','enforcement directorate','ed raid','ecir filed','provisional attachment order','pmla bail','sec 45 pmla','money laundering case','ed summons','ed arrest','enforcement directorate notice','proceeds of crime','ed investigation','economic offence','money laundering charge','laundering money'],
      strong: ['pmla','enforcement directorate','ecir','money laundering','predicate offence','provisional attachment','proceeds of crime','sec 45 pmla','fema violation','benami transaction','shell company fraud','hawala','layering placement integration'],
      weak: ['laundering','money trail','benami','attachment order','financial crime','economic offence','tax evasion arrest','hawala operator']
    },
    sections: [],
    documents: [
      { name: 'ECIR Copy', critical: true },
      { name: 'Predicate offence FIR/Chargesheet', critical: true },
      { name: 'Provisional Attachment Order', critical: true },
      { name: 'Bank Statements & Property Documents', critical: true },
      { name: 'Sec 50 Summons / Sec 19 Arrest Order', critical: true },
      { name: 'Income tax records', critical: false },
      { name: 'Foreign transaction records', critical: false },
      { name: 'Shell company corporate filings', critical: false },
    ],
    probingQuestions: [
      { q: 'Is there a predicate offence (scheduled offence)? Specify FIR/ECIR.', tip: 'PMLA requires a scheduled predicate offence; ED files ECIR (not FIR).' },
      { q: 'Has ED issued summons / made an arrest / attached property?', tip: 'Different remedies for each stage: Sec 50 summons / Sec 19 arrest / Sec 5 PAO.' },
      { q: 'Is the property under provisional attachment by ED?', tip: '180-day attachment under Sec 5; appeal to Adjudicating Authority then Appellate Tribunal.' },
      { q: 'Is the accused seeking bail under PMLA Sec 45?', tip: 'Twin conditions: (1) reasonable grounds to believe not guilty (2) not likely to commit offence on bail.' },
      { q: 'Are there international transactions / shell companies involved?', tip: 'FATCA / FEMA / BEPS angles may run parallel.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'ECIR has no limitation; provisional attachment 180 days; PMLA trial post-predicate offence completion',
    urgency: 'High',
    multiLawCompatible: []
  },
  // CIVIL – SARFAESI (BANK NPA / POSSESSION)
  {
    caseType: 'Civil – SARFAESI (Bank NPA / Possession)',
    lawCategory: 'Civil (Banking)',
    actName: 'Securitisation and Reconstruction of Financial Assets and Enforcement of Security Interest Act, 2002',
    keywords: {
      exact: ['sarfaesi notice','bank seized my house','loan default sarfaesi','sec 13 2 notice','physical possession by bank','auction by bank','drt appeal sarfaesi','npa classified by bank'],
      strong: ['sarfaesi','secured creditor','sec 13(2)','sec 13(4)','drt','drat','symbolic possession','physical possession','npa classification','bank auction','secured asset'],
      weak: ['bank','loan','default','seized','auction','possession','property']
    },
    sections: [],
    documents: [
      { name: 'Loan Agreement', critical: true },
      { name: 'Mortgage / Hypothecation Deed', critical: true },
      { name: 'Sec 13(2) Notice (60 days)', critical: true },
      { name: 'Sec 13(4) Possession Notice', critical: true },
      { name: 'DRT / DRAT appeal memo', critical: true },
      { name: 'NPA classification statement', critical: false },
      { name: 'Auction notice (if conducted)', critical: false },
      { name: 'Valuation report', critical: false },
    ],
    probingQuestions: [
      { q: 'Has the bank issued a 60-day notice under Sec 13(2)?', tip: 'Pre-condition before possession action under Sec 13(4).' },
      { q: 'Is the property hypothecated / mortgaged / secured?', tip: 'SARFAESI applies only to secured assets, not unsecured loans.' },
      { q: 'Has the bank taken symbolic / physical possession of the property?', tip: 'Sec 13(4) symbolic → publication → physical possession (with DM assistance Sec 14).' },
      { q: 'Has the borrower filed Sec 17 application before DRT?', tip: 'DRT appeal within 45 days; DRAT within 30 days from DRT order.' },
      { q: 'Is the loan classified as NPA? Date of NPA classification?', tip: 'Sec 13(2) notice only after NPA classification.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Bank issues 60-day notice; possession after 60 days; DRT appeal within 45 days; DRAT within 30 days',
    urgency: 'High',
    multiLawCompatible: []
  },
  // CIVIL – IBC (INSOLVENCY & BANKRUPTCY)
  {
    caseType: 'Civil – IBC (Insolvency & Bankruptcy)',
    lawCategory: 'Civil (Insolvency)',
    actName: 'Insolvency and Bankruptcy Code, 2016',
    keywords: {
      exact: ['ibc case','corporate insolvency','cirp','nclt insolvency','financial creditor application','operational creditor demand notice','section 7 ibc','section 9 ibc','resolution plan','liquidation under ibc'],
      strong: ['ibc','insolvency','corporate insolvency','cirp','nclt','financial creditor','operational creditor','resolution professional','moratorium','liquidation','resolution plan','sec 7','sec 9','sec 10'],
      weak: ['insolvency','bankruptcy','nclt','default','debt','resolution']
    },
    sections: [],
    documents: [
      { name: 'Loan / Invoice / Default Records', critical: true },
      { name: 'Sec 8 Demand Notice (for OC)', critical: true },
      { name: 'Books of Accounts showing default', critical: true },
      { name: 'CIRP Application Form 1/3/5', critical: true },
      { name: 'Information Utility records (if used)', critical: true },
      { name: 'Bank statements', critical: false },
      { name: 'Email correspondence on dispute', critical: false },
      { name: 'Guarantee documents', critical: false },
    ],
    probingQuestions: [
      { q: 'Is the creditor a Financial Creditor (Sec 7) or Operational Creditor (Sec 9)?', tip: 'Different procedures. FC: direct to NCLT. OC: 10-day demand notice first.' },
      { q: 'What is the default amount? Crossed ₹1 crore threshold?', tip: 'Threshold raised from ₹1 lakh to ₹1 crore in 2020.' },
      { q: 'Has Section 8 demand notice been sent (for OC)?', tip: 'Mandatory 10-day notice; debtor can dispute within 10 days.' },
      { q: 'Is the corporate debtor admitting/disputing the debt?', tip: 'Pre-existing dispute is a complete defence against OC application.' },
      { q: 'Personal insolvency / corporate insolvency?', tip: 'Corporate: NCLT (Sec 7/9/10). Personal guarantors: NCLT. Other individuals: DRT (Sec 94-95).' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Default >₹1 crore triggers Sec 7/9; application 3 yrs from default; moratorium 180 days extendable',
    urgency: 'High',
    multiLawCompatible: []
  },
  // CIVIL – IP RIGHTS (TRADEMARK / COPYRIGHT / PATENT / DESIGN)
  {
    caseType: 'Civil – IP Rights (Trademark / Copyright / Patent / Design)',
    lawCategory: 'Civil (IP)',
    actName: 'Trade Marks Act 1999 + Copyright Act 1957 + Patents Act 1970 + Designs Act 2000',
    keywords: {
      exact: ['trademark infringement','trademark passing off','copyright violation','patent infringement','design copied','brand name copied','logo copied','tm registration challenge','copyright takedown','software piracy','online infringement'],
      strong: ['trademark','copyright','patent','design','passing off','infringement','deceptively similar','substantial similarity','cease and desist','registered trademark','copyright registration','patent claim','trade dress','john doe order'],
      weak: ['brand','logo','name','product','design','copy','original','piracy']
    },
    sections: [],
    documents: [
      { name: 'Registration Certificate (TM/Copyright/Patent/Design)', critical: true },
      { name: 'Evidence of Use (invoices, ads, sales)', critical: true },
      { name: 'Infringing Material (photos / website / product)', critical: true },
      { name: 'Cease & Desist Notice', critical: true },
      { name: 'User affidavits', critical: false },
      { name: 'Distinctive character evidence', critical: false },
      { name: 'Market survey', critical: false },
      { name: 'Comparative tables / claim charts (patents)', critical: false },
    ],
    probingQuestions: [
      { q: 'Which type of IP? (Trademark / Copyright / Patent / Design / Trade Secret)', tip: 'Different acts, different registries, different remedies.' },
      { q: 'Is the IP registered or unregistered?', tip: 'Registered = statutory rights. Unregistered TM = common law passing off. Copyright = automatic. Patent / Design must be registered.' },
      { q: 'What is the nature of infringement? (Identical use / Deceptively similar / Copy / Reverse engineering)', tip: 'Test of confusion / substantial similarity / claim mapping for patents.' },
      { q: 'Is the infringer in same/different territory? Online infringement?', tip: 'Cross-border infringement may need John Doe orders, ISP blocking.' },
      { q: 'Have you sent a cease and desist notice?', tip: 'Pre-suit notice usually sent; not strictly mandatory.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'TM/Copyright/Patent infringement: 3 yrs from knowledge (continuing offence); Designs: 1-2 yrs',
    urgency: 'Medium',
    multiLawCompatible: []
  },
  // CYBER – DPDP ACT (DATA PRIVACY)
  {
    caseType: 'Cyber – DPDP Act (Data Privacy)',
    lawCategory: 'Cyber (Data Protection)',
    actName: 'Digital Personal Data Protection Act, 2023 + IT Act 2000 Sec 43A',
    keywords: {
      exact: ['data breach complaint','personal data leaked','data privacy violation','dpdp act case','data fiduciary breach','consent not taken','data not deleted','children data leak','data principal rights','data protection board'],
      strong: ['dpdp','digital personal data protection act','data fiduciary','data principal','data breach','consent','privacy policy','data protection board','significant data fiduciary','personal data'],
      weak: ['data','privacy','leak','breach','consent','personal','information']
    },
    sections: [],
    documents: [
      { name: 'Consent record / Notice given', critical: true },
      { name: 'Privacy policy at the time of collection', critical: true },
      { name: 'Breach incident report / forensic log', critical: true },
      { name: 'Correspondence with Data Principal', critical: true },
      { name: 'Complaint filed with Data Protection Board', critical: true },
      { name: 'Cookie banners archive', critical: false },
      { name: 'Sub-processor agreements', critical: false },
      { name: 'Data sharing logs', critical: false },
    ],
    probingQuestions: [
      { q: 'Was personal data of an individual (Data Principal) processed without lawful basis?', tip: 'DPDP requires consent or legitimate purpose; otherwise contravention.' },
      { q: 'Was there a personal data breach? Was it notified to the Data Principal and Board?', tip: 'Notification \'as soon as practicable\' to Data Principal and DPB.' },
      { q: 'Is the Data Fiduciary identifiable (company / processor / government)?', tip: 'Penalty up to ₹250 crore on Significant Data Fiduciary.' },
      { q: 'Has the Data Principal exercised rights (access / correction / erasure / nomination)?', tip: 'DF must respond; non-response is a contravention.' },
      { q: 'Children\'s data involved (under 18)?', tip: 'Verifiable parental consent required.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Complaint to DPB within reasonable time; breach notification \'as soon as practicable\'',
    urgency: 'High',
    multiLawCompatible: []
  },
  // CIVIL – ARBITRATION (A&C ACT)
  {
    caseType: 'Civil – Arbitration (A&C Act)',
    lawCategory: 'Civil (ADR)',
    actName: 'Arbitration and Conciliation Act, 1996 (Amended 2019, 2021)',
    keywords: {
      exact: ['arbitration clause','arbitral award','sec 34 challenge','sec 11 appointment','sec 9 interim','arbitration agreement','appoint arbitrator','enforcement of arbitral award','institutional arbitration','ad hoc arbitration'],
      strong: ['arbitration','arbitral','arbitrator','a&c act','sec 7','sec 9','sec 11','sec 17','sec 34','sec 36','seat of arbitration','venue','lcia','siac','mcia','commercial dispute'],
      weak: ['arbitration','dispute','commercial','contract','award','mediation']
    },
    sections: [],
    documents: [
      { name: 'Underlying Commercial Contract with arbitration clause', critical: true },
      { name: 'Notice invoking arbitration (Sec 21)', critical: true },
      { name: 'Arbitral Award (if challenge/enforcement)', critical: true },
      { name: 'Court application (Sec 9/11/34/36)', critical: true },
      { name: 'Correspondence between parties', critical: false },
      { name: 'Invoices / breach evidence', critical: false },
      { name: 'Earlier procedural orders', critical: false },
    ],
    probingQuestions: [
      { q: 'Is there a valid arbitration agreement in the contract?', tip: 'Sec 7 A&C Act: written agreement to submit disputes to arbitration.' },
      { q: 'What is the seat and venue of arbitration?', tip: 'Seat determines curial law and courts with supervisory jurisdiction (BALCO; BGS SGS Soma).' },
      { q: 'Has the dispute been notified and arbitrator(s) appointed?', tip: 'Sec 21 commencement notice; Sec 11 court appointment if parties fail.' },
      { q: 'Seeking interim relief from court (Sec 9) or tribunal (Sec 17)?', tip: 'Sec 9: pre/during arb. Sec 17: during arb only — tribunal.' },
      { q: 'Is this a challenge to an arbitral award (Sec 34) or enforcement (Sec 36)?', tip: 'Sec 34: 3 months + 30 days. Sec 36: deemed enforceable as decree post Sec 34 dismissal.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Sec 34 set-aside: 3 months + 30 days extension; Sec 9 interim: anytime; Sec 11 appointment: within statutory window',
    urgency: 'Medium',
    multiLawCompatible: []
  },
  // TAX – GST (GOODS & SERVICES TAX)
  {
    caseType: 'Tax – GST (Goods & Services Tax)',
    lawCategory: 'Tax (GST)',
    actName: 'Central Goods and Services Tax Act, 2017 + State GST Acts + IGST Act',
    keywords: {
      exact: ['gst notice','gst demand','gst refund denied','gst registration cancelled','itc denied','sec 73 gst','sec 74 gst','gst appeal','gst search seizure','gst arrest'],
      strong: ['gst','cgst','sgst','igst','show-cause notice','scn','itc','input tax credit','gstr','assessment','adjudication','appellate authority','gstat','pre-deposit','refund order','bank attachment'],
      weak: ['gst','tax','refund','notice','demand','appeal','itc']
    },
    sections: [],
    documents: [
      { name: 'Show-cause notice', critical: true },
      { name: 'Assessment / Adjudication order', critical: true },
      { name: 'Reply to SCN', critical: true },
      { name: 'Appeal memo + 10% pre-deposit proof', critical: true },
      { name: 'GST registration certificate', critical: true },
      { name: 'Invoices and ITC records', critical: false },
      { name: 'Bank attachment order', critical: false },
      { name: 'Stock register', critical: false },
      { name: 'Tax payment challans', critical: false },
    ],
    probingQuestions: [
      { q: 'What is the GST issue? (Demand / Penalty / Refund / Registration cancel / Search-seizure)', tip: 'Different sections / procedures apply. Sec 73 (non-fraud) vs 74 (fraud) materially different.' },
      { q: 'Has a SCN been issued? Reply filed?', tip: 'Reply within 30 days mandatory; non-reply → ex-parte order.' },
      { q: 'Is the demand under Sec 73 (non-fraud) or Sec 74 (fraud)?', tip: '74 has higher penalty + 5-year limitation vs 73\'s 3-year.' },
      { q: 'Was the GSTN suspended/cancelled? Revocation possible?', tip: 'Sec 30: revocation within 30 days; further appeal.' },
      { q: 'Has appeal been filed under Sec 107? Pre-deposit paid?', tip: '10% pre-deposit mandatory; further 20% at Tribunal.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Sec 73 (non-fraud): 3 yrs from due date; Sec 74 (fraud): 5 yrs; appeal Sec 107: 3 months',
    urgency: 'High',
    multiLawCompatible: []
  },
  // CIVIL – COMPANIES ACT / NCLT (CORPORATE)
  {
    caseType: 'Civil – Companies Act / NCLT (Corporate)',
    lawCategory: 'Civil (Corporate)',
    actName: 'Companies Act, 2013 + NCLT Rules 2016',
    keywords: {
      exact: ['oppression mismanagement','sec 241 companies act','minority shareholder oppression','nclt company petition','strike off appeal','revival of company','companies act fraud sec 447','serious fraud investigation'],
      strong: ['companies act 2013','sec 241','sec 242','sec 244','sec 248','sec 271','nclt','nclat','roc','sfio','oppression','mismanagement','minority shareholder','private placement','related party'],
      weak: ['company','shareholder','director','board','nclt','corporate','minority']
    },
    sections: [],
    documents: [
      { name: 'MoA / AoA', critical: true },
      { name: 'Share Certificates / Members\' Register', critical: true },
      { name: 'Board / Shareholder Meeting Minutes', critical: true },
      { name: 'Petition affidavit (NCLT Form NCLT-1)', critical: true },
      { name: 'Auditor\'s reports / Financial statements', critical: true },
      { name: 'Shareholders\' agreement', critical: false },
      { name: 'Earlier complaints to ROC/SFIO', critical: false },
      { name: 'Independent valuation reports', critical: false },
    ],
    probingQuestions: [
      { q: 'Type of corporate dispute? (Oppression Sec 241 / Mismanagement / Striking off Sec 248 / Winding up Sec 271)', tip: 'Different sections, different NCLT jurisdiction.' },
      { q: 'Does the petitioner have requisite shareholding? (10% paid-up / 100 members)', tip: 'Sec 244 locus standi; can be waived in suitable cases.' },
      { q: 'Is this a private or public company / listed entity?', tip: 'Listed entities also under SEBI LODR.' },
      { q: 'Is there a shareholders\' agreement / articles giving specific rights?', tip: 'Contractual rights override statutory in many cases.' },
      { q: 'Has CLB / NCLT been approached earlier? Any pending proceedings?', tip: 'Concurrent proceedings need careful handling.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Sec 241 oppression: file within reasonable time of last act of oppression; strike-off appeal: 3 yrs',
    urgency: 'Medium',
    multiLawCompatible: []
  },
  // CIVIL – RIGHTS OF PERSONS WITH DISABILITIES
  {
    caseType: 'Civil – Rights of Persons with Disabilities',
    lawCategory: 'Civil (Disability)',
    actName: 'Rights of Persons with Disabilities Act, 2016',
    keywords: {
      exact: ['disability discrimination','pwd not getting reservation','wheelchair access denied','deaf student not given accommodation','disabled employee fired','udid card','sec 32 rpwd reservation','visually impaired access','disability certificate'],
      strong: ['rpwd','persons with disabilities','udid','disability certificate','reasonable accommodation','reservation','4% disability','deaf','blind','locomotor','intellectual','state commissioner disability'],
      weak: ['disability','disabled','handicapped','special needs','accessibility','accommodation']
    },
    sections: [],
    documents: [
      { name: 'Disability Certificate / UDID', critical: true },
      { name: 'Complaint to State Commissioner for PwD', critical: true },
      { name: 'Medical records', critical: true },
      { name: 'Denial / Discrimination proof (emails/letters)', critical: true },
      { name: 'Government order on accommodation', critical: false },
      { name: 'Educational/employment records', critical: false },
      { name: 'Accessibility audit reports', critical: false },
    ],
    probingQuestions: [
      { q: 'Does the person have a Unique Disability ID (UDID) or disability certificate?', tip: '21 disabilities recognised; certificate from designated medical authority.' },
      { q: 'Nature of complaint? (Employment / Education / Accessibility / Discrimination)', tip: 'Different sections of RPwD Act apply.' },
      { q: 'Has the State Commissioner for Persons with Disabilities been approached?', tip: 'Sec 80-83 statutory complaint forum.' },
      { q: 'Is reasonable accommodation being denied?', tip: 'Sec 16: employers must provide reasonable accommodation.' },
      { q: 'Is the matter against private or government entity?', tip: 'Government has 4% reservation obligation (Sec 33-34) + Sec 25 health duties.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Complaint to State Commissioner; SCPwD: no fixed limitation',
    urgency: 'Medium',
    multiLawCompatible: []
  },
  // CRIMINAL – PREVENTION OF CORRUPTION (BRIBERY)
  {
    caseType: 'Criminal – Prevention of Corruption (Bribery)',
    lawCategory: 'Criminal (Anti-Corruption)',
    actName: 'Prevention of Corruption Act, 1988 (Amended 2018)',
    keywords: {
      exact: ['bribery case','bribe demanded','public servant bribe','cbi trap case','acb raid','sec 7 pca','sec 13 pca','lokpal complaint','lokayukta complaint','disproportionate assets case','sarkari officer bribe'],
      strong: ['pca','prevention of corruption act','bribe','public servant','acb','cbi','lokpal','lokayukta','trap','demand and acceptance','disproportionate assets','da case','criminal misconduct','sec 7','sec 13'],
      weak: ['bribe','corruption','officer','government','acb','cbi','trap','sarkari']
    },
    sections: [],
    documents: [
      { name: 'FIR / Complaint to ACB / CBI / Lokpal', critical: true },
      { name: 'Bribery demand recording (call / SMS / WhatsApp)', critical: true },
      { name: 'Trap money seizure memo + chemical test', critical: true },
      { name: 'Panch witness statements', critical: true },
      { name: 'Sanction order (Sec 19 PCA / Sec 197 CrPC)', critical: true },
      { name: 'Earlier complaints to higher authority', critical: false },
      { name: 'Income statements of public servant (DA case)', critical: false },
      { name: 'Property records (for DA case)', critical: false },
    ],
    probingQuestions: [
      { q: 'Is the accused a public servant?', tip: 'PCA applies to public servants — definition is broad (Sec 2(c)).' },
      { q: 'Was bribe demanded or given? (Sec 7 demand / Sec 8 giving — now criminalised)', tip: '2018 Amendment criminalised bribe-giving + introduced corporate liability (Sec 9).' },
      { q: 'Has an ACB / CBI / Lokpal / Lokayukta complaint been filed?', tip: 'Different forums based on level of public servant.' },
      { q: 'Was a trap conducted? Bribe money marked?', tip: 'Phenolphthalein test + panch witness — gold standard.' },
      { q: 'Is prior sanction under Sec 19 PCA / Sec 197 CrPC required?', tip: 'Required for cognizance against public servant in official capacity.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'FIR/ACB complaint immediate; trial within 2 yrs target; CrPC Sec 197 / PCA Sec 19 prior sanction',
    urgency: 'High',
    multiLawCompatible: []
  },
  // CIVIL – NGT / ENVIRONMENT / POLLUTION
  {
    caseType: 'Civil – NGT / Environment / Pollution',
    lawCategory: 'Environment',
    actName: 'National Green Tribunal Act, 2010 + Environment Protection Act, 1986 + Air/Water Acts',
    keywords: {
      exact: ['pollution complaint','ngt application','factory polluting river','air pollution complaint','noise pollution case','tree felling illegal','construction without ec','coastal regulation violation','environmental damage','sec 15 ngt compensation','pcb complaint'],
      strong: ['ngt','national green tribunal','pollution','pcb','cpcb','spcb','eia','environment protection','air pollution','water pollution','noise','crz','forest clearance','environmental damage','biodiversity'],
      weak: ['pollution','environment','tree','river','air','noise','forest','wildlife']
    },
    sections: [],
    documents: [
      { name: 'Photographs / video of pollution', critical: true },
      { name: 'Test reports (SPCB / private lab)', critical: true },
      { name: 'Complaints to SPCB / CPCB / Municipal Corporation', critical: true },
      { name: 'NGT application (Form I)', critical: true },
      { name: 'Affected community list', critical: false },
      { name: 'Health records / medical opinion', critical: false },
      { name: 'EIA / Consent to Operate copies', critical: false },
      { name: 'Site inspection reports', critical: false },
    ],
    probingQuestions: [
      { q: 'Type of environmental harm? (Air / Water / Soil / Forest / Wildlife / Construction)', tip: 'Different acts apply: Air Act, Water Act, EPA, Forest Act, WPA.' },
      { q: 'Has the State Pollution Control Board been approached?', tip: 'SPCB / CPCB is the first forum for pollution complaints.' },
      { q: 'Is the cause-of-action within 6 months?', tip: 'NGT limitation; extendable by 60 days for sufficient cause.' },
      { q: 'Are you a substantially aggrieved person?', tip: 'NGT locus is broader than HC — includes \'any person aggrieved\'.' },
      { q: 'Quantum of damage / number of affected persons?', tip: 'Sec 15 NGT — relief + compensation for environmental damage.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'NGT application: within 6 months of cause (extendable by 60 days); compensation Sec 15: 5 yrs',
    urgency: 'High',
    multiLawCompatible: []
  },
  // LIVELIHOOD – STREET VENDORS ACT
  {
    caseType: 'Livelihood – Street Vendors Act',
    lawCategory: 'Constitutional & Livelihood',
    actName: 'Street Vendors (Protection of Livelihood & Regulation of Street Vending) Act, 2014',
    keywords: {
      exact: ['street vendor evicted','hawker harassed by police','tvc not given','vending zone dispute','municipal corporation evicted','nehru place vendors','sec 27 street vendors act','rehabilitation of vendors'],
      strong: ['street vendors act','tvc','town vending committee','vending zone','no-vending zone','hawker rights','vendor survey','sec 3','sec 27','olga tellis','right to livelihood','article 21'],
      weak: ['vendor','hawker','street','stall','cart','pavement','evicted']
    },
    sections: [],
    documents: [
      { name: 'Town Vending Certificate (TVC)', critical: true },
      { name: 'Survey list inclusion', critical: true },
      { name: 'Police action records (FIR / panchnama)', critical: true },
      { name: 'Representation to TVC', critical: true },
      { name: 'Photos of stall', critical: false },
      { name: 'Customer affidavits', critical: false },
      { name: 'Earlier permits (state-level)', critical: false },
      { name: 'Medical proof of injury if police violence', critical: false },
    ],
    probingQuestions: [
      { q: 'Does the vendor have a Town Vending Certificate (TVC)?', tip: 'TVC is the foundation; survey by TVC essential.' },
      { q: 'Was the vendor part of the survey / list under Sec 3?', tip: 'Sec 3: all existing vendors must be surveyed and identified.' },
      { q: 'Are police / municipality evicting without TVC procedure?', tip: 'Sec 27: no eviction or relocation without procedure under Sec 18-19.' },
      { q: 'Is the area declared a no-vending zone?', tip: 'Sec 6-7: TVC declares vending zones; existing vendors get representation.' },
      { q: 'Has representation been made to TVC?', tip: 'Mandatory before approaching court.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'TVC application as per scheme; no eviction without survey; representation 15 days before relocation',
    urgency: 'High',
    multiLawCompatible: []
  },
  // CIVIL – TRANSGENDER PERSONS PROTECTION ACT
  {
    caseType: 'Civil – Transgender Persons Protection Act',
    lawCategory: 'Civil (Rights)',
    actName: 'Transgender Persons (Protection of Rights) Act, 2019',
    keywords: {
      exact: ['transgender identity certificate','trans woman discrimination','trans man rights','sec 7 transgender act','hijra evicted','transgender harassed','trans student discrimination','sex reassignment surgery certificate','transgender employment'],
      strong: ['transgender persons act','trans rights','ncpt','gender identity','sex reassignment','srs','intersex','gender diverse','non-binary','hijra','kinnar','nalsa judgment','sec 4 self-identification'],
      weak: ['transgender','trans','hijra','kinnar','intersex','gender','lgbt']
    },
    sections: [],
    documents: [
      { name: 'Self-affidavit of gender identity', critical: true },
      { name: 'DM certificate of identity', critical: true },
      { name: 'Medical certificate (if SRS-based change)', critical: true },
      { name: 'Discrimination / harassment evidence', critical: true },
      { name: 'Psychiatric opinion', critical: false },
      { name: 'Employment / educational records', critical: false },
      { name: 'Complaint to NCPT / SCT / EOC', critical: false },
    ],
    probingQuestions: [
      { q: 'Has the person obtained a certificate of identity from the District Magistrate?', tip: 'Sec 5-7 procedure; self-affidavit + DM certificate.' },
      { q: 'Has the person undergone SRS? (Affects \'change of gender\' certificate)', tip: 'Post-SRS, separate certificate after medical opinion.' },
      { q: 'Nature of complaint? (Discrimination / Violence / Employment / Healthcare / Education)', tip: 'Different rights under different sections.' },
      { q: 'Has complaint been made to NCPT / SCT / Equal Opportunity Cell?', tip: 'National Council / State Councils + Equal Opportunity Cells in establishments with 100+ employees.' },
      { q: 'Is the offence under Sec 18 (begging / forced labour / sexual abuse / etc.)?', tip: 'Sec 18 enumerated offences — 6 months to 2 years.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Certificate application anytime; discrimination complaint to NCPT or High Court',
    urgency: 'Medium',
    multiLawCompatible: []
  },
  // HEALTHCARE – MTP / PCPNDT (REPRODUCTIVE RIGHTS)
  {
    caseType: 'Healthcare – MTP / PCPNDT (Reproductive Rights)',
    lawCategory: 'Healthcare / Reproductive Rights',
    actName: 'Medical Termination of Pregnancy Act, 1971 (Amended 2021) + PCPNDT Act, 1994',
    keywords: {
      exact: ['abortion not allowed','mtp denied','pregnancy termination beyond 20 weeks','rape victim abortion','minor pregnancy abortion','sex selective abortion','pcpndt case','gender determination test','ultrasound clinic fir'],
      strong: ['mtp act','medical termination of pregnancy','abortion','gestational age','20 weeks','24 weeks','pcpndt','sex determination','sex selection','ultrasound clinic','rmp','form c','form f'],
      weak: ['pregnancy','abortion','termination','ultrasound','doctor','rape','minor']
    },
    sections: [],
    documents: [
      { name: 'Doctor\'s opinion (1 RMP up to 20 wks / 2 RMPs 20-24 wks)', critical: true },
      { name: 'Consent form (Form C)', critical: true },
      { name: 'Ultrasound report (gestational age)', critical: true },
      { name: 'Medical records / referrals', critical: true },
      { name: 'Court order (if minor / above 24 wks / mentally ill)', critical: false },
      { name: 'Police report (if rape pregnancy)', critical: false },
      { name: 'Counsellor report', critical: false },
    ],
    probingQuestions: [
      { q: 'What is the gestational age and reason for termination?', tip: 'Up to 20 wks: 1 RMP. 20-24 wks: 2 RMPs (special categories per 2021 Rules).' },
      { q: 'Has informed consent been given? (Minor / Mentally ill — guardian consent + court)', tip: 'Sec 3 conditions; minor / mentally ill needs guardian + court permission.' },
      { q: 'Is the registered medical practitioner authorised under MTP?', tip: 'Only registered RMPs with required training can perform.' },
      { q: 'Is sex selection / determination involved?', tip: 'PCPNDT bars sex determination — criminal offence.' },
      { q: 'Is the facility registered for MTP services?', tip: 'Sec 4: only approved places; private clinics need registration.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'MTP within statutory weeks (24 special / 20 general); PCPNDT FIR immediate; appeal 60 days',
    urgency: 'High',
    multiLawCompatible: []
  },
  // HEALTHCARE – MENTAL HEALTHCARE ACT
  {
    caseType: 'Healthcare – Mental Healthcare Act',
    lawCategory: 'Healthcare / Rights',
    actName: 'Mental Healthcare Act, 2017',
    keywords: {
      exact: ['mental health establishment','supported admission','advance directive mental health','mhrb complaint','suicide attempt sec 115','psychiatric hospital case','involuntary admission mental health','mhca rights'],
      strong: ['mental healthcare act','mhca','advance directive','nominated representative','mhrb','mental health review board','supported admission','scmha','cmha','right to access mental healthcare','insurance coverage'],
      weak: ['mental','psychiatric','depression','suicide','admission','hospital','treatment']
    },
    sections: [],
    documents: [
      { name: 'Diagnosis / Mental Healthcare records', critical: true },
      { name: 'Advance Directive (if any)', critical: true },
      { name: 'Nominated Representative authorisation', critical: true },
      { name: 'Admission records (Mental Health Establishment)', critical: true },
      { name: 'MHRB orders (if review pending)', critical: false },
      { name: 'Family / caregiver communications', critical: false },
      { name: 'Insurance policy + denial proof', critical: false },
    ],
    probingQuestions: [
      { q: 'Is the person admitted voluntarily or involuntarily? Where?', tip: 'Voluntary (Sec 86) vs supported admission (Sec 89/90); MHRB review.' },
      { q: 'Does the person have an Advance Directive / Nominated Representative?', tip: 'Sec 5: right to make Advance Directive; NR (Sec 14) for decisions if incapacitated.' },
      { q: 'Has the family / caregiver been denying treatment access?', tip: 'Sec 18 right to access; State must provide minimum services.' },
      { q: 'Suicide attempt? Treated as \'severe stress\' under Sec 115.', tip: 'Decriminalised: presumption of severe stress unless proved otherwise.' },
      { q: 'Is the establishment a registered Mental Health Establishment?', tip: 'Sec 65-66 registration; State / Central MHA registers.' },
    ],
    contextualQuestions: ['civil'],
    limitation: 'Advance Directive registration anytime; involuntary admission max 30 days; review by MHRB',
    urgency: 'High',
    multiLawCompatible: []
  }

]; // END LAWS_DATABASE


// ═══════════════════════════════════════════════════════════════════════════════
// CONTEXTUAL PRE-QUESTIONS ENGINE
// Returns targeted questions based on detected legal area BEFORE full law mapping
// ═══════════════════════════════════════════════════════════════════════════════

const CONTEXTUAL_QUESTION_SETS = {
  family: [
    { id: 'religion', question: 'What is your religion?', type: 'select', options: ['Hindu', 'Muslim', 'Christian', 'Sikh/Jain/Buddhist', 'Other/Not Sure'], tip: 'Different personal laws apply based on religion (Hindu Marriage Act, Muslim Personal Law, etc.)' },
    { id: 'marital_status', question: 'What is your current marital status?', type: 'select', options: ['Married', 'Separated (living apart)', 'Divorced', 'Never married', 'Widowed'], tip: 'This helps determine applicable matrimonial laws.' },
    { id: 'children', question: 'Are there minor children involved in this matter?', type: 'radio', options: ['Yes', 'No'], tip: 'Child custody and maintenance become primary considerations when children are involved.' },
    { id: 'duration', question: 'How long have you been married / together?', type: 'select', options: ['Less than 1 year', '1–3 years', '3–10 years', 'More than 10 years', 'Not applicable'], tip: 'Duration affects eligibility for certain grounds of divorce and maintenance.' }
  ],
  property: [
    { id: 'property_type', question: 'What type of property is involved?', type: 'select', options: ['Residential (house/flat)', 'Agricultural land', 'Commercial property', 'Plot/vacant land', 'Other'], tip: 'Residential, agricultural, and commercial properties have different legal frameworks.' },
    { id: 'ownership', question: 'What is your relationship to the property?', type: 'select', options: ['Owner with documents', 'Co-owner / Heir', 'Tenant / Occupant', 'Buyer (paid but not transferred)', 'Builder/Developer dispute'], tip: 'Your legal standing defines what remedies are available to you.' },
    { id: 'documents_held', question: 'Do you currently have the original property documents?', type: 'radio', options: ['Yes – with me', 'No – with other party', 'Documents are disputed/forged'], tip: 'Possession of original documents is key in property disputes.' }
  ],
  succession: [
    { id: 'religion', question: 'What was the religion of the deceased?', type: 'select', options: ['Hindu/Buddhist/Sikh/Jain', 'Muslim', 'Christian', 'Other'], tip: 'Hindu Succession Act / Indian Succession Act / Muslim Personal Law apply differently.' },
    { id: 'will_exists', question: 'Did the deceased leave a Will?', type: 'radio', options: ['Yes – known Will', 'No Will (died intestate)', 'Will existence is disputed'], tip: 'Presence/absence of a Will determines which succession rules apply.' },
    { id: 'relationship', question: 'What is your relationship to the deceased?', type: 'select', options: ['Spouse', 'Son/Daughter', 'Parent', 'Sibling', 'Other relative'], tip: 'Inheritance priority depends on your relationship to the deceased.' }
  ],
  employment: [
    { id: 'emp_type', question: 'Are you an employee or employer in this matter?', type: 'radio', options: ['Employee (I am affected)', 'Employer (my employee is affected)'], tip: 'Rights and remedies are different for employees vs employers.' },
    { id: 'company_size', question: 'How many employees does the organisation have?', type: 'select', options: ['Less than 10', '10–50', '50–100', 'More than 100', 'Government/PSU'], tip: 'EPF, ESI, POSH, and Industrial Disputes Act applicability depends on company size.' },
    { id: 'issue_type', question: 'What is the primary employment issue?', type: 'select', options: ['Unfair termination/dismissal', 'Unpaid salary/PF/gratuity', 'Workplace harassment', 'Discrimination', 'Work conditions / hours', 'Other'], tip: 'Different laws apply to different types of employment grievances.' }
  ],
  criminal: [
    { id: 'fir_status', question: 'Has an FIR been registered with the police?', type: 'radio', options: ['Yes – FIR filed', 'No – not yet', 'Police refused to file FIR'], tip: 'FIR is the starting point for criminal action. If refused, a Magistrate complaint is possible.' },
    { id: 'role', question: 'What is your role in the matter?', type: 'select', options: ['Victim / Complainant', 'Accused (need defence)', 'Witness', 'Family of victim/accused'], tip: 'Your role determines the type of legal assistance needed.' },
    { id: 'urgency', question: 'Is there immediate danger or is someone in custody?', type: 'radio', options: ['Yes – urgent help needed', 'No – can plan next steps'], tip: 'If someone is in custody: bail application is the first priority.' }
  ],
  cyber: [
    { id: 'cyber_type', question: 'What type of cyber incident occurred?', type: 'select', options: ['Online financial fraud (money lost)', 'Hacking/data breach', 'Online harassment/stalking', 'Identity theft', 'Fake social media profile', 'Ransomware/malware attack'], tip: 'Different sections of IT Act 2000 and BNS apply to different cyber offences.' },
    { id: 'reported', question: 'Have you reported to cybercrime.gov.in or called 1930?', type: 'radio', options: ['Yes – already reported', 'No – not yet'], tip: 'Report within 24 hours for financial fraud to maximise chances of fund recovery.' },
    { id: 'evidence', question: 'Have you preserved evidence (screenshots, transaction IDs, URLs)?', type: 'radio', options: ['Yes – evidence saved', 'No / Partially'], tip: 'Evidence preservation is critical – content may be deleted by fraudsters.' }
  ],
  consumer: [
    { id: 'dispute_value', question: 'What is the approximate value of your dispute?', type: 'select', options: ['Less than ₹1 lakh', '₹1–10 lakh', '₹10–50 lakh', '₹50 lakh – ₹2 crore', 'More than ₹2 crore'], tip: 'This determines which Consumer Commission has jurisdiction (District/State/National).' },
    { id: 'notice_sent', question: 'Have you sent a formal complaint to the company/hospital?', type: 'radio', options: ['Yes – sent notice/complaint', 'No – not yet'], tip: 'Send a written complaint first. Companies often resolve quickly to avoid Consumer Court.' }
  ],
  civil: [
    { id: 'dispute_type', question: 'What type of civil matter is this?', type: 'select', options: ['Money recovery / loan', 'Contract breach', 'Property dispute', 'Injunction needed', 'Other civil matter'], tip: 'Different civil remedies (money decree, injunction, specific performance) apply.' },
    { id: 'document_proof', question: 'Do you have written documentary evidence?', type: 'radio', options: ['Yes – written agreement/contract', 'Partial – some documents', 'No – only oral agreement'], tip: 'Written evidence significantly improves chances. Oral agreements are harder to prove.' }
  ],
  muslim_family: [
    { id: 'talaq_type', question: 'What type of divorce/talaq issue are you facing?', type: 'select', options: ['Triple talaq (instant talaq)', 'Husband abandoned – no talaq given', 'Khulʾ (wife seeking divorce)', 'Mehr/mahr not paid', 'Iddat maintenance not given', 'Nikah validity dispute'], tip: 'Triple talaq (talaq-e-biddat) is a criminal offence since 2019. Other forms follow Muslim Personal Law.' },
    { id: 'nikah_registered', question: 'Was your Nikah registered?', type: 'radio', options: ['Yes – registered', 'No – only religious ceremony', 'Not sure'], tip: 'Registration of Nikah strengthens legal standing in courts but unregistered nikah is still valid under Muslim Personal Law.' },
    { id: 'mehr_amount', question: 'Was the Mehr (dower) amount agreed and paid?', type: 'select', options: ['Agreed and fully paid', 'Agreed but not paid', 'Not agreed / no Mehr fixed', 'Disputed amount'], tip: 'Mehr is a mandatory right of the wife. Unpaid Mehr is recoverable as a debt.' }
  ],
  land_acquisition: [
    { id: 'notice_type', question: 'What kind of government notice did you receive?', type: 'select', options: ['Section 11 / Preliminary notification', 'Section 19 / Declaration notification', 'Collector\'s award passed', 'Physical possession taken', 'No notice – land taken directly'], tip: 'The stage of acquisition determines your available remedies and time limits.' },
    { id: 'acquiring_authority', question: 'Who is acquiring your land?', type: 'select', options: ['NHAI / Highway authority', 'State government', 'Central government', 'Railway / Metro', 'Municipal/Panchayat body', 'Other government body'], tip: 'Different authorities may follow RFCTLARR 2013, NH Act, or Railway Act.' },
    { id: 'compensation_offered', question: 'Has compensation been offered/paid?', type: 'select', options: ['No compensation offered', 'Offered but inadequate', 'Offered – not yet accepted', 'Compensation accepted under protest', 'Already paid and disbursed'], tip: 'You have 60 days from award to file a Reference for enhanced compensation.' }
  ],
  sc_st: [
    { id: 'atrocity_type', question: 'What type of atrocity or discrimination occurred?', type: 'select', options: ['Physical assault / violence', 'Verbal abuse using caste slur', 'Forced labour / bonded labour', 'Wrongful dispossession of land', 'Public humiliation / untouchability', 'Sexual assault on SC/ST woman', 'Economic/social boycott'], tip: 'Each type is listed as a specific offence under Sec 3 of the SC/ST Act.' },
    { id: 'fir_registered', question: 'Has an FIR been registered under the SC/ST Act?', type: 'radio', options: ['Yes – FIR filed under SC/ST Act', 'Police filed FIR but NOT under SC/ST Act', 'Police refused to register FIR', 'Not yet reported'], tip: 'If police refuse FIR under SC/ST Act, the SHO can be prosecuted. Approach SP/DSP directly or file a Magistrate complaint.' },
    { id: 'accused_background', question: 'Is the accused from an upper caste / non-SC/ST community?', type: 'radio', options: ['Yes', 'No – same community', 'Not sure'], tip: 'The SC/ST Act applies only when the accused is NOT a member of SC/ST and the victim IS a member of SC/ST.' }
  ],
  motor_accident: [
    { id: 'accident_type', question: 'What type of vehicle accident was involved?', type: 'select', options: ['Car / taxi', 'Motorcycle / scooter', 'Truck / bus / lorry', 'Auto-rickshaw', 'Hit-and-run (unknown vehicle)', 'Multiple vehicles'], tip: 'The type of vehicle determines insurance coverage rules and applicable provisions of the Motor Vehicles Act.' },
    { id: 'fir_status', question: 'Has an FIR been filed with the police for this accident?', type: 'radio', options: ['Yes – FIR filed', 'No – only accident report (MVI/panchnama)', 'No report filed yet'], tip: 'An FIR or police report is essential to file a claim at the Motor Accident Claims Tribunal (MACT).' },
    { id: 'insurance_status', question: 'Is the at-fault vehicle\'s insurance known?', type: 'select', options: ['Yes – insurance details available', 'No – uninsured vehicle', 'Hit-and-run – vehicle unknown', 'Own vehicle insurance claim', 'Insurance company denying claim'], tip: 'Third-party insurance is mandatory for all vehicles in India. Uninsured vehicles can still be claimed against from the Solatium Fund.' },
    { id: 'injury_severity', question: 'What is the nature of injuries / damage?', type: 'select', options: ['Fatal accident (death of victim)', 'Permanent disability', 'Serious injuries (hospitalised)', 'Minor injuries + vehicle damage', 'Only vehicle/property damage – no injury'], tip: 'Compensation amounts are calculated differently for death, permanent disability, and temporary injuries under the Motor Vehicles Act.' }
  ]
};

function getContextualQuestions(description) {
  const input = description.toLowerCase();
  const detectedAreas = [];

  const detectors = {
    family: ['marriage','divorce','husband','wife','spouse','custody','child','maintenance','alimony','matrimon','conjugal','separation','in-laws','dowry','domestic violence'],
    muslim_family: ['muslim','talaq','triple talaq','nikah','mehr','mahr','iddat','khula','zihar','ila','mubarat','faskh','muslim divorce','muslim wife','shariat','muslim women act'],
    property: ['property','land','house','flat','plot','tenant','landlord','rent','builder','rera','encroach','boundary','sale deed','transfer','partition','mortgage'],
    land_acquisition: ['land acquisition','government taking','acquired land','larr','rfctlarr','collector notice','compulsory acquisition','nhq corridor','highway land','award under land'],
    succession: ['died','death','will','inheritance','succession','heir','intestate','probate','estate','deceased','ancestral','coparcener'],
    employment: ['job','salary','employer','employee','work','fired','dismissed','office','boss','labour','workman','pf','gratuity','retrench','termination','posh','harassment workplace'],
    criminal: ['arrested','fir','police','bail','crime','assault','beaten','fraud','cheated','cheque bounce','custody','chargesheet','accused','pocso','minor abused','cheque dishonour'],
    sc_st: ['sc st','scheduled caste','scheduled tribe','dalit','adivasi','tribal','untouchability','caste atrocity','caste discrimination','atrocity complaint','sc/st'],
    cyber: ['online fraud','cyber fraud','hacked','phishing','upi fraud','digital fraud','social media harass','cyberstalking','data breach','otp fraud','ransomware'],
    consumer: ['product','hospital','doctor','insurance','refund','defective','consumer','e-commerce','builder fraud'],
    tax: ['gst','income tax','tax notice','tax demand','itc','tds','tax assessment','gst refund','rti'],
    nri: ['nri','abroad','overseas','oci','fema','foreign exchange','nre','nro','non resident'],
    ip: ['trademark','copyright','patent','brand copied','logo copied','intellectual property','infringement'],
    motor_accident: ['car accident','road accident','vehicle accident','motorcycle accident','bike accident','hit and run','mact','motor accident','motor vehicle accident','accident compensation','personal injury accident','accident claim','tribunal accident','vehicle hit','met with an accident','met with accident','rash driving','drunk driver accident','truck accident','bus accident','auto accident','insurance claim accident','injury compensation accident','accident injury','accident death','accident victim','third party claim','accidental injury']
  };

  for (const [area, kws] of Object.entries(detectors)) {
    if (kws.some(k => input.includes(k))) detectedAreas.push(area);
  }

  if (detectedAreas.length === 0) {
    return {
      areas: [],
      questions: [
        { id: 'issue_area', question: 'What area does your legal issue fall under?', type: 'select', options: ['Family / Marriage / Divorce','Property / Land','Employment / Job','Criminal / Police','Cyber / Online','Consumer / Company','Other'], tip: 'Selecting the right area helps us identify the most relevant laws for your situation.' }
      ]
    };
  }

  const questions = [];
  const primaryArea = detectedAreas[0];
  const primaryQs = CONTEXTUAL_QUESTION_SETS[primaryArea] || [];
  questions.push(...primaryQs.slice(0, 3));

  if (detectedAreas.length > 1 && questions.length < 4) {
    const secondaryArea = detectedAreas[1];
    const secondaryQs = CONTEXTUAL_QUESTION_SETS[secondaryArea] || [];
    if (secondaryQs.length > 0) questions.push(secondaryQs[0]);
  }

  return { areas: detectedAreas, questions: questions.slice(0, 4) };
}

// ═══════════════════════════════════════════════════════════════════════════════
// DETECTION ENGINE v3.0
// ═══════════════════════════════════════════════════════════════════════════════

function analyzeMultipleLaws(userInput, contextualAnswers = {}) {
  const answerText = Object.values(contextualAnswers).filter(v => typeof v === 'string').join(' ');
  const input = (userInput + ' ' + answerText).toLowerCase()
    .replace(/['".,!?;:()\[\]]/g, ' ')
    .replace(/\s+/g, ' ').trim();

  const results = [];

  LAWS_DATABASE.forEach(law => {
    let confidence = 0;
    let exactHits = 0, strongHits = 0, weakHits = 0;

    // EXACT phrase matching – highest weight
    for (const kw of law.keywords.exact) {
      if (input.includes(kw.toLowerCase())) {
        confidence += 50;
        exactHits++;
        if (exactHits >= 3) break; // Cap at 3 exact hits to avoid runaway scores
      }
    }

    // STRONG keyword matching – capped at 10 hits to prevent runaway scores
    for (const kw of law.keywords.strong) {
      if (input.includes(kw.toLowerCase())) {
        confidence += 22;
        strongHits++;
        if (strongHits >= 10) break;
      }
    }

    // WEAK keyword matching
    for (const kw of law.keywords.weak) {
      if (input.includes(kw.toLowerCase())) {
        confidence += 8;
        weakHits++;
      }
    }

    // Cluster bonus: more co-occurring strong keywords = higher confidence
    if (strongHits > 0 && weakHits > 1) confidence += 10;
    if (strongHits >= 3) confidence += 15;
    if (strongHits >= 5) confidence += 10; // Additional boost for very strong matches
    if (exactHits >= 2) confidence += 15;  // Two exact phrases = very high confidence

    // Act name / case type mention bonus
    const actLower = law.actName.toLowerCase();
    const typeLower = law.caseType.toLowerCase();
    const words = input.split(/\s+/);
    const actWords = actLower.split(/[\s,()]+/).filter(w => w.length > 4);
    const matchedActWords = actWords.filter(w => input.includes(w)).length;
    if (matchedActWords >= 2) confidence += 12;

    // Contextual area boost
    if (contextualAnswers.detectedAreas) {
      const areas = contextualAnswers.detectedAreas || [];
      if (law.contextualQuestions && law.contextualQuestions.some(a => areas.includes(a))) {
        confidence += 10;
      }
    }

    // Religion-specific routing bonus
    const religion = contextualAnswers.religion || '';
    if (religion === 'Muslim' && law.actName.toLowerCase().includes('muslim')) confidence += 20;
    if (religion === 'Christian' && law.actName.toLowerCase().includes('christian')) confidence += 20;
    if ((religion === 'Hindu' || religion === 'Sikh/Jain/Buddhist') && law.actName.toLowerCase().includes('hindu')) confidence += 10;

    // Religion-based SUPPRESSION: Muslim/Christian-specific laws require at least one domain signal
    const lawCT = (law.caseType || '').toLowerCase();
    const isMuslimSpecific = lawCT.includes('muslim') || lawCT.includes('triple talaq') || lawCT.includes('nikah') || lawCT.includes('parsi');
    const isChristianSpecific = lawCT.includes('christian');
    const hasDomainSignal = strongHits > 0 || exactHits > 0;
    if (isMuslimSpecific && !hasDomainSignal) confidence = 0;
    if (isChristianSpecific && !hasDomainSignal) confidence = 0;

    // PMLA / NDPS / SARFAESI require explicit domain signals — never fire on generic text
    const isSpecialistLaw = lawCT.includes('pmla') || lawCT.includes('ndps') || lawCT.includes('sarfaesi') || lawCT.includes('ibc');
    if (isSpecialistLaw && exactHits === 0 && strongHits < 2) confidence = 0;

    if (confidence >= 22) {
      const priority = confidence >= 85 ? 1 : confidence >= 55 ? 2 : 3;
      results.push({
        caseType: law.caseType,
        lawCategory: law.lawCategory,
        actName: law.actName,
        confidence: Math.min(97, Math.round(confidence)),
        matchType: exactHits > 0 ? 'exact' : strongHits > 0 ? 'strong' : 'weak',
        priority,
        lawSections: law.sections || [],
        documents: law.documents || [],
        probingQuestions: law.probingQuestions || [],
        limitation: law.limitation || '',
        urgency: law.urgency || 'medium',
        quickTip: law.quickTip || '',
        multiLawCompatible: law.multiLawCompatible || []
      });
    }
  });

  const sorted = results.sort((a, b) => b.confidence - a.confidence);

  // If no results, do a "best effort" fallback with the top 3 partial matches
  if (sorted.length === 0) {
    const fallbackResults = [];
    LAWS_DATABASE.forEach(law => {
      let score = 0;
      const inp = input;
      // Check any word overlap
      [...law.keywords.strong, ...law.keywords.weak].forEach(kw => {
        if (kw.split(' ').some(w => w.length > 3 && inp.includes(w.toLowerCase()))) score++;
      });
      if (score > 0) fallbackResults.push({ ...law, _score: score });
    });
    return fallbackResults
      .sort((a,b) => b._score - a._score)
      .slice(0,3)
      .map((r,i) => ({
        caseType: r.caseType, lawCategory: r.lawCategory, actName: r.actName,
        confidence: Math.min(25, r._score * 5),
        matchType: 'partial', priority: i+1,
        lawSections: r.sections || [], documents: r.documents || [],
        probingQuestions: r.probingQuestions || [],
        limitation: r.limitation || '', urgency: r.urgency || 'medium',
        isFallback: true
      }));
  }

  return sorted.slice(0, 6).map((r, i) => ({ ...r, priority: i + 1 }));
}

// Browser-compatible exports
window.LAWS_DATABASE = LAWS_DATABASE;
window.analyzeMultipleLaws = analyzeMultipleLaws;
window.getContextualQuestions = getContextualQuestions;
