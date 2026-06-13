// ═══════════════════════════════════════════════════════════════════════════
// SatLegal – Laws Database v3.0
// Comprehensive Indian Laws Coverage
// Special focus: Hindu Marriage Act, Child Custody, Divorce, Employment,
// IT Act, Cyber Frauds, Hindu & Indian Succession, Shop & Establishment,
// Transfer of Property, Livelihood, BNS, BNSS
// ═══════════════════════════════════════════════════════════════════════════

const LAWS_DATABASE = [

  // HINDU MARRIAGE ACT & DIVORCE
  {
    caseType: 'Family – Divorce (Contested)',
    lawCategory: 'Family',
    actName: 'Hindu Marriage Act, 1955 – Sec 13',
    keywords: {
      exact: ['file for divorce','want to get divorced','divorce my husband','divorce my wife','husband wants divorce','wife wants divorce','seeking divorce','grounds for divorce','divorce petition','contested divorce','cruelty by husband','cruelty by wife','mental cruelty in marriage','husband abandoned me','wife abandoned me','desertion for two years','husband having affair','wife having affair'],
      strong: ['divorce','separation','cruelty','adultery','desertion','impotency','mental cruelty','physical cruelty','matrimonial home','marital discord','broken marriage','failed marriage','petition','respondent spouse','matrimonial','conjugal rights','husband abusive','wife abusive','domestic violence','dowry harassment'],
      weak: ['marriage','husband','wife','spouse','marital','wed','separated','unhappy','fighting','abuse','problem','relationship','split']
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
      strong: ['mutual divorce','both agree','no dispute','settlement agreement','divorce settlement','alimony agreed','custody agreed','cooling period divorce','first motion second motion','living separately one year','separated by agreement'],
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
    keywords: {
      exact: ['husband beating me','physical violence by husband','domestic violence complaint','abused by husband','husband threatening to kill','in-laws harassing','protection order against husband','thrown out of home by husband','mental torture by in-laws','dowry demand','dowry harassment','dowry torture'],
      strong: ['domestic violence','physical abuse','mental abuse','emotional abuse','dowry','harassment','threatened','violence at home','beaten','assault','shelter home','protection order','restraining order','in-laws','father-in-law','mother-in-law','marital rape','economic abuse','isolation','controlling behaviour'],
      weak: ['abuse','violence','hurt','fear','safe','scared','beaten','husband','in-laws','home','threat','dowry','unsafe']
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
      strong: ['father died','mother died','husband died','parent died','passed away','no will','without will','died without','ancestral property','ancestral land','grandfather property','grandmother property','family property','joint family','inherited property','huf','hindu undivided family','coparcener','daughter share','daughter rights','legal heir','legal heirs','property distribution','property division after death','share in property','succession','inherit','inheritance','intestate','class i heir','brothers denying','relatives claiming'],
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
      exact: ['will is being challenged','will is disputed','contesting the will','suspicious will','forged will','fake will','will probate','probate of will','letters of administration','executor of will','will not genuine','undue influence in will','will made under pressure','successor certificate','legal heir certificate'],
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

  // EMPLOYMENT LAWS
  {
    caseType: 'Employment – Wrongful Termination / Illegal Dismissal',
    lawCategory: 'Labour & Employment',
    actName: 'Industrial Disputes Act, 1947 + Labour Codes 2020',
    keywords: {
      exact: ['fired without notice','terminated without cause','wrongful termination','illegal dismissal','unfair dismissal','dismissed without show cause notice','retrenchment without compensation','laid off without notice','forced to resign','constructive dismissal','terminated for raising complaint','whistleblower fired','terminated after maternity leave'],
      strong: ['wrongful termination','illegal dismissal','unfair termination','dismissed','fired','retrenched','layoff','layoffs','termination letter','notice period not given','no severance','no retrenchment compensation','workman','industrial dispute','labour court','reinstatement','back wages','standing orders','show cause notice ignored','domestic enquiry'],
      weak: ['fired','job lost','terminated','dismissed','laid off','retrenched','employment ended','job terminated','removed from job','let go']
    },
    sections: ['IDA Sec 25F (Conditions for retrenchment)','Sec 25N (Prior permission for retrenchment >100 workers)','Sec 25G (Procedure)','IDA Sec 10 (Labour Court reference)','Industrial Employment Standing Orders Act'],
    documents: [
      { name: 'Appointment Letter / Offer Letter', critical: true },
      { name: 'Termination Letter', critical: true },
      { name: 'Pay slips (last 3-6 months)', critical: true },
      { name: 'Proof of Service Duration', critical: true },
      { name: 'Show Cause Notice (if any)', critical: false },
      { name: 'Domestic Enquiry Report (if any)', critical: false },
      { name: 'HR Communications / Emails', critical: false }
    ],
    probingQuestions: [
      { q: 'What is your designation and how many employees does your company have?', tip: 'IDA protections are stronger for "workmen". White-collar employees >₹18,000/month have limited IDA protection.' },
      { q: 'How long were you employed before termination?', tip: 'If employed for 1+ year: entitled to 1 month notice or pay. Retrenchment compensation = 15 days per year.' },
      { q: 'Was a domestic enquiry conducted before termination?', tip: 'No enquiry = violation of natural justice = strong ground for reinstatement.' },
      { q: 'Did you receive the legally required notice period and compensation?', tip: 'Without notice pay + retrenchment compensation (if applicable) = illegal termination.' },
      { q: 'Was the termination due to any complaint you raised (POSH/harassment)?', tip: 'Retaliatory termination has additional remedies under specific laws.' }
    ],
    contextualQuestions: ['employment'],
    limitation: '3 years from termination (Labour Court), must file quickly',
    urgency: 'high',
    multiLawCompatible: ['Employment – Salary Dues / PF / Gratuity','Employment – Harassment at Workplace (POSH)']
  },

  {
    caseType: 'Employment – Salary Dues / PF / Gratuity',
    lawCategory: 'Labour & Employment',
    actName: 'Payment of Wages Act, 1936 + EPF Act, 1952 + Gratuity Act, 1972',
    keywords: {
      exact: ['employer not paying salary','salary not paid for months','pending salary','pf not deposited','provident fund not deposited','epf money not given','gratuity not paid','gratuity withheld','bonus not paid','overtime not paid','salary deducted without reason','salary on hold','final settlement not given','full and final settlement pending'],
      strong: ['salary dues','unpaid salary','wage theft','salary pending','provident fund','pf','epfo','epf','gratuity','minimum wages','overtime','bonus','leave encashment','full and final settlement','notice period dues','payment default','employer defaulted','salary withheld'],
      weak: ['salary','wages','pay','payment','money','dues','owed','employer','company','unpaid','not given','deducted']
    },
    sections: ['Payment of Wages Act Sec 3, 15','Minimum Wages Act Sec 22','EPF & MP Act Sec 7A','Payment of Gratuity Act Sec 7, 8, 9','Labour Codes 2020'],
    documents: [
      { name: 'Appointment Letter', critical: true },
      { name: 'Salary Slips (all pending months)', critical: true },
      { name: 'Bank Statements (showing salary credited/not credited)', critical: true },
      { name: 'PF Account Statement (EPFO passbook)', critical: false },
      { name: 'Proof of 5+ years service (for gratuity)', critical: false },
      { name: 'Resignation / Termination Letter', critical: false },
      { name: 'HR Communications demanding dues', critical: false }
    ],
    probingQuestions: [
      { q: 'How many months of salary are pending and what is the amount?', tip: 'Claims up to ₹24,000/month wage: file with Labour Authority. Higher wages: Civil Court.' },
      { q: 'Have you completed 5 years of continuous service? (for gratuity)', tip: 'Gratuity is payable after 5 years. Formula: 15 days x basic salary x completed years.' },
      { q: 'Is your employer depositing PF as shown in salary slip?', tip: 'Check EPFO passbook online. Non-deposit is a criminal offence by employer.' },
      { q: 'Have you sent a legal notice to the employer?', tip: 'Send written demand before approaching Labour Authority. Creates a paper trail.' }
    ],
    contextualQuestions: ['employment'],
    limitation: '3 years for most claims',
    urgency: 'high',
    multiLawCompatible: ['Employment – Wrongful Termination / Illegal Dismissal','Shops & Establishments Act – Labour Compliance']
  },

  {
    caseType: 'Employment – Harassment at Workplace (POSH)',
    lawCategory: 'Labour & Employment',
    actName: 'Sexual Harassment of Women at Workplace Act, 2013',
    keywords: {
      exact: ['sexual harassment at work','sexual harassment by boss','boss sexually harassing','posh complaint','icc complaint','internal complaints committee','workplace harassment complaint','hostile work environment','sexually harassed at office','quid pro quo harassment','unwanted sexual advances at work'],
      strong: ['posh','sexual harassment','workplace harassment','office harassment','boss harassment','icc','internal complaints committee','unwanted advances','inappropriate behaviour at work','toxic workplace','gender discrimination','hostile environment','bullying at work','discrimination','maternity discrimination'],
      weak: ['harassment','bullying','workplace','office','boss','colleague','uncomfortable','hostile','discriminate','gender']
    },
    sections: ['POSH Act 2013 Sec 9 (Complaint)','Sec 11 (Inquiry)','Sec 13 (Action)','Sec 19 (Employer obligations)','BNS Sec 354A (Sexual harassment)','BNSS (Criminal procedure)'],
    documents: [
      { name: 'Written Complaint to ICC', critical: true },
      { name: 'Screenshots/Emails of harassing communications', critical: true },
      { name: 'Witness Statements', critical: false },
      { name: 'Appointment Letter / HR Policies', critical: false },
      { name: 'Medical records (if psychological harm)', critical: false }
    ],
    probingQuestions: [
      { q: 'Has the organisation constituted an Internal Complaints Committee (ICC)?', tip: 'All organisations with 10+ employees must have an ICC. Absence is employer liability.' },
      { q: 'Was the harassment from a superior, peer, or subordinate?', tip: 'Power dynamics affect the nature of the inquiry and available remedies.' },
      { q: 'Do you have any documentary evidence (messages, emails, CCTV)?', tip: 'Electronic evidence greatly strengthens the complaint.' },
      { q: 'Have you already filed a complaint with the ICC?', tip: 'Mandatory first step. Deadline: 3 months from incident (extendable by further 3 months).' }
    ],
    contextualQuestions: ['employment'],
    limitation: '3 months from incident',
    urgency: 'high',
    multiLawCompatible: ['Employment – Wrongful Termination / Illegal Dismissal','Criminal – BNS (Assault/Cruelty)']
  },

  // SHOPS & ESTABLISHMENT
  {
    caseType: 'Shops & Establishments Act – Labour Compliance',
    lawCategory: 'Labour & Employment',
    actName: 'Shops and Commercial Establishments Acts (State-specific) + Labour Codes 2020',
    keywords: {
      exact: ['shop act registration','shops and establishment complaint','no appointment letter given','shop employee rights','working hours violation','no weekly off given','overtime not paid to shop worker','commercial establishment dispute','trade license not given','shop not registered'],
      strong: ['shops act','establishment act','commercial establishment','trade license','shop registration','working hours','weekly off','weekly holiday','overtime shop','shop worker','retail employee','commercial employee','appointment letter not given','no written employment terms','labour compliance','leave not given'],
      weak: ['shop','store','office','establishment','employer','employee','working','hours','leave','holiday','wages','overtime']
    },
    sections: ['Shops & Establishments Act (State-specific)','Labour Code on Occupational Safety 2020','Labour Code on Wages 2019','EPF Act 1952','ESI Act 1948'],
    documents: [
      { name: 'Shop Registration Certificate', critical: true },
      { name: 'Appointment Letter / Employment Contract', critical: true },
      { name: 'Salary Slips', critical: true },
      { name: 'Proof of Overtime Hours (attendance records)', critical: false },
      { name: 'Any HR correspondence', critical: false }
    ],
    probingQuestions: [
      { q: 'Which state is the shop/establishment located in?', tip: 'Shops Act is state-specific. Different states have different rules and penalties.' },
      { q: 'Are you an employer or employee in this matter?', tip: 'Employers must register; employees have specific rights under working hours, wages, leave.' },
      { q: 'How many employees does the establishment have?', tip: 'EPF applicable to establishments with 20+ employees. ESI applicable if 10+.' },
      { q: 'What specific violation is alleged? (Hours/wages/leave/registration)', tip: 'Different violations have different remedies – some criminal, some civil.' }
    ],
    contextualQuestions: ['employment','business'],
    limitation: '3 years from violation',
    urgency: 'medium',
    multiLawCompatible: ['Employment – Salary Dues / PF / Gratuity','Employment – Wrongful Termination / Illegal Dismissal']
  },

  // LIVELIHOOD
  {
    caseType: 'Livelihood – MGNREGA / Right to Work / Government Schemes',
    lawCategory: 'Constitutional & Livelihood',
    actName: 'MGNREGA 2005 + Article 21 Constitution (Right to Livelihood)',
    keywords: {
      exact: ['mgnrega wages not paid','nrega work not given','job card not given','right to livelihood violated','denied work under mgnrega','panchayat not giving work','daily wages not paid mgnrega','government scheme benefit denied','ration card denied','pm awas yojana not given','social security benefit denied','street vendor harassment','hawker evicted illegally'],
      strong: ['mgnrega','nrega','job card','livelihood','right to work','minimum wages not paid','government scheme','social security','unemployment allowance','ration','food security','pm awas','street vendor','hawker rights','svs act','vendors act','article 21','constitutional right','panchayat','gram sabha'],
      weak: ['work','wages','livelihood','government','scheme','denied','panchayat','village','rural','employment','entitlement']
    },
    sections: ['MGNREGA Sec 3 (Right to work)','Sec 6 (Wage rate)','Article 21 Constitution','Street Vendors Act 2014','National Food Security Act 2013','Social Security Code 2020'],
    documents: [
      { name: 'MGNREGA Job Card', critical: true },
      { name: 'Application for Work (dated)', critical: true },
      { name: 'Proof of Non-payment / Part-payment', critical: true },
      { name: 'Aadhaar Card', critical: false },
      { name: 'Bank Passbook', critical: false }
    ],
    probingQuestions: [
      { q: 'Have you applied for work under MGNREGA in writing?', tip: 'Written application gives right to work within 15 days or unemployment allowance.' },
      { q: 'How many days of work were you denied / unpaid?', tip: 'MGNREGA guarantees 100 days per household per year at notified wage rates.' },
      { q: 'Have you complained to the Block Development Officer (BDO)?', tip: 'Escalate from Panchayat → BDO → District Programme Coordinator.' }
    ],
    contextualQuestions: ['employment','rural'],
    limitation: 'File promptly',
    urgency: 'high',
    multiLawCompatible: ['Consumer – Product Defect / Service Deficiency','Employment – Salary Dues / PF / Gratuity']
  },

  // IT ACT / CYBER FRAUDS
  {
    caseType: 'Cyber – Online Fraud / Financial Cyber Crime',
    lawCategory: 'Cyber & IT',
    actName: 'IT Act 2000 (Amended 2008) + BNS 2023',
    keywords: {
      exact: ['online fraud','cyber fraud','lost money online','cheated online','phishing attack','upi fraud','bank fraud online','otp fraud','fake investment scheme','ponzi scheme online','online scam','crypto fraud','digital payment fraud','sim swapping fraud','vishing call fraud','aadhaar otp misused','money transferred by fraud'],
      strong: ['cyber fraud','online fraud','internet fraud','digital fraud','phishing','upi','bank hacked','account hacked','otp shared','scam','fake website','impersonation','identity theft','cloned card','card skimming','account drained','money stolen online','cybercrime','cyber police','national cyber crime helpline'],
      weak: ['cheated','fraud','scam','stolen','lost money','online','internet','digital','bank','money','transfer','hack']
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
    multiLawCompatible: ['Criminal – BNS (Fraud / Cheating)','Consumer – Product Defect / Service Deficiency']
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
    keywords: {
      exact: ['cheated by contractor','builder cheated me','fraud by company','cheating case','fraud case','section 420','section 316 bns','deceived me and took money','promised goods never delivered','took advance and ran away','fraudulent misrepresentation','fake investment scam','ponzi scheme','chit fund fraud','advance taken and no work done','contract fraud'],
      strong: ['cheating','fraud','deceived','misrepresentation','false promise','dishonest','took money','no delivery','fake documents','forged signature','cheque bounce','bounced cheque','negotiable instrument','dishonoured cheque','ni act'],
      weak: ['cheated','lied','fraud','scam','money taken','not returned','promise broken','fake','forged','dishonest','deceit']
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
    multiLawCompatible: ['Consumer – Product Defect / Service Deficiency','Cyber – Online Fraud / Financial Cyber Crime']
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
    keywords: {
      exact: ['anticipatory bail','regular bail','bail application','arrested by police','police arrested my relative','sent to judicial custody','remand extended','chargesheet filed against me','accused in criminal case','wrongly arrested','false case filed','bail hearing'],
      strong: ['bail','anticipatory bail','regular bail','arrested','custody','police custody','judicial custody','remand','chargesheet','accused','fir filed','criminal case','trial','acquittal','bailable offence','non-bailable','sessions court','high court bail','police torture','illegal detention'],
      weak: ['arrested','jail','prison','custody','police','case','court','criminal','accused','bail','charge','offence']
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
    multiLawCompatible: ['Consumer – Product Defect / Service Deficiency','Criminal – BNS (Fraud / Cheating)']
  },

  // CONSUMER
  {
    caseType: 'Consumer – Product Defect / Service Deficiency',
    lawCategory: 'Consumer',
    actName: 'Consumer Protection Act, 2019',
    keywords: {
      exact: ['consumer complaint','defective product','service deficiency','consumer court complaint','company not refunding','insurance claim rejected','bank service complaint','consumer forum','consumer commission','product damaged delivered','service not as promised','hospital negligence','medical negligence'],
      strong: ['consumer complaint','defective','service deficiency','consumer court','unfair trade practice','misleading advertisement','refund denied','replacement denied','insurance rejected','bank dispute','telecom complaint','medical negligence','hospital','doctor negligence','product liability','e-commerce dispute'],
      weak: ['complaint','defective','bad service','poor quality','cheated','consumer','refund','replacement','product','service','company']
    },
    sections: ['Consumer Protection Act Sec 2 (Definitions)','Sec 35 (Complaint to District Commission)','Sec 47 (Jurisdiction)','Sec 58 (Appeals)','Sec 88 (Product Liability)'],
    documents: [
      { name: 'Purchase Receipt / Invoice', critical: true },
      { name: 'Product / Service Description / Contract', critical: true },
      { name: 'Photographs of Defective Product', critical: false },
      { name: 'Correspondence with Company (email/chat)', critical: true }
    ],
    probingQuestions: [
      { q: 'What is the value of goods/services in dispute?', tip: 'District Commission: up to ₹50 lakh. State: up to ₹2 crore. National: above ₹2 crore.' },
      { q: 'Have you sent a legal notice to the company / hospital?', tip: 'Sending a notice before filing is best practice and often results in settlement.' },
      { q: 'What redressal are you seeking? (Refund/Replacement/Compensation)', tip: 'Compensation can include mental agony, litigation costs, and consequential losses.' }
    ],
    contextualQuestions: ['consumer'],
    limitation: '2 years from cause of action',
    urgency: 'medium',
    multiLawCompatible: ['Property – RERA Disputes / Builder Fraud','Criminal – BNS (Fraud / Cheating)']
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
    multiLawCompatible: ['Criminal – BNS (Fraud / Cheating)','Consumer – Product Defect / Service Deficiency']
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
    multiLawCompatible: ['Consumer – Product Defect / Service Deficiency','Criminal – BNS (Assault / Hurt)']
  }

];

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
  ]
};

function getContextualQuestions(description) {
  const input = description.toLowerCase();
  const detectedAreas = [];

  const detectors = {
    family: ['marriage','divorce','husband','wife','spouse','custody','child','maintenance','alimony','matrimon','conjugal','separation','in-laws','dowry'],
    property: ['property','land','house','flat','plot','tenant','landlord','rent','builder','rera','encroach','boundary','sale deed','transfer'],
    succession: ['died','death','will','inheritance','succession','heir','intestate','probate','estate','deceased'],
    employment: ['job','salary','employer','employee','work','fired','dismissed','office','boss','labour','workman','pf','gratuity','retrench','termination'],
    criminal: ['arrested','fir','police','bail','crime','assault','beaten','fraud','cheated','cheque bounce','custody','chargesheet','accused'],
    cyber: ['online fraud','cyber fraud','hacked','phishing','upi fraud','digital fraud','social media harass','cyberstalking','data breach'],
    consumer: ['product','hospital','doctor','insurance','refund','defective','consumer','e-commerce']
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

    for (const kw of law.keywords.exact) {
      if (input.includes(kw.toLowerCase())) {
        confidence += 50;
        exactHits++;
        if (exactHits >= 2) break;
      }
    }

    for (const kw of law.keywords.strong) {
      if (input.includes(kw.toLowerCase())) {
        confidence += 22;
        strongHits++;
      }
    }

    for (const kw of law.keywords.weak) {
      if (input.includes(kw.toLowerCase())) {
        confidence += 8;
        weakHits++;
      }
    }

    if (strongHits > 0 && weakHits > 1) confidence += 10;
    if (strongHits >= 3) confidence += 12;

    if (contextualAnswers.detectedAreas) {
      const areas = contextualAnswers.detectedAreas || [];
      if (law.contextualQuestions && law.contextualQuestions.some(a => areas.includes(a))) {
        confidence += 8;
      }
    }

    if (confidence >= 20) {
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
        urgency: law.urgency || 'medium'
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

module.exports = LAWS_DATABASE;
module.exports.analyzeMultipleLaws = analyzeMultipleLaws;
module.exports.getContextualQuestions = getContextualQuestions;
