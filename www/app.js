const STORAGE_KEY = "banakar-finclub-state-v1";
const VAPID_PUBLIC_KEY = "BNqp-GTE0Toi-cN27YJ49RIiGHISNkh9HFAUZ8GMDFmp3-DaV6Q91NE8yF9gNQsq3asqxFPsWiWzFdVrTz-bQsY";
const PRESIDENT_PHONE = "9591382942";
const ASSOCIATION_UPI_ID = "mukkaneshwara@ybl";
const ASSOCIATION_UPI_NAME = "Sri Mukkaneshwara Associates";
const AUTH_EMAIL_DOMAIN = "banakarfinclub.app";
const PRESIDENT_EMAIL = "manjunathbs.cloud@gmail.com";
// Master switch for all notifications. true = nothing is created or sent.
const NOTIFICATIONS_OFF = false;
// Only these events create a notification. Which of them also go out by SMS/push is decided
// by the notify-email edge function. Anything not listed is not notified at all.
const ALLOWED_NOTIFICATION_TYPES = new Set([
  // to the member, about their own money
  "payment_confirmed", "payment_reminder",
  "loan_approved", "loan_rejected", "loan_renewal_reminder",
  "loan_extension_approved", "loan_extension_rejected",
  "partial_repayment_approved", "loan_cleared", "emi_completed",
  // to the admin, something to approve
  "loan_requested", "loan_extension_requested", "partial_repayment_requested",
  // to all other members, for information
  "loan_extension_announcement",
]);
// The monthly reminder is sent automatically after the due date; the manual button stays hidden.
const MANUAL_PAYMENT_REMINDER = false;
const appConfig = window.BANAKAR_FINCLUB_CONFIG || {};
const liveBackendReady = appConfig.backend === "supabase" && Boolean(appConfig.supabaseUrl && appConfig.supabaseAnonKey && window.supabase);
const supabaseClient = liveBackendReady ? window.supabase.createClient(appConfig.supabaseUrl, appConfig.supabaseAnonKey) : null;

const translations = {
  en: {
    privateClub: "Private member finance club",
    loginTitle: "Family fund, deposits, loans, and reports in one private app.",
    loginCopy: "Built for Banakar FinClub members with admin approval, monthly deposits, and loan tracking.",
    signIn: "Login",
    signUp: "Signup",
    reset: "Reset",
    phone: "Phone",
    password: "Password",
    name: "Full name",
    requestAccess: "Request access",
    forgotPassword: "Forgot password",
    dashboard: "Home",
    deposits: "Deposits",
    loans: "Loans",
    members: "Members",
    admin: "Admin",
    totalFund: "Total fund balance",
    bankBalance: "Bank balance",
    availableLoan: "Available loan",
    loanRequestStatus: "Loan request status",
    monthlyDue: "Monthly due",
    outstandingLoans: "Outstanding loans",
    pendingApprovals: "Pending approvals",
    dueBy: "Due by 10th",
    groupRules: "Group rules",
    recentActivity: "Recent activity",
    loanRequest: "Loan request",
    amount: "Amount",
    reason: "Reason",
    submit: "Submit",
    approve: "Approve",
    reject: "Reject",
    logout: "Logout",
    language: "ಕನ್ನಡ",
    adminOnly: "Admin only",
    ownDetailsOnly: "Members see own details and group balance.",
    demoMode: "Demo mode",
    liveMode: "Live mode",
    meetings: "Dashboard",
  },
  kn: {
    privateClub: "ಖಾಸಗಿ ಸದಸ್ಯರ ಹಣಕಾಸು ಕ್ಲಬ್",
    loginTitle: "ಕುಟುಂಬ ನಿಧಿ, ಠೇವಣಿ, ಸಾಲ ಮತ್ತು ವರದಿಗಳು ಒಂದೇ ಆಪ್‌ನಲ್ಲಿ.",
    loginCopy: "Banakar FinClub ಸದಸ್ಯರಿಗಾಗಿ ಅಡ್ಮಿನ್ ಅನುಮೋದನೆ, ಮಾಸಿಕ ಠೇವಣಿ, ಸಾಲ ಟ್ರ್ಯಾಕಿಂಗ್ ಮತ್ತು ICICI ಸ್ಟೇಟ್ಮೆಂಟ್ ಆಮದು ಸಿದ್ಧತೆ.",
    signIn: "ಲಾಗಿನ್",
    signUp: "ಸೈನ್ ಅಪ್",
    reset: "ರಿಸೆಟ್",
    phone: "ಫೋನ್",
    password: "ಪಾಸ್ವರ್ಡ್",
    name: "ಪೂರ್ಣ ಹೆಸರು",
    requestAccess: "ಪ್ರವೇಶ ವಿನಂತಿ",
    forgotPassword: "ಪಾಸ್ವರ್ಡ್ ಮರೆತಿರಾ",
    dashboard: "ಹೋಮ್",
    deposits: "ಠೇವಣಿಗಳು",
    loans: "ಸಾಲಗಳು",
    members: "ಸದಸ್ಯರು",
    admin: "ಅಡ್ಮಿನ್",
    totalFund: "ಒಟ್ಟು ನಿಧಿ ಬ್ಯಾಲೆನ್ಸ್",
    bankBalance: "ಬ್ಯಾಂಕ್ ಬ್ಯಾಲೆನ್ಸ್",
    availableLoan: "ಲಭ್ಯವಿರುವ ಸಾಲ",
    loanRequestStatus: "ಸಾಲ ವಿನಂತಿ ಸ್ಥಿತಿ",
    monthlyDue: "ಮಾಸಿಕ ಬಾಕಿ",
    outstandingLoans: "ಬಾಕಿ ಸಾಲಗಳು",
    pendingApprovals: "ಬಾಕಿ ಅನುಮೋದನೆಗಳು",
    dueBy: "10ರೊಳಗೆ ಪಾವತಿ",
    groupRules: "ಗುಂಪಿನ ನಿಯಮಗಳು",
    recentActivity: "ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆ",
    loanRequest: "ಸಾಲ ವಿನಂತಿ",
    amount: "ಮೊತ್ತ",
    reason: "ಕಾರಣ",
    submit: "ಸಲ್ಲಿಸಿ",
    approve: "ಅನುಮೋದಿಸಿ",
    reject: "ತಿರಸ್ಕರಿಸಿ",
    logout: "ಲಾಗ್ಔಟ್",
    language: "English",
    adminOnly: "ಅಡ್ಮಿನ್ ಮಾತ್ರ",
    ownDetailsOnly: "ಸದಸ್ಯರು ತಮ್ಮ ವಿವರಗಳು ಮತ್ತು ಗುಂಪು ಬ್ಯಾಲೆನ್ಸ್ ಮಾತ್ರ ನೋಡುತ್ತಾರೆ.",
    demoMode: "ಡೆಮೊ ಮೋಡ್",
    liveMode: "ಲೈವ್ ಮೋಡ್",
    meetings: "ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
  },
};

const initialState = {
  lang: "en",
  activeTab: "dashboard",
  currentUserId: null,
  settings: {
    monthlyDeposit: 2000,
    dueDay: 10,
    loanInterestRateMonthly: 1.25,
    loanInterestLabel: "Rs. 1.25 per Rs. 100 per month",
    presidentDecemberDeposit: 0,
    vicePresidentDecemberDeposit: 1250,
    annualRenewalRule: "Decided in annual meeting",
    bankName: "ICICI Bank",
    bankBalance: 231770,
    minimumReserve: 5000,
    bankBalanceUpdatedAt: "2026-05-14",
    activeYearNumber: 6,
    activeYearStart: "2026-07",
    activeYearLabel: "Sixth Year",
    activeYearRenewalFee: 0,
    activeYearRenewalFeePerMember: 0,
    activeYearExits: [],
    yearClosed: false,
    financialSignoffEnabled: false,
    meetingSignoffEnabled: false,
    emiEnabled: false,
    emiLoanInterestRateMonthly: 1.25,
    partialRepaymentEnabled: false,
  },
  members: [
    { id: "m1", name: "Manjunath Banakar", phone: "9591382942", role: "president", status: "active", password: "123456" },
    { id: "m2", name: "Pratap Banakar", phone: "7259907409", role: "vice_president", status: "active", password: "123456" },
    { id: "m3", name: "Praveen Banakar", phone: "9538913204", role: "member", status: "active", password: "123456" },
    { id: "m4", name: "Mukkanna Banakar", phone: "8618600807", role: "member", status: "active", password: "123456" },
    { id: "m5", name: "Santosh Banakar", phone: "9739678816", role: "member", status: "active", password: "123456" },
    { id: "m6", name: "Pradeep Banakar", phone: "9663644751", role: "member", status: "active", password: "123456" },
    { id: "m7", name: "Appanna Banakar", phone: "8217526323", role: "member", status: "active", password: "123456" },
  ],
  allMembers: [],
  signupRequests: [],
  deposits: [
    {
      id: "d2021", year: 2021, label: "First Year (2021-2022)", principal: 111000, interest: 8700, expenditure: 5600, balance: 114100,
      intro: "In the inaugural year, the association established its financial foundation as follows:",
      history: [
        "Initial contribution: Each member deposited ₹5,000 in February 2021",
        "Regular monthly deposits: ₹1,000 per member from March 2021 to January 2022",
        "Special consideration: The President was exempted from December 2021 deposit",
        "Additional income: Earned ₹8,700 through interest",
        "Annual expenses: ₹5,600 spent on year-end meeting at M Thumbaraguddi",
      ],
      breakdown: [
        { description: "Initial Contribution", details: "February 2021 (₹5,000 × 7 members)", amount: 35000 },
        { description: "Monthly Deposits", details: "March 2021 - November 2021 (₹1,000 × 7 members × 9 months)", amount: 63000 },
        { description: "December 2021", details: "6 members (President exempt)", amount: 6000 },
        { description: "January 2022", details: "All 7 members", amount: 7000 },
        { description: "Interest Earned", details: "Total interest for the year", amount: 8700 },
        { description: "Annual Meeting Expense", details: "Year-end meeting cost · M Thumbaraguddi", amount: -5600 },
      ],
    },
    {
      id: "d2022", year: 2022, label: "Second Year (2022-2023)", principal: 149000, interest: 33600, expenditure: 13000, balance: 169600,
      intro: "In the second year, the association continued with enhanced financial activities:",
      history: [
        "Monthly deposit increased to: ₹1,500 per member",
        "Special consideration: President exempted from December 2022 deposit",
        "Additional income: Earned ₹33,600 through interest",
        "Annual expenses: ₹13,000 spent on year-end meeting at Sampige Heritage Resort, Koppal",
      ],
      breakdown: [
        { description: "January 2022", details: "All 7 members", amount: 14000 },
        { description: "February 2022", details: "First month with new rate (₹1,500 × 7 members)", amount: 10500 },
        { description: "Monthly Deposits", details: "March 2022 - November 2022 (₹1,500 × 7 members × 9 months)", amount: 94500 },
        { description: "December 2022", details: "6 members (President exempt)", amount: 9000 },
        { description: "Monthly Deposits", details: "January 2023 - February 2023 (₹1,500 × 7 members × 2 months)", amount: 21000 },
        { description: "Interest Earned", details: "Total interest for the year", amount: 33600 },
        { description: "Annual Meeting Expense", details: "Year-end meeting cost · Sampige Heritage Resort, Koppal", amount: -13000 },
      ],
    },
    {
      id: "d2023", year: 2023, label: "Third Year (2023-2024)", principal: 159500, interest: 45700, expenditure: 17750, balance: 187450,
      intro: "In the third year, the association updated its financial structure:",
      history: [
        "Yearly renewal fee: ₹5,000 per member",
        "Monthly deposit: ₹1,500 per member",
        "Special consideration: President exempted from December 2023 deposit",
        "Additional income: Earned ₹45,700 through interest",
        "Annual expenses: ₹17,750 spent on year-end meeting at Cotton County Club, Hubballi",
      ],
      breakdown: [
        { description: "Renewal Fee", details: "March 2023 (₹5,000 × 7 members)", amount: 35000 },
        { description: "Monthly Deposits", details: "April 2023 - November 2023 (₹1,500 × 7 members × 8 months)", amount: 84000 },
        { description: "December 2023", details: "6 members (President exempt)", amount: 9000 },
        { description: "Monthly Deposits", details: "January 2024 - March 2024 (₹1,500 × 7 members × 3 months)", amount: 31500 },
        { description: "Interest Earned", details: "Total interest for the year", amount: 45700 },
        { description: "Annual Meeting Expense", details: "Year-end meeting cost · Cotton County Club, Hubballi", amount: -17750 },
      ],
    },
    {
      id: "d2024", year: 2024, label: "Fourth Year (2024-2025)", principal: 126000, interest: 57300, expenditure: 33385, balance: 149915,
      intro: "In the fourth year, the association further enhanced its financial structure:",
      history: [
        "Yearly renewal fee increased to: ₹6,000 per member",
        "Monthly deposit continued at: ₹1,500 per member",
        "Additional income: Earned ₹57,300 through interest (until November 2024)",
        "Annual expenses: ₹33,385 spent on year-end meeting at Jungle Vibes Resort, Dandeli",
      ],
      breakdown: [
        { description: "Renewal Fee", details: "April 2024 (₹6,000 × 7 members)", amount: 42000 },
        { description: "Monthly Deposits", details: "April 2024 - November 2024 (₹1,500 × 7 members × 8 months)", amount: 84000 },
        { description: "Interest Earned", details: "Total interest until November 2024", amount: 57300 },
        { description: "Annual Meeting Expense", details: "Year-end meeting cost · Jungle Vibes Resort, Dandeli", amount: -33385 },
      ],
    },
    {
      id: "d2025", year: 2025, label: "Fifth Year (2025)", principal: 149000, interest: 103350, expenditure: 20580, balance: 231770,
      intro: "In the fifth year, the association continued its financial progress:",
      history: [
        "Principal Amount: ₹1,49,000 (total monthly deposits collected)",
        "Interest Earned: ₹1,03,350 (significant growth in interest income)",
        "Expenditure: ₹20,580 (annual meeting at Sandur Wonder Valley Resort)",
        "Total Balance: ₹2,31,770 (strong financial position)",
      ],
      breakdown: [
        { description: "Monthly Deposits", details: "December 2024 (₹1,500 × 6 members)", amount: 9000 },
        { description: "Monthly Deposits", details: "January - October 2025 (₹2,000 × 7 members × 10 months)", amount: 140000 },
        { description: "Interest Earned", details: "Total interest earned on deposits", amount: 103350 },
        { description: "Annual Meeting Expense", details: "5th Year Annual Meeting (October 2025) · Sandur Wonder Valley Resort", amount: -20580 },
      ],
    },
  ],
  monthlyPayments: [
    { id: "p1", memberId: "m1", month: "2026-05", amount: 2000, status: "paid", source: "manual" },
    { id: "p2", memberId: "m2", month: "2026-05", amount: 2000, status: "paid", source: "manual" },
    { id: "p3", memberId: "m3", month: "2026-05", amount: 2000, status: "pending", source: "manual" },
    { id: "p4", memberId: "m4", month: "2026-05", amount: 2000, status: "paid", source: "manual" },
  ],
  loans: [],
  loanEmis: [],
  extensionRequests: [],
  loanRequests: [
    { id: "q1", memberId: "m7", amount: 25000, reason: "Medical support", status: "pending", date: "2026-05-14" },
  ],
  loanHistory: [],
  notifications: [],
  messages: [],
  statementRows: [],
  rules: [],
  meetingRecords: [],
  meetingAcknowledgements: [],
  galleryPhotos: [],
  loanPartialPayments: [],
  loanInterestPayments: [],
  partialRepaymentRequests: [],
  meetings: [
    {
      id: "meet5", year: 5, label: "5th Annual Meeting (2025)",
      date: "October 2025", venue: "Sandur Wonder Valley Resort",
      expenditure: 20580,
      decisions: [
        "Association extended to 10 years total (5 more years remaining)",
        "Per member share: ₹1,21,833.57 (Total balance ₹8,52,835 ÷ 7 members)",
        "New member Appanna Banakar joined — paid ₹1,34,016.93 (share + 10%). EMI option chosen: ₹7,445.38/month × 18 months starting January 2026",
        "Sarpabhushana Banakar exited — net settlement of ₹25,166 payable by member to association (loans exceeded share value)",
        "Monthly deposit continues at ₹2,000. Yearly renewal fee ₹3,000 per member from November 2025",
      ],
    },
    {
      id: "meet4", year: 4, label: "4th Annual Meeting (2024-2025)",
      date: "December 8, 2024", venue: "Jungle Vibes Resort, Dandeli",
      expenditure: 33385, decisions: [],
    },
    {
      id: "meet3", year: 3, label: "3rd Annual Meeting (2023-2024)",
      date: "April 6, 2024", venue: "Cotton County Club and Resort, Hubballi",
      expenditure: 17750, decisions: [],
    },
    {
      id: "meet2", year: 2, label: "2nd Annual Meeting (2022-2023)",
      date: "March 18, 2023", venue: "Sampige Heritage Resort, Koppal District",
      expenditure: 13000, decisions: [],
    },
    {
      id: "meet1", year: 1, label: "1st Annual Meeting (2021-2022)",
      date: "January 22, 2022", venue: "M Thumbaraguddi (Native Place)",
      expenditure: 5600, decisions: [],
    },
  ],
  audit: [
    { id: "a1", date: "2026-05-14", text: "New Banakar FinClub app created from existing data." },
  ],
};

let state = loadState();

function t(key) {
  return translations[state.lang][key] || translations.en[key] || key;
}

function loadState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || structuredClone(initialState);
  } catch {
    return structuredClone(initialState);
  }
}

function saveState() {
  if (liveBackendReady) {
    localStorage.setItem(`${STORAGE_KEY}-prefs`, JSON.stringify({ lang: state.lang, activeTab: state.activeTab }));
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadPrefs() {
  try {
    return JSON.parse(localStorage.getItem(`${STORAGE_KEY}-prefs`)) || {};
  } catch {
    return {};
  }
}

function normalizePhone(phone) {
  return String(phone || "").replace(/\D/g, "");
}

function isValidPhone(phone) {
  return /^[6-9]\d{9}$/.test(normalizePhone(phone));
}

function requireValidPhone(phone) {
  const normalized = normalizePhone(phone);
  if (!isValidPhone(normalized)) {
    throw new Error("Enter a valid 10-digit mobile number.");
  }
  return normalized;
}

function phoneEmail(phone) {
  const normalized = normalizePhone(phone);
  if (normalized === PRESIDENT_PHONE) return PRESIDENT_EMAIL;
  return `${normalized}@${AUTH_EMAIL_DOMAIN}`;
}

async function resolveAuthEmail(phone) {
  const normalized = normalizePhone(phone);
  if (normalized === PRESIDENT_PHONE) return PRESIDENT_EMAIL;
  if (liveBackendReady) {
    const { data } = await supabaseClient.rpc("get_auth_email_for_phone", { p_phone: normalized });
    if (data) return data;
  }
  return `${normalized}@${AUTH_EMAIL_DOMAIN}`;
}

async function liveQuery(promise) {
  const { data, error } = await promise;
  if (error) throw error;
  return data;
}

async function liveOptionalList(promise) {
  const { data, error } = await promise;
  if (error) {
    console.warn("Optional live query failed:", error.message);
    return [];
  }
  return data || [];
}

function liveProfileToMember(profile) {
  return {
    id: profile.id,
    name: profile.full_name,
    phone: profile.phone,
    email: profile.email || "",
    role: profile.role,
    status: profile.status,
    authUserId: profile.auth_user_id,
    avatarUrl: profile.avatar_url || "",
    mpinHash: profile.mpin_hash || null,
    nomineeName: profile.nominee_name || "",
    nomineeRelationship: profile.nominee_relationship || "",
    nomineePhone: profile.nominee_phone || "",
    dob: profile.dob || "",
    lastSeenAt: profile.last_seen_at || null,
    isDemo: profile.status === "demo",
  };
}

function livePaymentToLocal(payment) {
  return {
    id: payment.id,
    memberId: payment.profile_id,
    month: payment.month,
    amount: Number(payment.expected_amount || payment.paid_amount || 0),
    paidAmount: Number(payment.paid_amount || 0),
    status: payment.status,
    source: payment.source,
    depositAmount: payment.deposit_amount == null ? null : Number(payment.deposit_amount),
    interestAmount: payment.interest_amount == null ? null : Number(payment.interest_amount),
  };
}

function liveLoanToLocal(loan) {
  return {
    id: loan.id,
    legacyLoanId: loan.legacy_loan_id || "",
    memberId: loan.profile_id,
    memberName: loan.member_name || "",
    memberPhone: loan.member_phone || "",
    amount: Number(loan.principal || 0),
    principalPaid: Number(loan.principal_paid || 0),
    interestRateMonthly: Number(loan.interest_rate_monthly || 1.25),
    interest: Number(loan.monthly_interest || 0),
    interestPaid: Number(loan.interest_paid || 0),
    from: loan.disbursed_at,
    originalFrom: loan.original_disbursed_at || "",
    renewalOrReturnDate: loan.renewal_or_return_date || "",
    closedAt: loan.closed_at || "",
    status: loan.status,
    isInterestFree: Boolean(loan.is_interest_free),
    purpose: loan.purpose || "",
    notes: loan.notes || "",
    loanType: loan.loan_type || "full",
    tenureMonths: loan.tenure_months || null,
    emiAmount: Number(loan.emi_amount || 0),
    emisPaid: Number(loan.emis_paid || 0),
  };
}

function liveLoanEmiToLocal(e) {
  return {
    id: e.id, loanId: e.loan_id,
    emiNumber: e.emi_number, dueMonth: e.due_month,
    amount: Number(e.amount),
    principalPart: Number(e.principal_part),
    interestPart: Number(e.interest_part),
    status: e.status, paidAt: e.paid_at,
  };
}

function liveLoanHistoryToLocal(loan) {
  return {
    id: loan.id,
    legacyLoanId: loan.legacy_loan_id || "",
    year: loan.year || "",
    memberId: loan.profile_id,
    memberName: loan.member_name || "",
    from: loan.from_date || "",
    amount: Number(loan.principal || 0),
    interest: Number(loan.monthly_interest || 0),
    interestText: loan.interest_text || "",
    renewalOrReturn: loan.renewal_or_return || "",
    status: loan.status || "",
    totalPaid: Number(loan.total_paid || 0),
    isInterestFree: Boolean(loan.is_interest_free),
    notes: loan.notes || "",
    loanId: loan.loan_id || null,
  };
}

function liveLoanRequestToLocal(request) {
  return {
    id: request.id,
    memberId: request.profile_id,
    amount: Number(request.amount || 0),
    reason: request.reason,
    status: request.status,
    date: String(request.requested_at || "").slice(0, 10),
    loanType: request.loan_type || "full",
    tenureMonths: request.tenure_months || null,
  };
}

function liveNotificationToLocal(n) {
  return {
    id: n.id,
    type: n.type,
    title: n.title,
    body: n.body,
    isRead: n.is_read,
    relatedId: n.related_id,
    createdAt: n.created_at,
  };
}

function liveMessageToLocal(m) {
  return {
    id: m.id,
    profileId: m.profile_id,
    body: m.body,
    createdAt: m.created_at,
  };
}

function liveExtensionToLocal(e) {
  return {
    id: e.id,
    loanId: e.loan_id,
    profileId: e.profile_id,
    status: e.status,
    requestedAt: e.requested_at,
    decidedAt: e.decided_at || null,
  };
}

function liveStatementToLocal(s) {
  return {
    id: s.id,
    date: s.date,
    type: s.type,
    amount: Number(s.amount),
    description: s.description,
    balance: Number(s.balance),
    relatedId: s.related_id,
    createdAt: s.created_at,
  };
}

function liveAuditToLocal(log) {
  return {
    id: log.id,
    date: String(log.created_at || "").slice(0, 10),
    text: log.details?.message || log.action,
  };
}

function currentProfileId() {
  return state.currentUserId;
}

// Demo account: can view the app and play games, nothing else.
function isDemoUser() {
  const u = currentUser();
  return Boolean(u && u.status === "demo");
}
const DEMO_VIEW_ONLY_MSG = "Demo account: view only. You can browse and play games.";
const DEMO_BLOCKED_ACTIONS = new Set([
  "acknowledge-financial", "acknowledge-records", "approve-extension", "approve-loan", "approve-partial-repayment",
  "approve-signup", "voice-call", "open-call-picker", "open-add-demo-user", "resend-demo-sms", "change-phone", "clear-ai-chat", "clear-current-loan", "close-current-year",
  "confirm-close-year", "confirm-mark-paid", "delete-current-loan", "delete-gallery-photo",
  "delete-meeting-photo", "delete-rule", "edit-rule", "save-rule", "open-ai-chat", "send-ai-message", "open-chat",
  "send-chat", "open-financial-signoff", "open-meeting-signoff", "toggle-financial-signoff", "toggle-meeting-signoff",
  "toggle-meeting-editor", "pay-now", "record-partial-payment", "submit-partial-payment", "reject-extension",
  "reject-loan", "reject-partial-repayment", "reject-signup", "request-extension", "request-partial-repayment",
  "submit-partial-repayment-request", "revoke-member", "save-meeting-decisions", "save-meeting-expense",
  "save-meeting-notes", "send-payment-reminder", "show-mark-payment-modal", "test-meeting-summary", "test-notif",
  "toggle-emi", "toggle-notifications-for-all", "toggle-partial-repayment", "toggle-year-close", "open-settlement-doc",
  "share-summary",
]);

async function addLiveAudit(message, action = "activity") {
  if (!liveBackendReady || !currentProfileId() || isDemoUser()) return;
  await liveQuery(supabaseClient.from("audit_logs").insert({
    actor_profile_id: currentProfileId(),
    action,
    details: { message },
  }));
}

async function insertStatement(type, amount, description, relatedId = null) {
  if (!liveBackendReady) return;
  // Read the newest balance from the database so the running balance stays right even when
  // the data on screen is a little old (e.g. the reload now happens once, after all steps).
  const { data: latest } = await supabaseClient.from("statements")
    .select("balance").order("created_at", { ascending: false }).limit(1).maybeSingle();
  const lastBalance = Number(latest?.balance ?? state.statementRows[0]?.balance ?? 0);
  const balance = type === "credit" ? lastBalance + amount : lastBalance - amount;
  const row = { date: today(), type, amount, description, balance, related_id: relatedId };
  await liveQuery(supabaseClient.from("statements").insert(row));
  state.statementRows.unshift(liveStatementToLocal({ ...row, id: "pending", created_at: new Date().toISOString(), related_id: relatedId }));
}

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; i++) outputArray[i] = rawData.charCodeAt(i);
  return outputArray;
}

async function subscribeToPush() {
  if (NOTIFICATIONS_OFF) return;
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) return;
  if (!liveBackendReady || !currentProfileId()) return;
  try {
    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") return;
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC_KEY),
      });
    }
    const sub = subscription.toJSON();
    await supabaseClient.from("push_subscriptions").upsert(
      { profile_id: currentProfileId(), endpoint: sub.endpoint, p256dh: sub.keys.p256dh, auth: sub.keys.auth },
      { onConflict: "profile_id,endpoint" }
    );
  } catch (_) {}
}

async function loadLiveState() {
  if (!liveBackendReady) return;
  const prefs = loadPrefs();
  let { data: authData, error: authError } = await supabaseClient.auth.getUser();
  if (authError || !authData?.user) {
    // Access token may have simply expired while the app was idle/backgrounded.
    // Try a refresh before treating this as a real logout, so MPIN lock (not
    // full login) is what greets the member when the app wakes back up.
    const { data: refreshData, error: refreshError } = await supabaseClient.auth.refreshSession();
    if (!refreshError && refreshData?.user) {
      authData = refreshData;
      authError = null;
    }
  }
  if (authError || !authData?.user) {
    state = { ...structuredClone(initialState), ...prefs, currentUserId: null };
    return;
  }

  const [settingsRows, profiles, deposits, payments, loanRequests, loans, loanHistory, audit, notifications, rulesData, extensionRequests, messages, statementsData, loanEmisData, meetingRecordsData, acknowledgementsData, loanPartialPaymentsData, partialRepaymentRequestsData, galleryPhotosData, loanInterestPaymentsData] = await Promise.all([
    liveQuery(supabaseClient.from("settings").select("id,value")),
    liveQuery(supabaseClient.from("profiles").select("id,full_name,phone,email,role,status,auth_user_id,avatar_url,mpin_hash,nominee_name,nominee_relationship,nominee_phone,dob,last_seen_at").order("created_at", { ascending: true })),
    liveQuery(supabaseClient.from("deposit_summaries").select("*").order("year", { ascending: true })),
    liveQuery(supabaseClient.from("monthly_payments").select("*").gte("month", "2025-11").order("created_at", { ascending: false })),
    liveQuery(supabaseClient.from("loan_requests").select("*").order("requested_at", { ascending: false })),
    liveOptionalList(supabaseClient.from("current_loans").select("*").order("created_at", { ascending: false })),
    liveOptionalList(supabaseClient.from("loan_history").select("*").order("from_date", { ascending: false }).limit(100)),
    liveQuery(supabaseClient.from("audit_logs").select("id,action,created_at,details").order("created_at", { ascending: false }).limit(20)),
    liveOptionalList(supabaseClient.from("notifications").select("*").eq("profile_id", state.currentUserId).order("created_at", { ascending: false }).limit(50)),
    liveOptionalList(supabaseClient.from("rules").select("*").order("section", { ascending: true }).order("sort_order", { ascending: true })),
    liveOptionalList(supabaseClient.from("loan_extension_requests").select("*").order("requested_at", { ascending: false })),
    liveOptionalList(supabaseClient.from("messages").select("*").order("created_at", { ascending: true }).limit(200)),
    liveOptionalList(supabaseClient.from("statements").select("*").order("created_at", { ascending: false }).limit(200)),
    liveOptionalList(supabaseClient.from("loan_emis").select("*").order("loan_id").order("emi_number")),
    liveOptionalList(supabaseClient.from("meeting_records").select("*").order("year", { ascending: true })),
    liveOptionalList(supabaseClient.from("meeting_acknowledgements").select("id,profile_id,year,type,acknowledged_at")),
    liveOptionalList(supabaseClient.from("loan_partial_payments").select("*").order("paid_on", { ascending: false })),
    liveOptionalList(supabaseClient.from("partial_repayment_requests").select("*").order("requested_at", { ascending: false })),
    liveOptionalList(supabaseClient.from("gallery_photos").select("*").order("created_at", { ascending: false }).limit(300)),
    liveOptionalList(supabaseClient.from("loan_interest_payments").select("*").order("month", { ascending: false })),
  ]);

  const settingsById = Object.fromEntries(settingsRows.map((row) => [row.id, row.value]));
  const current = profiles.find((profile) => profile.auth_user_id === authData.user.id);
  // Demo users (status "demo") can log in to view the app and play games. They are not
  // "active", so every member count, due, deposit, reminder and report leaves them out.
  const loggedIn = Boolean(current && (current.status === "active" || current.status === "demo"));
  const viewerIsAdmin = Boolean(current && current.role === "president" && current.status === "active");
  // Real names of demo users live in an admin-only table; members only ever see "Demo N".
  const demoRows = viewerIsAdmin
    ? await liveOptionalList(supabaseClient.from("demo_accounts").select("profile_id,real_name,demo_number"))
    : [];
  const demoNames = new Map(demoRows.map((r) => [r.profile_id, r]));
  const toMember = (profile) => {
    const m = liveProfileToMember(profile);
    const d = demoNames.get(profile.id);
    if (m.isDemo && d?.real_name) { m.demoLabel = m.name; m.name = d.real_name; }
    return m;
  };
  // Notifications were fetched with a stale null currentUserId; re-fetch with the resolved id
  if (current?.id && loggedIn) {
    const freshNotifs = await liveOptionalList(
      supabaseClient.from("notifications").select("*")
        .eq("profile_id", current.id)
        .order("created_at", { ascending: false }).limit(50)
    );
    notifications.splice(0, notifications.length, ...freshNotifs);
  }
  const visibleProfiles = profiles.filter((profile) => {
    if (profile.id === current?.id) return true;
    if (profile.status === "demo" && !viewerIsAdmin) return false; // demo users are hidden from members (except in games)
    return profile.auth_user_id && !["rejected", "disabled", "exited"].includes(profile.status);
  });
  const members = visibleProfiles.map(toMember);
  state = {
    ...structuredClone(initialState),
    ...prefs,
    settings: {
      ...initialState.settings,
      ...(settingsById.rules || {}),
      ...(settingsById.active_year_info || {}),
      bankBalance: Number(settingsById.bank_balance?.amount ?? initialState.settings.bankBalance),
      bankBalanceUpdatedAt: settingsById.bank_balance?.updatedAt || initialState.settings.bankBalanceUpdatedAt,
      loanInterestLabel: "Rs. 1.25 per Rs. 100 per month",
      bankName: "ICICI Bank",
      emiEnabled: Boolean(settingsById.emi_settings?.enabled ?? false),
      emiLoanInterestRateMonthly: Number(settingsById.emi_settings?.interestRate ?? 1.25),
      partialRepaymentEnabled: Boolean(settingsById.partial_repayment_settings?.enabled ?? false),
      maxLoanPerMember: Number(settingsById.loan_settings?.maxLoanPerMember ?? 300000),
      monthlyDeposit: Number(settingsById.monthly_deposit?.amount ?? settingsById.active_year_info?.monthlyDeposit ?? 2000),
      annualReportSentYear: Number(settingsById.annual_report_status?.value?.annualReportSentYear || 0),
    },
    currentUserId: loggedIn ? current.id : null,
    members,
    allMembers: profiles.map(toMember),
    signupRequests: profiles
      .filter((profile) => profile.status === "pending" && profile.auth_user_id)
      .map((profile) => ({ id: profile.id, name: profile.full_name, phone: profile.phone, date: String(profile.created_at || "").slice(0, 10) })),
    deposits: deposits.map((item) => ({
      id: item.id, year: item.year, label: item.label,
      principal: Number(item.principal || 0), interest: Number(item.interest || 0),
      expenditure: Number(item.expenditure || 0), balance: Number(item.balance || 0),
      exit_payouts: Number(item.exit_payouts || 0),
      breakdown: item.breakdown || null,
    })),
    meetingRecords: meetingRecordsData.map(r => ({
      id: r.id, year: r.year,
      date: r.date || "", venue: r.venue || "", notes: r.notes || "",
      decisions: Array.isArray(r.decisions) ? r.decisions : [],
      photos: Array.isArray(r.photos) ? r.photos : [],
    })),
    meetingAcknowledgements: acknowledgementsData.map(a => ({
      id: a.id, profileId: a.profile_id, year: a.year, type: a.type || "meeting", acknowledgedAt: a.acknowledged_at,
    })),
    monthlyPayments: payments.map(livePaymentToLocal),
    loanRequests: loanRequests.map(liveLoanRequestToLocal),
    loans: loans.map(liveLoanToLocal),
    loanEmis: loanEmisData.map(liveLoanEmiToLocal),
    loanPartialPayments: loanPartialPaymentsData.map(r => ({
      id: r.id, loanId: r.loan_id, amount: Number(r.amount || 0),
      paidOn: r.paid_on, recordedBy: r.recorded_by,
    })),
    loanInterestPayments: loanInterestPaymentsData.map(r => ({
      id: r.id, loanId: r.loan_id, profileId: r.profile_id,
      month: r.month, amount: Number(r.amount || 0),
      paidOn: r.paid_on, source: r.source || "monthly_payment",
    })),
    extensionRequests: extensionRequests.map(liveExtensionToLocal),
    partialRepaymentRequests: partialRepaymentRequestsData.map(r => ({
      id: r.id, loanId: r.loan_id, profileId: r.profile_id,
      amount: Number(r.amount || 0), status: r.status,
      requestedAt: r.requested_at, decidedAt: r.decided_at || null,
    })),
    messages: messages.map(liveMessageToLocal),
    loanHistory: loanHistory.map(liveLoanHistoryToLocal),
    notifications: notifications.map(liveNotificationToLocal),
    statementRows: statementsData.map(liveStatementToLocal),
    rules: rulesData.filter((r) => r.is_active !== false).map((r) => ({ id: r.id, section: r.section, item: r.item, sort_order: r.sort_order ?? 0 })),
    audit: audit.reverse().map(liveAuditToLocal),
    galleryPhotos: galleryPhotosData.map(p => ({
      id: p.id,
      profileId: p.profile_id,
      uploaderName: p.uploader_name || "Member",
      storagePath: p.storage_path,
      url: p.url,
      caption: p.caption || "",
      createdAt: p.created_at,
    })),
  };

  // Cache identity + MPIN hash locally so the MPIN lock can greet the member on
  // next open even before the live session is restored.
  const activeUser = loggedIn ? state.members.find((m) => m.id === current.id) : null;
  if (activeUser?.mpinHash) saveMpinIdentity(activeUser);

  // Clear payInitiated flag if this user's current month payment is already paid
  const myPayment = state.monthlyPayments.find((p) => p.memberId === state.currentUserId && p.month === currentMonth());
  if (myPayment?.status === "paid") localStorage.removeItem(`payInitiated_${currentMonth()}`);

  // Start realtime chat subscription once logged in
  initRealtimeChat();
  initPresence();
  touchLastSeen(true);
  if (typeof initGameInvites === "function") initGameInvites();
  if (typeof cbInitInvites === "function") cbInitInvites();
  if (typeof c7InitInvites === "function") c7InitInvites();
  if (typeof vcInit === "function") vcInit();   // demo users listen too, but only answer the admin's calls
  if (isDemoUser()) { await loadGuestOverview(); return; } // view only: no push, no settings writes
  subscribeToPush();

  // Persist available loan amount so SQL cron notifications can read it
  const available = Math.max(0, expectedBankBalance() - Number(state.settings.minimumReserve || 5000));
  supabaseClient.from("settings").upsert({ id: "available_loan_balance", value: { amount: available } }).then(() => {});
}

function money(value) {
  const number = Number(value || 0);
  const prefix = number < 0 ? "-₹" : "₹";
  return prefix + Math.abs(number).toLocaleString("en-IN", { maximumFractionDigits: 2 });
}

function moneyCompact(value) {
  const n = Math.abs(Number(value || 0));
  const sign = Number(value || 0) < 0 ? "-" : "";
  if (n >= 100000) {
    const l = n / 100000;
    return sign + "₹" + (Number.isInteger(l) ? l : parseFloat(l.toFixed(1))) + "L";
  }
  if (n >= 1000) {
    const k = n / 1000;
    return sign + "₹" + (Number.isInteger(k) ? k : parseFloat(k.toFixed(1))) + "K";
  }
  return sign + "₹" + n;
}

function fmtMonthYearShort(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d)) return String(dateStr).slice(0, 7);
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  return months[d.getMonth()] + "-" + String(d.getFullYear()).slice(2);
}

function parseRupeeAmount(value) {
  const normalized = String(value || "").replace(/,/g, "").trim();
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return NaN;
  return Math.round(Number(normalized));
}

// Dates follow India time (IST), not UTC: otherwise from 00:00 to 05:30 IST the app
// still showed yesterday's date and, on the 1st, the previous month.
const IST_DATE_FORMAT = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" });
function today() {
  return IST_DATE_FORMAT.format(new Date()); // YYYY-MM-DD
}

function currentMonth() {
  return today().slice(0, 7);
}

// Same calendar date one year later (29 Feb → 28 Feb).
function oneYearAfter(dateStr) {
  const [y, m, d] = dateStr.split("-");
  const day = m === "02" && d === "29" ? "28" : d;
  return `${Number(y) + 1}-${m}-${day}`;
}

function uid(prefix) {
  return `${prefix}${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

function currentUser() {
  return state.members.find((member) => member.id === state.currentUserId) || null;
}

function isAdmin(member = currentUser()) {
  return member && member.role === "president" && member.status === "active";
}

function backendLabel() {
  return liveBackendReady ? t("liveMode") : t("demoMode");
}

function memberById(id) {
  const pool = state.allMembers?.length ? state.allMembers : state.members;
  return pool.find((member) => member.id === id);
}

function activeMembers() {
  return state.members.filter((member) => member.status === "active");
}

function depositMembers() {
  const pool = state.allMembers?.length ? state.allMembers : state.members;
  return pool.filter((member) => member.status === "active" && member.role !== "onboarding");
}

function roleLabel(role) {
  const labels = {
    president: "President",
    vice_president: "Vice President",
    member: "Member",
    onboarding: "Onboarding",
  };
  return labels[role] || "Member";
}

function expectedMonthlyDeposit(member, month = currentMonth()) {
  if (member?.status === "demo") return 0; // demo users are not club members
  const monthNumber = Number(month.slice(5, 7));
  let base;
  if (monthNumber !== 12) base = state.settings.monthlyDeposit;
  else if (member.role === "president") base = state.settings.presidentDecemberDeposit;
  else if (member.role === "vice_president") base = state.settings.vicePresidentDecemberDeposit;
  else base = state.settings.monthlyDeposit;
  // For the first month of a new year, include renewal fee in each member's deposit due
  const renewalFeePerMember = Number(state.settings.activeYearRenewalFeePerMember || 0);
  if (renewalFeePerMember > 0 && month === activeYearCutoffMonth()) base += renewalFeePerMember;
  return base;
}

function loanOutstanding(loan) {
  // EMI loans (new, and the older catch-up "emi_entry" one) go down by one EMI share per
  // recorded payment; principal_paid is not updated by monthly payments for these.
  if (loan.loanType === "emi" || loan.notes === "emi_entry") {
    const tenure = loan.tenureMonths || (loan.notes === "emi_entry" ? 18 : 1);
    const principalPerEmi = loan.amount / tenure;
    return Math.max(0, loan.amount - principalPerEmi * Number(loan.emisPaid || 0));
  }
  return Math.max(0, Number(loan.amount) - Number(loan.principalPaid || 0));
}

// Partial repayment rule: each part must be at least 30% of the original loan AND leave at
// least 30% still owing. When no amount can do both, the member pays everything that's left.
function partialRepaymentRule(loan) {
  const outstanding = loanOutstanding(loan);
  const minPartial = Math.ceil(Number(loan.amount) * 0.30);
  const maxPartial = outstanding - minPartial;
  return { outstanding, minPartial, maxPartial, mustClear: maxPartial < minPartial };
}

function partialRepaymentError(loan, amount) {
  const r = partialRepaymentRule(loan);
  if (amount > r.outstanding + 0.5) return `Amount cannot be more than the remaining loan (${money(r.outstanding)}).`;
  if (Math.abs(amount - r.outstanding) < 1) return null;
  if (r.mustClear) return `Only ${money(r.outstanding)} is left. Pay the full ${money(r.outstanding)} to close the loan.`;
  if (amount < r.minPartial) return `Pay at least ${money(r.minPartial)} (30% of the loan), or ${money(r.outstanding)} to close it.`;
  if (amount > r.maxPartial) return `At least ${money(r.minPartial)} (30%) must stay after a part payment. Pay up to ${money(r.maxPartial)}, or ${money(r.outstanding)} to close the loan.`;
  return null;
}

function calcEmi(principal, tenureMonths) {
  const r = Number(state.settings.emiLoanInterestRateMonthly || 1.25) / 100;
  const emiAmount = Math.round(principal * (1 + r * tenureMonths) / tenureMonths);
  const principalPart = Math.round(principal / tenureMonths);
  const interestPart = emiAmount - principalPart;
  return { emiAmount, principalPart, interestPart };
}

function loanMonthlyInterest(loan) {
  if (loan.status === "interest_free" || loan.isInterestFree) return 0;
  if (Number(loan.interest) > 0) return Number(loan.interest);
  return (loanOutstanding(loan) * Number(loan.interestRateMonthly || state.settings.loanInterestRateMonthly)) / 100;
}

function loanBaseMonthlyInterest(loan) {
  if (loan.status === "interest_free" || loan.isInterestFree) return 0;
  if (Number(loan.interest) > 0) return Number(loan.interest);
  return (Number(loan.amount || 0) * Number(loan.interestRateMonthly || state.settings.loanInterestRateMonthly)) / 100;
}

function yr6InterestMonths(loan) {
  if (!loan.from) return 0;
  const loanDate = new Date(loan.from);
  const interestStart = new Date(loanDate.getFullYear(), loanDate.getMonth() + 1, 1);
  const yr6StartDate = new Date("2025-11-01");
  const effectiveStart = interestStart > yr6StartDate ? interestStart : yr6StartDate;
  // Cap at May 2026 — June+ interest comes from actual monthly_payments records
  const now = new Date(Math.min(new Date().getTime(), new Date(2026, 4, 31).getTime()));
  if (now < effectiveStart) return 0;
  return Math.max(0, (now.getFullYear() - effectiveStart.getFullYear()) * 12 + (now.getMonth() - effectiveStart.getMonth()) + 1);
}

function year6InterestCollected() {
  return currentLoans()
    .filter((l) => l.notes !== "emi_entry")
    .reduce((sum, loan) => sum + yr6InterestMonths(loan) * loanBaseMonthlyInterest(loan), 0);
}

function monthDiff(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end <= start) return 0;
  let months = (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth());
  if (end.getDate() < start.getDate()) months -= 1;
  return Math.max(1, months);
}

function calculatedInterestPaid(loan, clearDate = today()) {
  // Declining-balance calculation: each partial repayment lowers the interest base
  const partials = (state.loanPartialPayments || [])
    .filter(p => p.loanId === loan.id)
    .sort((a, b) => (a.paidOn > b.paidOn ? 1 : -1));
  if (!partials.length) {
    return loanBaseMonthlyInterest(loan) * monthDiff(loan.from, clearDate);
  }
  const rate = (loan.interestRateMonthly || state.settings.interestRateMonthly || 1.25) / 100;
  let outstanding = loan.amount;
  let from = loan.from;
  let total = 0;
  for (const p of partials) {
    const m = monthDiff(from, p.paidOn);
    if (m > 0) total += Math.round(m * outstanding * rate);
    outstanding -= p.amount;
    from = p.paidOn;
  }
  const mFinal = monthDiff(from, clearDate);
  if (mFinal > 0) total += Math.round(mFinal * outstanding * rate);
  return total;
}

// Interest earned on a loan during a specific year, bounded by yearStart.
// Counts from the later of (loan disbursed + 1 month) or yearStart, up to atDate.
function yearBoundedInterest(loan, yearStart, atDate) {
  if (loan.notes === "emi_entry" || Number(loan.interestRateMonthly) > 3) return 0;
  const loanDate = loan.from ? new Date(loan.from) : null;
  if (!loanDate || isNaN(loanDate.getTime())) return 0;
  const interestFrom = new Date(loanDate.getFullYear(), loanDate.getMonth() + 1, 1);
  const yrStartDate = new Date(yearStart);
  const effectiveFrom = interestFrom > yrStartDate ? interestFrom : yrStartDate;
  const effectiveTo = new Date(atDate);
  if (effectiveTo <= effectiveFrom) return 0;
  const months = (effectiveTo.getFullYear() - effectiveFrom.getFullYear()) * 12
    + (effectiveTo.getMonth() - effectiveFrom.getMonth()) + 1;
  return Math.max(0, Math.round(months * loanMonthlyInterest(loan)));
}

function loanRenewalDate(loan) {
  return loan.renewalOrReturnDate || "";
}

// ── Home: loan renewals this month (shown from the 1st to the 15th) ───────
function renewalLoansThisMonth() {
  const month = currentMonth();
  return state.loans
    .filter(l => l.status === "active" && l.loanType !== "emi" && l.notes !== "emi_entry"
      && String(loanRenewalDate(l)).slice(0, 7) === month)
    .sort((a, b) => String(loanRenewalDate(a)).localeCompare(String(loanRenewalDate(b))));
}

// Newest extension request for a loan (the list is loaded newest first).
function latestExtensionStatus(loanId) {
  return (state.extensionRequests || []).find(e => e.loanId === loanId)?.status || null;
}

// Everything in the club is due by the same day of the month (the 10th): payments, loan
// renewals, extension requests and repayments. The cards show from the 1st to the 15th;
// after the due day an unresolved renewal is tagged "overdue".
function renewalDueDay() {
  return Number(state.settings.dueDay || 10);
}

function renderRenewalBanners() {
  const now = new Date();
  if (now.getDate() > 15) return "";
  const loans = renewalLoansThisMonth();
  if (!loans.length) return "";
  const user = currentUser();
  const dueDay = renewalDueDay();
  const dueLabel = new Date(now.getFullYear(), now.getMonth(), dueDay)
    .toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  const overdue = now.getDate() > dueDay;

  const mine = loans.filter(l => loanBelongsToMember(l, user));
  const others = loans.filter(l => !loanBelongsToMember(l, user));

  const myCards = mine.map(l => {
    const ext = latestExtensionStatus(l.id);
    const text = overdue
      ? `The last date (${dueLabel}) has passed. Please repay your loan of ${money(loanOutstanding(l))} or request an extension.`
      : `Your loan of ${money(loanOutstanding(l))} must be repaid or extended by ${dueLabel}.`;
    const actions = ext === "pending"
      ? `<p class="rn-status">⏳ Extension requested · waiting for admin</p>`
      : `${ext === "rejected" ? `<p class="rn-status rn-declined">Your last extension request was declined.</p>` : ""}
         <div class="rn-actions">
           <button class="primary small" type="button" data-action="request-extension" data-loan-id="${l.id}">Request extension</button>
           <button class="secondary small" type="button" data-action="view-loan-detail" data-loan-id="${l.id}">View loan ›</button>
         </div>`;
    return `<div class="rn-card">
      <p class="rn-title">⏳ Your loan renews this month</p>
      <p class="rn-text">${text}</p>
      ${actions}
    </div>`;
  }).join("");

  let othersCard = "";
  if (others.length) {
    const tags = (l) => {
      const out = [];
      if (overdue) out.push(`<span class="rn-tag">overdue</span>`);
      if (isAdmin() && latestExtensionStatus(l.id) === "pending") out.push(`<span class="rn-tag rn-tag-blue">extension requested</span>`);
      return out.join("");
    };
    const body = others.length === 1
      ? `<p class="rn-text">${escapeHtml(loanMemberName(others[0]))} has a loan of ${money(loanOutstanding(others[0]))} due for renewal by ${dueLabel}. ${tags(others[0])}</p>`
      : others.map(l => `<div class="rn-row">
          <span class="rn-name">${escapeHtml(loanMemberName(l))}</span>
          <span class="rn-meta">${money(loanOutstanding(l))} ${tags(l)}</span>
        </div>`).join("");
    othersCard = `<div class="rn-card">
      <p class="rn-title">⏳ Loan renewals this month</p>
      ${others.length > 1 ? `<p class="rn-text" style="margin-bottom:4px;">Due by ${dueLabel}</p>` : ""}
      ${body}
    </div>`;
  }

  return `<div class="rn-wrap">${myCards}${othersCard}</div>`;
}

function loanMemberName(loan) {
  const byId = memberById(loan.memberId);
  if (byId) return byId.name;
  const pool = state.allMembers?.length ? state.allMembers : state.members;
  const loanPhone = normalizePhone(loan.memberPhone);
  const byPhone = loanPhone ? pool.find(m => normalizePhone(m.phone) === loanPhone) : null;
  return byPhone?.name || loan.memberName || "-";
}

function loanBelongsToMember(loan, member) {
  if (!loan || !member) return false;
  if (loan.memberId && loan.memberId === member.id) return true;
  const loanPhone = normalizePhone(loan.memberPhone);
  return Boolean(loanPhone && loanPhone === normalizePhone(member.phone));
}

function isCurrentLoan(loan) {
  return loan.status === "active" && loanOutstanding(loan) > 0;
}

function isLoanDueThisMonth(loan) {
  const renewal = loanRenewalDate(loan);
  return Boolean(renewal && renewal.slice(0, 7) === currentMonth());
}

function loanExtensionStatus(loanId) {
  const ext = (state.extensionRequests || []).find((e) => e.loanId === loanId);
  return ext ? { status: ext.status, id: ext.id } : null;
}

function currentLoans() {
  return state.loans.filter(isCurrentLoan);
}

function currentLoanBookRows() {
  return state.loans;
}

function memberLoans(memberId) {
  const member = memberById(memberId);
  return currentLoans().filter((loan) => loanBelongsToMember(loan, member));
}

function memberOutstanding(memberId) {
  return memberLoans(memberId).reduce((sum, loan) => sum + loanOutstanding(loan), 0);
}

function memberMonthlyInterest(memberId) {
  const member = memberById(memberId);
  const dueMonth = currentMonth() < activeYearCutoffMonth() ? activeYearCutoffMonth() : currentMonth();
  const activeInterest = memberLoans(memberId)
    .filter((l) => l.notes !== "emi_entry" && l.loanType !== "emi")
    .reduce((sum, loan) => sum + loanMonthlyInterest(loan), 0);
  const clearedThisMonthInterest = state.loans
    .filter((l) => l.status !== "active" && l.notes !== "emi_entry" && l.loanType !== "emi" && !l.isInterestFree
      && loanBelongsToMember(l, member) && loanOpenIn(l, dueMonth))
    .reduce((sum, loan) => sum + loanBaseMonthlyInterest(loan), 0);
  return activeInterest + clearedThisMonthInterest;
}

function latestHistoricalBalance() {
  return state.deposits.reduce((latest, item) => (item.year > latest.year ? item : latest), state.deposits[0]).balance;
}

function groupStats() {
  const baseBalance = expectedBankBalance();
  const loanPrincipalOutstanding = currentLoans()
    .filter((l) => l.notes !== "emi_entry")
    .reduce((sum, loan) => sum + loanOutstanding(loan), 0);
  const currentInterestDue = currentLoans()
    .filter((l) => l.notes !== "emi_entry")
    .reduce((sum, loan) => sum + loanMonthlyInterest(loan), 0);
  const availableBalance = baseBalance - loanPrincipalOutstanding;
  return { baseBalance, loanPrincipalOutstanding, currentInterestDue, availableBalance };
}

function bankBalance() {
  return Number(state.settings.bankBalance ?? latestHistoricalBalance());
}

function closedYearsBasePool() {
  return state.deposits.reduce((sum, d) => sum + Number(d.balance || 0), 0);
}

function activeYearCutoffMonth() {
  return state.settings.activeYearStart || "2026-07";
}

// Year 6 exit settlement (statement dated 12/3/2026, settled 16/3/2026). Full details are in
// the signed statement stored in the private "club-documents" bucket (logged-in members only).
const YEAR6_EXIT_SETTLEMENT_NOTE = "Sarpabhushana Banakar · settled 16 Mar 2026 · share set off against his loans";
const YEAR6_SETTLEMENT_DOC_PATH = "member-exits/sarpabhushana-exit-settlement.pdf";
const CLUB_DOCUMENTS_BUCKET = "club-documents";

function settlementLinkHtml() {
  return `<button type="button" data-action="open-settlement-doc" style="background:none;border:0;padding:0;font:inherit;font-size:12px;font-weight:600;color:#2563eb;cursor:pointer;text-decoration:underline;">📄 View settlement statement</button>`;
}

async function openSettlementDoc() {
  if (!liveBackendReady) { showToast("Live backend required."); return; }
  const { data, error } = await supabaseClient.storage.from(CLUB_DOCUMENTS_BUCKET).createSignedUrl(YEAR6_SETTLEMENT_DOC_PATH, 300);
  if (error || !data?.signedUrl) { showToast("Could not open the statement. Please try again."); return; }
  window.open(data.signedUrl, "_blank");
}
// Cash received from the exiting member (15 Mar 2026). Added to the Year 6 balance so that
// all years' closing balances add up to the pool balance (bank + loans), as verified by the user.
const YEAR6_MEMBER_SETTLEMENT = 25166;

// Single source of truth for current active year financial totals.
// Used by both the deposits section and the financial review summary.
function activeYearFinancials() {
  const yearNum = state.settings.activeYearNumber || 6;
  if (yearNum === 6) {
    // Hardcoded base covers Nov 2025 – Sep 2026 (incl. Jul–Sep).
    // Live data starts Oct 2026 to avoid double-counting Jul–Sep.
    let liveDep = 0, liveInt = 0;
    state.monthlyPayments.filter(p => p.status === "paid" && p.month >= "2026-10").forEach(p => {
      const mem = memberById(p.memberId);
      if (!mem) return;
      const paid = Number(p.paidAmount || p.amount || 0);
      const { dep, interest } = splitOfPayment(p, mem, paid);
      liveDep += dep;
      liveInt += interest;
    });
    return {
      totalDep:    (21000 + 14000 + 11250 + 84000 + 44672 + 64335) + liveDep,
      totalInt:    (65000 + 11171 + 36625) + liveInt,
      exitTotal:   121834, // Sarpabhushana Banakar exit payout
      settlement:  YEAR6_MEMBER_SETTLEMENT,
      expenditure: 0,
    };
  }
  // Year 7+: fully live from the year start month
  const liveStart = activeYearCutoffMonth();
  let liveDep = 0, liveInt = 0;
  state.monthlyPayments.filter(p => p.status === "paid" && p.month >= liveStart).forEach(p => {
    const mem = memberById(p.memberId);
    if (!mem) return;
    const paid = Number(p.paidAmount || p.amount || 0);
    const { dep, interest } = splitOfPayment(p, mem, paid);
    liveDep += dep;
    liveInt += interest;
  });
  const exits = state.settings.activeYearExits || [];
  return {
    totalDep:    liveDep,
    totalInt:    liveInt,
    exitTotal:   exits.reduce((s, e) => s + Number(e.payout || 0), 0),
    settlement:  0,
    expenditure: 0,
  };
}

function expectedBankBalance() {
  return state.statementRows[0]?.balance || 0;
}

function availableLoanAmount() {
  return Math.max(0, expectedBankBalance() - Number(state.settings.minimumReserve || 5000));
}

function currentMonthPayment(memberId) {
  return state.monthlyPayments.find((payment) => payment.memberId === memberId && payment.month === currentMonth());
}

// The EMI a payment for `month` covers: the earliest unpaid EMI that is due by that month.
// Mark Paid, the monthly due and the deposit/interest split all use this, so they always agree,
// and an EMI that is already paid is never charged again (e.g. when a missed month is paid late).
// Recorded payments keep their own stored split, so this is only used when recording.
function emiRowForMonth(loan, month) {
  return (state.loanEmis || [])
    .filter(e => e.loanId === loan.id && e.status === "pending" && e.dueMonth <= month)
    .sort((a, b) => a.emiNumber - b.emiNumber)[0] || null;
}

function memberEmiMonthly(member, month) {
  const dueMonth = month || (currentMonth() < activeYearCutoffMonth() ? activeYearCutoffMonth() : currentMonth());
  // New generalised EMI loans (loan_type = 'emi')
  const emiLoans = state.loans.filter(l =>
    l.loanType === "emi" && l.status === "active" && loanBelongsToMember(l, member)
  );
  const newEmi = emiLoans.reduce((sum, loan) => {
    const row = emiRowForMonth(loan, dueMonth);
    return sum + (row ? Number(row.amount || 0) : 0);
  }, 0);
  // Legacy: Appanna's hardcoded EMI (notes === 'emi_entry')
  if (newEmi === 0) {
    const legacyLoan = state.loans.find(l => l.notes === "emi_entry" && loanBelongsToMember(l, member));
    if (legacyLoan && legacyLoan.status === "active") {
      const prog = appannaEmiProgress();
      return prog.remaining > 0 ? Math.round(prog.monthlyEmi) : 0;
    }
  }
  return newEmi;
}

function memberMonthlyDue(member) {
  const dueMonth = currentMonth() < activeYearCutoffMonth() ? activeYearCutoffMonth() : currentMonth();
  return expectedMonthlyDeposit(member, dueMonth) + memberMonthlyInterest(member.id) + memberEmiMonthly(member);
}

// The same three parts memberMonthlyDue adds up, for showing the split (display only).
function memberDueBreakdownText(member) {
  const dueMonth = currentMonth() < activeYearCutoffMonth() ? activeYearCutoffMonth() : currentMonth();
  const deposit = expectedMonthlyDeposit(member, dueMonth);
  const interest = memberMonthlyInterest(member.id);
  const emi = memberEmiMonthly(member);
  const parts = [`Deposit ${money(deposit)}`];
  if (interest) parts.push(`Interest ${money(interest)}`);
  if (emi) parts.push(`EMI ${money(emi)}`);
  return parts.join(" + ");
}

// The clearing month's interest is paid with that month's regular payment (principal is
// paid separately), so a cleared loan still counts for the month it was cleared in.
function loanOpenIn(loan, month) {
  if (loan.status === "active") return true;
  return Boolean(loan.closedAt) && String(loan.closedAt).slice(0, 7) >= month;
}

function loanInterestForMonth(loan) {
  return loan.status === "active" ? loanMonthlyInterest(loan) : loanBaseMonthlyInterest(loan);
}

// What was due for a specific month. The current due month uses the live calculation unchanged;
// a missed earlier month uses that month's deposit rules and only the loans open in that month.
function memberDueForMonth(member, month) {
  const dueMonthNow = currentMonth() < activeYearCutoffMonth() ? activeYearCutoffMonth() : currentMonth();
  if (month === dueMonthNow) {
    return { isCurrent: true, total: memberMonthlyDue(member) };
  }
  const deposit = expectedMonthlyDeposit(member, month);
  const interestLoans = state.loans
    .filter(l => loanBelongsToMember(l, member) && l.loanType !== "emi" && l.notes !== "emi_entry"
      && !l.isInterestFree && l.status !== "interest_free" && loanExistedIn(l, month) && loanOpenIn(l, month))
    .map(l => ({ loan: l, amount: loanInterestForMonth(l) }))
    .filter(x => x.amount > 0);
  const interest = interestLoans.reduce((s, x) => s + x.amount, 0);
  let emiPrincipal = 0, emiInterest = 0;
  state.loans
    .filter(l => l.loanType === "emi" && loanBelongsToMember(l, member) && loanExistedIn(l, month))
    .forEach(l => {
      const row = emiRowForMonth(l, month);
      if (row) { emiPrincipal += Number(row.principalPart || 0); emiInterest += Number(row.interestPart || 0); }
    });
  const legacyLoan = state.loans.find(l => l.notes === "emi_entry" && l.status === "active" && loanBelongsToMember(l, member) && loanExistedIn(l, month));
  let legacyEmi = 0;
  if (legacyLoan && emiPrincipal + emiInterest === 0) {
    const prog = appannaEmiProgress();
    legacyEmi = prog.remaining > 0 ? Math.round(prog.monthlyEmi) : 0;
  }
  return {
    isCurrent: false,
    total: deposit + interest + emiPrincipal + emiInterest + legacyEmi,
    // EMI principal is loan repayment, so it is left out of both deposit and interest.
    split: { dep: deposit + legacyEmi, interest: interest + emiInterest },
    interestLoans,
  };
}

function nextMonthKey(month) {
  const [y, m] = String(month).split("-").map(Number);
  const d = new Date(y, m, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function monthsInclusive(fromMonth, toMonth) {
  if (!fromMonth || !toMonth || toMonth < fromMonth) return 0;
  const [fy, fm] = fromMonth.split("-").map(Number);
  const [ty, tm] = toMonth.split("-").map(Number);
  return (ty - fy) * 12 + (tm - fm) + 1;
}

function fmtMonthLong(month) {
  const [y, m] = String(month).split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleString("en-IN", { month: "long", year: "numeric" });
}

// Splits a member's paid amount into deposit (principal) and interest correctly.
// Regular deposit + EMI principal → deposit; regular loan interest + EMI interest → interest.
// A loan only counts toward a month's interest if it had been taken by that month.
function loanExistedIn(loan, month) {
  return !loan.from || String(loan.from).slice(0, 7) <= month;
}

// Prefer the split saved when the payment was recorded; recalculate only for older rows without it.
function splitOfPayment(p, mem, paidAmount) {
  if (p.depositAmount != null && p.interestAmount != null) return { dep: p.depositAmount, interest: p.interestAmount };
  return paymentSplit(mem, p.month, paidAmount);
}

function paymentSplit(mem, month, paidAmount) {
  // Legacy catch-up EMI (emi_entry) — catch-up portion is deposit, but still extract interest from regular loans
  const hasLegacyEmi = state.loans.some(l => (l.notes === "emi_entry" || Number(l.interestRateMonthly) > 3) && loanBelongsToMember(l, mem));
  if (hasLegacyEmi) {
    const regularInterest = state.loans
      .filter(l => loanOpenIn(l, month) && !l.isInterestFree && loanBelongsToMember(l, mem) && l.notes !== "emi_entry" && l.loanType !== "emi" && loanExistedIn(l, month))
      .reduce((sum, l) => sum + loanInterestForMonth(l), 0);
    const interest = Math.min(regularInterest, paidAmount);
    return { dep: Math.max(0, paidAmount - interest), interest };
  }

  // New EMI loans: the EMI's principal part is loan repayment (it lowers the loan outstanding),
  // so it is neither deposit nor interest. Deposit = the normal monthly deposit; interest = the rest.
  const emiLoans = state.loans.filter(l => l.loanType === "emi" && l.status === "active" && loanBelongsToMember(l, mem) && loanExistedIn(l, month));
  if (emiLoans.length > 0) {
    const baseDep = expectedMonthlyDeposit(mem, month);
    let emiPrincipal = 0;
    for (const loan of emiLoans) {
      const emiRow = emiRowForMonth(loan, month);
      if (emiRow) emiPrincipal += Number(emiRow.principalPart || 0);
    }
    const dep = baseDep;
    return { dep, interest: Math.max(0, paidAmount - dep - emiPrincipal) };
  }

  // Full loans: interest = exact monthly interest from loan records, deposit = everything else
  // This correctly handles catch-up deposits, renewal fees, or any extra deposit — all go to deposit
  const loanInterest = state.loans
    .filter(l => loanOpenIn(l, month) && !l.isInterestFree && loanBelongsToMember(l, mem) && l.notes !== "emi_entry" && l.loanType !== "emi" && loanExistedIn(l, month))
    .reduce((sum, l) => sum + loanInterestForMonth(l), 0);
  const interest = Math.min(loanInterest, paidAmount);
  return { dep: Math.max(0, paidAmount - interest), interest };
}

function groupMonthlyDepositDue() {
  return depositMembers().reduce((sum, member) => sum + expectedMonthlyDeposit(member), 0);
}

function groupMonthlyDue() {
  return groupMonthlyDepositDue() + groupStats().currentInterestDue;
}

function latestLoanRequest(memberId) {
  return state.loanRequests
    .filter((request) => request.memberId === memberId)
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")))[0];
}

function renderNotificationPanel() {
  document.querySelector(".notif-panel-wrap")?.remove();
  const items = (state.notifications || []);
  const wrap = document.createElement("div");
  wrap.className = "notif-panel-wrap";
  wrap.innerHTML = `
    <div class="notif-overlay" data-action="close-notifications"></div>
    <div class="notif-panel">
      <div class="notif-panel-header">
        <h3>Notifications</h3>
        <button class="icon-button" type="button" data-action="close-notifications" style="min-height:34px;min-width:34px;">✕</button>
      </div>
      <div class="notif-list">
        ${items.length ? items.map((n) => `
          <div class="notif-item ${n.isRead ? "" : "unread"}">
            <div class="notif-content">
              <strong>${escapeHtml(n.title)}</strong>
              <span>${escapeHtml(n.body)}</span>
            </div>
            <small class="notif-time">${timeAgo(n.createdAt)}</small>
          </div>
        `).join("") : `<div class="empty">No notifications yet.</div>`}
      </div>
    </div>
  `;
  document.body.appendChild(wrap);
  requestAnimationFrame(() => wrap.classList.add("open"));
}

async function openNotifications() {
  renderNotificationPanel();
  const unreadIds = (state.notifications || []).filter((n) => !n.isRead).map((n) => n.id);
  if (unreadIds.length === 0) return;
  state.notifications.forEach((n) => { n.isRead = true; });
  document.querySelector(".notif-badge")?.remove();
  if (liveBackendReady) {
    await supabaseClient.from("notifications").update({ is_read: true }).in("id", unreadIds);
  }
}

function closeNotificationPanel() {
  const wrap = document.querySelector(".notif-panel-wrap");
  if (!wrap) return;
  wrap.classList.remove("open");
  setTimeout(() => wrap.remove(), 220);
}

function showToast(message) {
  const existing = document.querySelector(".toast");
  if (existing) existing.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add("show"));
  setTimeout(() => toast.classList.remove("show"), 2400);
  setTimeout(() => toast.remove(), 2800);
}

function bellIcon() {
  return `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`;
}

function unreadCount() {
  return (state.notifications || []).filter((n) => !n.isRead).length;
}

function timeAgo(dateStr) {
  const seconds = Math.floor((Date.now() - new Date(dateStr).getTime()) / 1000);
  if (seconds < 60) return "just now";
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

function eyeIcon(hidden) {
  return hidden
    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
}

function passwordField(name, label, placeholder = "") {
  return `
    <label class="field">
      <span>${label}</span>
      <div class="input-wrapper">
        <input name="${name}" type="password" ${placeholder ? `placeholder="${placeholder}"` : ""} required />
        <button type="button" class="eye-btn" data-action="toggle-password" aria-label="Toggle password visibility">${eyeIcon(true)}</button>
      </div>
    </label>
  `;
}

function setFormLoading(form, loading) {
  const btn = form.querySelector("button.primary[type='submit']");
  if (!btn) return;
  if (loading) {
    btn.disabled = true;
    btn.dataset.originalText = btn.innerHTML;
    btn.innerHTML = `<span class="btn-loading"><span class="spinner"></span>Loading…</span>`;
  } else {
    btn.disabled = false;
    btn.innerHTML = btn.dataset.originalText || btn.innerHTML;
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

const _EYE_OPEN  = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`;
const _EYE_SLASH = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;

function bfcToggleBal(key) {
  const isVis = sessionStorage.getItem("bfc_bal_" + key) === "1";
  const next = !isVis;
  sessionStorage.setItem("bfc_bal_" + key, next ? "1" : "0");
  const valEl = document.querySelector(`.bal-val[data-bal-key="${key}"]`);
  const btnEl = document.querySelector(`.bal-eye[data-bal-key="${key}"]`);
  if (valEl) valEl.textContent = next ? money(Number(valEl.dataset.bal)) : "₹ ••••";
  if (btnEl) btnEl.innerHTML = next ? _EYE_OPEN : _EYE_SLASH;
}

function render() {
  document.body.classList.toggle("kannada", state.lang === "kn");
  const user = currentUser();
  // MPIN gate wins over the login screen: if an MPIN is pending and we know who
  // the member is (live session OR cached identity), show the MPIN lock — not
  // the full phone+password login.
  if (mpinPending && (user || mpinIdentity())) {
    renderMpinScreen();
    return;
  }
  if (!user) {
    clearTimeout(idleTimer);
    renderAuth("login");
    return;
  }
  resetIdleTimer();

  const openDetails = new Set(
    [...document.querySelectorAll("details.collapsible[open]")].map((el) => el.querySelector("h3")?.textContent?.trim())
  );

  document.querySelector("#app").innerHTML = `
    <div class="shell">
      <header class="topbar">
        <div class="topbar-inner">
          <div class="user-chip" data-action="open-profile" style="cursor:pointer;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.15);border-radius:10px;padding:5px 10px 5px 5px;" title="View Profile">
            ${memberAvatarHtml(user)}
            <div>
              <strong>${escapeHtml(user.name)}</strong>
              <span>${escapeHtml(user.status === "demo" ? "Demo · view only" : roleLabel(user.role))}</span>
              <span style="font-size:10px;color:#F59E0B;letter-spacing:0.2px;">Edit Profile ›</span>
            </div>
          </div>
          <div class="top-actions">
            <span class="mode-badge ${liveBackendReady ? "live" : "demo"}">${backendLabel()}</span>
            ${liveBackendReady && !isDemoUser() && typeof vcSupported === "function" && vcSupported() ? `<button class="icon-button vc-head-btn" type="button" data-action="open-call-picker" aria-label="Voice or video call a member" title="Call">
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>
            </button>` : ""}
            <button class="icon-button" type="button" data-action="toggle-lang">${t("language")}</button>
            ${isAdmin() && !NOTIFICATIONS_OFF ? `<button class="icon-button notif-bell-btn" type="button" data-action="open-notifications" aria-label="Notifications">
              ${bellIcon()}
              ${unreadCount() > 0 ? `<span class="notif-badge">${unreadCount() > 9 ? "9+" : unreadCount()}</span>` : ""}
            </button>` : ""}
            <button class="icon-button" type="button" data-action="logout" title="${t("logout")}">⎋</button>
          </div>
        </div>
      </header>
      <main class="content">
        ${renderTab()}
      </main>
      <nav class="nav" aria-label="App navigation">
        ${isDemoUser() ? `
        ${navButton("dashboard", "⌂", "Home")}
        ${navButton("history", "📅", "Meetings")}
        ${navButton("members", "☷", "Members")}
        ${navButton("gallery", "🖼", "Gallery")}` : `
        ${navButton("dashboard", "⌂", t("dashboard"))}
        ${navButton("deposits", "₹", t("deposits"))}
        ${navButton("loans", "⇄", t("loans"))}
        ${navButton("members", "☷", t("members"))}
        ${navButton("meetings", "📊", "Dashboard")}
        ${isAdmin() ? navButton("admin", "⚙", t("admin")) : ""}`}
      </nav>
    </div>
  `;

  if (openDetails.size > 0) {
    document.querySelectorAll("details.collapsible").forEach((el) => {
      const title = el.querySelector("h3")?.textContent?.trim();
      if (title && openDetails.has(title)) el.open = true;
    });
  }

  // renderChatFab();
  // renderAiFab();
  requestAnimationFrame(runPageAnimations);
}

function runPageAnimations() {
  document.querySelectorAll("[data-count-up]").forEach((el) => {
    const target = parseFloat(el.dataset.countUp);
    if (isNaN(target) || target <= 0) return;
    const duration = 900;
    const t0 = performance.now();
    const tick = (now) => {
      const p = Math.min((now - t0) / duration, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = money(Math.round(target * ease));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function initials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function memberAvatarHtml(member, size = "") {
  const cls = `avatar${size ? " avatar-" + size : ""}`;
  if (member?.avatarUrl) {
    return `<img src="${escapeHtml(member.avatarUrl)}" class="${cls} avatar-photo" alt="${escapeHtml(member?.name || "")}" />`;
  }
  return `<div class="${cls}">${initials(member?.name || "?")}</div>`;
}

// Shrinks a photo. Resolves to null (never hangs) if the phone can't decode it.
async function compressImage(file, maxDim = 400, quality = 0.85) {
  return new Promise((resolve) => {
    const img = new Image();
    const url = URL.createObjectURL(file);
    const timer = setTimeout(() => { URL.revokeObjectURL(url); resolve(null); }, 20000);
    img.onerror = () => { clearTimeout(timer); URL.revokeObjectURL(url); resolve(null); };
    img.onload = () => {
      clearTimeout(timer);
      let { width: w, height: h } = img;
      if (w > maxDim || h > maxDim) {
        if (w > h) { h = Math.round(h * maxDim / w); w = maxDim; }
        else { w = Math.round(w * maxDim / h); h = maxDim; }
      }
      try {
        const canvas = document.createElement("canvas");
        canvas.width = w; canvas.height = h;
        canvas.getContext("2d").drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        canvas.toBlob((blob) => { canvas.width = canvas.height = 0; resolve(blob); }, "image/jpeg", quality);
      } catch (_) { URL.revokeObjectURL(url); resolve(null); }
    };
    img.src = url;
  });
}

async function uploadAvatarPhoto(file, profileId) {
  const blob = (await compressImage(file, 400, 0.85)) || file;
  const path = `${profileId}.jpg`;
  const { error } = await supabaseClient.storage.from("Avatars").upload(path, blob, { upsert: true, contentType: "image/jpeg" });
  if (error) throw error;
  const { data } = supabaseClient.storage.from("Avatars").getPublicUrl(path);
  const url = data.publicUrl;
  await liveQuery(supabaseClient.from("profiles").update({ avatar_url: url }).eq("id", profileId));
  return url;
}

async function handleAvatarUpload(file) {
  if (!liveBackendReady || !currentProfileId()) return;
  try {
    showToast("Uploading photo…");
    const url = await uploadAvatarPhoto(file, currentProfileId());
    const member = state.members.find(m => m.id === currentProfileId());
    if (member) member.avatarUrl = url;
    render();
    showToast("Profile photo updated!");
  } catch (e) {
    showToast("Upload failed: " + (e.message || "try again"));
  }
}

function navButton(tab, icon, label) {
  return `<button class="${state.activeTab === tab ? "active" : ""}" type="button" data-tab="${tab}"><span>${icon}</span><span>${label}</span></button>`;
}

let _meetingWelcomeShown = false;
function showMeetingWelcome() {
  // Show only between now and Oct 4 2026, and only once per page load
  if (new Date() > new Date("2026-10-05T00:00:00")) return;
  if (_meetingWelcomeShown) return;
  _meetingWelcomeShown = true;

  const el = document.createElement("div");
  el.className = "meeting-overlay";
  el.innerHTML = `
    <canvas class="mo-canvas" id="moCanvas"></canvas>
    <div class="mo-waves">
      <svg class="mo-wave mo-wave2" viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,30 C360,65 720,0 1080,35 C1260,52 1350,28 1440,30 L1440,80 L0,80 Z" fill="#0a3a4e" opacity="0.7"/>
      </svg>
      <svg class="mo-wave mo-wave1" viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0,50 C180,20 360,70 540,45 C720,20 900,65 1080,45 C1260,25 1350,55 1440,50 L1440,80 L0,80 Z" fill="#0D2D42"/>
      </svg>
    </div>
    <div class="mo-body">
      <p class="mo-eyebrow">Banakar FinClub · Sri Mukkanneshwara Associate</p>
      <span class="mo-numeral">VI</span>
      <h2 class="mo-title">Welcome to the<br>6th Annual Meeting</h2>
      <p class="mo-sub">Oct 2 – 4, 2026 · Goa</p>
      <div class="mo-pill">🌴 Year 6 of 10 · Family · Finance · Celebration</div>
      <div class="mo-countdown" id="moCountdown">
        <div class="mo-cd-block"><span class="mo-cd-num" id="mo-days">--</span><span class="mo-cd-label">Days</span></div>
        <div class="mo-cd-sep"></div>
        <div class="mo-cd-block"><span class="mo-cd-num" id="mo-hrs">--</span><span class="mo-cd-label">Hours</span></div>
        <div class="mo-cd-sep"></div>
        <div class="mo-cd-block"><span class="mo-cd-num" id="mo-min">--</span><span class="mo-cd-label">Mins</span></div>
        <div class="mo-cd-sep"></div>
        <div class="mo-cd-block"><span class="mo-cd-num" id="mo-sec">--</span><span class="mo-cd-label">Secs</span></div>
      </div>
    </div>
    <p class="mo-tap">Tap anywhere to continue</p>
  `;

  document.body.appendChild(el);

  // Countdown
  function moPad(n) { return String(n).padStart(2, "0"); }
  function moTick() {
    const diff = new Date("2026-10-02T00:00:00") - new Date();
    if (diff <= 0) {
      const cd = document.getElementById("moCountdown");
      if (cd) cd.innerHTML = '<span style="color:#F0C050;font-size:14px;font-family:Georgia,serif;font-style:italic;">We are in Goa! 🎉</span>';
      return;
    }
    const d = document.getElementById("mo-days"); if (d) d.textContent = moPad(Math.floor(diff / 86400000));
    const h = document.getElementById("mo-hrs");  if (h) h.textContent = moPad(Math.floor((diff % 86400000) / 3600000));
    const m = document.getElementById("mo-min");  if (m) m.textContent = moPad(Math.floor((diff % 3600000) / 60000));
    const s = document.getElementById("mo-sec");  if (s) s.textContent = moPad(Math.floor((diff % 60000) / 1000));
  }
  moTick();
  const moTimer = setInterval(moTick, 1000);

  // Canvas particles
  const canvas = el.querySelector("#moCanvas");
  const ctx = canvas.getContext("2d");
  let rafId;
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  const stars = Array.from({ length: 120 }, () => ({
    x: Math.random(), y: Math.random() * 0.8,
    r: Math.random() * 1.3 + 0.3, phase: Math.random() * Math.PI * 2, speed: Math.random() * 0.4 + 0.2,
  }));
  const flies = Array.from({ length: 18 }, (_, i) => ({
    x: Math.random() * window.innerWidth, y: window.innerHeight * (0.3 + Math.random() * 0.6),
    vx: (Math.random() - 0.5) * 0.4, vy: -(Math.random() * 0.5 + 0.2),
    age: 0, maxLife: Math.random() * 180 + 100, r: Math.random() * 2 + 1, phase: i * 0.7,
  }));
  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const now = t * 0.008;
    for (const s of stars) {
      const a = 0.3 + 0.5 * (0.5 + 0.5 * Math.sin(now * s.speed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(247,237,216,${a})`;
      ctx.fill();
    }
    for (const f of flies) {
      f.x += f.vx + Math.sin(t * 0.01 + f.phase) * 0.3;
      f.y += f.vy;
      f.age++;
      const lr = f.age / f.maxLife;
      const a = lr < 0.2 ? lr / 0.2 : lr > 0.8 ? 1 - (lr - 0.8) / 0.2 : 1;
      if (f.age > f.maxLife || f.y < 0) {
        f.x = Math.random() * canvas.width;
        f.y = canvas.height * (0.4 + Math.random() * 0.5);
        f.vy = -(Math.random() * 0.5 + 0.2); f.vx = (Math.random() - 0.5) * 0.4;
        f.age = 0; f.maxLife = Math.random() * 180 + 100;
      }
      const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 4);
      g.addColorStop(0, `rgba(240,192,80,${a * 0.9})`);
      g.addColorStop(1, "rgba(240,192,80,0)");
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 4, 0, Math.PI * 2);
      ctx.fillStyle = g; ctx.fill();
    }
    t++;
    rafId = requestAnimationFrame(draw);
  }
  draw();

  function dismiss() {
    cancelAnimationFrame(rafId);
    clearInterval(moTimer);
    el.classList.add("mo-exit");
    el.addEventListener("animationend", () => el.remove(), { once: true });
  }

  el.addEventListener("click", dismiss);
}

function renderAuth(mode) {
  const authMode = mode === "reset" ? "reset" : mode === "signup" ? "signup" : "login";
  const modeLabels = { login: t("signIn"), signup: t("signUp") };
  document.querySelector("#app").innerHTML = `
    <div class="auth-page">
      <section class="auth-hero">
        <div class="auth-orbs">
          <div class="auth-orb auth-orb-1"></div>
          <div class="auth-orb auth-orb-2"></div>
          <div class="auth-orb auth-orb-3"></div>
        </div>
        <div class="brand-row">
          <div class="brand-logo"><img src="icon.svg" alt="Banakar FinClub logo" /></div>
          <div>
            <h1 class="auth-brand-shimmer">Banakar FinClub</h1>
            <p>${t("privateClub")}</p>
          </div>
        </div>
        <div class="auth-copy">
          <h2>${t("loginTitle")}</h2>
          <p>${t("loginCopy")}</p>
        </div>
      </section>
      <section class="auth-card">
        <div class="segmented">
          ${["login", "signup"].map((item) => `<button class="${authMode === item ? "active" : ""}" type="button" data-auth-mode="${item}">${modeLabels[item]}</button>`).join("")}
        </div>
        ${authMode === "login" ? loginForm() : authMode === "signup" ? signupForm() : resetForm()}
      </section>
    </div>
  `;
}

// ── MPIN helpers ─────────────────────────────────────────────────────────────

let mpinPending = false;
let mpinEntry = "";

// Locally-cached identity so the MPIN lock works even before the live Supabase
// session has been restored (e.g. reopening the app after days). Holds just
// enough to show + verify MPIN offline, then restore the session in background.
const MPIN_IDENTITY_KEY = "bfc_mpin_identity";
function mpinIdentity() {
  try { return JSON.parse(localStorage.getItem(MPIN_IDENTITY_KEY)); } catch (_) { return null; }
}
function saveMpinIdentity(member) {
  if (!member?.mpinHash) return;
  localStorage.setItem(MPIN_IDENTITY_KEY, JSON.stringify({
    userId: member.id, name: member.name, phone: member.phone, mpinHash: member.mpinHash,
  }));
}
function clearMpinIdentity() { localStorage.removeItem(MPIN_IDENTITY_KEY); }

async function hashMpin(pin) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(pin + "_bfc"));
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
}
function mpinSet() { return !!(currentUser()?.mpinHash || mpinIdentity()?.mpinHash); }
async function saveMpin(pin) {
  const hash = await hashMpin(pin);
  await liveQuery(supabaseClient.from("profiles").update({ mpin_hash: hash }).eq("id", state.currentUserId));
  const member = state.members.find(m => m.id === state.currentUserId);
  if (member) { member.mpinHash = hash; saveMpinIdentity(member); }
}
async function validateMpin(pin) {
  const hash = await hashMpin(pin);
  return hash === currentUser()?.mpinHash || hash === mpinIdentity()?.mpinHash;
}
async function clearMpin() {
  await liveQuery(supabaseClient.from("profiles").update({ mpin_hash: null }).eq("id", state.currentUserId));
  const member = state.members.find(m => m.id === state.currentUserId);
  if (member) member.mpinHash = null;
  clearMpinIdentity();
}

function loginForm() {
  return `
    <form class="form" data-form="login">
      <label class="field"><span>${t("phone")}</span><input name="phone" type="tel" inputmode="tel" required /></label>
      ${passwordField("password", t("password"), liveBackendReady ? "" : "123456")}
      <button class="primary" type="submit">${t("signIn")}</button>
      <button class="text-link" type="button" data-auth-mode="reset">${t("forgotPassword")}?</button>
      <p class="hint">${liveBackendReady ? "Live backend is configured." : "Demo admin: 9591382942 / 123456. Add Supabase details in config.js to connect live data."}</p>
    </form>
  `;
}

function signupForm() {
  return `
    <form class="form" data-form="signup">
      <div class="avatar-picker-wrap">
        <label class="avatar-pick-label" for="signup-avatar">
          <span class="avatar-pick-placeholder">📷<br/><small>Add photo<br/>(optional)</small></span>
        </label>
        <input type="file" id="signup-avatar" name="avatar" accept="image/*" style="display:none;" />
      </div>
      <label class="field"><span>${t("name")}</span><input name="name" type="text" required /></label>
      <label class="field"><span>${t("phone")}</span><input name="phone" type="tel" required /></label>
      <label class="field"><span>Email</span><input name="email" type="email" required /></label>
      <label class="field"><span>Date of Birth</span><input name="dob" type="date" required /></label>
      ${passwordField("password", t("password"))}
      <button class="primary" type="submit">${t("requestAccess")}</button>
      <p class="hint">Signup requests stay pending until the president approves them.</p>
    </form>
  `;
}

function resetForm() {
  return `
    <form class="form" data-form="reset">
      <label class="field"><span>Phone or Email</span><input name="phone_or_email" type="text" inputmode="text" autocomplete="email" placeholder="10-digit phone or email" required /></label>
      <button class="primary" type="submit">${t("forgotPassword")}</button>
      <p class="hint">${liveBackendReady ? "A password reset link will be sent to your registered email." : "Demo mode records a reset request for admin follow-up."}</p>
    </form>
  `;
}

function renderSetNewPassword() {
  document.querySelector("#app").innerHTML = `
    <div class="auth-page">
      <section class="auth-hero">
        <div class="brand-row">
          <div class="brand-logo"><img src="icon.svg" alt="Banakar FinClub logo" /></div>
          <div>
            <h1>Banakar FinClub</h1>
            <p>${t("privateClub")}</p>
          </div>
        </div>
      </section>
      <section class="auth-card">
        <h3 style="margin-bottom:16px;">Set new password</h3>
        <form class="form" data-form="set-new-password">
          ${passwordField("password", "New password")}
          <button class="primary" type="submit">Set password</button>
          <p class="hint">Password must be at least 6 characters.</p>
        </form>
      </section>
    </div>
  `;
}

function renderTab() {
  // Demo users (guests) see only the non-money parts of the club.
  if (isDemoUser()) {
    const guestTabs = { dashboard: renderGuestHome, history: renderGuestMeetings, members: renderMembers, gallery: renderGallery, profile: renderProfile };
    return (guestTabs[state.activeTab] || renderGuestHome)();
  }
  const tabs = {
    dashboard: renderHome,
    deposits: renderDeposits,
    loans: renderLoans,
    members: renderMembers,
    meetings: renderDashboard,
    admin: renderAdmin,
    statement: renderStatement,
    history: renderMeetings,
    profile: renderProfile,
    gallery: renderGallery,
  };
  return (tabs[state.activeTab] || renderHome)();
}

function renderHome() {
  const user = currentUser();
  const monthlyDue = memberMonthlyDue(user);
  const monthlyPayment = currentMonthPayment(user.id);
  const ownDeposit = expectedMonthlyDeposit(user);
  const ownInterest = memberMonthlyInterest(user.id);
  const request = latestLoanRequest(user.id);
  const approvalCount = state.signupRequests.length + state.loanRequests.filter((item) => item.status === "pending").length;
  const dashboardMetrics = [
    metric(t("bankBalance"), money(expectedBankBalance()), `Estimated · deposits + interest − loans`),
    metric(t("availableLoan"), money(availableLoanAmount()), `Bank balance - ${money(state.settings.minimumReserve || 5000)} reserve`),
    metric(t("monthlyDue"), money(monthlyDue), `${statusText(monthlyPayment?.status || "pending")} · deposit ${money(ownDeposit)} + interest ${money(ownInterest)}`),
    metric(t("outstandingLoans"), money(memberOutstanding(user.id)), "Your outstanding principal"),
  ];
  if (isAdmin()) {
    dashboardMetrics.push(metric(t("pendingApprovals"), String(approvalCount), "Signup and loan requests"));
  } else {
    dashboardMetrics.push(metric(t("loanRequestStatus"), statusText(request?.status || "none"), request ? `${money(request.amount)} · ${escapeHtml(request.date || "-")}` : "No loan request"));
  }
  const initials = (user.name || "?").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
  const greeting = (() => { const h = new Date().getHours(); return h < 12 ? "Good Morning" : h < 17 ? "Good Afternoon" : "Good Evening"; })();
  const paymentStatus = monthlyPayment?.status || "pending";
  const payInitiated = localStorage.getItem(`payInitiated_${currentMonth()}`) === "1";
  const bankBal = expectedBankBalance();
  const availLoan = availableLoanAmount();
  const poolBal = currentLoans().filter(l => l.notes !== "emi_entry").reduce((s, l) => s + loanOutstanding(l), 0) + bankBal;

  const tiles = [
    { icon: "🐷", title: "DEPOSITS", sub: "Monthly savings & year records", tab: "deposits" },
    (() => {
      const myEmiLoan = currentLoanBookRows().find(l => loanBelongsToMember(l, user) && l.loanType === "emi" && l.status === "active");
      if (myEmiLoan) return { icon: "💳", title: "LOANS", sub: `EMI Loan · ${myEmiLoan.emisPaid}/${myEmiLoan.tenureMonths} paid · ${money(myEmiLoan.emiAmount)}/mo`, action: "show-loans" };
      const myLegacyEmi = state.loans.find(l => l.notes === "emi_entry" && loanBelongsToMember(l, user) && l.status === "active");
      if (myLegacyEmi) {
        const prog = appannaEmiProgress();
        return { icon: "💳", title: "LOANS", sub: `EMI · ${prog.paid}/${prog.totalMonths} paid · ${money(prog.monthlyEmi)}/mo`, action: "show-loans" };
      }
      return { icon: "💳", title: "LOANS", sub: "View your loan details", action: "show-loans" };
    })(),
    { icon: "👥", title: "MEMBERS", sub: "Association members", tab: "members" },
    { icon: "📊", title: "DASHBOARD", sub: "Association analytics", tab: "meetings" },
    { icon: "📒", title: "STATEMENT", sub: "Transaction history & balances", tab: "statement" },
    { icon: "📜", title: "RULES", sub: "Association guidelines", action: "show-rules" },
    { icon: "🖼️", title: "GALLERY", sub: `Club photos & memories · ${state.galleryPhotos.length} photo${state.galleryPhotos.length !== 1 ? "s" : ""}`, tab: "gallery" },
    { icon: "🎮", title: "GAMES", sub: "Tic-Tac-Toe · Chowka Bhara · vs member or computer", action: "open-game" },
    isAdmin()
      ? { icon: "📅", title: "MEETINGS", sub: "Annual meeting records & photos", tab: "history" }
      : null,
    isAdmin()
      ? { icon: "⚙️", title: "ADMIN", sub: "Settings & approvals" + (approvalCount > 0 ? ` · ${approvalCount} pending` : ""), tab: "admin" }
      : { icon: "👤", title: "MY ACCOUNT", sub: "Deposits & loan status", tab: "members" },
  ].filter(Boolean);

  return `
    <section class="dash-hero">
      <div class="dash-greeting">
        <p>${greeting}</p>
        <h2>${escapeHtml(user.name || "Member")}</h2>
      </div>
    </section>

    <div class="dash-summary-card">
      <div class="dash-summary-top">
        <div class="dash-summary-brand">
          <span class="dash-summary-dot">●</span>
          <div>
            <p class="dash-summary-label">Banakar FinClub · Year ${state.settings.activeYearNumber || 6} of 10</p>
            <p class="dash-summary-sub">Sri Mukkanneshwara Associate</p>
          </div>
        </div>
        <span class="badge good">Active</span>
      </div>
      <div class="dash-summary-grid">
        <div class="dash-summary-col">
          <p>Pool Balance</p>
          <strong data-count-up="${poolBal}">${money(poolBal)}</strong>
          <small>Total association pool</small>
        </div>
        <div class="dash-summary-col">
          <p>Bank Balance</p>
          <strong data-count-up="${bankBal}">${money(bankBal)}</strong>
          <small>Estimated</small>
        </div>
        <div class="dash-summary-col">
          <p>Available Loan</p>
          <strong data-count-up="${availLoan}">${money(availLoan)}</strong>
          <small>For new loans</small>
        </div>
        <div class="dash-summary-col due-tap" data-action="show-due-breakdown" role="button" tabindex="0" aria-label="View monthly due breakdown">
          <p>Monthly Due</p>
          <strong data-count-up="${monthlyDue}">${money(monthlyDue)}</strong>
          ${paymentStatus === "paid"
            ? `<small style="display:block;color:#4ade80;font-weight:700;">✓ Paid</small>`
            : payInitiated
              ? `<small class="awaiting-label" style="display:block;">⏳ Awaiting approval</small>`
              : monthlyDue > 0
                ? (() => {
                    // Display only: when this month's due is (or was) expected.
                    const dueDay = Number(state.settings.dueDay || 10);
                    const dayNow = Number(today().slice(8, 10));
                    const monName = new Date(`${currentMonth()}-01T00:00:00`).toLocaleString("en-IN", { month: "short" });
                    return dayNow > dueDay
                      ? `<small class="due-status due-overdue">⚠ Overdue · was due ${dueDay} ${monName}</small>`
                      : `<small class="due-status due-upcoming">Due by ${dueDay} ${monName}</small>`;
                  })()
                : ""}
          <span class="due-tap-btn">View breakdown <span aria-hidden="true">›</span></span>
        </div>
      </div>
    </div>

    ${renderRenewalBanners()}

    <section class="dash-tiles">
      ${tiles.map(tile => `
        <div class="dash-tile dash-tile-clickable"
          ${tile.action ? `data-action="${tile.action}"` : ""}
          ${tile.tab ? `data-tab="${tile.tab}"` : ""}>
          <div class="dash-tile-body">
            <span class="tile-icon">${tile.icon}</span>
            <div>
              <strong>${escapeHtml(tile.title)}</strong>
              <p>${escapeHtml(tile.sub)}</p>
            </div>
          </div>
          <span class="tile-chevron">›</span>
        </div>`).join("")}
    </section>

    ${(() => {
      const pid = state.currentUserId;
      const yearNum = state.settings.activeYearNumber || 6;
      const yearDbYear = 2020 + yearNum;
      const ORDINALS = ["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"];
      const yearLabel = state.settings.activeYearLabel || `${ORDINALS[yearNum - 1] || `Year ${yearNum}`} Year`;
      const banners = [];

      if (state.settings.financialSignoffEnabled) {
        const alreadyAcknowledged = state.meetingAcknowledgements.some(
          a => a.profileId === pid && a.year === yearDbYear && a.type === "financial"
        );
        if (!alreadyAcknowledged) {
          const loansOutstanding = currentLoans().filter(l => l.notes !== "emi_entry").reduce((s, l) => s + loanOutstanding(l), 0);
          const poolBal = expectedBankBalance() + loansOutstanding;

          // Pull all figures from the same single source as the deposits section
          const { totalDep, totalInt, exitTotal, settlement, expenditure: yr_exp } = activeYearFinancials();
          const depRow = state.deposits.find(d => d.year === yearDbYear) || {};
          const expenditure = yr_exp || Number(depRow.expenditure || 0);
          const closingBal = totalDep + totalInt - exitTotal + settlement - expenditure;
          // Association year always runs November → October
          const periodLabel = `November ${yearDbYear - 1} – October ${yearDbYear}`;

          banners.push(`
            <details style="background:var(--surface,#fff);border:1.5px solid var(--border,#e5e7eb);border-radius:14px;margin-bottom:10px;overflow:hidden;">
              <summary style="list-style:none;padding:14px 16px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;">
                <div>
                  <p style="font-size:13px;font-weight:700;margin:0;color:var(--text);">Year ${yearNum} Financial Review</p>
                  <p style="font-size:12px;color:var(--muted);margin:2px 0 0;">${periodLabel} · Tap to view & acknowledge</p>
                </div>
                <span style="font-size:13px;color:var(--muted);flex-shrink:0;margin-left:8px;">›</span>
              </summary>
              <div style="border-top:1px solid var(--border,#f3f4f6);padding:14px 16px;">
                <div style="display:flex;flex-direction:column;gap:11px;margin-bottom:16px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:13px;color:var(--muted);">Total Deposits</span>
                    <strong style="font-size:14px;color:#16a34a;">${money(totalDep)}</strong>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:13px;color:var(--muted);">Total Interest Collected</span>
                    <strong style="font-size:14px;color:#16a34a;">${money(totalInt)}</strong>
                  </div>
                  ${exitTotal > 0 ? `
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:13px;color:var(--muted);">Member Exit Payout</span>
                    <strong style="font-size:14px;color:#dc2626;">−${money(exitTotal)}</strong>
                  </div>
                  ${(state.settings.activeYearNumber || 6) === 6 ? `<p style="margin:-2px 0 0;font-size:11px;line-height:1.5;color:var(--muted);">${escapeHtml(YEAR6_EXIT_SETTLEMENT_NOTE)} · ${settlementLinkHtml()}</p>` : ""}` : ""}
                  ${settlement > 0 ? `
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:13px;color:var(--muted);">Member Settlement</span>
                    <strong style="font-size:14px;color:#16a34a;">+${money(settlement)}</strong>
                  </div>` : ""}
                  ${expenditure > 0 ? `
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:13px;color:var(--muted);">Meeting Expenses</span>
                    <strong style="font-size:14px;color:#d97706;">−${money(expenditure)}</strong>
                  </div>` : ""}
                  <div style="height:1px;background:var(--border,#f3f4f6);"></div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:13px;font-weight:600;color:var(--text);">Closing Balance</span>
                    <strong style="font-size:14px;color:#2563eb;">${money(closingBal)}</strong>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:13px;color:var(--muted);">Loans Outstanding</span>
                    <strong style="font-size:14px;color:#f97316;">${money(loansOutstanding)}</strong>
                  </div>
                  <div style="height:1px;background:var(--border,#f3f4f6);"></div>
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:13px;font-weight:700;color:var(--text);">Pool Balance</span>
                    <strong style="font-size:15px;color:#2563eb;">${money(poolBal)}</strong>
                  </div>
                </div>
                <p style="margin:0 0 10px;font-size:12px;line-height:1.5;color:var(--muted);">📧 The complete year-by-year breakdown (Year 1 to Year ${yearNum}) will be shared with you by email.</p>
                <button class="primary" data-action="acknowledge-financial" type="button" style="width:100%;font-size:14px;">Acknowledge ✓</button>
              </div>
            </details>`);
        }
      }

      return banners.length > 0 ? `<div style="padding:0 16px 4px;">${banners.join("")}</div>` : "";
    })()}

    <section style="margin-top:14px;">
      <div class="card">
        <div class="card-header">
          <div><h3>🏛️ About Our Association</h3><p>Sri Mukkanneshwara Associate · Est. February 2021</p></div>
        </div>
        <div class="card-body">
          <p class="assoc-intro">A private member finance association by the Banakar family — pooling monthly deposits, earning interest, and providing low-interest loans to build a shared financial future together.</p>
          <p class="assoc-intro" style="margin-top:8px;">What started as a simple idea among family members has grown into a trusted financial circle — where every rupee deposited works harder, every member has access to fair loans, and the collective fund grows year after year.</p>
          <div class="row-list" style="margin-top:12px;">
            <div class="row-item"><div><strong>Founded</strong><span>February 2021</span></div></div>
            <div class="row-item"><div><strong>Patron deity</strong><span>Sri Mukkanneshwara</span></div></div>
            <div class="row-item"><div><strong>Active members</strong><span>${activeMembers().length} members</span></div></div>
            <div class="row-item"><div><strong>Monthly deposit</strong><span>${money(state.settings.monthlyDeposit)} per member · ${money(state.settings.monthlyDeposit * activeMembers().length)} total</span></div></div>
            <div class="row-item"><div><strong>Loan interest</strong><span>1.25% per month · fair & transparent</span></div></div>
            <div class="row-item"><div><strong>Duration</strong><span>10 years total · Year ${state.settings.activeYearNumber || 6} of 10</span></div></div>
            <div class="row-item"><div><strong>Goal</strong><span>Build a strong financial future for every member by 2031</span></div></div>
          </div>
          <p class="assoc-intro" style="margin-top:12px;font-style:italic;color:var(--muted);font-size:13px;">🙏 United by family, strengthened by trust.</p>
        </div>
      </div>

    </section>
  `;
}

function renderProfile() {
  const user = currentUser();
  if (!user) return "";
  const relationships = ["Spouse", "Son", "Daughter", "Father", "Mother", "Brother", "Sister", "Other"];
  const hasNominee = !!user.nomineeName;
  return `
    <style>
      .prof-hero {
        margin: -14px -12px 20px;
        padding: 36px 24px 52px;
        background: linear-gradient(150deg, #0F172A 0%, #1E3A8A 55%, #1D4ED8 100%);
        text-align: center;
        position: relative;
        overflow: hidden;
      }
      .prof-hero::before {
        content: '';
        position: absolute;
        inset: 0;
        background: radial-gradient(ellipse at 70% 0%, rgba(96,165,250,0.18) 0%, transparent 60%);
        pointer-events: none;
      }
      .prof-av-ring {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 104px;
        height: 104px;
        border-radius: 50%;
        background: linear-gradient(135deg, #F59E0B, #D97706);
        padding: 3px;
        margin-bottom: 14px;
        position: relative;
      }
      .prof-av-inner {
        width: 98px;
        height: 98px;
        border-radius: 50%;
        overflow: hidden;
        background: linear-gradient(135deg, #2563EB, #1D4ED8);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 36px;
        font-weight: 900;
        color: white;
        flex-shrink: 0;
      }
      .prof-av-inner img { width: 100%; height: 100%; object-fit: cover; }
      .prof-cam-lbl {
        position: absolute;
        bottom: 2px;
        right: 2px;
        width: 30px;
        height: 30px;
        background: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 15px;
        box-shadow: 0 2px 8px rgba(0,0,0,0.25);
        cursor: pointer;
        border: 2px solid #EFF6FF;
      }
      .prof-hero-name {
        margin: 0 0 8px;
        font-size: 22px;
        font-weight: 800;
        color: #fff;
        letter-spacing: -0.2px;
      }
      .prof-hero-badge {
        display: inline-block;
        background: rgba(255,255,255,0.12);
        border: 1px solid rgba(255,255,255,0.22);
        color: rgba(255,255,255,0.88);
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 1.2px;
        text-transform: uppercase;
        padding: 4px 12px;
        border-radius: 999px;
      }
      .prof-cards { display: grid; gap: 14px; }
      .prof-card {
        background: var(--panel);
        border: 1px solid rgba(229,231,235,0.9);
        border-radius: 16px;
        box-shadow: var(--shadow);
        overflow: hidden;
        animation: fadeInUp 0.28s ease-out both;
      }
      .prof-card:nth-child(1) { animation-delay: 40ms; }
      .prof-card:nth-child(2) { animation-delay: 90ms; }
      .prof-card:nth-child(3) { animation-delay: 140ms; }
      .prof-card-head {
        padding: 14px 16px;
        border-bottom: 1px solid rgba(229,231,235,0.7);
        border-left: 3px solid var(--prof-accent, #2563EB);
      }
      .prof-card-head h3 { margin: 0; font-size: 15px; font-weight: 800; color: var(--ink); }
      .prof-card-head p  { margin: 3px 0 0; font-size: 11px; color: var(--muted); font-weight: 500; }
      .prof-card-body { padding: 16px; display: flex; flex-direction: column; gap: 13px; }
      .prof-field label {
        display: block;
        font-size: 10px;
        font-weight: 800;
        text-transform: uppercase;
        letter-spacing: 0.7px;
        color: var(--muted);
        margin-bottom: 5px;
      }
      .prof-field input,
      .prof-field select {
        width: 100%;
        min-height: 46px;
        border: 1.5px solid #E5E7EB;
        border-radius: 10px;
        background: #F9FAFB;
        color: var(--ink);
        padding: 11px 13px;
        font-size: 14px;
        transition: border-color 0.18s, box-shadow 0.18s, background 0.18s;
      }
      .prof-field input:focus,
      .prof-field select:focus {
        outline: none;
        border-color: #2563EB;
        background: #fff;
        box-shadow: 0 0 0 3px rgba(37,99,235,0.1);
      }
      .prof-btn {
        width: 100%;
        min-height: 48px;
        border: none;
        border-radius: 12px;
        font-weight: 800;
        font-size: 15px;
        letter-spacing: 0.2px;
        cursor: pointer;
        transition: transform 0.14s, box-shadow 0.14s;
        margin-top: 2px;
      }
      .prof-btn:hover  { transform: translateY(-1px); }
      .prof-btn:active { transform: scale(0.97); }
      .prof-btn-blue {
        background: linear-gradient(135deg, #2563EB, #1D4ED8);
        color: #fff;
        box-shadow: 0 4px 14px rgba(37,99,235,0.32);
      }
      .prof-btn-blue:hover  { box-shadow: 0 6px 22px rgba(37,99,235,0.42); }
      .prof-btn-gold {
        background: linear-gradient(135deg, #D97706, #B45309);
        color: #fff;
        box-shadow: 0 4px 14px rgba(180,83,9,0.28);
      }
      .prof-btn-gold:hover  { box-shadow: 0 6px 22px rgba(180,83,9,0.38); }
      .prof-btn-dark {
        background: linear-gradient(135deg, #374151, #1C1C2E);
        color: #fff;
        box-shadow: 0 4px 14px rgba(28,28,46,0.22);
      }
      .prof-btn-dark:hover  { box-shadow: 0 6px 22px rgba(28,28,46,0.32); }
      .prof-nominee-card { background: linear-gradient(160deg, #FFFBEB 0%, #FEF3C7 100%); border-color: #FDE68A; }
      .prof-nominee-status {
        padding: 9px 13px;
        border-radius: 9px;
        font-size: 12px;
        font-weight: 700;
        display: flex;
        align-items: center;
        gap: 7px;
      }
      .prof-nominee-status.set   { background: rgba(5,150,105,0.1); color: #065F46; }
      .prof-nominee-status.unset { background: rgba(217,119,6,0.12); color: #92400E; }
      .prof-mpin-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
      .prof-mpin-input {
        letter-spacing: 8px;
        font-size: 20px;
        text-align: center;
        font-weight: 700;
      }
    </style>

    <!-- Hero -->
    <div class="prof-hero">
      <div class="prof-av-ring">
        <div class="prof-av-inner">
          ${user.avatarUrl ? `<img src="${escapeHtml(user.avatarUrl)}" alt="${escapeHtml(user.name)}" />` : initials(user.name || "?")}
        </div>
        ${liveBackendReady ? `
          <label for="profile-avatar-input" class="prof-cam-lbl" title="Change photo">📷</label>
          <input type="file" id="profile-avatar-input" accept="image/*" data-action="upload-avatar" style="display:none;" />
        ` : ""}
      </div>
      <h2 class="prof-hero-name">${escapeHtml(user.name || "Member")}</h2>
      <span class="prof-hero-badge">${escapeHtml(roleLabel(user.role))}</span>
    </div>

    <div class="prof-cards">
      <!-- Personal Info -->
      <div class="prof-card">
        <div class="prof-card-head" style="--prof-accent:#2563EB;">
          <h3>Personal Info</h3>
          <p>Name, phone and email on record</p>
        </div>
        <form data-form="save-profile-info" class="prof-card-body">
          <div class="prof-field">
            <label>Full Name</label>
            <input name="full_name" value="${escapeHtml(user.name || "")}" placeholder="Your full name" required />
          </div>
          <div class="prof-field">
            <label>Phone</label>
            <input name="phone" type="tel" value="${escapeHtml(user.phone || "")}" readonly style="background:#F3F4F6;color:var(--muted);cursor:not-allowed;" />
            <p style="margin:4px 0 0;font-size:11px;color:var(--muted);">To change your login phone, contact the admin.</p>
          </div>
          <div class="prof-field">
            <label>Email</label>
            <input name="email" type="email" value="${escapeHtml(user.email || "")}" placeholder="your@email.com" />
          </div>
          <div class="prof-field">
            <label>Date of Birth</label>
            <input name="dob" type="date" value="${escapeHtml(user.dob || "")}" />
          </div>
          <button class="prof-btn prof-btn-blue" type="submit">Save Changes</button>
        </form>
      </div>

      <!-- Nominee -->
      <div class="prof-card prof-nominee-card">
        <div class="prof-card-head" style="--prof-accent:#D97706;border-bottom-color:rgba(253,230,138,0.8);">
          <h3>Nominee</h3>
          <p>Your designated beneficiary</p>
        </div>
        <form data-form="save-nominee" class="prof-card-body">
          <div class="prof-nominee-status ${hasNominee ? "set" : "unset"}">
            ${hasNominee ? `✓ ${escapeHtml(user.nomineeName)} · ${escapeHtml(user.nomineeRelationship)}` : "⚠ No nominee added yet"}
          </div>
          <div class="prof-field">
            <label>Nominee Name</label>
            <input name="nominee_name" value="${escapeHtml(user.nomineeName || "")}" placeholder="Full name" required style="background:#FFFBEB;" />
          </div>
          <div class="prof-field">
            <label>Relationship</label>
            <select name="nominee_relationship" style="background:#FFFBEB;">
              <option value="">Select relationship</option>
              ${relationships.map(r => `<option value="${r}" ${user.nomineeRelationship === r ? "selected" : ""}>${r}</option>`).join("")}
            </select>
          </div>
          <div class="prof-field">
            <label>Nominee Phone</label>
            <input name="nominee_phone" type="tel" value="${escapeHtml(user.nomineePhone || "")}" placeholder="+91 XXXXX XXXXX" style="background:#FFFBEB;" />
          </div>
          <button class="prof-btn prof-btn-gold" type="submit">${hasNominee ? "Update Nominee" : "Add Nominee"}</button>
        </form>
      </div>

      <!-- Security -->
      <div class="prof-card">
        <div class="prof-card-head" style="--prof-accent:#374151;">
          <h3>Security</h3>
          <p>Change your 4-digit MPIN</p>
        </div>
        <form data-form="change-mpin" class="prof-card-body">
          <div class="prof-mpin-row">
            <div class="prof-field">
              <label>New MPIN</label>
              <input class="prof-mpin-input" name="new_mpin" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="····" required />
            </div>
            <div class="prof-field">
              <label>Confirm</label>
              <input class="prof-mpin-input" name="confirm_mpin" type="password" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="····" required />
            </div>
          </div>
          <button class="prof-btn prof-btn-dark" type="submit">Update MPIN</button>
        </form>
      </div>
    </div>
  `;
}

async function changePhone(profileId, newPhone) {
  if (!liveBackendReady) { showToast("Live backend required."); return; }
  const normalized = newPhone.replace(/\D/g, "").slice(-10);
  if (!/^[6-9]\d{9}$/.test(normalized)) { showToast("Enter a valid 10-digit Indian phone number."); return; }
  try {
    showToast("Updating phone number...");
    const { error } = await supabaseClient.functions.invoke("update-member-phone", {
      body: { profile_id: profileId, new_phone: normalized },
    });
    if (error) throw error;
    await loadLiveState();
    showToast("Phone updated. Member must now log in with the new number.");
    render();
  } catch (err) {
    showToast("Failed to update phone: " + (err.message || err));
  }
}

async function saveProfileInfo(data) {
  const userId = state.currentUserId;
  if (!liveBackendReady || !userId) { showToast("Live backend required."); return; }
  await liveQuery(supabaseClient.from("profiles").update({
    full_name: data.full_name.trim(),
    email: data.email.trim(),
    ...(data.dob ? { dob: data.dob } : {}),
  }).eq("id", userId));
  const member = state.members.find(m => m.id === userId);
  if (member) { member.name = data.full_name.trim(); member.email = data.email.trim(); if (data.dob) member.dob = data.dob; }
  showToast("Profile updated.");
  render();
}

async function saveNominee(data) {
  const userId = state.currentUserId;
  if (!liveBackendReady || !userId) { showToast("Live backend required."); return; }
  if (!data.nominee_name.trim()) { showToast("Please enter nominee name."); return; }
  if (!data.nominee_relationship) { showToast("Please select relationship."); return; }
  const isNew = !currentUser()?.nomineeName;
  await liveQuery(supabaseClient.from("profiles").update({
    nominee_name: data.nominee_name.trim(),
    nominee_relationship: data.nominee_relationship,
    nominee_phone: data.nominee_phone.trim(),
  }).eq("id", userId));
  const member = state.members.find(m => m.id === userId);
  if (member) {
    member.nomineeName = data.nominee_name.trim();
    member.nomineeRelationship = data.nominee_relationship;
    member.nomineePhone = data.nominee_phone.trim();
  }
  if (isNew) {
    await notifyMember(userId, "nominee_added", "Nominee added",
      `Your nominee ${data.nominee_name.trim()} (${data.nominee_relationship}) has been added to your Banakar FinClub membership records.`);
  }
  showToast(isNew ? "Nominee added successfully." : "Nominee updated.");
  render();
}

// ── Guest mode (demo users) ───────────────────────────────────────────────────
// Guests get the club year and a player list (name, online, photo) from club_overview():
// no phone numbers and no money. Everything else they could see is meetings and photos.
async function loadGuestOverview() {
  const { data, error } = await supabaseClient.rpc("club_overview");
  if (error || !data) return;
  if (data.year_number) state.settings.activeYearNumber = Number(data.year_number);
  const players = (data.players || []).map((p) => ({
    id: p.id, name: p.full_name, phone: "", email: "", role: p.role, status: p.status,
    avatarUrl: p.avatar_url || "", lastSeenAt: p.last_seen_at || null, isDemo: p.status === "demo",
  }));
  const me = currentUser();
  state.allMembers = players.some((p) => p.id === me?.id) ? players : [...players, me].filter(Boolean);
  state.guestOverview = { memberCount: players.filter((p) => p.status === "active").length };
  render();
}

// Removes lines that mention money (amounts, %, interest, loans, deposits, fees…).
const GUEST_MONEY_WORDS = /₹|\brs\.?\s*\d|%|\d{1,3}(,\d{2,3})+|\b(?!(19|20)\d{2}\b)\d{4,}\b|interest|renewal|loan|deposit|fee|emi\b|share|balance|payout|settle|amount|paid|payable|expens|cost|lakh|rupee|fund|profit|bank/i;
function guestSafeLines(lines) {
  return (lines || []).map((l) => String(l || "").trim()).filter((l) => l && !GUEST_MONEY_WORDS.test(l));
}

function renderGuestHome() {
  const user = currentUser();
  const yearNum = state.settings.activeYearNumber || 7;
  const players = (state.allMembers || []).filter((m) => m.status === "active");
  const online = players.filter((m) => isMemberOnline(m.id)).length;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const tile = (icon, title, sub, attrs) => `
    <button class="guest-tile" type="button" ${attrs}>
      <span class="guest-tile-icon">${icon}</span>
      <span class="guest-tile-text"><b>${title}</b><span>${sub}</span></span>
      <span class="guest-tile-go">›</span>
    </button>`;
  return `
    <section class="dash-hero"><div class="dash-greeting"><p>${greeting}</p><h2>${escapeHtml(user?.name || "Guest")}</h2></div></section>
    <section class="guest-about">
      <p class="guest-eyebrow">Welcome to</p>
      <h3>Banakar FinClub</h3>
      <p class="guest-sub">Sri Mukkaneshwara Associates · a family club since 2020</p>
      <div class="guest-facts">
        <div><b>Year ${yearNum}</b><span>running now</span></div>
        <div><b>${players.length || "—"}</b><span>members</span></div>
        <div><b>${online}</b><span>online now</span></div>
      </div>
      <p class="guest-note">You are a guest: you can see our meetings and photos, and play games with the family.</p>
    </section>
    <div class="guest-tiles">
      ${tile("🎮", "Games", "Tic-Tac-Toe · Chowka Bhara", `data-action="open-game"`)}
      ${tile("📅", "Meetings", "Our yearly meetings, highlights & photos", `data-tab="history"`)}
      ${tile("👥", "Members", "Who is in the family club", `data-tab="members"`)}
      ${tile("🖼️", "Gallery", `Club photos & memories${state.galleryPhotos?.length ? ` · ${state.galleryPhotos.length}` : ""}`, `data-tab="gallery"`)}
    </div>`;
}

function renderGuestMeetings() {
  const activeYearNum = state.settings.activeYearNumber || 7;
  const STATIC_PHOTOS = [4, 3, 3, 3, 5];
  const years = [];
  for (let y = activeYearNum - 1; y >= 1; y--) {
    const dbYear = 2020 + y;
    let m;
    if (y <= 5) {
      const im = initialState.meetings.find((x) => x.year === y);
      if (!im) continue;
      m = { date: im.date, venue: im.venue, notes: "", decisions: im.decisions || [],
        photos: Array.from({ length: STATIC_PHOTOS[y - 1] || 0 }, (_, i) => `./images/meetings/yr${y}/meeting${i + 1}.jpg`) };
    } else {
      const mr = state.meetingRecords.find((r) => r.year === dbYear);
      if (!mr) continue;
      m = { date: mr.date, venue: mr.venue, notes: mr.notes, decisions: mr.decisions, photos: mr.photos || [] };
    }
    years.push({ y, dbYear, ...m });
  }
  if (!years.length) {
    return `<section class="page-title"><p>Banakar FinClub</p><h2>Meetings</h2></section>
      <div class="card"><div class="card-body"><p class="ttt-muted">No meetings to show yet.</p></div></div>`;
  }
  return `
    <section class="page-title"><p>Banakar FinClub</p><h2>Meetings</h2></section>
    ${years.map((m) => {
      const highlights = guestSafeLines(String(m.notes || "").split(/\n+/).map((l) => l.replace(/^[-•*]\s*/, "")));
      const decisions = guestSafeLines(m.decisions);
      const gallery = escapeHtml(JSON.stringify(m.photos));
      return `
      <article class="guest-meet">
        <header>
          <span class="guest-meet-year">Year ${m.y}</span>
          <div><h3>${escapeHtml(m.venue || `Annual meeting ${m.dbYear}`)}</h3>
          <p>${escapeHtml(m.date || String(m.dbYear))}</p></div>
        </header>
        ${m.photos.length ? `<div class="guest-photos">${m.photos.slice(0, 6).map((url, i) => `
          <button type="button" class="guest-photo" data-action="open-photo" data-gallery="${gallery}" data-index="${i}">
            <img src="${escapeHtml(url)}" loading="lazy" alt="Meeting photo ${i + 1}" />
            ${i === 5 && m.photos.length > 6 ? `<span>+${m.photos.length - 5}</span>` : ""}
          </button>`).join("")}</div>` : ""}
        ${highlights.length ? `<p class="guest-label">Highlights</p><ul>${highlights.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>` : ""}
        ${decisions.length ? `<p class="guest-label">Decisions</p><ul>${decisions.map((l) => `<li>${escapeHtml(l)}</li>`).join("")}</ul>` : ""}
      </article>`;
    }).join("")}`;
}

function renderMeetings() {
  const activeYearNum = state.settings.activeYearNumber || 6;
  const STATIC_PHOTOS = [4, 3, 3, 3, 5];

  const closedYears = [];
  for (let y = activeYearNum - 1; y >= 1; y--) {
    const dbYear = 2020 + y;
    let meetingData, dep;
    if (y <= 5) {
      const im = initialState.meetings.find(m => m.year === y);
      const id = initialState.deposits.find(d => d.id === `d${dbYear}`);
      dep = id;
      meetingData = im
        ? { date: im.date, venue: im.venue, notes: "", decisions: im.decisions || [], photos: [], localPhotoCount: STATIC_PHOTOS[y - 1] || 0 }
        : null;
    } else {
      const mr = state.meetingRecords.find(r => r.year === dbYear);
      dep = state.deposits.find(d => d.year === dbYear);
      meetingData = {
        date: mr?.date || "", venue: mr?.venue || "", notes: mr?.notes || "",
        decisions: mr?.decisions || [], photos: mr?.photos || [], localPhotoCount: 0,
      };
    }
    if (!dep || !meetingData) continue;
    closedYears.push({ yearNum: y, dbYear, dep, meeting: meetingData });
  }

  if (closedYears.length === 0) {
    return `<section class="page-title"><p>Banakar FinClub</p><h2>Meetings</h2></section>
    <div class="card"><div class="card-body"><p style="color:var(--muted);font-style:italic;padding:8px 0;">No closed years yet.</p></div></div>`;
  }

  return `
    <section class="page-title"><p>Banakar FinClub</p><h2>Meetings</h2></section>
    ${closedYears.map(({ yearNum, dbYear, dep, meeting }) => {
      const canEdit = isAdmin();
      const canAddPhotos = liveBackendReady;

      // Build the photos array — local files for years 1-5, DB URLs for 6+
      const photos = yearNum <= 5
        ? Array.from({ length: meeting.localPhotoCount }, (_, i) => `./images/meetings/yr${yearNum}/meeting${i + 1}.jpg`)
        : meeting.photos;
      const galleryJson = escapeHtml(JSON.stringify(photos));

      // Compact photo row — max 5 shown, overflow badge on last
      const MAX_VISIBLE = 5;
      const photoStripHtml = photos.length > 0 ? `
        <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">
          ${photos.slice(0, MAX_VISIBLE).map((url, i) => {
            const isLast = i === MAX_VISIBLE - 1 && photos.length > MAX_VISIBLE;
            return `<div style="position:relative;width:68px;height:68px;border-radius:8px;overflow:hidden;flex-shrink:0;cursor:pointer;"
                         data-action="open-photo" data-gallery="${galleryJson}" data-index="${i}">
              <img src="${escapeHtml(url)}" style="width:100%;height:100%;object-fit:cover;display:block;" loading="lazy" alt="Photo ${i + 1}" />
              ${isLast ? `<div style="position:absolute;inset:0;background:rgba(0,0,0,0.52);display:flex;align-items:center;justify-content:center;color:#fff;font-size:15px;font-weight:700;">+${photos.length - MAX_VISIBLE + 1}</div>` : ""}
            </div>`;
          }).join("")}
        </div>` : "";

      // Text details
      const hasDetails = meeting.date || meeting.venue || meeting.notes || meeting.decisions.length > 0;
      const detailsHtml = hasDetails ? `
        ${meeting.date  ? `<div class="meeting-note-row"><span>📅</span><span>${escapeHtml(meeting.date)}</span></div>` : ""}
        ${meeting.venue ? `<div class="meeting-note-row"><span>📍</span><span>${escapeHtml(meeting.venue)}</span></div>` : ""}
        ${meeting.notes ? `<p class="meeting-note-text">${escapeHtml(meeting.notes)}</p>` : ""}
        ${meeting.decisions.length > 0 ? `
          <details style="margin-top:8px;">
            <summary style="cursor:pointer;font-size:13px;font-weight:600;color:var(--accent,#2563eb);list-style:none;display:flex;align-items:center;gap:6px;">
              <span style="font-size:11px;">▶</span> Key Decisions (${meeting.decisions.length})
            </summary>
            <div class="meeting-decisions" style="margin-top:8px;">
              <ul>${meeting.decisions.map(d => `<li>${escapeHtml(d)}</li>`).join("")}</ul>
            </div>
          </details>` : ""}` : (yearNum >= 6 && canEdit ? `<p class="meeting-notes-empty">No notes yet — tap Edit to add.</p>` : "");

      // Editor form (admin, year 6+ only)
      const editorHtml = canEdit ? `
        <div id="meeting-notes-editor-${dbYear}" class="meeting-notes-editor" style="display:none;">
          <div class="meeting-editor-row"><label>Date</label><input type="date" id="mn-date-${dbYear}" value="${escapeHtml(meeting.date)}" /></div>
          <div class="meeting-editor-row"><label>Venue / Location</label><input type="text" id="mn-venue-${dbYear}" value="${escapeHtml(meeting.venue)}" placeholder="e.g. Wonder Valley Resort, Dandeli" /></div>
          <div class="meeting-editor-row"><label>Notes / Highlights</label><textarea id="mn-notes-${dbYear}" placeholder="What happened at the meeting...">${escapeHtml(meeting.notes)}</textarea></div>
          <div class="meeting-editor-row"><label>Key Decisions (one per line)</label><textarea id="mn-decisions-${dbYear}" placeholder="Monthly deposit rate&#10;New loan approved...">${escapeHtml(meeting.decisions.join("\n"))}</textarea></div>
          <div class="meeting-editor-row"><label>Meeting Expenses (₹)</label><input type="number" min="0" id="mn-expense-${dbYear}" value="${dep?.expenditure || 0}" placeholder="0" /></div>
          <div class="meeting-editor-row">
            <label>Photos</label>
            <label for="mn-photo-input-${dbYear}" class="photos-btn" style="cursor:pointer;display:inline-block;margin-bottom:8px;">+ Add Photos</label>
            <input type="file" id="mn-photo-input-${dbYear}" accept="image/*" multiple data-action="upload-meeting-photo" data-year="${dbYear}" style="display:none;" />
            ${meeting.photos.length > 0 ? `
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;">
                ${meeting.photos.map((url, i) => `
                  <div style="position:relative;width:64px;height:64px;border-radius:8px;overflow:hidden;flex-shrink:0;">
                    <img src="${escapeHtml(url)}" style="width:100%;height:100%;object-fit:cover;" loading="lazy" alt="Photo ${i + 1}" />
                    <button class="photo-delete-btn" data-action="delete-meeting-photo" data-year="${dbYear}" data-url="${escapeHtml(url)}">✕</button>
                  </div>`).join("")}
              </div>` : ""}
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;">
            <button class="primary" style="font-size:13px;padding:7px 16px;" data-action="save-meeting-notes" data-year="${dbYear}">Save</button>
            <button class="secondary" style="font-size:13px;padding:7px 16px;" data-action="toggle-meeting-editor" data-year="${dbYear}">Cancel</button>
          </div>
        </div>` : "";

      return `
      <div class="card" style="margin-bottom:12px;">
        <div class="card-header" style="align-items:flex-start;">
          <div>
            <h3>${escapeHtml(dep.label || `Year ${yearNum}`)}</h3>
            <p>Closing Balance: ${money(dep.balance)}</p>
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0;">
            ${canAddPhotos ? `<button class="secondary" data-action="show-meeting-photos" data-year="${yearNum}" style="font-size:12px;padding:5px 10px;">📷 Add Photos</button>` : ""}
            ${canEdit ? `<button class="meeting-link-btn" data-action="toggle-meeting-editor" data-year="${dbYear}">Edit</button>` : ""}
          </div>
        </div>
        <div class="card-body">
          ${photoStripHtml}
          <div id="meeting-notes-display-${dbYear}">${detailsHtml}</div>
          ${editorHtml}
        </div>
      </div>`;
    }).join("")}
  `;
}

function metric(label, value, help) {
  return `<article class="metric"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong><small>${escapeHtml(help)}</small></article>`;
}

async function showRulesModal() {
  const existing = document.getElementById("rules-modal");
  if (existing) existing.remove();

  if (liveBackendReady && state.rules.length === 0) {
    const rulesData = await liveOptionalList(
      supabaseClient.from("rules").select("*").order("section", { ascending: true }).order("sort_order", { ascending: true })
    );
    state.rules = rulesData.filter((r) => r.is_active !== false).map((r) => ({ id: r.id, section: r.section, item: r.item, sort_order: r.sort_order ?? 0 }));
  }

  const sectionIcons = { "Membership Rules": "👥", "Loan Rules": "💳", "New Member Rules": "🆕", "Administrative Guidelines": "📋", "Exit Rules": "🚪" };
  const grouped = state.rules.reduce((acc, r) => {
    if (!acc[r.section]) acc[r.section] = [];
    acc[r.section].push(r.item);
    return acc;
  }, {});
  const rules = Object.entries(grouped).map(([title, items]) => ({ icon: sectionIcons[title] || "📌", title, items }));

  const html = `
    <div id="rules-modal" class="rules-modal-overlay" data-action="close-rules">
      <div class="rules-modal-sheet">
        <div class="rules-modal-header">
          <div>
            <h3>📜 Rules &amp; Regulations</h3>
            <p>Sri Mukkanneshwara Associate · Updated Oct 2025</p>
          </div>
          <button class="rules-modal-close" data-action="close-rules">✕</button>
        </div>
        <div class="rules-modal-body">
          ${rules.map(section => `
            <div class="rules-section-block">
              <h4>${section.icon} ${escapeHtml(section.title)}</h4>
              <ul>
                ${section.items.map(item => `<li>${escapeHtml(item)}</li>`).join("")}
              </ul>
            </div>
          `).join("")}
          <p class="rules-footer-note">Last updated: October 2025 · After 5th Year Annual Meeting</p>
        </div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";
}


function showLoansModal() {
  const existing = document.getElementById("loans-modal");
  if (existing) existing.remove();

  const user = currentUser();
  const myLoans = currentLoanBookRows().filter((loan) => loanBelongsToMember(loan, user));

  const noLoans = `<div style="text-align:center;padding:40px 20px;color:var(--muted);font-size:14px;">You have no active or past loans.</div>`;

  const loansHtml = myLoans.length === 0 ? noLoans : myLoans.map((loan) => {
    const isActive = loan.status === "active";
    const outstanding = loanOutstanding(loan);
    const statusColor = isActive ? "#16a34a" : "#6b7280";
    const isLegacyEmi = loan.notes === "emi_entry";
    const isEmi = loan.loanType === "emi";

    if (isLegacyEmi) {
      const prog = appannaEmiProgress();
      const paid = prog.paid;
      const total = prog.totalMonths;
      const remaining = prog.remaining;
      const pct = Math.round(paid / total * 100);
      return `
        <div class="rules-section-block" style="border-left:3px solid #16a34a;">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
            <h4 style="margin:0;">💳 EMI Commitment</h4>
            <span class="badge info">EMI ${paid}/${total}</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 16px;font-size:13px;margin-bottom:14px;">
            <div><span style="color:var(--muted);">Total Amount</span><br/><strong>${money(prog.totalAmount)}</strong></div>
            <div><span style="color:var(--muted);">Monthly</span><br/><strong>${money(prog.monthlyEmi)}</strong></div>
            <div><span style="color:var(--muted);">Months Paid</span><br/><strong>${paid} of ${total}</strong></div>
            <div><span style="color:var(--muted);">Remaining</span><br/><strong>${remaining} months</strong></div>
          </div>
          <div style="margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:5px;">
              <span>Progress</span><span>${pct}%</span>
            </div>
            <div style="width:100%;height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden;">
              <div style="height:100%;background:var(--saffron);border-radius:4px;width:${pct}%;"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-top:4px;">
              <span>${paid} paid</span><span>${remaining} remaining</span>
            </div>
          </div>
          <p style="font-size:12px;color:var(--muted);margin:0 0 12px;">No interest · Membership balance contribution</p>
          <span class="badge good">Active</span>
        </div>`;
    }

    if (isEmi) {
      const paid = loan.emisPaid || 0;
      const total = loan.tenureMonths || 1;
      const pct = Math.round(paid / total * 100);
      const nextEmi = state.loanEmis.find(e => e.loanId === loan.id && e.status === "pending");
      return `
        <div class="rules-section-block" style="border-left:3px solid ${statusColor};">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;">
            <h4 style="margin:0;">💳 EMI Loan</h4>
            <span class="badge info">EMI ${paid}/${total}</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 16px;font-size:13px;margin-bottom:14px;">
            <div><span style="color:var(--muted);">Loan Amount</span><br/><strong>${money(loan.amount)}</strong></div>
            <div><span style="color:var(--muted);">Monthly EMI</span><br/><strong>${money(loan.emiAmount)}</strong></div>
            <div><span style="color:var(--muted);">EMIs Paid</span><br/><strong>${paid} of ${total}</strong></div>
            <div><span style="color:var(--muted);">Amount Left</span><br/><strong>${money(outstanding)}</strong></div>
          </div>
          <div style="margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;color:var(--muted);margin-bottom:5px;">
              <span>Repayment progress</span><span>${pct}%</span>
            </div>
            <div style="width:100%;height:8px;background:#e5e7eb;border-radius:4px;overflow:hidden;">
              <div style="height:100%;background:var(--saffron);border-radius:4px;width:${pct}%;"></div>
            </div>
          </div>
          <p style="font-size:12px;color:var(--muted);margin:0 0 12px;">
            ${nextEmi ? `Next EMI: <strong>${money(nextEmi.amount)}</strong> due ${nextEmi.dueMonth}` : `<span style="color:#16a34a;font-weight:600;">✓ All EMIs paid</span>`}
          </p>
          <span class="badge ${isActive ? "good" : "info"}">${statusText(loan.status)}</span>
          ${(() => {
            if (!state.settings.emiEnabled) return "";
            const schedule = state.loanEmis
              .filter(e => e.loanId === loan.id)
              .sort((a, b) => a.emiNumber - b.emiNumber);
            if (!schedule.length) return "";
            const thisMonth = currentMonth();
            let balance = loan.amount;
            const rows = schedule.map(e => {
              const rowBalance = balance - Number(e.principalPart || 0);
              const isCurrent = e.dueMonth === thisMonth && e.status === "pending";
              const isPaid    = e.status === "paid";
              balance = rowBalance;
              const dotColor = isPaid ? "#22c55e" : isCurrent ? "#f59e0b" : "#d1d5db";
              const monthLabel = fmtMonthYearShort(e.dueMonth);
              balance = rowBalance;
              return `
                <div style="display:flex;align-items:center;gap:10px;padding:9px 12px;border-bottom:1px solid var(--border,#f0f0f0);${isCurrent ? "background:#fefce8;" : isPaid ? "background:#f0fdf4;" : ""}">
                  <span style="width:7px;height:7px;border-radius:50%;background:${dotColor};flex-shrink:0;"></span>
                  <span style="width:26px;font-size:11px;color:var(--muted);font-weight:700;flex-shrink:0;">${e.emiNumber}</span>
                  <span style="flex:1;font-size:13px;color:var(--ink);font-weight:${isCurrent ? "700" : "400"};">${monthLabel}</span>
                  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:1px;">
                    <span style="font-size:13px;font-weight:700;font-variant-numeric:tabular-nums;">${money(e.amount)}</span>
                    <span style="font-size:10px;color:#2563eb;font-variant-numeric:tabular-nums;">P: ${money(e.principalPart)} · <span style="color:#dc2626;">I: ${money(e.interestPart)}</span></span>
                  </div>
                  <span style="font-size:11px;color:var(--muted);font-variant-numeric:tabular-nums;min-width:52px;text-align:right;">${money(Math.max(0, rowBalance))}</span>
                </div>`;
            }).join("");
            return `
              <details style="margin-top:12px;border-top:1px solid var(--border,#e5e7eb);padding-top:10px;">
                <summary style="cursor:pointer;font-size:13px;font-weight:600;color:var(--accent,#2563eb);list-style:none;display:flex;align-items:center;gap:6px;user-select:none;">
                  <span style="font-size:11px;">▶</span> 📅 View Full Schedule (${schedule.length} months)
                </summary>
                <div style="margin-top:10px;border:1px solid var(--border,#e5e7eb);border-radius:10px;overflow:hidden;">
                  <div style="display:flex;align-items:center;gap:10px;padding:7px 12px;background:var(--surface-alt,#f8fafc);border-bottom:1px solid var(--border,#e5e7eb);">
                    <span style="width:7px;flex-shrink:0;"></span>
                    <span style="width:26px;font-size:10px;color:var(--muted);font-weight:700;text-transform:uppercase;flex-shrink:0;">#</span>
                    <span style="flex:1;font-size:10px;color:var(--muted);font-weight:700;text-transform:uppercase;">Month</span>
                    <span style="font-size:10px;color:var(--muted);font-weight:700;text-transform:uppercase;">EMI · P · I</span>
                    <span style="font-size:10px;color:var(--muted);font-weight:700;text-transform:uppercase;min-width:52px;text-align:right;">Balance</span>
                  </div>
                  ${rows}
                </div>
              </details>`;
          })()}
        </div>`;
    }

    const monthlyInt = loanMonthlyInterest(loan);
    const dueThisMonth = isActive && isLoanDueThisMonth(loan);
    const extInfo = dueThisMonth ? loanExtensionStatus(loan.id) : null;
    let extHtml = "";
    if (dueThisMonth) {
      if (!extInfo || extInfo.status === "rejected") {
        extHtml = `<button class="secondary" data-action="request-extension" data-loan-id="${loan.id}" type="button" style="margin-top:10px;width:100%;">🔄 Request Extension (+1 year)</button>`;
      } else if (extInfo.status === "pending") {
        extHtml = `<div style="margin-top:10px;text-align:center;font-size:13px;color:#b45309;">⏳ Extension requested · Awaiting admin approval</div>`;
      } else if (extInfo.status === "approved") {
        extHtml = `<div style="margin-top:10px;text-align:center;font-size:13px;color:#16a34a;">✓ Extension approved</div>`;
      }
    }
    const partials = state.loanPartialPayments.filter(p => p.loanId === loan.id);
    const partialsHtml = partials.length > 0 ? `
      <div style="margin-top:14px;border-top:1px solid #f3f4f6;padding-top:12px;">
        <div style="font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Partial Repayments</div>
        ${partials.map(p => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:5px 0;border-bottom:1px solid #f3f4f6;font-size:13px;">
            <span style="color:var(--muted);">${escapeHtml(p.paidOn || "")}</span>
            <span style="font-weight:700;color:#15803d;">−${money(p.amount)}</span>
          </div>`).join("")}
        <div style="display:flex;justify-content:space-between;margin-top:6px;font-size:12px;color:var(--muted);">
          <span>Total repaid</span><span style="font-weight:700;color:#15803d;">${money(partials.reduce((s, p) => s + p.amount, 0))}</span>
        </div>
      </div>` : "";
    return `
      <div class="rules-section-block" style="border-left:3px solid ${statusColor};">
        <h4 style="margin-bottom:12px;">💳 ${isActive ? "Active Loan" : "Cleared Loan"}</h4>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px 16px;font-size:13px;">
          <div><span style="color:var(--muted);">Loan Amount</span><br/><strong>${money(loan.amount)}</strong></div>
          <div><span style="color:var(--muted);">Outstanding</span><br/><strong>${money(outstanding)}</strong></div>
          <div><span style="color:var(--muted);">Monthly Interest</span><br/><strong>${money(monthlyInt)}</strong></div>
          <div><span style="color:var(--muted);">Interest Paid</span><br/><strong>${money(loan.interestPaid || 0)}</strong></div>
          <div><span style="color:var(--muted);">Loan Taken</span><br/><strong>${escapeHtml(loan.from || "-")}</strong></div>
          <div><span style="color:var(--muted);">Renewal Date</span><br/><strong>${escapeHtml(loanRenewalDate(loan) || "-")}</strong></div>
        </div>
        ${partialsHtml}
        <div style="margin-top:12px;">
          <span class="badge ${isActive ? "good" : "info"}">${statusText(loan.status)}</span>
        </div>
        ${extHtml}
        ${(() => {
          if (!isActive || loan.loanType === "emi" || !state.settings.partialRepaymentEnabled) return "";
          const pendingReq = (state.partialRepaymentRequests || []).find(r => r.loanId === loan.id && r.status === "pending");
          if (pendingReq) return `<div style="margin-top:10px;text-align:center;font-size:13px;color:#b45309;">⏳ Admin notified of ${money(pendingReq.amount)} payment · Pending recording</div>`;
          return `<button class="secondary" data-action="request-partial-repayment" data-loan-id="${loan.id}" type="button" style="margin-top:10px;width:100%;">💳 Notify Partial Payment</button>`;
        })()}
      </div>`;
  }).join("");

  const html = `
    <div id="loans-modal" class="rules-modal-overlay" data-action="close-loans">
      <div class="rules-modal-sheet">
        <div class="rules-modal-header">
          <div>
            <h3>💳 My Loans</h3>
            <p>${escapeHtml(user?.name || "")} · Loan details</p>
          </div>
          <button class="rules-modal-close" data-action="close-loans">✕</button>
        </div>
        <div class="rules-modal-body">
          ${loansHtml}
          <p class="rules-footer-note">Interest rate: ${state.settings.loanInterestRateMonthly}% per month on total loan amount</p>
        </div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";
}

function showMeetingPhotosModal(year) {
  const existing = document.getElementById("photos-modal");
  if (existing) existing.remove();

  const STATIC_COUNTS = { 1: 4, 2: 3, 3: 3, 4: 3, 5: 5 };
  const STATIC_LABELS = {
    1: "Year 1 · 2021 · M Thumbaraguddi",
    2: "Year 2 · 2022 · Sampige Heritage Resort, Koppal",
    3: "Year 3 · 2023 · Cotton County Club, Hubballi",
    4: "Year 4 · 2024 · Jungle Vibes Resort, Dandeli",
    5: "Year 5 · 2025 · Sandur Wonder Valley Resort",
  };

  const dbYear = 2020 + year;
  const mr = state.meetingRecords.find(r => r.year === dbYear);
  const dbPhotos = mr?.photos || [];

  let staticPhotos = [];
  let label = "";

  if (year <= 5) {
    const count = STATIC_COUNTS[year] || 0;
    staticPhotos = Array.from({ length: count }, (_, i) => `./images/meetings/yr${year}/meeting${i + 1}.jpg`);
    label = STATIC_LABELS[year] || `Year ${year}`;
  } else {
    label = `Year ${year}${mr?.venue ? " · " + mr.venue : ""}`;
  }

  const gallery = [...staticPhotos, ...dbPhotos];
  const galleryJson = escapeHtml(JSON.stringify(gallery));

  const photosHtml = gallery.length > 0
    ? gallery.map((src, i) => {
        const isDeletable = isAdmin() && i >= staticPhotos.length;
        return `
          <div class="photo-thumb-wrap" style="position:relative;">
            <div data-action="open-photo" data-gallery="${galleryJson}" data-index="${i}" style="cursor:pointer;">
              <img src="${escapeHtml(src)}" class="photo-thumb" loading="lazy" alt="Meeting photo ${i + 1}" />
            </div>
            ${isDeletable ? `<button class="photo-delete-btn" data-action="delete-meeting-photo" data-year="${dbYear}" data-url="${escapeHtml(src)}">✕</button>` : ""}
          </div>`;
      }).join("")
    : `<div style="text-align:center;padding:40px 20px;color:var(--muted);">
        <div style="font-size:36px;margin-bottom:10px;">📷</div>
        <div style="font-size:14px;font-weight:600;">No photos yet</div>
        <div style="font-size:13px;margin-top:4px;">Be the first to add photos from this year's meeting!</div>
      </div>`;

  const canUpload = liveBackendReady && year >= 1;

  const html = `
    <div id="photos-modal" class="rules-modal-overlay" data-action="close-photos">
      <div class="rules-modal-sheet">
        <div class="rules-modal-header">
          <div>
            <h3>📸 Meeting Photos</h3>
            <p>${escapeHtml(label)}${gallery.length > 0 ? ` · ${gallery.length} photo${gallery.length !== 1 ? "s" : ""}` : ""}</p>
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            ${canUpload ? `
              <label style="cursor:pointer;display:inline-flex;align-items:center;gap:5px;padding:6px 12px;background:var(--accent,#2563eb);color:#fff;border-radius:8px;font-size:13px;font-weight:600;" title="Add your photos">
                <input type="file" accept="image/*" multiple data-action="upload-meeting-photo" data-year="${dbYear}" style="display:none;" />
                + Upload
              </label>` : ""}
            <button class="rules-modal-close" data-action="close-photos">✕</button>
          </div>
        </div>
        <div class="rules-modal-body">
          <div class="photo-grid">${photosHtml}</div>
        </div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    const sheet = document.querySelector("#photos-modal .rules-modal-sheet");
    if (sheet) sheet.style.transform = "translateY(0)";
  });
}

let lightboxSources = [];
let lightboxIndex = 0;
let lightboxTouchStartX = null;

function openPhotoLightbox(sources, startIndex = 0) {
  lightboxSources = Array.isArray(sources) ? sources : [sources];
  lightboxIndex = Math.min(Math.max(startIndex, 0), lightboxSources.length - 1);
  renderPhotoLightbox();
}

function renderPhotoLightbox() {
  const existing = document.getElementById("photo-lightbox");
  if (existing) existing.remove();

  const multi = lightboxSources.length > 1;
  const html = `
    <div id="photo-lightbox" class="photo-lightbox" data-action="close-lightbox">
      <button class="photo-lightbox-close" data-action="close-lightbox">✕</button>
      ${multi ? `<button class="photo-lightbox-nav photo-lightbox-prev" data-action="lightbox-prev">‹</button>` : ""}
      <img src="${escapeHtml(lightboxSources[lightboxIndex])}" class="photo-lightbox-img" alt="Meeting photo" />
      ${multi ? `<button class="photo-lightbox-nav photo-lightbox-next" data-action="lightbox-next">›</button>` : ""}
      ${multi ? `<div class="photo-lightbox-counter">${lightboxIndex + 1} / ${lightboxSources.length}</div>` : ""}
    </div>`;
  document.body.insertAdjacentHTML("beforeend", html);

  const lb = document.getElementById("photo-lightbox");
  lb.addEventListener("touchstart", (e) => { lightboxTouchStartX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (lightboxTouchStartX === null) return;
    const dx = e.changedTouches[0].clientX - lightboxTouchStartX;
    lightboxTouchStartX = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) lightboxShow(lightboxIndex + 1); else lightboxShow(lightboxIndex - 1);
  }, { passive: true });
}

function lightboxShow(index) {
  if (!lightboxSources.length) return;
  lightboxIndex = (index + lightboxSources.length) % lightboxSources.length;
  renderPhotoLightbox();
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && document.getElementById("signoff-modal")) {
    document.getElementById("signoff-modal").remove();
    document.body.style.overflow = "";
    return;
  }
  if (document.getElementById("gallery-lightbox")) {
    const n = state.galleryPhotos.length || 1;
    if (e.key === "ArrowRight") { galleryLbIndex = (galleryLbIndex + 1) % n; renderGalleryLightbox(); }
    else if (e.key === "ArrowLeft") { galleryLbIndex = ((galleryLbIndex - 1 + n) % n); renderGalleryLightbox(); }
    else if (e.key === "Escape") { document.getElementById("gallery-lightbox")?.remove(); document.body.style.overflow = ""; }
    return;
  }
  if (!document.getElementById("photo-lightbox")) return;
  if (e.key === "ArrowRight") lightboxShow(lightboxIndex + 1);
  else if (e.key === "ArrowLeft") lightboxShow(lightboxIndex - 1);
  else if (e.key === "Escape") document.getElementById("photo-lightbox")?.remove();
});

function appannaEmiProgress() {
  const totalMonths = 18;
  const monthlyEmi = 7445.38;
  // Jan–Sep 2026 paid before app was set up in July — hardcoded offset of 9
  const preAppPaid = 9;
  const legacyLoan = state.loans.find(l => l.notes === "emi_entry" && l.status === "active");
  const inAppPaid = legacyLoan
    ? state.monthlyPayments.filter(p =>
        p.memberId === legacyLoan.memberId && p.status === "paid" && p.month >= "2026-10"
      ).length
    : 0;
  const paid = Math.min(preAppPaid + inAppPaid, totalMonths);
  return { paid, remaining: totalMonths - paid, totalMonths, monthlyEmi, totalAmount: monthlyEmi * totalMonths };
}

function depositYearCard(d) {
  const ordinals = { d2021: "First", d2022: "Second", d2023: "Third", d2024: "Fourth", d2025: "Fifth" };
  return `
  <details class="card collapsible">
    <summary class="card-header">
      <div>
        <h3>${escapeHtml(d.label)}</h3>
        <p>Principal ${money(d.principal)} · Interest <span style="color:#16a34a;">${money(d.interest)}</span> · Expenditure <span style="color:#dc2626;">${money((Number(d.expenditure)||0) + (Number(d.exit_payouts)||0))}</span> · Balance <strong style="color:#2563eb;">${money(d.balance)}</strong></p>
      </div>
      <span class="collapse-icon">⌄</span>
    </summary>
    <div class="card-body">
      ${d.intro ? `<p style="margin:0 0 10px;font-size:13px;color:#444;">${escapeHtml(d.intro)}</p>` : ""}
      ${d.history?.length ? `<ul style="margin:0 0 16px;padding-left:18px;font-size:13px;color:#444;line-height:1.8;">${d.history.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}</ul>` : ""}
      <p style="margin:0 0 10px;font-size:13px;font-weight:700;color:#111;">Detailed ${escapeHtml(ordinals[d.id] || "")} Year Summary</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Description</th><th>Details</th><th>Amount</th></tr></thead>
          <tbody>
            ${(d.breakdown || []).map((row) => `
            <tr>
              <td data-label="Description">${escapeHtml(row.description)}</td>
              <td data-label="Details">${escapeHtml(row.details)}</td>
              <td data-label="Amount" style="font-weight:600;color:${row.amount < 0 ? "#dc2626" : "#16a34a"};">${row.amount < 0 ? "-" + money(Math.abs(row.amount)) : money(row.amount)}</td>
            </tr>`).join("")}
          </tbody>
          <tfoot>
            <tr style="font-weight:700;">
              <td colspan="2" data-label="Total Balance">Total Balance</td>
              <td data-label="Balance" style="color:#2563eb;">${money(d.balance)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  </details>`;
}

function renderStatement() {
  const rows = state.statementRows;
  const currentBal = expectedBankBalance();

  const rowsHtml = rows.length === 0
    ? `<div class="stmt-empty">No transactions yet. Monthly payments, loan disbursals and closures will appear here as they happen.</div>`
    : rows.map((s) => {
        const isCredit = s.type === "credit";
        return `
          <div class="stmt-row">
            <div class="stmt-left">
              <span class="stmt-type-dot ${isCredit ? "credit" : "debit"}"></span>
              <div class="stmt-info">
                <strong>${escapeHtml(s.description)}</strong>
                <span>${s.date}</span>
              </div>
            </div>
            <div class="stmt-right">
              <span class="stmt-amount ${isCredit ? "credit" : "debit"}">${isCredit ? "+" : "−"}${money(s.amount)}</span>
              <span class="stmt-balance">Bal: ${money(s.balance)}</span>
            </div>
          </div>`;
      }).join("");

  return `
    <div class="page-header"><h2>Statement</h2><p>Current bank balance</p><h3 style="margin:4px 0 0;font-size:22px;color:var(--saffron);">${money(currentBal)}</h3></div>
    <div class="stmt-legend">
      <span><span class="stmt-type-dot credit"></span> Credit (money in)</span>
      <span><span class="stmt-type-dot debit"></span> Debit (money out)</span>
    </div>
    <div class="stmt-list">${rowsHtml}</div>`;
}

function renderDeposits() {
  const MONTH_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const ORDINALS = ["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"];
  const _now = new Date();

  const activeYearNum = state.settings.activeYearNumber || 6;
  const activeYearStart = activeYearCutoffMonth();
  const activeYearLabel = state.settings.activeYearLabel || `${ORDINALS[(activeYearNum || 1) - 1] || "Current"} Year`;
  const activeYearExits = state.settings.activeYearExits || [];
  const exitPayouts = activeYearExits.reduce((s, e) => s + Number(e.payout || 0), 0);
  const activeYearDbYear = 2020 + activeYearNum;
  const activeHistBase = Number(state.deposits.find(d => d.year === activeYearDbYear)?.balance || 0);
  const livePayments = state.monthlyPayments
    .filter((p) => p.status === "paid" && p.month >= activeYearStart)
    .reduce((s, p) => s + Number(p.paidAmount || p.amount || 0), 0);

  const activeDbRow = state.deposits.find(d => d.year === activeYearDbYear);
  let activeBalance;
  if (state.settings.yearClosed && activeDbRow?.balance != null) {
    // Year is closed — use the saved consolidated balance from DB
    activeBalance = Number(activeDbRow.balance);
  } else if (activeYearNum === 6) {
    // Year 6: DB balance cleared — use hardcoded pre-Jul hist total + live July+ payments
    const yr6HistFixed = 21000 + 14000 + 11250 + 84000 + 44672 + 65000 + 11171 - 121834 + 64335 + 36625 + YEAR6_MEMBER_SETTLEMENT;
    const yr6LiveTotal = state.monthlyPayments
      .filter(p => p.status === "paid" && p.month >= "2026-10")
      .reduce((s, p) => s + Number(p.paidAmount || p.amount || 0), 0);
    activeBalance = yr6HistFixed + yr6LiveTotal;
  } else {
    // Renewal fee is now collected as part of first-month payment — do not add separately
    activeBalance = activeHistBase - exitPayouts + livePayments;
  }

  const closedRows = state.deposits
    .filter(d => d.year < activeYearDbYear)
    .sort((a, b) => a.year - b.year);

  const years = [
    ...closedRows.map((d, i) => ({
      key: `d${d.year}`,
      label: ORDINALS[i] ? `${ORDINALS[i]} Year` : `Year ${i + 1}`,
      sub: d.label,
      balance: d.balance,
      active: false,
    })),
    {
      key: "active",
      label: activeYearLabel,
      sub: (() => {
        const startLabel = activeYearNum === 6 ? "Nov 2025" : `${MONTH_SHORT[new Date(activeYearStart + "-01").getMonth()]} ${new Date(activeYearStart + "-01").getFullYear()}`;
        const nowLabel = `${MONTH_SHORT[_now.getMonth()]} ${_now.getFullYear()}`;
        return currentMonth() < activeYearStart ? startLabel : `${startLabel} – ${nowLabel}`;
      })(),
      balance: activeBalance,
      active: !state.settings.yearClosed,
      closed: state.settings.yearClosed === true,
    },
  ];

  return `
    <section class="page-title"><p>${t("deposits")}</p><h2>Deposits & collections</h2></section>
    <section class="grid">
      ${years.map(y => `
        <div class="dash-tile dash-tile-clickable" data-action="show-deposit-year" data-year="${y.key}">
          <div class="dash-tile-body">
            <span class="tile-icon">🐷</span>
            <div>
              <strong>${y.label}</strong>
              <p>${y.sub}${y.active ? ' · <span class="badge warn" style="font-size:10px;">Active</span>' : ""}${y.closed ? ' · <span class="badge good" style="font-size:10px;">Closed</span>' : ""}</p>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
            ${y.balance !== null ? `<strong style="font-size:15px;color:#2563eb;">${money(y.balance)}</strong><small style="color:#9ca3af;font-size:11px;">${y.active ? "running balance" : "closing balance"}</small>` : `<small style="color:#f59e0b;font-size:11px;">in progress</small>`}
            <span class="tile-chevron">›</span>
          </div>
        </div>`).join("")}
    </section>
  `;
}

function showDepositYearModal(yearKey) {
  const existing = document.getElementById("deposit-year-modal");
  if (existing) existing.remove();

  const MNAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const ORDINALS = ["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"];
  const _now = new Date();
  const emi = appannaEmiProgress();

  let title = "", bodyHtml = "";

  if (yearKey === "active") {
    const activeYearNum = state.settings.activeYearNumber || 6;
    const activeYearStart = activeYearCutoffMonth();
    const activeYearLabel = state.settings.activeYearLabel || `${ORDINALS[(activeYearNum || 1) - 1] || "Current"} Year`;
    const activeYearExits = state.settings.activeYearExits || [];
    const activeYearDbYear = 2020 + activeYearNum;
    const activeHistBase = Number(state.deposits.find(d => d.year === activeYearDbYear)?.balance || 0);

    if (state.settings.yearClosed) {
      // Year is closed — show consolidated view from deposit_summaries
      const dbRow = state.deposits.find(d => d.year === activeYearDbYear);
      title = `${activeYearLabel} · Closed`;
      const savedBreakdown = Array.isArray(dbRow?.breakdown) && dbRow.breakdown.length > 0 ? dbRow.breakdown : null;
      const rows = savedBreakdown || (dbRow ? [
        ...(Number(dbRow.principal) > 0 ? [{ description: "Total Deposits", details: "Collected from members", amount: dbRow.principal }] : []),
        ...(Number(dbRow.interest) > 0 ? [{ description: "Total Interest", details: "Loan interest earned", amount: dbRow.interest }] : []),
        ...(Number(dbRow.exit_payouts) > 0 ? [{ description: "Member Out", details: "Exit payout", amount: -dbRow.exit_payouts }] : []),
        ...(Number(dbRow.expenditure) > 0 ? [{ description: "Meeting Expenses", details: "Annual meeting cost", amount: -dbRow.expenditure }] : []),
      ] : []);
      bodyHtml = dbRow ? `
        <ul class="year-modal-list">
          ${rows.map(row => `
            <li class="year-modal-item">
              <div><span class="year-modal-label">${escapeHtml(row.description)}</span><span class="year-modal-detail">${escapeHtml(row.details || "")}</span></div>
              <strong class="year-modal-amount" style="color:${row.amount < 0 ? "#dc2626" : "#16a34a"};">${row.amount < 0 ? "−" + money(Math.abs(row.amount)) : money(row.amount)}</strong>
            </li>`).join("")}
        </ul>
        <div class="year-modal-total"><span>Closing Balance</span><strong style="color:#2563eb;">${money(dbRow.balance)}</strong></div>${Number(dbRow.year) === 2026 ? `<p style="margin:8px 0 0;text-align:center;">${settlementLinkHtml()}</p>` : ""}` : "";
    } else if (activeYearNum === 6) {
      // Year 6 — fully hardcoded through Sep 2026; Oct+ from live DB
      const livePaymentsOct = state.monthlyPayments
        .filter((p) => p.status === "paid" && p.month >= "2026-10")
        .sort((a, b) => a.month.localeCompare(b.month));
      let liveTotalDeposit = 0, liveTotalInterest = 0;
      livePaymentsOct.forEach((p) => {
        const mem = memberById(p.memberId);
        if (!mem) return;
        const paid = Number(p.paidAmount || p.amount || 0);
        const { dep, interest } = splitOfPayment(p, mem, paid);
        liveTotalDeposit += dep;
        liveTotalInterest += interest;
      });
      const latestMonth = livePaymentsOct.map(p => p.month).sort().pop();
      const latestLbl = latestMonth ? (() => { const [yr, mo] = latestMonth.split("-"); return `${MNAMES[Number(mo)-1]} ${yr}`; })() : "Sep 2026";
      const liveRows = [
        ...(liveTotalDeposit > 0 ? [{ label: "Monthly Deposits",   detail: `Oct 2026 – ${latestLbl} · collected`, amount: liveTotalDeposit }] : []),
        ...(liveTotalInterest > 0 ? [{ label: "Interest Collected", detail: `Oct 2026 – ${latestLbl} · loan interest`, amount: liveTotalInterest }] : []),
      ];
      const liveTotal = livePaymentsOct.reduce((s, p) => s + Number(p.paidAmount || p.amount || 0), 0);
      const yr6Base = 21000 + 14000 + 11250 + 84000 + 44672 + 65000 + 11171 - 121834 + 64335 + 36625 + YEAR6_MEMBER_SETTLEMENT;
      const yr6RunningTotal = yr6Base + liveTotal;
      title = `Sixth Year (Nov 2025 – ${latestMonth ? latestLbl : "Sep 2026"})`;
      const points = [
        { text: "7 members · Appanna Banakar joined Nov 2025 · Sarpabhushana Banakar exited (settled 16 Mar 2026)", meta: true },
        { label: "Yearly Renewal Fee",  detail: "November 2025 (₹3,000 × 7 members)",                                        amount:  21000 },
        { label: "Monthly Deposits",    detail: "November 2025 (₹2,000 × 7 members)",                                        amount:  14000 },
        { label: "Monthly Deposits",    detail: "December 2025 (5 members × ₹2,000 + 6th member × ₹1,250 + 7th exempted)",   amount:  11250 },
        { label: "Monthly Deposits",    detail: "January – June 2026 (₹2,000 × 7 members × 6 months)",                       amount:  84000 },
        { label: "New Member EMI",      detail: "Appanna Banakar – ₹7,445/month × 6 months (Jan–Jun)",                       amount:  44672 },
        { label: "Interest Earned",     detail: "Total interest earned (Nov 2025 – Jun 2026)",                                amount:  65000 },
        { label: "Additional Interest", detail: "Sarpabhushana ₹8,125 + Appanna ₹3,046 (outside loan table)",                amount:  11171 },
        { label: "Member Exited",       detail: "Sarpabhushana Banakar – share set off against his loans",                   amount: -121834 },
        { label: "Member Settlement",   detail: "Sarpabhushana Banakar – balance paid 15 Mar 2026",                          amount:  YEAR6_MEMBER_SETTLEMENT },
        { text: settlementLinkHtml(), meta: true },
        { label: "Monthly Deposits",    detail: "July – September 2026 (₹2,000 × 7 members + Appanna EMI × 3 months)",       amount:  64335 },
        { label: "Interest Collected",  detail: "July – September 2026 · loan interest",                                     amount:  36625 },
        ...liveRows,
      ];
      bodyHtml = `
        <ul class="year-modal-list">
          ${points.map(p => p.meta
            ? `<li class="year-modal-meta">${p.text}</li>`
            : `<li class="year-modal-item"><div><span class="year-modal-label">${escapeHtml(p.label)}</span><span class="year-modal-detail">${escapeHtml(p.detail)}</span></div><strong class="year-modal-amount" style="color:${p.amount < 0 ? "#dc2626" : "#16a34a"};">${p.amount < 0 ? "−" + money(Math.abs(p.amount)) : money(p.amount)}</strong></li>`
          ).join("")}
        </ul>
        <div class="year-modal-total"><span>Running Balance (${latestMonth ? latestLbl : "Sep 2026"})</span><strong style="color:#2563eb;">${money(yr6RunningTotal)}</strong></div>`;
    } else {
      // Year 7+ active: show renewal fee, exits, and live payment rows
      const exitPayouts = activeYearExits.reduce((s, e) => s + Number(e.payout || 0), 0);
      const livePayments = state.monthlyPayments
        .filter((p) => p.status === "paid" && p.month >= activeYearStart)
        .sort((a, b) => a.month.localeCompare(b.month));
      // The first month's deposit includes the yearly renewal fee; show it as its own line
      // (display only: the month's total and the running balance are unchanged).
      const renewalPerMember = Number(state.settings.activeYearRenewalFeePerMember || 0);
      const liveByMonth = {};
      livePayments.forEach((p) => {
        const mem = memberById(p.memberId);
        if (!mem) return;
        const paid = Number(p.paidAmount || p.amount || 0);
        const { dep, interest } = splitOfPayment(p, mem, paid);
        if (!liveByMonth[p.month]) liveByMonth[p.month] = { deposit: 0, interest: 0, renewal: 0, renewalCount: 0 };
        const renewal = p.month === activeYearStart && renewalPerMember > 0 ? Math.min(renewalPerMember, dep) : 0;
        liveByMonth[p.month].deposit += dep - renewal;
        liveByMonth[p.month].interest += interest;
        liveByMonth[p.month].renewal += renewal;
        if (renewal > 0) liveByMonth[p.month].renewalCount += 1;
      });
      const liveRows = Object.entries(liveByMonth).flatMap(([month, data]) => {
        const [yr, mo] = month.split("-");
        const lbl = `${MNAMES[Number(mo) - 1]} ${yr}`;
        return [
          ...(data.renewal > 0 ? [{ label: "Renewal Fee", detail: `${lbl} (${money(renewalPerMember)} × ${data.renewalCount} member${data.renewalCount === 1 ? "" : "s"})`, amount: data.renewal }] : []),
          { label: "Monthly Deposits",   detail: `${lbl} – collected`, amount: data.deposit },
          ...(data.interest > 0 ? [{ label: "Interest Collected", detail: `${lbl} – loan interest`, amount: data.interest }] : []),
        ];
      });
      const liveTotal = livePayments.reduce((s, p) => s + Number(p.paidAmount || p.amount || 0), 0);
      // Renewal fee is now part of first-month payments — do not add separately
      const runningTotal = -exitPayouts + liveTotal;
      const latestPaidMonth = livePayments.map((p) => p.month).sort().pop();
      const startMo = new Date(activeYearStart + "-01");
      const startLabel = `${MNAMES[startMo.getMonth()]} ${startMo.getFullYear()}`;
      const endLabel = latestPaidMonth ? `${MNAMES[new Date(latestPaidMonth + "-01").getMonth()]} ${new Date(latestPaidMonth + "-01").getFullYear()}` : null;
      title = `${activeYearLabel} (${startLabel}${endLabel ? ` – ${endLabel}` : ` onwards`})`;
      const points = [
        // Renewal fee is included in each member's first-month payment row — shown via liveRows
        ...activeYearExits.map(e => ({ label: "Member Exited", detail: `${e.name} – amount paid out`, amount: -Number(e.payout || 0) })),
        ...liveRows,
      ];
      bodyHtml = `
        <ul class="year-modal-list">
          ${points.length === 0 ? `<li class="year-modal-meta">No transactions recorded yet.</li>` : points.map(p => p.meta
            ? `<li class="year-modal-meta">${p.text}</li>`
            : `<li class="year-modal-item"><div><span class="year-modal-label">${escapeHtml(p.label)}</span><span class="year-modal-detail">${escapeHtml(p.detail)}</span></div><strong class="year-modal-amount" style="color:${p.amount < 0 ? "#dc2626" : "#16a34a"};">${p.amount < 0 ? "−" + money(Math.abs(p.amount)) : money(p.amount)}</strong></li>`
          ).join("")}
        </ul>
        <div class="year-modal-total"><span>Running Balance (${endLabel})</span><strong style="color:#2563eb;">${money(runningTotal)}</strong></div>`;
    }
  } else {
    // Closed historical year — check initialState first (Years 1-5 with rich breakdown)
    const yearNum = parseInt(yearKey.replace("d", ""), 10);
    const initDep = initialState.deposits.find(dep => dep.id === yearKey);
    if (initDep) {
      title = initDep.label;
      bodyHtml = `
        ${initDep.intro ? `<p class="year-modal-intro">${escapeHtml(initDep.intro)}</p>` : ""}
        <ul class="year-modal-list">
          ${(initDep.breakdown || []).map(row => `
            <li class="year-modal-item">
              <div><span class="year-modal-label">${escapeHtml(row.description)}</span><span class="year-modal-detail">${escapeHtml(row.details)}</span></div>
              <strong class="year-modal-amount" style="color:${row.amount < 0 ? "#dc2626" : "#16a34a"};">${row.amount < 0 ? "−" + money(Math.abs(row.amount)) : money(row.amount)}</strong>
            </li>`).join("")}
        </ul>
        <div class="year-modal-total"><span>Closing Balance</span><strong style="color:#2563eb;">${money(initDep.balance)}</strong></div>`;
    } else {
      // Year 6+ closed — use deposit_summaries DB row
      const dbRow = state.deposits.find(d => d.year === yearNum);
      if (!dbRow) return;
      title = dbRow.label || `Year ${yearNum}`;
      const savedBreakdown = Array.isArray(dbRow.breakdown) ? dbRow.breakdown : [];
      if (savedBreakdown.length > 0) {
        const breakdownRows = [...savedBreakdown];
        // Inject meeting expenses if added after close and not already in breakdown
        if (Number(dbRow.expenditure) > 0 && !breakdownRows.some(r => r.description === "Meeting Expenses")) {
          breakdownRows.push({ description: "Meeting Expenses", details: "Annual meeting cost", amount: -Number(dbRow.expenditure) });
        }
        bodyHtml = `
          <ul class="year-modal-list">
            ${breakdownRows.map(row => `
              <li class="year-modal-item">
                <div><span class="year-modal-label">${escapeHtml(row.description)}</span><span class="year-modal-detail">${escapeHtml(row.details)}</span></div>
                <strong class="year-modal-amount" style="color:${row.amount < 0 ? "#dc2626" : "#16a34a"};">${row.amount < 0 ? "−" + money(Math.abs(row.amount)) : money(row.amount)}</strong>
              </li>`).join("")}
          </ul>
          <div class="year-modal-total"><span>Closing Balance</span><strong style="color:#2563eb;">${money(dbRow.balance)}</strong></div>${Number(dbRow.year) === 2026 ? `<p style="margin:8px 0 0;text-align:center;">${settlementLinkHtml()}</p>` : ""}`;
      } else {
        bodyHtml = `
          <ul class="year-modal-list">
            <li class="year-modal-item"><div><span class="year-modal-label">Total Deposits Collected</span><span class="year-modal-detail">Principal collected</span></div><strong class="year-modal-amount" style="color:#16a34a;">${money(dbRow.principal)}</strong></li>
            <li class="year-modal-item"><div><span class="year-modal-label">Interest Earned</span><span class="year-modal-detail">From loan interest</span></div><strong class="year-modal-amount" style="color:#16a34a;">${money(dbRow.interest)}</strong></li>
            ${Number(dbRow.exit_payouts) > 0 ? `<li class="year-modal-item"><div><span class="year-modal-label">Member Exit Payouts</span><span class="year-modal-detail">Paid to exiting members</span></div><strong class="year-modal-amount" style="color:#dc2626;">−${money(dbRow.exit_payouts)}</strong></li>` : ""}
            ${Number(dbRow.expenditure) > 0 ? `<li class="year-modal-item"><div><span class="year-modal-label">Meeting Expenses</span><span class="year-modal-detail">Annual meeting cost</span></div><strong class="year-modal-amount" style="color:#dc2626;">−${money(dbRow.expenditure)}</strong></li>` : ""}
          </ul>
          <div class="year-modal-total"><span>Closing Balance</span><strong style="color:#2563eb;">${money(dbRow.balance)}</strong></div>${Number(dbRow.year) === 2026 ? `<p style="margin:8px 0 0;text-align:center;">${settlementLinkHtml()}</p>` : ""}`;
      }
    }
  }

  const html = `
    <div id="deposit-year-modal" class="rules-modal-overlay" data-action="close-deposit-year">
      <div class="rules-modal-sheet">
        <div class="rules-modal-header">
          <div><h3>🐷 ${escapeHtml(title)}</h3><p>Sri Mukkanneshwara Associate</p></div>
          <button class="rules-modal-close" data-action="close-deposit-year">✕</button>
        </div>
        <div class="rules-modal-body">${bodyHtml}</div>
      </div>
    </div>`;
  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    const sheet = document.querySelector("#deposit-year-modal .rules-modal-sheet");
    if (sheet) sheet.style.transform = "translateY(0)";
  });
}

function fmtMonthYear(dateStr) {
  if (!dateStr) return "-";
  const d = new Date(dateStr);
  if (isNaN(d)) return dateStr;
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" }).replace(" ", "-");
}

function renderLoans() {
  const MONTH_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const _now = new Date();
  const activeYearNum = state.settings.activeYearNumber || 6;
  const ORDINALS_L = ["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"];
  const activeYearLabel = state.settings.activeYearLabel || `${ORDINALS_L[activeYearNum - 1]} Year`;
  const activeYearStart = activeYearCutoffMonth();
  const _asd = new Date(activeYearStart + "-01");
  const activeStartLabel = `${MONTH_SHORT[_asd.getMonth()]} ${_asd.getFullYear()}`;

  // Build closed year tiles from loan_history grouped by year label
  const _histByYear = {};
  state.loanHistory.forEach(h => {
    if (!_histByYear[h.year]) _histByYear[h.year] = [];
    _histByYear[h.year].push(h);
  });
  const closedLoanTiles = Object.entries(_histByYear)
    .filter(([yLabel]) => yLabel !== activeYearLabel && (parseInt(yLabel.replace(/\D/g,""),10)||0) !== activeYearNum)
    .sort((a, b) => (parseInt(a[0].replace(/\D/g,""),10)||0) - (parseInt(b[0].replace(/\D/g,""),10)||0))
    .map(([yLabel, loans]) => ({
      key: `lh_${yLabel.replace(/\s+/g,"_")}`,
      label: yLabel,
      sub: `Closed · ${loans.filter(l => l.status === "Carried Forward").length} carried forward`,
      count: loans.length,
      active: false,
    }));

  const activeCount = currentLoanBookRows().length;
  const loanYears = [
    { key: "l2021", label: "First Year",  sub: "2021 – 2022", tag: "Summary only", allClear: true },
    { key: "l2022", label: "Second Year", sub: "2022 – 2023", tag: "Summary only", allClear: true },
    { key: "l2023", label: "Third Year",  sub: "2023 – 2024", count: 8,  allClear: true },
    { key: "l2024", label: "Fourth Year", sub: "2024 – 2025", count: 13, allClear: true },
    ...closedLoanTiles,
    {
      key: "active",
      label: activeYearLabel,
      sub: `${activeStartLabel} – ${MONTH_SHORT[_now.getMonth()]} ${_now.getFullYear()}`,
      count: activeCount,
      active: true,
    },
  ];
  return `
    <section class="page-title"><p>${t("loans")}</p><h2>Loan records</h2></section>
    <section class="grid">
      <details class="card collapsible">
        <summary class="card-header"><div><h3>${t("loanRequest")}</h3><p>Submit request for admin approval</p></div><span class="collapse-icon">⌄</span></summary>
        <div class="card-body">
          <form class="form" data-form="loan-request">
            <label class="field"><span>${t("amount")}</span><input name="amount" type="number" min="1" required id="lr-amount" oninput="updateEmiPreview()" /></label>
            ${state.settings.emiEnabled ? `
              <div class="field">
                <span>Loan Type</span>
                <div style="display:flex;gap:20px;margin-top:6px;">
                  <label style="display:flex;align-items:center;gap:6px;font-size:14px;">
                    <input type="radio" name="loan_type" value="full" checked onchange="document.getElementById('lr-tenure-row').style.display='none';document.getElementById('lr-emi-preview').innerHTML=''" />
                    Full Repayment <small style="color:var(--muted);">(1.25%/mo)</small>
                  </label>
                  <label style="display:flex;align-items:center;gap:6px;font-size:14px;">
                    <input type="radio" name="loan_type" value="emi" onchange="document.getElementById('lr-tenure-row').style.display='block';updateEmiPreview()" />
                    EMI <small style="color:var(--muted);">(1.25%/mo)</small>
                  </label>
                </div>
              </div>
              <div class="field" id="lr-tenure-row" style="display:none;">
                <span>Tenure (months)</span>
                <input name="tenure_months" type="number" min="1" max="24" placeholder="e.g. 12" id="lr-tenure" oninput="updateEmiPreview()" />
                <small id="lr-tenure-hint" style="color:var(--muted);font-size:11px;">Up to 12 months (₹0–1L) · 18 months (₹1–2L) · 24 months (₹2–3L)</small>
              </div>
              <div id="lr-emi-preview" style="font-size:13px;color:#2563eb;padding:4px 0 0;min-height:20px;"></div>
            ` : ""}
            <label class="field"><span>${t("reason")}</span><textarea name="reason" required></textarea></label>
            <button class="primary" type="submit">${t("submit")}</button>
            <div id="lr-limit-error" style="display:none;margin-top:8px;padding:10px 12px;background:#fef2f2;border:1px solid #fecaca;border-radius:8px;font-size:13px;color:#dc2626;line-height:1.5;"></div>
          </form>
        </div>
      </details>
      ${loanYears.map(y => `
        <div class="dash-tile dash-tile-clickable" data-action="show-loan-year" data-year="${y.key}">
          <div class="dash-tile-body">
            <span class="tile-icon">💳</span>
            <div>
              <strong>${y.label}</strong>
              <p>${y.sub}${y.active ? ' · <span class="badge warn" style="font-size:10px;">Active</span>' : ""}${y.tag ? ` · <small style="color:#9ca3af;">${y.tag}</small>` : ""}</p>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px;">
            ${y.allClear ? `<span class="badge good" style="font-size:10px;">All Cleared</span>` : `<span class="badge info" style="font-size:10px;">${y.count} loan${y.count !== 1 ? "s" : ""}</span>`}
            <span class="tile-chevron">›</span>
          </div>
        </div>`).join("")}
    </section>`;
}

function showLoanYearModal(yearKey) {
  const existing = document.getElementById("loan-year-modal");
  if (existing) existing.remove();

  const HISTORICAL = {
    l2021: {
      label: "First Year (2021-22)", note: "Summary data — individual records not available",
      loans: [
        { member: "Example Member", amount: 30000, interest: 450, renewal: "Jul-2021", status: "clear", totalPaid: 8700 },
      ]
    },
    l2022: {
      label: "Second Year (2022-23)", note: "Summary data — individual records not available",
      loans: [
        { member: "Example Member", amount: 50000, interest: 750, renewal: "Nov-2022", status: "clear", totalPaid: 33600 },
      ]
    },
    l2023: {
      label: "Third Year (2023-24)",
      loans: [
        { member: "Santosh",    amount: 30000,  interest: 450,  renewal: "May-2024", status: "clear", totalPaid: 450 },
        { member: "Pratap",     amount: 140000, interest: 2100, renewal: "Jun-2025", status: "clear", totalPaid: 14700 },
        { member: "Manjunath",  amount: 100000, interest: 1500, renewal: "Dec-2024", status: "clear", totalPaid: 10500 },
        { member: "Pratap",     amount: 50000,  interest: 750,  renewal: "Dec-2024", status: "clear", totalPaid: 5250 },
        { member: "Pradeep",    amount: 100000, interest: 1500, renewal: "Mar-2025", status: "clear", totalPaid: 10500 },
        { member: "Santosh",    amount: 100000, interest: 1500, renewal: "Apr-2025", status: "clear", totalPaid: 10500 },
        { member: "Pratap",     amount: 60000,  interest: 900,  renewal: "May-2025", status: "clear", totalPaid: 5400 },
        { member: "Pradeep",    amount: 100000, interest: 1500, renewal: "Nov-2025", status: "clear", totalPaid: 0 },
      ]
    },
    l2024: {
      label: "Fourth Year (2024-25)",
      loans: [
        { member: "Manjunath",      amount: 100000, interest: 1500, renewal: "Dec-2024", status: "clear", totalPaid: 1500 },
        { member: "Santosh",        amount: 100000, interest: 1500, renewal: "Apr-2025", status: "clear", totalPaid: 6000 },
        { member: "Pratap",         amount: 140000, interest: 2100, renewal: "Jun-2026", status: "clear", totalPaid: 21000 },
        { member: "Pratap",         amount: 50000,  interest: 750,  renewal: "Dec-2025", status: "clear", totalPaid: 7500 },
        { member: "Pradeep",        amount: 100000, interest: 1500, renewal: "Mar-2026", status: "clear", totalPaid: 15000 },
        { member: "Pratap",         amount: 60000,  interest: 900,  renewal: "May-2026", status: "clear", totalPaid: 9000 },
        { member: "Pradeep",        amount: 100000, interest: 1500, renewal: "Nov-2025", status: "clear", totalPaid: 16500 },
        { member: "Sarpabhushana",  amount: 30000,  interest: 450,  renewal: "Dec-2025", status: "clear", totalPaid: 4500 },
        { member: "Santosh",        amount: 40000,  interest: 600,  renewal: "Jul-2025", status: "clear", totalPaid: 4200 },
        { member: "Praveen",        amount: 70000,  interest: 1050, renewal: "May-2026", status: "clear", totalPaid: 3150 },
        { member: "Manjunath",      amount: 100000, interest: 1500, renewal: "Jul-2025", status: "clear", totalPaid: 4500 },
        { member: "Manjunath",      amount: 100000, interest: 1500, renewal: "Jun-2026", status: "clear", totalPaid: 6000 },
        { member: "Praveen",        amount: 100000, interest: 1500, renewal: "Oct-2025", status: "clear", totalPaid: 4500 },
      ]
    }
  };

  let title = "", bodyHtml = "";

  if (yearKey === "active") {
    const _activeNum = state.settings.activeYearNumber || 6;
    const _activeLabel = state.settings.activeYearLabel || `Year ${_activeNum}`;
    title = `${_activeLabel} · Current`;
    const loans = currentLoanBookRows();
    const user = currentUser();
    const _activeNumT = Number(state.settings.activeYearNumber) || 6;
    const _yrStart2 = _activeNumT === 6 ? "2025-11-01" : (activeYearCutoffMonth() + "-01");

    // Total year interest
    let _totalYrInt = 0;
    if (_activeNumT === 6) {
      const _yr6LiveInt = state.monthlyPayments
        .filter(p => p.status === "paid" && p.month >= "2026-08")
        .reduce((s, p) => {
          const _mem = memberById(p.memberId);
          if (!_mem) return s;
          const { interest } = splitOfPayment(p, _mem, Number(p.paidAmount || p.amount || 0));
          return s + interest;
        }, 0);
      _totalYrInt = 76796 + _yr6LiveInt; // 87967 - 11171 (additional interest excluded)
    } else {
      const _yrPayStart = activeYearCutoffMonth();
      _totalYrInt = state.monthlyPayments
        .filter(p => p.status === "paid" && p.month >= _yrPayStart)
        .reduce((s, p) => {
          const _mem = memberById(p.memberId);
          if (!_mem) return s;
          const { interest } = splitOfPayment(p, _mem, Number(p.paidAmount || p.amount || 0));
          return s + interest;
        }, 0);
    }

    const totalPrincipal = loans.reduce((s, l) => s + Number(l.amount || 0), 0);
    const activeCount = loans.filter(l => l.status === "active").length;
    const dueCount = loans.filter(l => isLoanDueThisMonth(l)).length;

    // Register filter helpers globally (inline oninput/onclick call these)
    window.bfcLoanFilter = "all";
    window.bfcFilterLoanTable = function() {
      const term = (document.getElementById("lm-search")?.value || "").toLowerCase().trim();
      const filter = window.bfcLoanFilter;
      document.querySelectorAll("#loan-year-modal .lm-row").forEach(row => {
        const matchSearch = !term || (row.dataset.member || "").includes(term);
        const matchFilter = filter === "all" || (filter === "due" && row.dataset.status === "due");
        if (matchSearch && matchFilter) {
          row.style.removeProperty("display");
        } else {
          row.style.setProperty("display", "none", "important");
        }
      });
    };
    window.bfcSetLoanChip = function(chip, filter) {
      document.querySelectorAll("#loan-year-modal .lm-chip").forEach(c => c.classList.remove("lm-chip-active"));
      chip.classList.add("lm-chip-active");
      window.bfcLoanFilter = filter;
      window.bfcFilterLoanTable();
    };

    // Cards and compact list are both rendered; the viewer's choice is remembered on their device.
    let _loanView = "cards";
    try { _loanView = localStorage.getItem("bfc_loan_view") === "list" ? "list" : "cards"; } catch (_) {}
    window.bfcSetLoanView = function(mode) {
      const cards = document.getElementById("lm-cards");
      const list = document.getElementById("lm-list");
      if (cards) cards.style.display = mode === "cards" ? "" : "none";
      if (list) list.style.display = mode === "list" ? "" : "none";
      document.querySelectorAll("#loan-year-modal .lm-view-btn").forEach(b => b.classList.toggle("active", b.dataset.view === mode));
      try { localStorage.setItem("bfc_loan_view", mode); } catch (_) {}
    };
    const loanListRows = [];

    const loanCards = loans.map(loan => {
      const dueThisMonth = loan.status === "active" && isLoanDueThisMonth(loan);
      const myLoan = loanBelongsToMember(loan, user);
      const extInfo = dueThisMonth ? loanExtensionStatus(loan.id) : null;
      const rowStatus = dueThisMonth ? "due" : loan.status;
      const memberName = loanMemberName(loan);
      const isEmiType = loan.loanType === "emi" || loan.notes === "emi_entry";
      // EMI loans show their EMI (a deposit), not interest. Display only.
      const intPerMo = loan.status !== "active" ? 0
        : (isEmiType ? (Number(loan.emiAmount) || loanMonthlyInterest(loan)) : loanMonthlyInterest(loan));
      const outstanding = loanOutstanding(loan);

      const statusBadgeHtml = dueThisMonth
        ? `<span class="badge warn">Due this month</span>`
        : statusBadge(isEmiType ? "EMI" : loan.status);

      let actionHtml = "";
      if (isAdmin()) {
        const isFullLoan = !isEmiType;
        const partialBtn = loan.status === "active" && isFullLoan && state.settings.partialRepaymentEnabled
          ? `<button class="secondary lc-btn" data-action="record-partial-payment" data-loan-id="${loan.id}" type="button">Partial</button>`
          : "";
        actionHtml = `<div class="lc-actions">
          <button class="secondary lc-btn" data-action="view-loan-detail" data-loan-id="${loan.id}" type="button">Details</button>
          ${loan.status === "active" ? `<button class="primary lc-btn" data-action="clear-current-loan" data-id="${loan.id}" type="button">Clear</button>` : ""}
          ${partialBtn}
          <button class="danger lc-btn" data-action="delete-current-loan" data-id="${loan.id}" type="button">Delete</button>
        </div>`;
      } else if (dueThisMonth && myLoan) {
        if (!extInfo || extInfo.status === "rejected") {
          actionHtml = `<div class="lc-actions"><button class="secondary lc-btn" data-action="request-extension" data-loan-id="${loan.id}" type="button">Request Extension</button></div>`;
        } else if (extInfo.status === "pending") {
          actionHtml = `<div class="lc-actions"><span style="font-size:12px;color:#b45309;">⏳ Extension awaiting approval</span></div>`;
        } else if (extInfo.status === "approved") {
          actionHtml = `<div class="lc-actions"><span style="font-size:12px;color:#16a34a;">✓ Extension approved</span></div>`;
        }
      }

      const cardBorder = dueThisMonth ? "border-left:3px solid #f59e0b;" : loan.status === "clear" ? "border-left:3px solid #16a34a;" : "border-left:3px solid #2563eb;";

      // Compact list row: admin can open any loan; a member only their own.
      const canOpen = isAdmin() || myLoan;
      const dotColor = dueThisMonth ? "#f59e0b" : loan.status === "clear" ? "#16a34a" : "#2563eb";
      const subParts = [
        `Due ${fmtMonthYearShort(loanRenewalDate(loan))}`,
        intPerMo > 0 ? `${money(intPerMo)}/mo${isEmiType ? " EMI" : ""}` : "",
        isEmiType ? "EMI" : "",
        dueThisMonth ? "Due this month" : (loan.status === "clear" ? "Cleared" : ""),
      ].filter(Boolean);
      loanListRows.push(`<div class="ll-row lm-row" data-member="${escapeHtml(memberName.toLowerCase())}" data-status="${rowStatus}">
        <div class="ll-line${canOpen ? " ll-tap" : ""}" ${canOpen ? `data-action="view-loan-detail" data-loan-id="${loan.id}" role="button" tabindex="0"` : ""}>
          <span class="ll-dot" style="background:${dotColor};"></span>
          <div class="ll-main">
            <span class="ll-name">${escapeHtml(memberName)}</span>
            <span class="ll-sub">${subParts.join(" · ")}</span>
          </div>
          <span class="ll-amt">${money(loan.amount)}</span>
          ${canOpen ? `<span class="ll-chev">›</span>` : ""}
        </div>
        ${!isAdmin() && actionHtml ? actionHtml : ""}
      </div>`);

      return `<div class="lc-card lm-row" data-member="${escapeHtml(memberName.toLowerCase())}" data-status="${rowStatus}" style="${cardBorder}">
        <div class="lc-top">
          <div class="lc-name-block">
            <span class="lc-name">${escapeHtml(memberName)}</span>
            ${statusBadgeHtml}
          </div>
          <div class="lc-amount-block">
            <span class="lc-amount">${money(loan.amount)}</span>
            ${intPerMo > 0 ? `<span class="lc-int">${money(intPerMo)}/mo ${isEmiType ? "EMI" : "interest"}</span>` : ""}
          </div>
        </div>
        <div class="lc-meta">
          <span>📅 From <strong>${fmtMonthYearShort(loan.from)}</strong></span>
          <span>⏳ Due <strong>${fmtMonthYearShort(loanRenewalDate(loan))}</strong></span>
          ${outstanding > 0 && loan.status === "active" ? `<span>💰 Outstanding <strong style="color:#dc2626;">${money(outstanding)}</strong></span>` : ""}
          ${isEmiType && loan.emisPaid > 0 ? `<span>✓ ${loan.emisPaid}/${loan.tenureMonths} EMIs paid</span>` : ""}
        </div>
        ${actionHtml}
      </div>`;
    }).join("") || `<div style="text-align:center;color:var(--muted);padding:30px;font-size:13px;">No active loans.</div>`;

    bodyHtml = `
      <div class="lm-stats">
        <div class="lm-stat">
          <div class="lbl">Loans</div>
          <div class="val">${loans.length}</div>
          <div class="sub">${activeCount} active</div>
        </div>
        <div class="lm-stat">
          <div class="lbl">Principal</div>
          <div class="val" style="font-size:13px;">${money(totalPrincipal)}</div>
          <div class="sub">Outstanding</div>
        </div>
        <div class="lm-stat">
          <div class="lbl">Yr Interest</div>
          <div class="val" style="font-size:13px;color:#059669;">${money(_totalYrInt)}</div>
          <div class="sub">Earned</div>
        </div>
      </div>
      <div class="lm-filter">
        <div class="lm-search-wrap">
          <span class="lm-search-icon">🔍</span>
          <input id="lm-search" class="lm-search" placeholder="Search member…" oninput="bfcFilterLoanTable()" />
        </div>
        <button class="lm-chip lm-chip-active" onclick="bfcSetLoanChip(this,'all')">All</button>
        ${dueCount > 0 ? `<button class="lm-chip" onclick="bfcSetLoanChip(this,'due')">Due (${dueCount})</button>` : ""}
      </div>
      <div class="lm-viewbar">
        <div class="lm-view" role="group" aria-label="Loan view">
          <button type="button" class="lm-view-btn${_loanView === "cards" ? " active" : ""}" data-view="cards" onclick="bfcSetLoanView('cards')">▦ Cards</button>
          <button type="button" class="lm-view-btn${_loanView === "list" ? " active" : ""}" data-view="list" onclick="bfcSetLoanView('list')">☰ List</button>
        </div>
      </div>
      <div id="lm-cards" class="lc-list" style="${_loanView === "list" ? "display:none;" : ""}">${loanCards}</div>
      <div id="lm-list" class="ll-list" style="${_loanView === "list" ? "" : "display:none;"}">${loanListRows.join("") || `<div style="text-align:center;color:var(--muted);padding:30px;font-size:13px;">No active loans.</div>`}</div>
      <div class="lm-table-card" style="margin-top:10px;">
        <div class="loan-grid-footer">
          <span style="font-weight:600;color:var(--ink);">Yr ${_activeNumT} Total Interest</span>
          <span style="font-weight:700;color:#059669;">${money(_totalYrInt)}</span>
        </div>
      </div>`;
  } else if (yearKey.startsWith("lh_")) {
    const yearLabel = yearKey.slice(3).replace(/_/g, " ");
    const loans = state.loanHistory.filter(h => h.year === yearLabel);
    if (!loans.length) return;
    title = `${yearLabel} (Closed)`;
    const rows = loans.map(l => {
      const isEmi = l.notes === "emi_entry" || l.status.toLowerCase().includes("emi");
      const detail = isEmi
        ? `EMI loan · Carried forward`
        : `Interest ${money(l.interest || 0)}/mo · Yr Paid ${money(l.totalPaid)}`;
      return `
      <li class="year-modal-item">
        <div>
          <span class="year-modal-label">${escapeHtml(l.memberName)}</span>
          <span class="year-modal-detail">${detail}</span>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:3px;">
          <strong class="year-modal-amount" style="color:#2563eb;">${money(l.amount)}</strong>
          <span class="badge ${isEmi ? "warn" : (l.status === "carried_forward" ? "info" : "good")}" style="font-size:10px;">${escapeHtml(l.status)}</span>
        </div>
      </li>`;
    }).join("");
    const totalPrincipal = loans.reduce((s, l) => s + l.amount, 0);
    // Pull interest total from deposit_summaries (same figure shown in deposits section)
    const depRow = state.deposits.find(d => d.label === yearLabel);
    const totalInterestPaid = depRow ? Number(depRow.interest || 0) : 0;
    bodyHtml = `
      <ul class="year-modal-list">${rows}</ul>
      <div class="year-modal-total" style="margin-top:10px;">
        <div style="display:flex;flex-direction:column;gap:2px;">
          <span>Total Outstanding</span>
          <small style="font-weight:400;color:#6b7280;">Interest collected: ${money(totalInterestPaid)}</small>
        </div>
        <strong>${money(totalPrincipal)}</strong>
      </div>`;
  } else {
    const data = HISTORICAL[yearKey];
    if (!data) return;
    title = data.label;
    const totalAmount = data.loans.reduce((s, l) => s + l.amount, 0);
    const totalPaid = data.loans.reduce((s, l) => s + l.totalPaid, 0);
    const rows = data.loans.map(l => `
      <li class="year-modal-item">
        <div>
          <span class="year-modal-label">${escapeHtml(l.member)}</span>
          <span class="year-modal-detail">Renewal ${escapeHtml(l.renewal)} · Interest ${money(l.interest)}/mo · Paid ${money(l.totalPaid)}</span>
        </div>
        <div style="display:flex;flex-direction:column;align-items:flex-end;gap:3px;">
          <strong class="year-modal-amount" style="color:#2563eb;">${money(l.amount)}</strong>
          <span class="badge good" style="font-size:10px;">Cleared</span>
        </div>
      </li>`).join("");
    bodyHtml = `
      ${data.note ? `<p class="year-modal-intro" style="color:#f59e0b;">${escapeHtml(data.note)}</p>` : ""}
      <ul class="year-modal-list">${rows}</ul>
      <div class="year-modal-total" style="margin-top:10px;">
        <div style="display:flex;flex-direction:column;gap:2px;">
          <span>Total Loan Amount</span>
          <small style="font-weight:400;color:#6b7280;">Interest paid: ${money(totalPaid)}</small>
        </div>
        <strong>${money(totalAmount)}</strong>
      </div>`;
  }

  const html = `
    <div id="loan-year-modal" class="rules-modal-overlay" data-action="close-loan-year" data-year-key="${escapeHtml(yearKey)}">
      <div class="rules-modal-sheet">
        <div class="rules-modal-header">
          <div><h3>💳 ${escapeHtml(title)}</h3><p>Sri Mukkanneshwara Associate</p></div>
          <button class="rules-modal-close" data-action="close-loan-year">✕</button>
        </div>
        <div class="rules-modal-body">${bodyHtml}</div>
      </div>
    </div>`;
  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";
  requestAnimationFrame(() => {
    const sheet = document.querySelector("#loan-year-modal .rules-modal-sheet");
    if (sheet) sheet.style.transform = "translateY(0)";
  });
}

// Members page: a compact card per member. Tap a card to see phone, nominee (admin) and actions.
// Online members come first, then by role (President, Vice President, Member, Demo), then name.
let memberFilter = "all";
function renderMembers() {
  const me = currentProfileId();
  const admin = isAdmin();
  const roleRank = (m) => (m.isDemo ? 3 : m.role === "president" ? 0 : m.role === "vice_president" ? 1 : 2);
  const guest = isDemoUser();   // guests see names only (the overview list never includes phone numbers)
  const pool = guest ? (state.allMembers || []).filter((m) => m.status === "active" || m.status === "demo") : state.members;
  const rows = [...pool].sort((a, b) =>
    (isMemberOnline(b.id) - isMemberOnline(a.id)) || (roleRank(a) - roleRank(b)) || String(a.name).localeCompare(String(b.name)));
  const onlineCount = rows.filter((m) => isMemberOnline(m.id)).length;
  const demoCount = rows.filter((m) => m.isDemo).length;
  const noNominee = admin ? rows.filter((m) => !m.isDemo && m.status === "active" && !m.nomineeName).length : 0;
  if (memberFilter === "demo" && !demoCount) memberFilter = "all";
  const chip = (key, label, count) =>
    `<button type="button" class="mbr-chip${memberFilter === key ? " on" : ""}" data-member-filter="${key}">${label}<span>${count}</span></button>`;
  const roleTag = (m) => m.isDemo
    ? `<span class="mbr-role demo">Demo</span>`
    : m.role === "president" ? `<span class="mbr-role lead">President</span>`
    : m.role === "vice_president" ? `<span class="mbr-role lead">Vice President</span>`
    : m.status !== "active" ? statusBadge(m.status)
    : "";

  const card = (m) => {
    const online = isMemberOnline(m.id);
    if (guest) {
      return `
      <div class="mbr mbr-plain" data-mbr-online="${online ? 1 : 0}" data-mbr-demo="${m.isDemo ? 1 : 0}">
        <div class="mbr-summary">
          <span class="presence-wrap${online ? " is-online" : ""}" data-presence-for="${m.id}">
            ${memberAvatarHtml(m, "md")}
            <span class="presence-dot" aria-hidden="true"></span>
          </span>
          <span class="mbr-main">
            <span class="mbr-name">${escapeHtml(m.name)}${m.id === me ? ` <span class="mbr-you">You</span>` : ""}</span>
            ${liveBackendReady ? `<span class="presence-text${online ? " is-online" : ""}" data-presence-for="${m.id}">${online ? "Online now" : lastSeenLabel(m.lastSeenAt)}</span>` : ""}
          </span>
          ${roleTag(m)}
        </div>
      </div>`;
    }
    const isMe = m.id === me;
    const showPhone = !isDemoUser() && m.phone;
    // Members call active members; the admin (President) can also call demo users.
    const canAppCall = liveBackendReady && !isDemoUser() && !isMe && typeof vcSupported === "function" && vcSupported()
      && (m.isDemo ? admin : m.status === "active");
    const nominee = admin && !m.isDemo ? (m.nomineeName
      ? `<div class="mbr-line"><span class="mbr-k">Nominee</span><span class="mbr-v">${escapeHtml(m.nomineeName)}${m.nomineeRelationship ? ` · ${escapeHtml(m.nomineeRelationship)}` : ""}${m.nomineePhone ? ` · ${escapeHtml(m.nomineePhone)}` : ""}</span></div>`
      : `<div class="mbr-line warn"><span class="mbr-k">Nominee</span><span class="mbr-v">Not added yet</span></div>`) : "";
    const actions = [
      canAppCall ? `<button type="button" class="mbr-act" data-action="voice-call" data-id="${m.id}">🎙️ App call</button>` : "",
      canAppCall ? `<button type="button" class="mbr-act" data-action="voice-call" data-video="1" data-id="${m.id}">🎥 Video call</button>` : "",
      showPhone && !isMe ? `<a class="mbr-act" href="tel:+91${escapeHtml(m.phone)}">📱 Phone call</a>` : "",
      isMe && liveBackendReady && !isDemoUser() ? `<label class="mbr-act" for="member-avatar-input">📷 Change photo</label><input type="file" id="member-avatar-input" accept="image/*" data-action="upload-avatar" hidden />` : "",
      admin ? `<button type="button" class="mbr-act" data-action="change-phone" data-id="${m.id}" data-name="${escapeHtml(m.name)}" data-phone="${escapeHtml(m.phone)}">✏️ Change phone</button>` : "",
      admin && m.isDemo ? `<button type="button" class="mbr-act" data-action="resend-demo-sms" data-id="${m.id}">🔑 Resend SMS</button>` : "",
      admin && !isMe ? `<button type="button" class="mbr-act danger" data-action="revoke-member" data-id="${m.id}">Revoke access</button>` : "",
    ].filter(Boolean).join("");
    return `
      <details class="mbr" data-mbr-online="${online ? 1 : 0}" data-mbr-demo="${m.isDemo ? 1 : 0}">
        <summary>
          <span class="presence-wrap${online ? " is-online" : ""}" data-presence-for="${m.id}">
            ${memberAvatarHtml(m, "md")}
            <span class="presence-dot" aria-hidden="true"></span>
          </span>
          <span class="mbr-main">
            <span class="mbr-name">${escapeHtml(m.name)}${isMe ? ` <span class="mbr-you">You</span>` : ""}${m.demoLabel ? ` <span class="mbr-alias">${escapeHtml(m.demoLabel)}</span>` : ""}</span>
            ${liveBackendReady ? `<span class="presence-text${online ? " is-online" : ""}" data-presence-for="${m.id}">${online ? "Online now" : lastSeenLabel(m.lastSeenAt)}</span>` : ""}
          </span>
          ${roleTag(m)}
          <span class="mbr-chev" aria-hidden="true">›</span>
        </summary>
        <div class="mbr-body">
          ${showPhone ? `<div class="mbr-line"><span class="mbr-k">Phone</span><span class="mbr-v">${escapeHtml(m.phone)}</span></div>` : ""}
          ${m.isDemo ? `<div class="mbr-line"><span class="mbr-k">Access</span><span class="mbr-v">View only + games${m.demoLabel ? ` · members see "${escapeHtml(m.demoLabel)}"` : ""}</span></div>` : ""}
          ${nominee}
          ${actions ? `<div class="mbr-actions">${actions}</div>` : ""}
        </div>
      </details>`;
  };

  return `
    <section class="page-title mbr-head">
      <div>
        <p>${t("members")}</p>
        <h2>Members</h2>
        ${liveBackendReady ? `<p class="online-summary"><span class="presence-dot-inline"></span><span id="online-summary">${onlineSummaryText()}</span></p>` : ""}
      </div>
      ${admin && liveBackendReady ? `<button class="mbr-add" data-action="open-add-demo-user" type="button">＋ Demo user</button>` : ""}
    </section>
    ${admin && noNominee ? `<p class="mbr-note">⚠️ ${noNominee} member${noNominee > 1 ? "s have" : " has"} no nominee yet. Tap a member to see details.</p>` : ""}
    <div class="mbr-chips" role="tablist">
      ${chip("all", "All", rows.length)}
      ${liveBackendReady ? chip("online", "Online", onlineCount) : ""}
      ${admin && demoCount ? chip("demo", "Demo", demoCount) : ""}
    </div>
    <section class="mbr-list" data-member-list data-filter="${memberFilter}">
      ${rows.map(card).join("")}
      <p class="mbr-empty">Nobody is online right now.</p>
    </section>
  `;
}

function renderDashboard() {
  const now = new Date();
  const activeYearNum = state.settings.activeYearNumber || 6;
  const activeYearDbYear = 2020 + activeYearNum;
  const activeYearStart = activeYearCutoffMonth();

  // Closed years: net deposits = principal - exit_payouts - expenditure; interest unchanged
  const closedYearsForChart = (state.deposits.length ? state.deposits : initialState.deposits)
    .filter(d => d.year < activeYearDbYear)
    .sort((a, b) => a.year - b.year)
    .map((d, i) => ({
      label: `Yr${i + 1}`,
      // balance − interest = deposits − exits − expenses (+ any member settlement saved in the balance)
      deposits: Math.max(0, Number(d.balance) > 0
        ? Number(d.balance) - (d.interest || 0)
        : (d.principal || 0) - (d.exit_payouts || 0) - (d.expenditure || 0)),
      interest: d.interest || 0,
    }));

  const currentExpenditure = Number(state.deposits.find(d => d.year === activeYearDbYear)?.expenditure || 0);

  let activeChartDeposits, activeChartInterest;
  if (activeYearNum === 6) {
    // Year 6 totals through July 2026 are user-verified from manual records.
    // These are net of member exit (196367 − 121834) and cover Nov 2025 – Jul 2026.
    const yr6HistDeposits = 74533;
    const yr6HistInterest = 87967;
    // Live loop: only add August 2026 onwards (Jul and earlier are in the hist base).
    // paymentSplit handles legacy-EMI (Appanna) correctly: full payment → deposit, 0 interest.
    let yr6LiveDeposits = 0, yr6LiveInterest = 0;
    state.monthlyPayments
      .filter((p) => p.status === "paid" && p.month >= "2026-08")
      .forEach((p) => {
        const mem = memberById(p.memberId);
        if (!mem) return;
        const paid = Number(p.paidAmount || p.amount || 0);
        const { dep, interest } = splitOfPayment(p, mem, paid);
        yr6LiveDeposits += dep;
        yr6LiveInterest += interest;
      });
    activeChartDeposits = Math.max(0, yr6HistDeposits + yr6LiveDeposits + YEAR6_MEMBER_SETTLEMENT - currentExpenditure);
    activeChartInterest = yr6HistInterest + yr6LiveInterest;
  } else {
    let activeLiveDeposits = 0, activeLiveInterest = 0;
    state.monthlyPayments
      .filter((p) => p.status === "paid" && p.month >= activeYearStart)
      .forEach((p) => {
        const mem = memberById(p.memberId);
        if (!mem) return;
        const paid = Number(p.paidAmount || p.amount || 0);
        const { dep, interest } = splitOfPayment(p, mem, paid);
        activeLiveDeposits += dep;
        activeLiveInterest += interest;
      });
    activeChartDeposits = Math.max(0, activeLiveDeposits - currentExpenditure);
    activeChartInterest = activeLiveInterest;
  }

  const chartData = [
    ...closedYearsForChart,
    { label: `Yr${activeYearNum}`, deposits: activeChartDeposits, interest: activeChartInterest, live: true },
  ];
  const maxVal = Math.max(...chartData.flatMap(d => [d.deposits, d.interest]), 1);

  function compactMoney(v) {
    const n = Number(v || 0);
    if (n >= 100000) return `₹${(n / 100000).toFixed(2)}L`;
    if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K`;
    return `₹${n}`;
  }

  const thisMonth = currentMonth();
  const paidThisMonth = state.monthlyPayments.filter(p => p.month === thisMonth && p.status === "paid").length;
  const totalDepositMembers = depositMembers().length;
  const collectionPct = totalDepositMembers > 0 ? Math.round((paidThisMonth / totalDepositMembers) * 100) : 0;

  const totalFund = expectedBankBalance();

  return `
    <section class="page-title"><p>Association Analytics</p><h2>${t("meetings")}</h2></section>

    <div class="analytics-stat-row">
      <div class="analytics-stat">
        <span>Total Fund</span>
        <strong>${compactMoney(totalFund)}</strong>
        <small>Estimated</small>
      </div>
      <div class="analytics-stat">
        <span>Members</span>
        <strong>${activeMembers().length}</strong>
        <small>Active</small>
      </div>
      <div class="analytics-stat">
        <span>Year</span>
        <strong>${state.settings.activeYearNumber || 6} of 10</strong>
        <small>Since 2021</small>
      </div>
    </div>

    <div class="card" style="margin-top:14px;">
      <div class="card-header"><div><h3>📈 Growth Story</h3><p>Deposits vs interest · year by year</p></div></div>
      <div class="card-body" style="padding:10px 14px 14px;">
        ${chartData.map(d => {
          const total = d.deposits + d.interest;
          const depPct = total > 0 ? Math.round(d.deposits / total * 100) : 100;
          const intPct = 100 - depPct;
          return `
          <div class="growth-year-card">
            <div class="growth-year-top">
              <div style="display:flex;align-items:center;gap:6px;">
                <span class="growth-year-label">${escapeHtml(d.label)}</span>
                ${d.live ? `<span class="badge warn" style="font-size:9px;">Live</span>` : ""}
              </div>
              <span class="growth-year-total">${compactMoney(total)}</span>
            </div>
            <div class="growth-stacked-bar">
              <div class="growth-bar-dep" style="width:${depPct}%"></div>
              <div class="growth-bar-int" style="width:${intPct}%"></div>
            </div>
            <div class="growth-year-meta">
              <span><span class="growth-dot dep"></span>${compactMoney(d.deposits)} deposits</span>
              <span><span class="growth-dot int"></span>${compactMoney(d.interest)} interest <strong style="color:#f59e0b;">(${intPct}%)</strong></span>
            </div>
          </div>`;
        }).join("")}
      </div>
    </div>

    <div class="card" style="margin-top:12px;">
      <div class="card-header"><div><h3>📅 This Month's Collection</h3><p>${now.toLocaleString("en-IN", { month: "long", year: "numeric" })}</p></div></div>
      <div class="card-body">
        <div style="display:flex;align-items:center;gap:12px;margin-bottom:10px;">
          <strong style="font-size:26px;color:var(--ink);">${paidThisMonth}</strong>
          <span style="color:var(--muted);font-size:14px;">of ${totalDepositMembers} members paid</span>
        </div>
        <div style="height:10px;background:#e8edf4;border-radius:5px;overflow:hidden;">
          <div style="height:100%;width:${collectionPct}%;background:#16a34a;border-radius:5px;transition:width 0.4s;"></div>
        </div>
        <p style="font-size:12px;color:var(--muted);margin-top:6px;">${collectionPct}% collected · Target ${money(totalDepositMembers * 2000)}/month</p>
      </div>
    </div>

    ${(() => {
      const maxLoan = state.settings.maxLoanPerMember || 300000;
      const loanGroups = {};
      currentLoans()
        .filter(l => l.notes !== "emi_entry")
        .forEach(loan => {
          const name = loanMemberName(loan);
          loanGroups[name] = (loanGroups[name] || 0) + loanOutstanding(loan);
        });
      const rows = Object.entries(loanGroups).map(([name, amt]) => ({ name, outstanding: amt }));
      if (!rows.length) return "";
      return `
      <div class="card" style="margin-top:12px;">
        <div class="card-header">
          <div><h3>💰 Loan Utilisation</h3><p>Outstanding vs max limit of ${money(maxLoan)}</p></div>
        </div>
        <div class="card-body" style="padding:8px 14px 14px;">
          ${rows.map(r => {
            const pct = Math.min(100, Math.round((r.outstanding / maxLoan) * 100));
            const barColor = pct >= 90
              ? "linear-gradient(90deg,#ef4444,#dc2626)"
              : pct >= 60
              ? "linear-gradient(90deg,#f59e0b,#d97706)"
              : "linear-gradient(90deg,#3b82f6,#2563eb)";
            return `
            <div style="margin-bottom:12px;">
              <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:4px;">
                <span style="font-size:13px;font-weight:600;color:var(--ink);">${escapeHtml(r.name)}</span>
                <span style="font-size:12px;font-variant-numeric:tabular-nums;color:var(--muted);">${money(r.outstanding)} <strong style="color:var(--ink);">(${pct}%)</strong></span>
              </div>
              <div style="height:8px;background:var(--line,#e5e7eb);border-radius:4px;overflow:hidden;">
                <div style="height:100%;width:${pct}%;background:${barColor};border-radius:4px;transition:width 0.5s;"></div>
              </div>
            </div>`;
          }).join("")}
          <p style="font-size:11px;color:var(--muted);margin-top:4px;">🔵 &lt;60% · 🟡 60–90% · 🔴 &gt;90% of ₹${(maxLoan/100000).toFixed(1)}L limit</p>
        </div>
      </div>`;
    })()}

    ${(() => {
      const user = currentUser();
      function emiProgressBar(paid, total) {
        const pct = Math.round((paid / Math.max(total, 1)) * 100);
        return `
          <div style="margin:10px 0 4px;">
            <div style="height:10px;background:#e8edf4;border-radius:5px;overflow:hidden;">
              <div style="height:100%;width:${pct}%;background:linear-gradient(90deg,#f97316,#ea580c);border-radius:5px;transition:width 0.5s;"></div>
            </div>
            <div style="display:flex;justify-content:space-between;margin-top:4px;">
              <span style="font-size:11px;color:var(--muted);">${paid} of ${total} months paid</span>
              <span style="font-size:11px;font-weight:700;color:#f97316;">${total - paid} left</span>
            </div>
          </div>`;
      }
      if (isAdmin()) {
        const emiRows = activeMembers().map(m => {
          const emiLoan = currentLoanBookRows().find(l => loanBelongsToMember(l, m) && l.loanType === "emi" && l.status === "active");
          if (emiLoan) return { name: m.name, paid: emiLoan.emisPaid, total: emiLoan.tenureMonths, emi: emiLoan.emiAmount, outstanding: loanOutstanding(emiLoan) };
          const legacyLoan = state.loans.find(l => l.notes === "emi_entry" && loanBelongsToMember(l, m) && l.status === "active");
          if (legacyLoan) { const emi = Number(legacyLoan.emiAmount || 7445); const paid = legacyLoan.emisPaid || 0; const total = legacyLoan.tenureMonths || 18; return { name: m.name, paid, total, emi, outstanding: loanOutstanding(legacyLoan) }; }
          return null;
        }).filter(Boolean);
        if (!emiRows.length) return "";
        return `
          <div class="card" style="margin-top:12px;">
            <div class="card-header"><div><h3>💳 EMI Loan Overview</h3><p>Active EMI members · repayment progress</p></div></div>
            <div class="card-body" style="padding:10px 14px;">
              ${emiRows.map(r => `
                <div style="padding:10px 0;border-bottom:1px solid var(--border,#f3f4f6);">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:2px;">
                    <span style="font-size:13px;font-weight:700;color:var(--ink);">${escapeHtml(r.name)}</span>
                    <span style="font-size:12px;color:var(--muted);">${money(r.emi)}/mo · <span style="color:#dc2626;font-weight:600;">${money(r.outstanding)} left</span></span>
                  </div>
                  ${emiProgressBar(r.paid, r.total)}
                </div>`).join("")}
            </div>
          </div>`;
      } else {
        const emiLoan = currentLoanBookRows().find(l => loanBelongsToMember(l, user) && l.loanType === "emi" && l.status === "active");
        const legacyLoan = !emiLoan && state.loans.find(l => l.notes === "emi_entry" && loanBelongsToMember(l, user) && l.status === "active");
        if (!emiLoan && !legacyLoan) return "";
        const paid = emiLoan ? emiLoan.emisPaid : (legacyLoan?.emisPaid || 0);
        const total = emiLoan ? emiLoan.tenureMonths : (legacyLoan?.tenureMonths || 18);
        const emiAmt = emiLoan ? emiLoan.emiAmount : Number(legacyLoan?.emiAmount || 7445);
        const outstanding = loanOutstanding(emiLoan || legacyLoan);
        return `
          <div class="card" style="margin-top:12px;">
            <div class="card-header"><div><h3>💳 Your EMI Loan</h3><p>Monthly repayment progress</p></div></div>
            <div class="card-body">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                  <div style="font-size:22px;font-weight:800;color:var(--ink);">${money(emiAmt)}<span style="font-size:13px;font-weight:500;color:var(--muted);">/month</span></div>
                  <div style="font-size:12px;color:var(--muted);margin-top:2px;">Outstanding: <strong style="color:#dc2626;">${money(outstanding)}</strong></div>
                </div>
                <div style="text-align:right;">
                  <div style="font-size:28px;font-weight:900;color:#f97316;">${total - paid}</div>
                  <div style="font-size:11px;color:var(--muted);">months left</div>
                </div>
              </div>
              ${emiProgressBar(paid, total)}
            </div>
          </div>`;
      }
    })()}

  `;
}

function renderAdmin() {
  if (!isAdmin()) {
    return `
      <section class="page-title"><p>${t("admin")}</p><h2>${t("adminOnly")}</h2></section>
      <div class="alert">Only the president/admin can approve members and manage transactions.</div>
    `;
  }

  const pendingLoanRequests = state.loanRequests.filter((request) => request.status === "pending");
  const monthlyInterestPreview = (Number(0) * state.settings.loanInterestRateMonthly) / 100;
  return `
    <section class="page-title"><p>${t("admin")}</p><h2>Operations</h2></section>
    <section class="grid">
      <details class="card collapsible">
        <summary class="card-header"><div><h3>Payment Collection</h3><p>${new Date().toLocaleString("en-IN", { month: "long", year: "numeric" })} · Mark members as paid</p></div><span class="collapse-icon">⌄</span></summary>
        <div class="card-body" style="padding:12px 14px;">
          ${(() => {
            const members = depositMembers();
            const paidCount = members.filter(m => {
              if (memberMonthlyDue(m) === 0) return true; // ₹0 due = not applicable, counts as cleared
              return state.monthlyPayments.find(p => p.memberId === m.id && p.month === currentMonth() && p.status === "paid");
            }).length;
            const pendingCount = members.filter(m => {
              if (memberMonthlyDue(m) === 0) return false;
              return !state.monthlyPayments.find(p => p.memberId === m.id && p.month === currentMonth() && p.status === "paid");
            }).length;
            const nextMonthName = new Date(new Date().getFullYear(), new Date().getMonth() + 1, 1).toLocaleString("en-IN", { month: "long" });
            return `
              <div class="pc-summary">
                <span class="pc-summary-stat"><strong>${paidCount}</strong> paid</span>
                <span class="pc-summary-divider">·</span>
                <span class="pc-summary-stat pending-stat"><strong>${pendingCount}</strong> pending</span>
                <span class="pc-summary-divider">·</span>
                <span class="pc-summary-stat">${members.length} total</span>
              </div>
              <div class="pc-list">
                ${members.map((member) => {
                  const payment = state.monthlyPayments.find(p => p.memberId === member.id && p.month === currentMonth());
                  const isPaid = payment?.status === "paid";
                  const dueAmt = memberMonthlyDue(member);
                  const isNA = dueAmt === 0;
                  const due = money(dueAmt);
                  const initials = (member.name || "?").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
                  return `
                    <div class="pc-row ${(isPaid || isNA) ? "pc-row-paid" : "pc-row-pending"}">
                      <div class="pc-avatar ${(isPaid || isNA) ? "pc-avatar-paid" : "pc-avatar-pending"}">${escapeHtml(initials)}</div>
                      <div class="pc-info">
                        <strong>${escapeHtml(member.name)}</strong>
                        <span>${isPaid ? `Next: 1–${Number(state.settings.dueDay || 10)} ${nextMonthName}` : isNA ? "Not applicable this month" : `Due: ${due}`}</span>
                        ${isNA ? "" : `<span class="pc-split">${escapeHtml(memberDueBreakdownText(member))}</span>`}
                      </div>
                      <div class="pc-right">
                        <span class="pc-amount">${isNA ? "—" : due}</span>
                        ${isPaid
                          ? `<span class="badge good" style="font-size:11px;">✓ Paid</span>`
                          : isNA
                            ? `<span class="badge" style="font-size:11px;background:var(--border,#e5e7eb);color:var(--muted);">N/A</span>`
                            : `<button class="primary small" data-action="show-mark-payment-modal" data-member-id="${member.id}" type="button">Mark Paid</button>`}
                      </div>
                    </div>`;
                }).join("")}
              </div>
              ${members.length - paidCount > 0 ? (!MANUAL_PAYMENT_REMINDER ? "" : `
              <div style="margin-top:14px;padding-top:12px;border-top:1px solid var(--border,#e5e7eb);text-align:center;">
                <button class="secondary" data-action="send-payment-reminder" type="button" style="width:100%;font-size:13px;">
                  📣 Send Payment Reminder to All
                </button>
                <p style="font-size:11px;color:var(--muted);margin:6px 0 0;">In-app + email to all · SMS to unpaid members only</p>
              </div>`) : `
              <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border,#e5e7eb);text-align:center;">
                <span style="font-size:12px;color:#16a34a;font-weight:600;">✓ All members have paid this month</span>
              </div>`}`;
          })()}
        </div>
      </details>


      ${(() => {
        const yearNum = state.settings.activeYearNumber || 6;
        const yearDbYear = 2020 + yearNum;
        const allActive = activeMembers();
        const yearStarted = state.settings.yearStarted !== false;
        const signoffEnabled = state.settings.financialSignoffEnabled === true;
        const acks = state.meetingAcknowledgements.filter(a => a.year === yearDbYear && a.type === "financial");
        const pendingCount = allActive.length - acks.length;

        if (!yearStarted) {
          // Year just created from close — show Start Next Year form
          return `
      <details class="card collapsible" open>
        <summary class="card-header">
          <div><h3>Year End Management</h3><p>Configure Year ${yearNum} to begin</p></div>
          <span class="badge warn" style="margin-left:auto;margin-right:8px;">Action needed</span>
          <span class="collapse-icon">⌄</span>
        </summary>
        <div class="card-body">
          <p style="font-size:13px;color:var(--muted);margin:0 0 14px;">Year ${yearNum - 1} is closed. Set the rates for Year ${yearNum} to start collecting payments.</p>
          <form class="form" data-form="start-next-year">
            <label class="field"><span>Renewal Fee (per member)</span><input name="renewalFee" type="number" min="0" placeholder="e.g. 3000" required /></label>
            <label class="field"><span>Monthly Deposit (per member)</span><input name="monthlyDeposit" type="number" min="0" placeholder="e.g. 2000" required /></label>
            <label class="field"><span>Max Loan Per Member</span><input name="maxLoan" type="number" min="0" placeholder="e.g. 300000" required /></label>
            <button class="primary" type="submit" style="width:100%;">Start Year ${yearNum} →</button>
          </form>
        </div>
      </details>`;
        }

        return `
      <details class="card collapsible">
        <summary class="card-header">
          <div><h3>Year End Management</h3><p>Year ${yearNum} close · member signoff · ${acks.length}/${allActive.length} acknowledged</p></div>
          ${acks.length > 0 && pendingCount > 0 ? `<span class="badge warn" style="margin-left:auto;margin-right:8px;">${pendingCount} pending</span>` : ""}
          ${acks.length === allActive.length && allActive.length > 0 ? `<span class="badge good" style="margin-left:auto;margin-right:8px;">All acknowledged</span>` : ""}
          <span class="collapse-icon">⌄</span>
        </summary>
        <div class="card-body">
          ${NOTIFICATIONS_OFF ? "" : (() => {
            const savedAt = state.settings.expenditureSavedAt;
            const withinWindow = savedAt && (Date.now() - new Date(savedAt).getTime()) < 2 * 24 * 60 * 60 * 1000;
            return `<div style="padding-bottom:16px;border-bottom:1px solid var(--border);margin-bottom:4px;">
            <p style="font-size:14px;font-weight:600;margin:0 0 4px;">Share Meeting Summary</p>
            ${withinWindow
              ? `<p style="font-size:12px;color:var(--muted);margin:0 0 12px;">Send Year ${yearNum - 1} annual meeting summary to all members via SMS and email.</p>
            <button class="primary" data-action="share-summary" type="button" style="width:100%;">Share Summary →</button>`
              : `<p style="font-size:12px;color:var(--muted);margin:0;">Enter meeting expenses in the Meetings section to unlock Share Summary.</p>`}
          </div>`;
          })()}
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 0 14px;border-bottom:1px solid var(--border);">
            <p style="font-size:14px;font-weight:600;margin:0;">Member Signoff</p>
            <label class="toggle-switch" aria-label="Enable member signoff">
              <input type="checkbox" data-action="toggle-financial-signoff" ${signoffEnabled ? "checked" : ""} />
              <span class="toggle-switch-track"><span class="toggle-switch-thumb"></span></span>
            </label>
          </div>
          ${signoffEnabled ? `<div style="margin-top:12px;display:flex;flex-direction:column;gap:6px;">
            ${allActive.map(m => {
              const ack = acks.find(a => a.profileId === m.id);
              return `<div style="display:flex;align-items:center;justify-content:space-between;">
                <span style="font-size:13px;">${escapeHtml(m.name)}</span>
                ${ack ? `<span class="badge good" style="font-size:11px;">✓ Done</span>` : `<span class="badge warn" style="font-size:11px;">Pending</span>`}
              </div>`;
            }).join("")}
          </div>` : ""}
          ${NOTIFICATIONS_OFF ? "" : `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 0 14px;border-top:1px solid var(--border);">
            <div>
              <p style="font-size:14px;font-weight:600;margin:0;">Notifications</p>
              <p style="font-size:12px;color:var(--muted);margin:2px 0 0;">${state.settings.notificationsForAll ? "Sending to all members" : "Admin only"}</p>
            </div>
            <label class="toggle-switch" aria-label="Enable notifications for all">
              <input type="checkbox" data-action="toggle-notifications-for-all" ${state.settings.notificationsForAll ? "checked" : ""} />
              <span class="toggle-switch-track"><span class="toggle-switch-thumb"></span></span>
            </label>
          </div>`}
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 0 14px;border-top:1px solid var(--border);">
            <p style="font-size:14px;font-weight:600;margin:0;">Enable Year Close</p>
            <label class="toggle-switch" aria-label="Enable year close">
              <input type="checkbox" data-action="toggle-year-close" ${state.settings.yearCloseEnabled ? "checked" : ""} />
              <span class="toggle-switch-track"><span class="toggle-switch-thumb"></span></span>
            </label>
          </div>
          ${state.settings.yearCloseEnabled ? `<button class="primary" data-action="close-current-year" type="button" style="width:100%;background:#dc2626;border-color:#dc2626;">Close ${yearDbYear} Year</button>` : `<p style="font-size:12px;color:var(--muted);text-align:center;margin:0;">Enable the toggle above to unlock year close</p>`}
        </div>
      </details>`;
      })()}

      ${(() => {
        const pendingExtensions = (state.extensionRequests || []).filter((e) => e.status === "pending");
        const pendingPartialRequests = (state.partialRepaymentRequests || []).filter(r => r.status === "pending");
        const pendingCount = state.signupRequests.length + pendingLoanRequests.length + pendingExtensions.length + pendingPartialRequests.length;
        return `
      <details class="card collapsible">
        <summary class="card-header">
          <div><h3>Pending Approvals</h3><p>Signups · Loans · Extensions · Repayments</p></div>
          ${pendingCount > 0 ? `<span class="badge bad" style="margin-left:auto;margin-right:8px;">${pendingCount}</span>` : ""}
          <span class="collapse-icon">⌄</span>
        </summary>
        <div class="card-body">
          <p style="font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Member Signups</p>
          <div class="row-list" style="margin-bottom:16px;">
            ${state.signupRequests.map((request) => `
              <div class="row-item">
                <div><strong>${escapeHtml(request.name)}</strong><span>${escapeHtml(request.phone)}</span></div>
                <div class="actions">
                  <button class="primary" data-action="approve-signup" data-id="${request.id}" type="button">${t("approve")}</button>
                  <button class="danger" data-action="reject-signup" data-id="${request.id}" type="button">${t("reject")}</button>
                </div>
              </div>
            `).join("") || `<div class="empty">No signup requests.</div>`}
          </div>
          <p style="font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Loan Requests</p>
          <div class="row-list" style="margin-bottom:16px;">
            ${pendingLoanRequests.map((request) => {
              const emiTag = request.loanType === "emi" ? ` · <span class="badge info" style="font-size:10px;">EMI ${request.tenureMonths}mo</span>` : "";
              return `
              <div class="row-item">
                <div><strong>${escapeHtml(memberById(request.memberId)?.name || "-")} · ${money(request.amount)}${emiTag}</strong><span>${escapeHtml(request.reason)} · ${escapeHtml(request.date)}</span></div>
                <div class="actions">
                  <button class="primary" data-action="approve-loan" data-id="${request.id}" type="button">${t("approve")}</button>
                  <button class="danger" data-action="reject-loan" data-id="${request.id}" type="button">${t("reject")}</button>
                </div>
              </div>`;
            }).join("") || `<div class="empty">No loan requests.</div>`}
          </div>
          <p style="font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Loan Extensions</p>
          <div class="row-list" style="margin-bottom:16px;">
            ${pendingExtensions.length === 0 ? `<div class="empty">No pending extension requests.</div>` : pendingExtensions.map((ext) => {
              const loan = state.loans.find((l) => l.id === ext.loanId);
              const memberName = loan ? loanMemberName(loan) : memberById(ext.profileId)?.name || "-";
              const amount = loan ? money(loan.amount) : "-";
              const renewal = loan ? loanRenewalDate(loan) : "-";
              return `
                <div class="row-item">
                  <div>
                    <strong>${escapeHtml(memberName)} · ${amount}</strong>
                    <span>Renewal: ${escapeHtml(renewal)} · Requested extension +1 year</span>
                  </div>
                  <div class="actions">
                    <button class="primary" data-action="approve-extension" data-id="${ext.id}" data-loan-id="${ext.loanId}" data-profile-id="${ext.profileId}" type="button">${t("approve")}</button>
                    <button class="danger" data-action="reject-extension" data-id="${ext.id}" data-profile-id="${ext.profileId}" type="button">${t("reject")}</button>
                  </div>
                </div>`;
            }).join("")}
          </div>
          <p style="font-size:12px;font-weight:600;color:var(--muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:8px;">Partial Repayments</p>
          <div class="row-list">
            ${pendingPartialRequests.length === 0 ? `<div class="empty">No pending partial payment notifications.</div>` : pendingPartialRequests.map((req) => {
              const loan = state.loans.find(l => l.id === req.loanId);
              const memberName = loan ? loanMemberName(loan) : memberById(req.profileId)?.name || "-";
              const outstanding = loan ? money(loanOutstanding(loan)) : "-";
              return `
                <div class="row-item">
                  <div>
                    <strong>${escapeHtml(memberName)} · has paid ${money(req.amount)} — please record</strong>
                    <span>Loan outstanding: ${outstanding} · Notified: ${String(req.requestedAt || "").slice(0, 10)}</span>
                  </div>
                  <div class="actions">
                    <button class="primary" data-action="approve-partial-repayment" data-id="${req.id}" type="button">Record</button>
                    <button class="danger" data-action="reject-partial-repayment" data-id="${req.id}" type="button">Not Received</button>
                  </div>
                </div>`;
            }).join("")}
          </div>
        </div>
      </details>`;
      })()}

      <details class="card collapsible">
        <summary class="card-header"><div><h3>📜 Rules Management</h3><p>Add, edit or delete association rules</p></div><span class="collapse-icon">⌄</span></summary>
        <div class="card-body">
          ${state.rules.length === 0 ? `<div class="empty" style="margin-bottom:16px;">Rules are loading… expand again in a moment or reload.</div>` : ""}
          <form class="form" data-form="add-rule" style="margin-bottom:20px;">
            <label class="field">
              <span>Section</span>
              <select name="section-pick" data-action="rule-section-pick" style="width:100%;padding:10px 12px;border:1px solid var(--border);border-radius:8px;font-size:14px;background:var(--panel);color:var(--ink);">
                ${[...new Set(state.rules.map((r) => r.section))].map((s) => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join("")}
                <option value="__new__">+ New section…</option>
              </select>
            </label>
            <label class="field" id="rule-new-section-field" style="display:none;">
              <span>New section name</span>
              <input name="section-custom" id="rule-new-section-input" placeholder="e.g. Investment Rules" />
            </label>
            <input type="hidden" name="section" id="rule-section-hidden" value="${escapeHtml([...new Set(state.rules.map((r) => r.section))][0] || "")}" />
            <label class="field"><span>Rule text</span><textarea name="item" rows="2" placeholder="Enter the rule..." required></textarea></label>
            <button class="primary" type="submit">Add Rule</button>
          </form>

          ${(() => {
            const grouped = state.rules.reduce((acc, r) => { if (!acc[r.section]) acc[r.section] = []; acc[r.section].push(r); return acc; }, {});
            return Object.entries(grouped).map(([section, items]) => `
              <p style="margin:16px 0 8px;font-size:13px;font-weight:700;color:var(--ink);">${escapeHtml(section)}</p>
              ${items.map((r) => `
                <div class="row-item" id="rule-row-${r.id}">
                  <div style="flex:1;" id="rule-text-${r.id}">
                    <span style="font-size:13px;">${escapeHtml(r.item)}</span>
                  </div>
                  <div class="actions" id="rule-actions-${r.id}">
                    <button class="secondary" data-action="edit-rule" data-id="${r.id}" data-item="${escapeHtml(r.item)}" type="button">Edit</button>
                    <button class="danger" data-action="delete-rule" data-id="${r.id}" type="button">Delete</button>
                  </div>
                </div>`).join("")}
            `).join("") || `<div class="empty">No rules yet. Add one above.</div>`;
          })()}
        </div>
      </details>


      ${(() => {
        return `
      <details class="card collapsible">
        <summary class="card-header"><div><h3>EMI Loans</h3><p>Enable after members vote to allow EMI-type loans</p></div><span class="collapse-icon">⌄</span></summary>
        <div class="card-body">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:4px 0;">
            <div>
              <p style="font-size:13px;color:var(--muted);margin:0 0 4px;">When enabled, members can request loans in EMI format at <strong>1.25%/month</strong> with a custom tenure.</p>
              <p style="font-size:13px;color:var(--muted);margin:0;">Full-repayment loans remain available at <strong>1.25%/month</strong>.</p>
            </div>
            <label class="toggle-switch" aria-label="Enable EMI loans">
              <input type="checkbox" data-action="toggle-emi" ${state.settings.emiEnabled ? "checked" : ""} />
              <span class="toggle-switch-track"><span class="toggle-switch-thumb"></span></span>
            </label>
          </div>
          ${state.settings.emiEnabled ? `
            <div style="margin-top:12px;">
              ${(() => {
                const emiActive = state.loans.filter(l => l.loanType === "emi" && l.status === "active");
                if (emiActive.length === 0) return `<div class="empty">No active EMI loans.</div>`;
                return emiActive.map(loan => {
                  const memberName = loanMemberName(loan);
                  const paid = loan.emisPaid;
                  const total = loan.tenureMonths;
                  const pct = total > 0 ? Math.round(paid / total * 100) : 0;
                  const nextEmi = state.loanEmis.find(e => e.loanId === loan.id && e.status === "pending");
                  return `
                    <div class="row-item" style="flex-direction:column;align-items:flex-start;gap:8px;">
                      <div style="display:flex;justify-content:space-between;align-items:flex-start;width:100%;">
                        <div>
                          <strong>${escapeHtml(memberName)}</strong>
                          <div style="font-size:12px;color:var(--muted);margin-top:2px;">${money(loan.amount)} · ${money(loan.emiAmount)}/mo</div>
                        </div>
                        <span class="badge info" style="font-size:10px;flex-shrink:0;">EMI ${paid}/${total}</span>
                      </div>
                      <div style="width:100%;">
                        <div style="width:100%;height:6px;background:#e5e7eb;border-radius:3px;overflow:hidden;">
                          <div style="height:100%;background:var(--saffron);border-radius:3px;width:${pct}%;"></div>
                        </div>
                        <div style="display:flex;justify-content:space-between;margin-top:3px;font-size:11px;color:var(--muted);">
                          <span>${paid} paid</span><span>${total - paid} remaining</span>
                        </div>
                      </div>
                      ${nextEmi ? `<p style="font-size:12px;color:var(--muted);margin:0;">Next: <strong>${money(nextEmi.amount)}</strong> due ${nextEmi.dueMonth}</p>` : `<p style="font-size:12px;color:#16a34a;margin:0;font-weight:600;">✓ All EMIs paid</p>`}
                    </div>`;
                }).join("");
              })()}
            </div>
          ` : ""}
        </div>
      </details>

      <details class="card collapsible">
        <summary class="card-header"><div><h3>Partial Repayment</h3><p>Enable after members vote to allow mid-loan principal payments</p></div><span class="collapse-icon">⌄</span></summary>
        <div class="card-body">
          <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding:4px 0;">
            <div>
              <p style="font-size:13px;color:var(--muted);margin:0 0 4px;">When enabled, admin can record partial principal repayments on active full loans.</p>
              <p style="font-size:13px;color:var(--muted);margin:0;">Monthly interest automatically reduces based on the remaining balance.</p>
            </div>
            <label class="toggle-switch" aria-label="Enable partial repayment">
              <input type="checkbox" data-action="toggle-partial-repayment" ${state.settings.partialRepaymentEnabled ? "checked" : ""} />
              <span class="toggle-switch-track"><span class="toggle-switch-thumb"></span></span>
            </label>
          </div>
          ${state.settings.partialRepaymentEnabled ? (() => {
            const fullLoans = currentLoans().filter(l => l.loanType !== "emi" && l.notes !== "emi_entry");
            if (fullLoans.length === 0) return `<div class="empty" style="margin-top:12px;">No active full-repayment loans.</div>`;
            return `<div style="margin-top:12px;">` + fullLoans.map(loan => {
              const partials = state.loanPartialPayments.filter(p => p.loanId === loan.id);
              const totalRepaid = partials.reduce((s, p) => s + p.amount, 0);
              const outstanding = loanOutstanding(loan);
              return `
                <div class="row-item" style="flex-direction:column;align-items:flex-start;gap:6px;">
                  <div style="display:flex;justify-content:space-between;align-items:flex-start;width:100%;">
                    <div>
                      <strong>${escapeHtml(loanMemberName(loan))}</strong>
                      <div style="font-size:12px;color:var(--muted);margin-top:2px;">Original: ${money(loan.amount)} · Outstanding: ${money(outstanding)}</div>
                      ${totalRepaid > 0 ? `<div style="font-size:12px;color:#15803d;margin-top:1px;">Repaid so far: ${money(totalRepaid)}</div>` : ""}
                    </div>
                    <button class="secondary" data-action="record-partial-payment" data-loan-id="${loan.id}" type="button" style="font-size:11px;padding:4px 10px;min-height:0;flex-shrink:0;">+ Record</button>
                  </div>
                  ${partials.length > 0 ? `
                    <div style="width:100%;font-size:11px;color:var(--muted);">
                      ${partials.map(p => `<span style="margin-right:10px;">${escapeHtml(p.paidOn || "")} · ${money(p.amount)}</span>`).join("")}
                    </div>` : ""}
                </div>`;
            }).join("") + `</div>`;
          })() : ""}
        </div>
      </details>


      <details class="card collapsible">
        <summary class="card-header"><div><h3>Max Loan Per Member</h3><p>Currently: ${money(state.settings.maxLoanPerMember || 0)}</p></div><span class="collapse-icon">⌄</span></summary>
        <div class="card-body">
          <p style="font-size:13px;color:var(--muted);margin:0 0 12px;">Set the maximum outstanding loan amount allowed per member. Members cannot request a new loan if their outstanding balance would exceed this limit.</p>
          <form class="form" data-form="update-max-loan" style="display:flex;gap:10px;align-items:flex-end;">
            <label class="field" style="flex:1;margin:0;"><span>Max Loan Amount (₹)</span><input name="maxLoan" type="number" min="0" step="1000" value="${state.settings.maxLoanPerMember || 300000}" required /></label>
            <button class="primary" type="submit" style="height:42px;padding:0 16px;white-space:nowrap;">Update</button>
          </form>
        </div>
      </details>

          <details class="card collapsible" id="storage-usage-card">
            <summary class="card-header" data-action="load-storage-usage">
              <div><h3>Storage Usage</h3><p>Supabase free tier · 1 GB limit</p></div>
              <span class="collapse-icon">⌄</span>
            </summary>
            <div class="card-body" id="storage-usage-body">
              <p style="font-size:13px;color:var(--muted);text-align:center;padding:8px 0;">Tap to load storage info</p>
            </div>
          </details>`;
      })()}
    </section>
  `;
}

function statusBadge(status) {
  const normalized = String(status || "").toLowerCase();
  const type = normalized.includes("paid") || normalized.includes("active") || normalized.includes("approved") || normalized.includes("clear") ? "good" :
    normalized.includes("pending") || normalized.includes("interest_free") || normalized.includes("onboarding") ? "warn" :
    normalized.includes("reject") ? "bad" : "info";
  const label = String(status || "-").replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase());
  return `<span class="badge ${type}">${escapeHtml(label)}</span>`;
}

function statusText(status) {
  const value = String(status || "none");
  return value.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

document.addEventListener("pointerdown", (e) => {
  const el = e.target.closest(".primary, .danger, .secondary, .dash-tile, .nav button, .icon-button");
  if (!el) return;
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  const rect = el.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2.2;
  ripple.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - rect.left - size / 2}px;top:${e.clientY - rect.top - size / 2}px;`;
  if (getComputedStyle(el).position === "static") el.style.position = "relative";
  el.style.overflow = "hidden";
  el.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), { once: true });
});

let _actionBusy = false;
document.addEventListener("click", async (event) => {
  const tabButton = event.target.closest("[data-tab]");
  if (tabButton) {
    state.activeTab = tabButton.dataset.tab;
    saveState();
    history.pushState({ bfc: true, tab: state.activeTab }, "");
    render();
    return;
  }

  const memberChip = event.target.closest("[data-member-filter]");
  if (memberChip) {
    memberFilter = memberChip.dataset.memberFilter;
    document.querySelectorAll("[data-member-filter]").forEach((c) => c.classList.toggle("on", c === memberChip));
    const list = document.querySelector("[data-member-list]");
    if (list) list.dataset.filter = memberFilter;
    return;
  }

  const authButton = event.target.closest("[data-auth-mode]");
  if (authButton) {
    renderAuth(authButton.dataset.authMode);
    return;
  }

  const action = event.target.closest("[data-action]");
  if (!action) return;
  if (isDemoUser() && DEMO_BLOCKED_ACTIONS.has(action.dataset.action)) {
    showToast(DEMO_VIEW_ONLY_MSG);
    return;
  }

  // If the resolved action element is a modal overlay, only fire when the user
  // clicked the dark background itself or an explicit ✕ close button —
  // not when clicking search inputs, chips, or other content inside the sheet.
  if (action.classList.contains("rules-modal-overlay")) {
    const onBackground = action === event.target;
    const onCloseBtn   = !!event.target.closest(".rules-modal-close");
    if (!onBackground && !onCloseBtn) return;
  }

  // App voice call. The button sits inside a member card's <summary>, so stop it opening the card.
  if (action.dataset.action === "open-call-picker") {
    if (typeof vcOpenPicker === "function") vcOpenPicker();
    return;
  }
  if (action.dataset.action === "voice-call") {
    event.preventDefault();
    if (typeof vcStart === "function") vcStart(action.dataset.id, { video: action.dataset.video === "1" });
    return;
  }

  if (action.dataset.action === "open-profile") {
    state.activeTab = "profile";
    saveState();
    history.pushState({ bfc: true, tab: "profile" }, "");
    render();
    return;
  }

  if (action.dataset.action === "show-rules") {
    showRulesModal();
    return;
  }

  if (action.dataset.action === "close-rules") {
    const modal = document.getElementById("rules-modal");
    if (modal) { modal.remove(); document.body.style.overflow = ""; }
    return;
  }

  if (action.dataset.action === "show-loans") {
    showLoansModal();
    return;
  }

  if (action.dataset.action === "close-loans") {
    const modal = document.getElementById("loans-modal");
    if (modal) { modal.remove(); document.body.style.overflow = ""; }
    return;
  }

  if (action.dataset.action === "open-chat") {
    openChatPanel();
    return;
  }

  if (action.dataset.action === "close-chat") {
    closeChatPanel();
    return;
  }

  if (action.dataset.action === "send-chat") {
    await sendChatMessage();
    return;
  }

  if (action.dataset.action === "open-ai-chat") {
    openAiPanel();
    return;
  }

  if (action.dataset.action === "close-ai-chat") {
    closeAiPanel();
    return;
  }

  if (action.dataset.action === "send-ai-message") {
    await sendAiMessage();
    return;
  }

  if (action.dataset.action === "clear-ai-chat") {
    aiHistory = [];
    const messagesEl = document.getElementById("ai-messages");
    if (messagesEl) messagesEl.innerHTML = aiEmptyHtml();
    return;
  }

  if (action.dataset.action === "show-deposit-year") {
    showDepositYearModal(action.dataset.year);
    return;
  }

  if (action.dataset.action === "close-deposit-year") {
    // If the click bubbled from inside the sheet to the overlay, ignore it
    if (action.classList.contains("rules-modal-overlay") && event.target !== action) return;
    const modal = document.getElementById("deposit-year-modal");
    if (modal) { modal.remove(); document.body.style.overflow = ""; }
    return;
  }

  if (action.dataset.action === "show-loan-year") {
    showLoanYearModal(action.dataset.year);
    return;
  }

  if (action.dataset.action === "close-loan-year") {
    const modal = document.getElementById("loan-year-modal");
    if (modal) { modal.remove(); document.body.style.overflow = ""; }
    return;
  }

  if (action.dataset.action === "show-meeting-photos") {
    showMeetingPhotosModal(Number(action.dataset.year));
    return;
  }

  if (action.dataset.action === "close-photos") {
    const modal = document.getElementById("photos-modal");
    if (modal) { modal.remove(); document.body.style.overflow = ""; }
    return;
  }

  if (action.dataset.action === "toggle-meeting-editor") {
    const yr = action.dataset.year;
    const disp = document.getElementById(`meeting-notes-display-${yr}`);
    const ed = document.getElementById(`meeting-notes-editor-${yr}`);
    if (!disp || !ed) return;
    const isEditing = ed.style.display !== "none";
    ed.style.display = isEditing ? "none" : "block";
    disp.style.display = isEditing ? "" : "none";
    return;
  }

  if (action.dataset.action === "save-meeting-notes") {
    const yr = Number(action.dataset.year);
    action.disabled = true;
    action.textContent = "Saving…";
    await saveMeetingNotes(yr, {
      date: document.getElementById(`mn-date-${yr}`)?.value || "",
      venue: (document.getElementById(`mn-venue-${yr}`)?.value || "").trim(),
      notes: (document.getElementById(`mn-notes-${yr}`)?.value || "").trim(),
      decisions: (document.getElementById(`mn-decisions-${yr}`)?.value || "")
        .split("\n").map(d => d.trim()).filter(Boolean),
      expense: Number(document.getElementById(`mn-expense-${yr}`)?.value || 0),
    });
    render();
    return;
  }

  if (action.dataset.action === "delete-meeting-photo") {
    const yr = Number(action.dataset.year);
    const url = action.dataset.url;
    if (!confirm("Remove this photo?")) return;
    action.disabled = true;
    await deleteMeetingPhoto(yr, url);
    showMeetingPhotosModal(yr - 2020);
    return;
  }


  if (action.dataset.action === "load-storage-usage") {
    loadStorageUsage();
    return;
  }

  if (action.dataset.action === "open-financial-signoff") {
    showFinancialSignoffModal();
    return;
  }

  if (action.dataset.action === "open-meeting-signoff") {
    showMeetingSignoffModal();
    return;
  }

  if (action.dataset.action === "close-signoff-modal") {
    // Only close via backdrop click if the backdrop itself was clicked (not a child)
    if (action.id === "signoff-modal" && event.target !== action) return;
    document.getElementById("signoff-modal")?.remove();
    document.body.style.overflow = "";
    return;
  }

  if (action.dataset.action === "acknowledge-records") {
    action.disabled = true;
    action.textContent = "Confirming…";
    try {
      await acknowledgeMeetingRecords();
    } catch (e) {
      action.disabled = false;
      action.textContent = "Records Look Good ✓";
      showToast(typeof e?.message === "string" ? e.message : "Failed to confirm. Please try again.");
    }
    return;
  }

  if (action.dataset.action === "acknowledge-financial") {
    const confirmed = confirm("Have you reviewed the Deposits and Loans sections?\n\nThis acknowledgement is irreversible and confirms that the records look correct to you.");
    if (!confirmed) return;
    action.disabled = true;
    action.textContent = "Confirming…";
    try {
      await acknowledgeFinancialRecords();
    } catch (e) {
      action.disabled = false;
      action.textContent = "Acknowledge ✓";
      showToast(typeof e?.message === "string" ? e.message : "Failed to confirm. Please try again.");
    }
    return;
  }

  if (action.dataset.action === "save-meeting-decisions") {
    const form = document.getElementById("meeting-decisions-form");
    if (!form) return;
    const data = {
      meetingDate: form.querySelector('[name="meetingDate"]').value,
      venue: form.querySelector('[name="venue"]').value.trim(),
      monthlyDeposit: Number(form.querySelector('[name="monthlyDeposit"]').value) || 0,
      renewalFee: Number(form.querySelector('[name="renewalFee"]').value) || 0,
      maxLoan: Number(form.querySelector('[name="maxLoan"]').value) || 0,
      loanInterestRate: Number(form.querySelector('[name="loanInterestRate"]').value) || 0,
      meetingExpense: Number(form.querySelector('[name="meetingExpense"]').value) || 0,
    };
    action.disabled = true;
    action.textContent = "Saving…";
    try {
      await saveAnnualMeetingDecisions(data);
    } catch (e) {
      showToast(typeof e?.message === "string" ? e.message : "Failed to save.");
    }
    action.disabled = false;
    action.textContent = "Save Decisions";
    return;
  }

  if (action.dataset.action === "open-photo") {
    if (action.dataset.gallery) {
      openPhotoLightbox(JSON.parse(action.dataset.gallery), Number(action.dataset.index || 0));
    } else {
      openPhotoLightbox(action.dataset.src);
    }
    return;
  }

  if (action.dataset.action === "close-lightbox") {
    const lb = document.getElementById("photo-lightbox");
    if (lb) lb.remove();
    return;
  }

  if (action.dataset.action === "lightbox-prev") {
    lightboxShow(lightboxIndex - 1);
    return;
  }

  if (action.dataset.action === "lightbox-next") {
    lightboxShow(lightboxIndex + 1);
    return;
  }

  // ── Gallery actions ──────────────────────────────────────────────────────
  if (action.dataset.action === "open-gallery-photo") {
    openGalleryLightbox(Number(action.dataset.index));
    return;
  }
  if (action.dataset.action === "close-gallery-lightbox") {
    document.getElementById("gallery-lightbox")?.remove();
    document.body.style.overflow = "";
    return;
  }
  if (action.dataset.action === "gallery-lb-prev") {
    galleryLbIndex = ((galleryLbIndex - 1 + (state.galleryPhotos.length || 1)) % (state.galleryPhotos.length || 1));
    renderGalleryLightbox();
    return;
  }
  if (action.dataset.action === "gallery-lb-next") {
    galleryLbIndex = (galleryLbIndex + 1) % (state.galleryPhotos.length || 1);
    renderGalleryLightbox();
    return;
  }
  if (action.dataset.action === "download-gallery-photo") {
    downloadGalleryPhoto(action.dataset.url, action.dataset.filename || "banakar-finclub-photo.jpg");
    return;
  }
  if (action.dataset.action === "delete-gallery-photo") {
    await deleteGalleryPhoto(action.dataset.id, action.dataset.path);
    document.getElementById("gallery-lightbox")?.remove();
    document.body.style.overflow = "";
    return;
  }
  if (action.dataset.action === "close-gallery-upload-modal") {
    document.getElementById("gallery-upload-modal")?.remove();
    document.body.style.overflow = "";
    pendingGalleryFiles = [];
    return;
  }
  if (action.dataset.action === "confirm-gallery-upload") {
    const caption = action.dataset.skipCaption === "true"
      ? ""
      : (document.getElementById("gallery-caption-input")?.value?.trim() || "");
    const files = pendingGalleryFiles;
    pendingGalleryFiles = [];
    document.getElementById("gallery-upload-modal")?.remove();
    document.body.style.overflow = "";
    if (files.length) await uploadGalleryPhotos(files, caption);
    return;
  }

  if (action.dataset.action === "show-due-breakdown") { showDueBreakdownSheet(); return; }

  if (action.dataset.action === "pay-now") {
    const amount = action.dataset.amount;
    const payMonth = action.dataset.month || currentMonth();
    const note = `Monthly due ${new Date(`${payMonth}-01T00:00:00`).toLocaleString("en-IN", { month: "short", year: "numeric" })}`;
    document.getElementById("due-breakdown-sheet")?.remove();
    document.body.style.overflow = "";
    const upiUrl = `upi://pay?pa=${encodeURIComponent(ASSOCIATION_UPI_ID)}&pn=${encodeURIComponent(ASSOCIATION_UPI_NAME)}&am=${amount}&cu=INR&tn=${encodeURIComponent(note)}`;
    localStorage.setItem(`payInitiated_${currentMonth()}`, "1");
    window.location.href = upiUrl;
    return;
  }

  if (action.dataset.action === "open-settlement-doc") { event.preventDefault(); openSettlementDoc(); return; }
  if (action.dataset.action === "open-game") { event.preventDefault(); if (typeof openGamesHub === "function") openGamesHub(); else if (typeof openGameLobby === "function") openGameLobby(); return; }
  if (action.dataset.action === "open-notifications") {
    await openNotifications();
    return;
  }

  if (action.dataset.action === "close-notifications") {
    closeNotificationPanel();
    return;
  }

  if (action.dataset.action === "toggle-password") {
    const wrapper = action.closest(".input-wrapper");
    const input = wrapper?.querySelector("input");
    if (!input) return;
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    action.innerHTML = eyeIcon(!isHidden);
    return;
  }

  if (action.dataset.action === "toggle-lang") {
    state.lang = state.lang === "en" ? "kn" : "en";
    saveState();
    render();
  }

  if (action.dataset.action === "manual-refresh") {
    if (await refreshLiveData()) showToast("Data refreshed.");
    return;
  }

  if (action.dataset.action === "logout") {
    if (mpinSet()) {
      mpinPending = true;
      mpinEntry = "";
      render();
    } else {
      sessionStorage.removeItem("mpinVerified");
      if (liveBackendReady) await supabaseClient.auth.signOut({ scope: "local" });
      state.currentUserId = null;
      saveState();
      render();
    }
  }

  if (action.dataset.action === "edit-rule") {
    const id = action.dataset.id;
    const textDiv = document.getElementById(`rule-text-${id}`);
    const actionsDiv = document.getElementById(`rule-actions-${id}`);
    if (!textDiv || !actionsDiv) return;
    const currentItem = action.dataset.item;
    textDiv.innerHTML = `<textarea class="inline-edit-input" id="rule-edit-input-${id}" rows="2" style="width:100%;font-size:13px;padding:4px 6px;border:1px solid var(--border);border-radius:6px;resize:vertical;">${escapeHtml(currentItem)}</textarea>`;
    actionsDiv.innerHTML = `<button class="primary" data-action="save-rule" data-id="${id}" type="button">Save</button><button class="secondary" data-action="cancel-edit-rule" data-id="${id}" data-item="${escapeHtml(currentItem)}" type="button">Cancel</button>`;
    document.getElementById(`rule-edit-input-${id}`)?.focus();
    return;
  }

  if (action.dataset.action === "cancel-edit-rule") {
    const id = action.dataset.id;
    const textDiv = document.getElementById(`rule-text-${id}`);
    const actionsDiv = document.getElementById(`rule-actions-${id}`);
    if (!textDiv || !actionsDiv) return;
    const originalItem = action.dataset.item;
    textDiv.innerHTML = `<span style="font-size:13px;">${escapeHtml(originalItem)}</span>`;
    actionsDiv.innerHTML = `<button class="secondary" data-action="edit-rule" data-id="${id}" data-item="${escapeHtml(originalItem)}" type="button">Edit</button><button class="danger" data-action="delete-rule" data-id="${id}" type="button">Delete</button>`;
    return;
  }

  if (_actionBusy) return;
  _actionBusy = true;
  try {
    if (action.dataset.action === "approve-signup") await approveSignup(action.dataset.id);
    if (action.dataset.action === "open-add-demo-user") showAddDemoUserModal();
    if (action.dataset.action === "resend-demo-sms") await resendDemoSms(action.dataset.id);
    if (action.dataset.action === "reject-signup") await rejectSignup(action.dataset.id);
    if (action.dataset.action === "approve-loan") await approveLoan(action.dataset.id);
    if (action.dataset.action === "reject-loan") await rejectLoan(action.dataset.id);
    if (action.dataset.action === "show-mark-payment-modal") { showMarkPaymentModal(action.dataset.memberId); }
    if (action.dataset.action === "close-mark-payment-modal") { document.getElementById("mark-payment-modal")?.remove(); document.body.style.overflow = ""; }
    if (action.dataset.action === "confirm-mark-paid") {
      // Close the window straight away; the save carries on and a toast confirms it.
      action.disabled = true;
      document.getElementById("mark-payment-modal")?.remove();
      document.body.style.overflow = "";
      showToast("Recording payment…");
      try {
        await markPaymentPaid(action.dataset.memberId, action.dataset.month);
      } catch (err) {
        console.error("mark paid failed:", err);
        showToast("Could not record the payment. Please check your connection and try again.");
      }
    }
    if (action.dataset.action === "send-payment-reminder") { action.disabled = true; await sendPaymentReminder(); action.disabled = false; }
    if (action.dataset.action === "revoke-member") await revokeMemberAccess(action.dataset.id);

    if (action.dataset.action === "change-phone") {
      const newPhone = window.prompt(`Change phone for ${action.dataset.name}\nCurrent: ${action.dataset.phone}\n\nEnter new 10-digit phone number:`);
      if (newPhone && newPhone.replace(/\D/g, "").slice(-10) !== action.dataset.phone.replace(/\D/g, "").slice(-10)) {
        await changePhone(action.dataset.id, newPhone);
      }
      return;
    }
    if (action.dataset.action === "view-loan-detail") { showLoanDetailModal(action.dataset.loanId); return; }
    if (action.dataset.action === "clear-current-loan") await clearCurrentLoan(action.dataset.id);
    if (action.dataset.action === "delete-current-loan") await deleteCurrentLoan(action.dataset.id);
    if (action.dataset.action === "request-extension") await requestExtension(action.dataset.loanId);
    if (action.dataset.action === "approve-extension") await approveExtension(action.dataset.id, action.dataset.loanId);
    if (action.dataset.action === "reject-extension") await rejectExtension(action.dataset.id, action.dataset.profileId);
    if (action.dataset.action === "request-partial-repayment") showPartialRepaymentRequestModal(action.dataset.loanId);
    if (action.dataset.action === "approve-partial-repayment") { action.disabled = true; await approvePartialRepaymentRequest(action.dataset.id); }
    if (action.dataset.action === "reject-partial-repayment") { action.disabled = true; await rejectPartialRepaymentRequest(action.dataset.id); }
    if (action.dataset.action === "submit-partial-repayment-request") {
      const loanId = action.dataset.loanId;
      const amountInput = document.getElementById("partial-req-amount");
      const amount = Number(amountInput?.value);
      if (!amount || amount <= 0) { showToast("Enter a valid amount."); return; }
      const loan = state.loans.find(l => l.id === loanId);
      if (loan) {
        const ruleError = partialRepaymentError(loan, amount);
        if (ruleError) { showToast(ruleError); return; }
      }
      action.disabled = true;
      await requestPartialRepayment(loanId, amount);
    }
    if (action.dataset.action === "close-partial-req-modal") {
      document.getElementById("partial-req-modal")?.remove();
      document.body.style.overflow = "";
    }
    if (action.dataset.action === "save-meeting-expense") {
      const input = document.getElementById("meeting-expense-input");
      const amount = Number(input?.value || 0);
      if (amount <= 0) { showToast("Please enter a valid amount."); return; }
      await saveMeetingExpense(amount);
    }
    if (action.dataset.action === "toggle-emi") { event.preventDefault(); await toggleEmiEnabled(); }

    if (action.dataset.action === "toggle-partial-repayment") { event.preventDefault(); await togglePartialRepaymentEnabled(); }

    if (action.dataset.action === "toggle-financial-signoff") { event.preventDefault(); await toggleFinancialSignoff(action.checked); }
    if (action.dataset.action === "toggle-year-close") { event.preventDefault(); await toggleYearClose(action.checked); }
    if (action.dataset.action === "share-summary") { event.preventDefault(); await shareMeetingSummary(); }
    if (action.dataset.action === "toggle-notifications-for-all") { event.preventDefault(); await toggleNotificationsForAll(action.checked); }
    if (action.dataset.action === "test-meeting-summary") {
      event.preventDefault();
      action.disabled = true; action.textContent = "Sending…";
      await shareMeetingSummary({ testOnly: true });
      action.disabled = false; action.textContent = "📧 Annual Meeting Summary (email + SMS to me)";
    }
    if (action.dataset.action === "test-notif") {
      event.preventDefault();
      const type = action.dataset.type;
      const title = action.dataset.title;
      const body = action.dataset.body;
      action.disabled = true;
      action.textContent = "Sending…";
      await sendNotificationToSelf(type, title, body);
      showToast(NOTIFICATIONS_OFF ? "Notifications are switched off — nothing was sent." : "Sent to your account — check inbox + email + push.");
      action.disabled = false;
      action.textContent = action.dataset.origLabel || action.textContent;
      await loadLiveState();
      render();
    }

    if (action.dataset.action === "toggle-meeting-signoff") { event.preventDefault(); await toggleMeetingSignoff(action.checked); }

    if (action.dataset.action === "close-current-year") {
      if (!isAdmin()) { showToast("Admin access required."); return; }
      showCloseYearConfirmModal();
    }

    if (action.dataset.action === "confirm-close-year") {
      const modal = document.getElementById("close-year-confirm-modal");
      if (modal) modal.remove();
      const btn = document.querySelector("[data-action='close-current-year']");
      try {
        await closeCurrentYear();
      } catch (e) {
        if (btn) { btn.disabled = false; btn.textContent = `Close ${(2020 + (state.settings.activeYearNumber || 6))} Year`; }
        showToast(typeof e?.message === "string" ? e.message : "Failed to close year. Please try again.");
      }
    }

    if (action.dataset.action === "record-partial-payment") {
      const loanId = action.dataset.loanId;
      if (loanId) showPartialPaymentModal(loanId);
    }

    if (action.dataset.action === "submit-partial-payment") {
      const loanId = action.dataset.loanId;
      const amountInput = document.getElementById("partial-payment-amount");
      const dateInput = document.getElementById("partial-payment-date");
      const amount = Number(amountInput?.value || 0);
      const date = (dateInput?.value || "").trim() || today();
      if (amount <= 0) { showToast("Enter a valid amount."); return; }
      const loan = state.loans.find(l => l.id === loanId);
      if (loan) {
        const ruleError = partialRepaymentError(loan, amount);
        if (ruleError) { showToast(ruleError); return; }
      }
      action.disabled = true;
      try { await recordPartialPayment(loanId, amount, date); } finally { action.disabled = false; }
    }

    if (action.dataset.action === "close-partial-payment-modal") {
      document.getElementById("partial-payment-modal")?.remove();
      document.body.style.overflow = "";
    }

    if (action.dataset.action === "save-rule") {
      if (!isAdmin()) { showToast("Admin access required."); return; }
      const id = action.dataset.id;
      const input = document.getElementById(`rule-edit-input-${id}`);
      const newItem = (input?.value || "").trim();
      if (!newItem) { showToast("Rule text cannot be empty."); return; }
      if (!liveBackendReady) { showToast("Live backend required."); return; }
      action.disabled = true;
      await liveQuery(supabaseClient.from("rules").update({ item: newItem }).eq("id", id));
      await loadLiveState();
      render();
      showToast("Rule updated.");
    }

    if (action.dataset.action === "delete-rule") {
      if (!isAdmin()) { showToast("Admin access required."); return; }
      const id = action.dataset.id;
      if (!liveBackendReady) { showToast("Live backend required."); return; }
      action.disabled = true;
      await liveQuery(supabaseClient.from("rules").delete().eq("id", id));
      await loadLiveState();
      render();
      showToast("Rule deleted.");
    }
  } catch (error) {
    showToast(error.message || "Something went wrong.");
  } finally {
    _actionBusy = false;
  }
});

document.addEventListener("change", (event) => {
  const sel = event.target.closest("[data-action='rule-section-pick']");
  if (sel) {
    const newField = document.getElementById("rule-new-section-field");
    const hiddenInput = document.getElementById("rule-section-hidden");
    if (sel.value === "__new__") {
      newField.style.display = "";
      hiddenInput.value = "";
    } else {
      newField.style.display = "none";
      hiddenInput.value = sel.value;
    }
    return;
  }

  // Signup form photo preview
  if (event.target.name === "avatar" && event.target.files?.[0]) {
    const reader = new FileReader();
    reader.onload = (evt) => {
      const label = document.querySelector(".avatar-pick-label");
      if (label) {
        label.style.backgroundImage = `url(${evt.target.result})`;
        label.style.backgroundSize = "cover";
        label.style.backgroundPosition = "center";
        const placeholder = label.querySelector(".avatar-pick-placeholder");
        if (placeholder) placeholder.style.display = "none";
      }
    };
    reader.readAsDataURL(event.target.files[0]);
    return;
  }

  // Gallery photo upload
  if (isDemoUser() && event.target.closest("[data-action='upload-meeting-photo'],[data-action='upload-avatar']")) {
    event.target.value = "";
    showToast(DEMO_VIEW_ONLY_MSG);
    return;
  }
  const galleryInput = event.target.closest("[data-action='upload-gallery-photos']");
  if (galleryInput && galleryInput.files?.length > 0) {
    if (!liveBackendReady) { showToast("Live backend required."); return; }
    showGalleryUploadModal(galleryInput.files);
    galleryInput.value = "";
    return;
  }

  // Meeting photo upload
  const mtPhotoInput = event.target.closest("[data-action='upload-meeting-photo']");
  if (mtPhotoInput && mtPhotoInput.files?.length > 0) {
    const yr = Number(mtPhotoInput.dataset.year);
    const files = Array.from(mtPhotoInput.files);
    showToast(`Uploading ${files.length} photo${files.length !== 1 ? "s" : ""}…`);
    (async () => {
      let failed = 0;
      for (const file of files) {
        try { await uploadMeetingPhoto(yr, file); }
        catch(e) { failed++; }
      }
      await loadLiveState();
      showMeetingPhotosModal(yr - 2020);
      if (failed > 0) showToast(`${files.length - failed} uploaded, ${failed} failed.`);
      else showToast(`${files.length - failed} photo${files.length - failed !== 1 ? "s" : ""} uploaded.`);
    })();
    return;
  }

  // Home / Members avatar upload
  const avatarInput = event.target.closest("[data-action='upload-avatar']");
  if (avatarInput && avatarInput.files?.[0]) {
    handleAvatarUpload(avatarInput.files[0]);
    return;
  }

  // Exit member checkbox — toggle payout field visibility
  const exitCheck = event.target.closest(".exit-member-check");
  if (exitCheck) {
    const payoutField = document.getElementById(`exit-payout-${exitCheck.dataset.memberId}`);
    if (payoutField) payoutField.style.display = exitCheck.checked ? "block" : "none";
  }
});

document.addEventListener("input", (event) => {
  const customInput = event.target.closest("#rule-new-section-input");
  if (customInput) {
    const hiddenInput = document.getElementById("rule-section-hidden");
    if (hiddenInput) hiddenInput.value = customInput.value.trim();
    return;
  }
  const amountInput = event.target.closest("[data-loan-amount]");
  if (!amountInput) return;
  const form = amountInput.closest("form");
  const preview = form?.querySelector("[data-loan-interest-preview]");
  if (!preview) return;
  const amount = parseRupeeAmount(amountInput.value);
  preview.value = Number.isFinite(amount) ? money((amount * state.settings.loanInterestRateMonthly) / 100) : money(0);
});

document.addEventListener("change", (event) => {
  const select = event.target.closest("[data-loan-member-select]");
  if (!select) return;
  const form = select.closest("form");
  const phoneInput = form?.querySelector("[data-loan-member-phone]");
  if (!phoneInput) return;
  const selected = select.options[select.selectedIndex];
  phoneInput.value = selected?.dataset.phone || "";
});

// ── MPIN screen & setup ──────────────────────────────────────────────────────

function renderMpinScreen() {
  const member = currentUser() || mpinIdentity();
  const name = member?.name?.split(" ")[0] || "Member";
  const dots = Array.from({ length: 4 }, (_, i) =>
    `<div class="mpin-dot ${i < mpinEntry.length ? "mpin-dot-filled" : ""}"></div>`
  ).join("");
  const keys = [1,2,3,4,5,6,7,8,9,"","0","⌫"];
  const pad = keys.map(k => k === ""
    ? `<div></div>`
    : `<button class="mpin-key" data-mpin-key="${k}" type="button">${k}</button>`
  ).join("");
  document.getElementById("app").innerHTML = `
    <div class="mpin-screen">
      <div class="mpin-inner">
        <div class="mpin-avatar">${name[0].toUpperCase()}</div>
        <p class="mpin-welcome">Welcome back, <strong>${escapeHtml(name)}</strong></p>
        <p class="mpin-label">Enter your 4-digit MPIN</p>
        <div class="mpin-dots">${dots}</div>
        <div class="mpin-pad">${pad}</div>
        <button class="text-link" id="mpin-use-password" type="button" style="margin-top:24px;font-size:13px;">Use password instead</button>
        <button class="text-link" id="mpin-reset" type="button" style="margin-top:8px;font-size:12px;color:var(--muted);">Forgot MPIN? Reset</button>
      </div>
    </div>
  `;
  document.getElementById("mpin-use-password").addEventListener("click", async () => {
    mpinPending = false;
    mpinEntry = "";
    sessionStorage.removeItem("mpinVerified");
    clearMpinIdentity();
    if (liveBackendReady) await supabaseClient.auth.signOut({ scope: "local" });
    state.currentUserId = null;
    saveState();
    render();
  });
  document.getElementById("mpin-reset").addEventListener("click", () => showMpinResetModal());
  document.querySelectorAll(".mpin-key").forEach(btn => {
    btn.addEventListener("click", () => handleMpinKey(btn.dataset.mpinKey));
  });
}

async function handleMpinKey(key) {
  if (key === "⌫") {
    mpinEntry = mpinEntry.slice(0, -1);
  } else if (mpinEntry.length < 4) {
    mpinEntry += key;
  }
  if (mpinEntry.length === 4) {
    if (await validateMpin(mpinEntry)) {
      mpinEntry = "";
      sessionStorage.setItem("mpinVerified", "1");
      // If the live session isn't loaded yet (app reopened after a long gap),
      // restore it now that the member has proven identity via MPIN.
      if (liveBackendReady && !state.currentUserId) {
        try { await loadLiveState(); } catch (_) {}
      }
      if (!liveBackendReady || state.currentUserId) {
        mpinPending = false;
        state.activeTab = "dashboard";
        render();
        setTimeout(showMeetingWelcome, 600);
      } else {
        // Refresh token is truly dead — password is required to re-authenticate.
        // Keep it painless: drop to login with the phone pre-filled.
        mpinPending = false;
        sessionStorage.removeItem("mpinVerified");
        const phone = mpinIdentity()?.phone || "";
        renderAuth("login");
        const phoneInput = document.querySelector('[data-form="login"] [name="phone"]');
        if (phoneInput && phone) phoneInput.value = phone;
        showToast("Session expired — please enter your password once to continue.");
      }
    } else {
      const dots = document.querySelectorAll(".mpin-dot");
      dots.forEach(d => d.classList.add("mpin-dot-error"));
      setTimeout(() => {
        mpinEntry = "";
        renderMpinScreen();
      }, 600);
      return;
    }
  } else {
    renderMpinScreen();
  }
}

function showMpinResetModal() {
  const modal = document.createElement("div");
  modal.className = "rules-modal-overlay";
  modal.style.alignItems = "center";
  modal.innerHTML = `
    <div style="background:var(--panel);border-radius:20px;padding:28px 24px 24px;width:288px;text-align:center;box-shadow:0 24px 60px rgba(28,28,46,0.22);">
      <h3 style="margin:0 0 6px;font-size:17px;font-weight:700;color:var(--ink);">Reset MPIN</h3>
      <p style="margin:0 0 20px;font-size:13px;color:var(--muted);line-height:1.45;">Enter your password to confirm your identity</p>
      <div class="form-group" style="text-align:left;">
        <label style="font-size:13px;font-weight:600;color:var(--ink);">Password</label>
        <input type="password" class="form-input mpin-reset-pw" placeholder="Your password" autocomplete="current-password" style="margin-top:6px;width:100%;"/>
      </div>
      <p class="mpin-reset-error" style="color:#dc2626;font-size:13px;margin:8px 0 0;display:none;text-align:left;"></p>
      <div style="display:flex;gap:10px;margin-top:20px;">
        <button class="btn btn-outline mpin-reset-cancel" style="flex:1;">Cancel</button>
        <button class="btn btn-primary mpin-reset-submit" style="flex:1;">Verify &amp; Reset</button>
      </div>
    </div>`;
  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";
  modal.querySelector(".mpin-reset-pw").focus();
  modal.querySelector(".mpin-reset-cancel").addEventListener("click", () => {
    modal.remove();
    document.body.style.overflow = "";
  });
  modal.querySelector(".mpin-reset-submit").addEventListener("click", async () => {
    const pw = modal.querySelector(".mpin-reset-pw").value;
    const errorEl = modal.querySelector(".mpin-reset-error");
    const submitBtn = modal.querySelector(".mpin-reset-submit");
    if (!pw) { errorEl.textContent = "Please enter your password."; errorEl.style.display = ""; return; }
    submitBtn.disabled = true;
    submitBtn.textContent = "Verifying…";
    const email = currentUser()?.email;
    if (!email) {
      errorEl.textContent = "Could not verify identity. Try logging out and back in.";
      errorEl.style.display = "";
      submitBtn.disabled = false;
      submitBtn.textContent = "Verify & Reset";
      return;
    }
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password: pw });
    if (error) {
      errorEl.textContent = "Wrong password. Try again.";
      errorEl.style.display = "";
      submitBtn.disabled = false;
      submitBtn.textContent = "Verify & Reset";
      return;
    }
    await clearMpin();
    modal.remove();
    document.body.style.overflow = "";
    mpinPending = false;
    mpinEntry = "";
    render();
    setTimeout(showMpinSetupModal, 400);
  });
}

function showMpinSetupModal() {
  if (document.getElementById("mpin-setup-modal")) return;
  if (isDemoUser()) return;
  let pin1 = "";
  const modal = document.createElement("div");
  modal.id = "mpin-setup-modal";
  modal.className = "rules-modal-overlay";
  modal.style.alignItems = "center";
  const render = () => {
    const dots = Array.from({ length: 4 }, (_, i) =>
      `<div class="mpin-dot ${i < pin1.length ? "mpin-dot-filled" : ""}"></div>`
    ).join("");
    const keys = [1,2,3,4,5,6,7,8,9,"","0","⌫"];
    const pad = keys.map(k => k === ""
      ? `<div></div>`
      : `<button class="mpin-key mpin-key-sm" data-setup-key="${k}" type="button">${k}</button>`
    ).join("");
    modal.innerHTML = `
      <div style="background:var(--panel);border-radius:20px;padding:28px 24px 24px;width:288px;text-align:center;box-shadow:0 24px 60px rgba(28,28,46,0.22);">
        <h3 style="margin:0 0 6px;font-size:17px;font-weight:700;color:var(--ink);">Set your MPIN</h3>
        <p style="margin:0 0 20px;font-size:13px;color:var(--muted);line-height:1.45;">Choose a 4-digit PIN for quick access next time</p>
        <div class="mpin-dots" style="margin-bottom:20px;">${dots}</div>
        <div class="mpin-pad mpin-pad-sm">${pad}</div>
        <button class="text-link" id="mpin-setup-skip" type="button" style="margin-top:16px;font-size:12px;color:var(--muted);">Skip for now</button>
      </div>`;
    modal.querySelector("#mpin-setup-skip").addEventListener("click", () => {
      modal.remove();
      document.body.style.overflow = "";
    });
    modal.querySelectorAll("[data-setup-key]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const k = btn.dataset.setupKey;
        if (k === "⌫") { pin1 = pin1.slice(0, -1); render(); return; }
        if (pin1.length < 4) pin1 += k;
        if (pin1.length === 4) {
          await saveMpin(pin1);
          modal.remove();
          document.body.style.overflow = "";
          showToast("MPIN set! Use it next time you open the app.");
        } else { render(); }
      });
    });
  };
  render();
  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";
}

// ── Form / event wiring ─────────────────────────────────────────────────────

document.addEventListener("submit", async (event) => {
  const form = event.target.closest("[data-form]");
  if (!form) return;
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  const type = form.dataset.form;
  if (isDemoUser() && !["login", "signup", "reset", "set-new-password"].includes(type)) {
    showToast(DEMO_VIEW_ONLY_MSG);
    return;
  }
  setFormLoading(form, true);
  try {
    if (type === "login") await login(data);
    if (type === "signup") await signup(data);
    if (type === "reset") await resetPassword(data);
    if (type === "set-new-password") await setNewPassword(data);
    if (type === "loan-request") await requestLoan(data);
    if (type === "manual-loan") await addManualLoan(data);
    if (type === "save-profile-info") await saveProfileInfo(data);
    if (type === "save-nominee") await saveNominee(data);
    if (type === "change-mpin") {
      if (data.new_mpin !== data.confirm_mpin) throw new Error("MPINs do not match.");
      if (!/^\d{4}$/.test(data.new_mpin)) throw new Error("MPIN must be exactly 4 digits.");
      await saveMpin(data.new_mpin);
      showToast("MPIN updated successfully.");
      form.reset();
    }
    if (type === "start-next-year") await startNextYear(data);
    if (type === "add-demo-user") await addDemoUser(data);
    if (type === "update-max-loan") {
      const maxLoan = Number(data.maxLoan);
      if (!maxLoan || maxLoan < 0) throw new Error("Enter a valid loan amount.");
      await liveQuery(supabaseClient.from("settings").upsert({ id: "loan_settings", value: { maxLoanPerMember: maxLoan } }, { onConflict: "id" }));
      await loadLiveState();
      showToast(`Max loan updated to ${money(maxLoan)}.`);
      render();
    }
    if (type === "add-rule") {
      const section = (data.section || "").trim();
      const item = (data.item || "").trim();
      if (!section || !item) throw new Error("Section and rule text are required.");
      if (!liveBackendReady) throw new Error("Live backend required.");
      const maxOrder = Math.max(0, ...state.rules.filter((r) => r.section === section).map((r) => r.sort_order || 0));
      await liveQuery(supabaseClient.from("rules").insert({ section, item, sort_order: maxOrder + 1 }));
      await loadLiveState();
      render();
      showToast("Rule added.");
    }
  } catch (error) {
    showToast(error.message || "Something went wrong.");
    setFormLoading(form, false);
  }
});

async function login(data) {
  const phone = requireValidPhone(data.phone);
  if (liveBackendReady) {
    const authEmail = await resolveAuthEmail(phone);
    // Drop any previously-cached MPIN identity so only the freshly authenticated
    // user can be cached (loadLiveState re-caches them if they have an MPIN).
    clearMpinIdentity();
    await liveQuery(supabaseClient.auth.signInWithPassword({
      email: authEmail,
      password: data.password,
    }));
    await loadLiveState();
    const member = currentUser();
    const { data: authData } = await supabaseClient.auth.getUser();
    const profile = state.members.find((item) => item.authUserId === authData?.user?.id);
    if (!member) {
      if (!profile) {
        await liveQuery(supabaseClient.rpc("register_profile", {
          p_full_name: "",
          p_phone: phone,
        }));
        await loadLiveState();
        const claimedMember = currentUser();
        if (claimedMember) {
          await addLiveAudit(`${claimedMember.name} logged in.`, "login");
          await loadLiveState();
          state.activeTab = "dashboard";
          render();
          return;
        }
      }
      if (profile && profile.status === "exited") {
        await supabaseClient.auth.signOut();
        state.currentUserId = null;
        showToast("Your access has been revoked. Use the Signup form to re-request access.");
        render();
        return;
      }
      if (profile && profile.status !== "active" && profile.status !== "demo") {
        await supabaseClient.auth.signOut();
        state.currentUserId = null;
        showToast("Account is pending admin approval.");
        render();
        return;
      }
      showToast("Profile not found. Please signup first.");
      return;
    }
    if (member.status === "exited") {
      await supabaseClient.auth.signOut();
      state.currentUserId = null;
      showToast("Your access has been revoked. Use the Signup form to re-request access.");
      render();
      return;
    }
    if (member.status !== "active" && member.status !== "demo") {
      await supabaseClient.auth.signOut();
      state.currentUserId = null;
      showToast("Account is pending admin approval.");
      render();
      return;
    }
    await addLiveAudit(`${member.name} logged in.`, "login");
    await loadLiveState();
    state.activeTab = "dashboard";
    if (mpinSet()) {
      mpinPending = true;
      render();
      return;
    }
    render();
    setTimeout(showMpinSetupModal, 600);
    return;
  }

  const member = state.members.find((item) => item.phone === phone && item.password === data.password);
  if (!member) {
    showToast("Invalid phone or password.");
    return;
  }
  if (member.status !== "active") {
    showToast("Account is pending admin approval.");
    return;
  }
  state.currentUserId = member.id;
  state.activeTab = "dashboard";
  state.audit.push({ id: uid("a"), date: today(), text: `${member.name} logged in.` });
  saveState();
  render();
  setTimeout(showMeetingWelcome, 600);
}

async function signup(data) {
  const phone = requireValidPhone(data.phone);
  const name = data.name.trim();
  if (!name) {
    throw new Error("Enter member name.");
  }

  if (liveBackendReady) {
    const signupEmail = (data.email || "").trim().toLowerCase() || phoneEmail(phone);
    const { error: signUpError } = await supabaseClient.auth.signUp({
      email: signupEmail,
      password: data.password,
    });
    if (signUpError) {
      const msg = signUpError.message?.toLowerCase() || "";
      if (msg.includes("already registered") || msg.includes("already exists") || signUpError.status === 422) {
        // Auth account exists — member was previously revoked and is re-registering.
        // Sign in with their credentials to get a session so register_profile can run.
        const resolvedEmail = await resolveAuthEmail(phone);
        const { error: signInError } = await supabaseClient.auth.signInWithPassword({
          email: resolvedEmail,
          password: data.password,
        });
        if (signInError) {
          throw new Error("Your account exists with a different password. Use your original password to re-register, or contact Manjunath Banakar.");
        }
      } else {
        throw signUpError;
      }
    }
    await liveQuery(supabaseClient.rpc("register_profile", {
      p_full_name: name,
      p_phone: phone,
      p_email: signupEmail,
    }));
    if (data.dob) {
      const { data: authUser } = await supabaseClient.auth.getUser();
      if (authUser?.user) {
        await supabaseClient.from("profiles").update({ dob: data.dob }).eq("auth_user_id", authUser.user.id);
      }
    }
    if (data.avatar instanceof File && data.avatar.size > 0) {
      const { data: authUser } = await supabaseClient.auth.getUser();
      if (authUser?.user) {
        const { data: profile } = await supabaseClient.from("profiles").select("id").eq("auth_user_id", authUser.user.id).single();
        if (profile?.id) await uploadAvatarPhoto(data.avatar, profile.id).catch(() => {});
      }
    }
    await supabaseClient.auth.signOut();
    await loadLiveState();
    showToast(phone === PRESIDENT_PHONE ? "President signup complete. Login now." : "Signup sent to admin for approval.");
    renderAuth("login");
    return;
  }

  if (state.members.some((member) => member.phone === phone) || state.signupRequests.some((request) => request.phone === phone)) {
    showToast("Phone number already exists or is pending.");
    return;
  }
  state.signupRequests.push({ id: uid("s"), name, phone, password: data.password, date: today() });
  state.audit.push({ id: uid("a"), date: today(), text: `Signup requested by ${name}.` });
  saveState();
  showToast("Signup request sent to admin.");
  renderAuth("login");
}

async function resetPassword(data) {
  if (liveBackendReady) {
    const input = (data.phone_or_email || "").trim();
    if (!input) throw new Error("Enter your phone number or email.");
    let email;
    if (input.includes("@")) {
      email = input.toLowerCase();
    } else {
      const phone = requireValidPhone(input);
      email = await resolveAuthEmail(phone);
    }
    await liveQuery(supabaseClient.auth.resetPasswordForEmail(email, {
      redirectTo: "https://manjunathbscloud.github.io/banaFinClub/",
    }));
    showToast("Password reset email sent. Check your inbox.");
    renderAuth("login");
    return;
  }

  state.audit.push({ id: uid("a"), date: today(), text: `Password reset requested for ${data.phone_or_email || "unknown"}.` });
  saveState();
  showToast("Reset request recorded. Backend OTP will be connected later.");
}

async function setNewPassword(data) {
  if (!data.password || data.password.length < 6) throw new Error("Password must be at least 6 characters.");
  await liveQuery(supabaseClient.auth.updateUser({ password: data.password }));
  await supabaseClient.auth.signOut();
  showToast("Password updated. Please login with your new password.");
  renderAuth("login");
}

function emiMaxTenure(principal) {
  if (principal <= 100000) return 12;
  if (principal <= 200000) return 18;
  if (principal <= 300000) return 24;
  return 24;
}

function updateEmiPreview() {
  const previewEl = document.getElementById("lr-emi-preview");
  if (!previewEl) return;
  const amountEl = document.getElementById("lr-amount");
  const tenureEl = document.getElementById("lr-tenure");
  const tenureHintEl = document.getElementById("lr-tenure-hint");
  const tenureRow = document.getElementById("lr-tenure-row");
  if (!amountEl || !tenureEl || tenureRow?.style.display === "none") { previewEl.innerHTML = ""; return; }
  const principal = Number(amountEl.value);
  const maxTenure = emiMaxTenure(principal);
  tenureEl.max = maxTenure;
  if (tenureHintEl) tenureHintEl.textContent = `Maximum ${maxTenure} months for this loan amount.`;
  const tenure = Math.min(Number(tenureEl.value), maxTenure);
  if (tenureEl.value && Number(tenureEl.value) > maxTenure) tenureEl.value = maxTenure;
  if (!principal || !tenure || tenure < 1) { previewEl.innerHTML = ""; return; }
  const { emiAmount } = calcEmi(principal, tenure);
  previewEl.innerHTML = `EMI: <strong>${money(emiAmount)}/month</strong> for ${tenure} months`;
}

async function toggleEmiEnabled() {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const newVal = !state.settings.emiEnabled;
  await liveQuery(supabaseClient.from("settings").upsert({
    id: "emi_settings",
    value: { enabled: newVal, interestRate: Number(state.settings.emiLoanInterestRateMonthly || 1.25) },
  }));
  await loadLiveState();
  showToast(`EMI loans ${newVal ? "enabled" : "disabled"}.`);
  render();
}

async function sendPaymentReminder() {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const month = currentMonth();
  const monthLabel = new Date().toLocaleString("en-IN", { month: "long", year: "numeric" });
  const members = depositMembers();
  const unpaid = members.filter(m =>
    !state.monthlyPayments.find(p => p.memberId === m.id && p.month === month && p.status === "paid")
  );
  if (!unpaid.length) { showToast("All members have paid this month."); return; }

  const unpaidNames = unpaid.map(m => m.name).join(", ");

  // In-app + email → all active members
  await notifyAllActiveMembers(
    "payment_reminder",
    "Monthly Payment Reminder",
    `${unpaidNames} ${unpaid.length === 1 ? "has" : "have"} not paid their monthly deposit for ${monthLabel}. Please ensure timely payments.`
  );

  showToast(`Reminder noted — ${unpaid.length} member${unpaid.length !== 1 ? "s" : ""} yet to pay. (SMS disabled)`);
}

async function togglePartialRepaymentEnabled() {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const newVal = !state.settings.partialRepaymentEnabled;
  await liveQuery(supabaseClient.from("settings").upsert({
    id: "partial_repayment_settings",
    value: { enabled: newVal },
  }));
  await loadLiveState();
  showToast(`Partial repayment ${newVal ? "enabled" : "disabled"}.`);
  render();
}

function showDueBreakdownSheet() {
  const existing = document.getElementById("due-breakdown-sheet");
  if (existing) existing.remove();

  const user = currentUser();
  if (!user) return;

  // Display only. Uses the same month as the Monthly Due tile (memberMonthlyDue): the new
  // year's first month once it has been started but not yet begun, otherwise this month.
  const month      = currentMonth() < activeYearCutoffMonth() ? activeYearCutoffMonth() : currentMonth();
  const deposit    = expectedMonthlyDeposit(user, month);
  const interest   = memberMonthlyInterest(user.id);
  const emi        = memberEmiMonthly(user);
  const total      = deposit + interest + emi;
  const isFirst    = month === activeYearCutoffMonth();
  const renewalFee = isFirst ? Number(state.settings.activeYearRenewalFeePerMember || 0) : 0;
  const payment    = state.monthlyPayments.find((p) => p.memberId === user.id && p.month === month);
  const isPaid     = payment?.status === "paid";

  const row = (label, amount, color = "var(--ink)") =>
    amount > 0 ? `
      <div style="display:flex;align-items:center;justify-content:space-between;padding:11px 16px;border-bottom:1px solid var(--border,#f0f0f0);">
        <span style="font-size:14px;color:var(--muted);">${label}</span>
        <span style="font-size:14px;font-weight:700;font-variant-numeric:tabular-nums;color:${color};">${money(amount)}</span>
      </div>` : "";

  const modal = document.createElement("div");
  modal.id = "due-breakdown-sheet";
  modal.className = "rules-modal-overlay";
  modal.innerHTML = `
    <div class="rules-modal-sheet" style="max-width:420px;border-radius:24px 24px 0 0;">
      <div class="rules-modal-header" style="border-bottom:1px solid var(--border,#e5e7eb);">
        <div>
          <h3 style="margin:0;font-size:15px;font-weight:700;">Monthly Due Breakdown</h3>
          <p style="margin:3px 0 0;font-size:12px;color:var(--muted);">${fmtMonthYearShort(month)}</p>
        </div>
        <button class="rules-modal-close" onclick="document.getElementById('due-breakdown-sheet')?.remove();document.body.style.overflow='';">✕</button>
      </div>
      <div style="padding:8px 0 24px;">
        ${row("Monthly Deposit", deposit - renewalFee)}
        ${row("Renewal Fee (Year Start)", renewalFee, "#b45309")}
        ${row("Loan Interest", interest, "#dc2626")}
        ${row("EMI Payment", emi, "#2563eb")}
        <div style="display:flex;align-items:center;justify-content:space-between;padding:13px 16px;margin-top:2px;">
          <span style="font-size:15px;font-weight:700;color:var(--ink);">Total Due</span>
          <span style="font-size:18px;font-weight:800;font-variant-numeric:tabular-nums;color:var(--ink);">${money(total)}</span>
        </div>
        ${isPaid ? `<div style="margin:0 16px;padding:10px 14px;background:#dcfce7;border-radius:8px;font-size:13px;font-weight:600;color:#15803d;text-align:center;">✓ Paid for ${fmtMonthYearShort(month)}</div>` : ""}
        ${!isPaid && total > 0 && !isDemoUser() ? `
          <div style="margin:4px 16px 0;">
            <button class="primary" type="button" data-action="pay-now" data-amount="${total}" data-month="${month}" style="width:100%;font-size:15px;">Pay ${money(total)} now</button>
            <p style="margin:8px 0 0;font-size:11.5px;color:var(--muted);text-align:center;line-height:1.5;">Opens your UPI app (GPay, PhonePe, Paytm…) with the amount filled in. After paying, share the screenshot with the admin.</p>
          </div>` : ""}
      </div>
    </div>`;
  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";
  modal.addEventListener("click", e => { if (e.target === modal) { modal.remove(); document.body.style.overflow = ""; } });
}

function showLoanDetailModal(loanId) {
  const loan = state.loans.find(l => l.id === loanId);
  if (!loan) return;
  const member = state.members.find(m => loanBelongsToMember(loan, m)) || state.allMembers.find(m => loanBelongsToMember(loan, m));
  const memberName = loanMemberName(loan);

  // Generate month list from loan start to current month
  function monthsBetween(from, to) {
    const months = [];
    const [fy, fm] = from.slice(0, 7).split("-").map(Number);
    const [ty, tm] = to.split("-").map(Number);
    let y = fy, m = fm;
    while (y < ty || (y === ty && m <= tm)) {
      months.push(`${y}-${String(m).padStart(2, "0")}`);
      m++;
      if (m > 12) { m = 1; y++; }
    }
    return months;
  }

  const loanStart = (loan.from || "").slice(0, 7);
  const months = loanStart ? monthsBetween(loanStart, currentMonth()) : [];
  const LIVE_CUTOFF = "2026-11"; // from Year 7 onwards regular loans use loan_interest_payments
  // EMI loans have no separate interest record (the EMI is part of the monthly payment),
  // so every month of an EMI loan is read from monthly_payments.
  const isEmiLoan = loan.loanType === "emi" || loan.notes === "emi_entry";
  // Catch-up EMI (emi_entry): the EMI counts as deposit, no interest.
  // New EMI loans: each EMI = principal (loan repayment) + interest, read from the loan_emis schedule.
  const isLegacyEmi = loan.notes === "emi_entry";
  const emiSchedule = loan.loanType === "emi" && !isLegacyEmi
    ? (state.loanEmis || []).filter(e => e.loanId === loanId).sort((a, b) => a.emiNumber - b.emiNumber)
    : [];
  const isNewEmi = emiSchedule.length > 0;
  const monthlyInt = isEmiLoan ? (Number(loan.emiAmount) || loanMonthlyInterest(loan)) : loanMonthlyInterest(loan);
  const emiTenure = loan.tenureMonths || (loan.notes === "emi_entry" ? 18 : 1);
  const useInterestRecords = (mo) => mo >= LIVE_CUTOFF && !isEmiLoan;
  const interestRecord = (mo) => state.loanInterestPayments.find(p => p.loanId === loanId && p.month === mo);
  const paidViaMonthly = (mo) => Boolean(state.monthlyPayments.find(p =>
    (p.memberId === loan.memberId || (member && p.memberId === member.id)) &&
    p.month === mo && p.status === "paid"
  ));
  const isMonthPaid = (mo) => (useInterestRecords(mo) ? Boolean(interestRecord(mo)) : paidViaMonthly(mo));

  const MON_SHORT = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
  const emiStatus = (e) => e.status === "paid" ? "paid" : (e.dueMonth < currentMonth() ? "missed" : "pending");
  const rows = isNewEmi ? emiSchedule.map(e => {
    const status = emiStatus(e);
    const [yr, mn] = String(e.dueMonth).split("-");
    const dotColor = status === "paid" ? "#22c55e" : status === "missed" ? "#ef4444" : "#d1d5db";
    const statusText = status === "paid" ? "Paid" : status === "missed" ? "Missed" : "Pending";
    const statusColor = status === "paid" ? "#15803d" : status === "missed" ? "#b91c1c" : "#9ca3af";
    return `
      <div style="display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--border,#f0f0f0);">
        <span style="width:7px;height:7px;border-radius:50%;background:${dotColor};flex-shrink:0;"></span>
        <span style="width:22px;font-size:11px;color:var(--muted);font-weight:700;">${e.emiNumber}</span>
        <span style="flex:1;font-size:13px;color:var(--ink);">${MON_SHORT[Number(mn)-1]} ${yr}</span>
        <span style="display:flex;flex-direction:column;align-items:flex-end;gap:1px;">
          <span style="font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;color:${status === "paid" ? "var(--ink)" : "var(--muted)"};">${money(e.amount)}</span>
          <span style="font-size:10px;color:var(--muted);font-variant-numeric:tabular-nums;">P ${money(e.principalPart)} · I ${money(e.interestPart)}</span>
        </span>
        <span style="font-size:11px;font-weight:600;color:${statusColor};min-width:46px;text-align:right;">${statusText}</span>
      </div>`;
  }).join("") : months.map(mo => {
    let intAmt = 0;
    let status = "pending";

    if (useInterestRecords(mo)) {
      const rec = interestRecord(mo);
      if (rec) { intAmt = rec.amount; status = "paid"; }
      else if (mo < currentMonth()) status = "missed";
    } else {
      if (paidViaMonthly(mo)) { intAmt = monthlyInt; status = "paid"; }
      else if (mo < currentMonth()) status = "missed";
    }

    const [yr, mn] = mo.split("-");
    const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
    const label = `${MON[Number(mn)-1]} ${yr}`;
    const dotColor = status === "paid" ? "#22c55e" : status === "missed" ? "#ef4444" : "#d1d5db";
    const amtColor = status === "paid" ? "var(--ink)" : "var(--muted)";
    const statusText = status === "paid" ? "Paid" : status === "missed" ? "Missed" : "Pending";
    const statusColor = status === "paid" ? "#15803d" : status === "missed" ? "#b91c1c" : "#9ca3af";
    return `
      <div style="display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--border,#f0f0f0);">
        <span style="width:7px;height:7px;border-radius:50%;background:${dotColor};flex-shrink:0;"></span>
        <span style="flex:1;font-size:13px;color:var(--ink);">${label}</span>
        <span style="font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;color:${amtColor};">${money(status === "paid" ? intAmt : monthlyInt)}</span>
        <span style="font-size:11px;font-weight:600;color:${statusColor};min-width:38px;text-align:right;">${statusText}</span>
      </div>`;
  }).join("");

  const paidEmis = emiSchedule.filter(e => e.status === "paid");
  const totalIntPaid = isNewEmi
    ? paidEmis.reduce((s, e) => s + Number(e.interestPart || 0), 0)
    : months.reduce((s, mo) => s + (useInterestRecords(mo)
      ? Number(interestRecord(mo)?.amount || 0)
      : (paidViaMonthly(mo) ? monthlyInt : 0)), 0);
  const emiPrincipalRepaid = paidEmis.reduce((s, e) => s + Number(e.principalPart || 0), 0);

  const partials = (state.loanPartialPayments || []).filter(p => p.loanId === loanId);

  const outstanding = loanOutstanding(loan);
  const renewalDate = loanRenewalDate(loan);
  const extCount = (state.extensionRequests || []).filter(r => r.loanId === loanId && r.status === "approved").length;
  const pastYears = (state.loanHistory || []).filter(h => h.loanId === loanId);

  const paidCount  = isNewEmi ? paidEmis.length : months.filter(isMonthPaid).length;
  const missedCount = isNewEmi
    ? emiSchedule.filter(e => emiStatus(e) === "missed").length
    : months.filter(mo => mo < currentMonth() && !isMonthPaid(mo)).length;

  const modal = document.createElement("div");
  modal.id = "loan-detail-modal";
  modal.className = "rules-modal-overlay";
  modal.innerHTML = `
    <div class="rules-modal-sheet" style="max-width:520px;border-radius:24px 24px 0 0;overflow:hidden;">
      <div class="rules-modal-header" style="border-bottom:1px solid var(--border,#e5e7eb);">
        <div>
          <h3 style="margin:0;font-size:15px;font-weight:700;">💳 ${escapeHtml(memberName)}</h3>
          <p style="margin:3px 0 0;font-size:12px;color:var(--muted);">Loan Detail · ${fmtMonthYearShort(loan.from)} → ${fmtMonthYearShort(renewalDate)}</p>
        </div>
        <button class="rules-modal-close" onclick="document.getElementById('loan-detail-modal')?.remove();document.body.style.overflow='';">✕</button>
      </div>

      <div style="overflow-y:auto;max-height:calc(90vh - 60px);padding:14px 16px 24px;">

        <!-- Key figures strip -->
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px;margin-bottom:14px;">
          <div style="background:#eff6ff;border-radius:10px;padding:10px 12px;">
            <div style="font-size:10px;color:#3b82f6;font-weight:600;text-transform:uppercase;letter-spacing:.04em;">Principal</div>
            <div style="font-size:16px;font-weight:800;color:#1d4ed8;margin-top:2px;">${money(loan.amount)}</div>
          </div>
          <div style="background:${outstanding > 0 ? "#fef2f2" : "#f0fdf4"};border-radius:10px;padding:10px 12px;">
            <div style="font-size:10px;color:${outstanding > 0 ? "#ef4444" : "#22c55e"};font-weight:600;text-transform:uppercase;letter-spacing:.04em;">Outstanding</div>
            <div style="font-size:16px;font-weight:800;color:${outstanding > 0 ? "#dc2626" : "#16a34a"};margin-top:2px;">${money(outstanding)}</div>
          </div>
          <div style="background:#f0fdf4;border-radius:10px;padding:10px 12px;">
            <div style="font-size:10px;color:#22c55e;font-weight:600;text-transform:uppercase;letter-spacing:.04em;">${isLegacyEmi ? "EMIs Paid" : "Int. Paid"}</div>
            <div style="font-size:16px;font-weight:800;color:#16a34a;margin-top:2px;">${isLegacyEmi ? `${Number(loan.emisPaid || 0)} / ${emiTenure}` : money(totalIntPaid)}</div>
          </div>
        </div>

        <!-- Loan meta row -->
        <div style="display:flex;flex-wrap:wrap;gap:6px 14px;font-size:12px;color:var(--muted);margin-bottom:14px;padding:10px 12px;background:var(--surface-alt,#f8fafc);border-radius:8px;">
          ${isLegacyEmi ? `
          <span>EMI <strong style="color:var(--ink);">${money(monthlyInt)}/mo</strong></span>
          <span>·</span>
          <span>No interest · <strong style="color:var(--ink);">EMI counts as deposit</strong></span>` : isEmiLoan ? `
          <span>EMI <strong style="color:var(--ink);">${money(monthlyInt)}/mo</strong></span>
          <span>·</span>
          <span>Rate <strong style="color:var(--ink);">${loan.interestRateMonthly}%/mo flat</strong></span>
          <span>·</span>
          <span>EMIs paid <strong style="color:var(--ink);">${Number(loan.emisPaid || 0)} of ${emiTenure}</strong></span>
          <span>·</span>
          <span>Principal repaid <strong style="color:var(--ink);">${money(emiPrincipalRepaid)}</strong></span>` : `
          <span>Interest <strong style="color:var(--ink);">${money(monthlyInt)}/mo</strong></span>
          <span>·</span>
          <span>Rate <strong style="color:var(--ink);">${loan.interestRateMonthly}%/mo</strong></span>
          <span>·</span>
          <span>Principal paid <strong style="color:var(--ink);">${money(loan.principalPaid)}</strong></span>`}
          ${extCount > 0 ? `<span>·</span><span>Extended <strong style="color:var(--ink);">${extCount} time${extCount > 1 ? "s" : ""}</strong></span>` : ""}
          ${loan.originalFrom && String(loan.originalFrom).slice(0, 10) !== String(loan.from || "").slice(0, 10) ? `<span>·</span><span>First taken <strong style="color:var(--ink);">${fmtMonthYearShort(loan.originalFrom)}</strong></span>` : ""}
        </div>

        <!-- Monthly interest history -->
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;">
          <h4 style="margin:0;font-size:13px;font-weight:700;color:var(--ink);">${isLegacyEmi ? "Monthly EMI (deposit)" : isNewEmi ? "EMI Schedule" : "Monthly Interest"}</h4>
          <div style="display:flex;gap:6px;">
            <span style="font-size:11px;background:#dcfce7;color:#15803d;padding:2px 8px;border-radius:20px;font-weight:600;">${paidCount} paid</span>
            ${missedCount > 0 ? `<span style="font-size:11px;background:#fee2e2;color:#b91c1c;padding:2px 8px;border-radius:20px;font-weight:600;">${missedCount} missed</span>` : ""}
          </div>
        </div>
        <div style="border:1px solid var(--border,#e5e7eb);border-radius:10px;overflow:hidden;margin-bottom:16px;">
          ${rows || `<div style="padding:16px;text-align:center;color:var(--muted);font-size:13px;">No records yet.</div>`}
        </div>

        <!-- Partial repayments -->
        <h4 style="margin:0 0 8px;font-size:13px;font-weight:700;color:var(--ink);">Partial Repayments</h4>
        <div style="border:1px solid var(--border,#e5e7eb);border-radius:10px;overflow:hidden;">
          ${partials.length ? partials.map(p => `
            <div style="display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--border,#f0f0f0);">
              <span style="width:7px;height:7px;border-radius:50%;background:#3b82f6;flex-shrink:0;"></span>
              <span style="flex:1;font-size:13px;color:var(--muted);">${p.paidOn || ""}</span>
              <span style="font-size:13px;font-weight:700;color:#2563eb;">${money(p.amount)}</span>
              <span style="font-size:11px;font-weight:600;color:#6b7280;">Principal</span>
            </div>`).join("") :
            `<div style="padding:14px;text-align:center;color:var(--muted);font-size:13px;">No partial repayments recorded.</div>`
          }
        </div>

        ${pastYears.length ? `
        <h4 style="margin:16px 0 8px;font-size:13px;font-weight:700;color:var(--ink);">Past years</h4>
        <div style="border:1px solid var(--border,#e5e7eb);border-radius:10px;overflow:hidden;">
          ${pastYears.map(h => `
            <div style="display:flex;align-items:center;gap:10px;padding:9px 14px;border-bottom:1px solid var(--border,#f0f0f0);">
              <span style="flex:1;font-size:13px;color:var(--ink);">${escapeHtml(h.year)}</span>
              <span style="font-size:13px;font-weight:600;font-variant-numeric:tabular-nums;color:var(--ink);">${money(h.totalPaid)}</span>
              <span style="font-size:11px;font-weight:600;color:var(--muted);min-width:96px;text-align:right;">${escapeHtml(h.status)}</span>
            </div>`).join("")}
        </div>` : ""}

      </div>
    </div>`;
  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";
  modal.addEventListener("click", e => { if (e.target === modal) { modal.remove(); document.body.style.overflow = ""; } });
}

function showPartialPaymentModal(loanId) {
  const existing = document.getElementById("partial-payment-modal");
  if (existing) existing.remove();

  const loan = state.loans.find(l => l.id === loanId);
  if (!loan) return;
  const { outstanding, minPartial, maxPartial, mustClear: isFinalClearance } = partialRepaymentRule(loan);
  const memberName = loanMemberName(loan);

  const modal = document.createElement("div");
  modal.id = "partial-payment-modal";
  modal.className = "rules-modal-overlay";
  modal.innerHTML = `
    <div class="rules-modal-sheet" style="max-width:400px;border-radius:24px 24px 0 0;">
      <div class="rules-modal-header">
        <div>
          <h3 style="margin:0;">${isFinalClearance ? "Final Loan Clearance" : "Record Partial Repayment"}</h3>
          <p style="margin:4px 0 0;">${escapeHtml(memberName)} · Outstanding ${money(outstanding)}</p>
        </div>
        <button class="rules-modal-close" data-action="close-partial-payment-modal">✕</button>
      </div>
      <div style="padding:20px;">
        ${isFinalClearance ? `<div style="background:#fef9ec;border:1.5px solid #fbbf24;border-radius:10px;padding:12px 14px;margin-bottom:14px;font-size:13px;color:#92400e;line-height:1.5;">
          Remaining balance is <strong>${money(outstanding)}</strong>. A part payment must be at least ${money(minPartial)} and leave at least ${money(minPartial)} (30% each), which isn't possible now, so the full amount closes the loan.
        </div>` : ""}
        <div style="margin-bottom:14px;">
          <label style="font-size:13px;font-weight:600;color:var(--text);display:block;margin-bottom:6px;">Amount Repaid (₹)</label>
          <input id="partial-payment-amount" type="number" min="${isFinalClearance ? outstanding : minPartial}" max="${outstanding}" step="1"
            value="${isFinalClearance ? outstanding : ""}"
            placeholder="${isFinalClearance ? money(outstanding) : "Min " + money(minPartial)}"
            ${isFinalClearance ? 'readonly style="width:100%;padding:10px 12px;border:1.5px solid #fbbf24;border-radius:10px;font-size:15px;background:#fef9ec;color:var(--text);box-sizing:border-box;font-weight:700;"' : 'style="width:100%;padding:10px 12px;border:1.5px solid #e5e7eb;border-radius:10px;font-size:15px;background:var(--panel);color:var(--text);box-sizing:border-box;"'} />
          <p style="font-size:12px;color:var(--muted);margin:6px 0 0;">${isFinalClearance ? "This payment will fully close the loan." : "Part payment: " + money(minPartial) + " – " + money(maxPartial) + " (at least 30% must stay) · or " + money(outstanding) + " to close the loan"}</p>
        </div>
        <div style="margin-bottom:20px;">
          <label style="font-size:13px;font-weight:600;color:var(--text);display:block;margin-bottom:6px;">Date of Payment</label>
          <input id="partial-payment-date" type="date" value="${today()}"
            style="width:100%;padding:10px 12px;border:1.5px solid #e5e7eb;border-radius:10px;font-size:15px;background:var(--panel);color:var(--text);box-sizing:border-box;" />
        </div>
        <button class="primary" data-action="submit-partial-payment" data-loan-id="${loanId}" type="button" style="width:100%;margin-bottom:10px;">${isFinalClearance ? "✓ Pay & Close Loan" : "✓ Record Payment"}</button>
        <button class="secondary" data-action="close-partial-payment-modal" type="button" style="width:100%;">Cancel</button>
      </div>
    </div>`;

  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";
  modal.addEventListener("click", (e) => {
    if (e.target === modal) { modal.remove(); document.body.style.overflow = ""; }
  });
}

async function recordPartialPayment(loanId, amount, date) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const loan = state.loans.find(l => l.id === loanId);
  if (!loan) { showToast("Loan not found."); return; }
  const outstanding = loanOutstanding(loan);
  const ruleError = partialRepaymentError(loan, amount);
  if (ruleError) { showToast(ruleError); return; }
  const isFinalClearance = amount >= outstanding - 0.5;
  // Fetch the live principal_paid from DB to avoid TOCTOU with concurrent sessions
  const { data: freshRow } = await supabaseClient.from("current_loans").select("principal_paid").eq("id", loanId).single();
  const newPrincipalPaid = Number(freshRow?.principal_paid || 0) + amount;
  if (isFinalClearance) {
    const interestPaid = calculatedInterestPaid(loan, date);
    await liveQuery(supabaseClient.from("current_loans").update({
      principal_paid: loan.amount,
      interest_paid: interestPaid,
      status: "clear",
      closed_at: date,
    }).eq("id", loanId));
    await liveQuery(supabaseClient.from("loan_partial_payments").insert({
      loan_id: loanId, amount, paid_on: date, recorded_by: currentProfileId(),
    }));
    await insertStatement("credit", amount, `Final loan clearance — ${loanMemberName(loan)}`, loanId);
    await addLiveAudit(`Final clearance ${money(amount)} recorded for ${loanMemberName(loan)}. Loan closed.`, "partial_repayment_recorded");
  } else {
    await liveQuery(supabaseClient.from("current_loans").update({ principal_paid: newPrincipalPaid }).eq("id", loanId));
    await liveQuery(supabaseClient.from("loan_partial_payments").insert({
      loan_id: loanId, amount, paid_on: date, recorded_by: currentProfileId(),
    }));
    await insertStatement("credit", amount, `Partial loan repayment — ${loanMemberName(loan)}`, loanId);
    await addLiveAudit(`Partial repayment ${money(amount)} recorded for ${loanMemberName(loan)}.`, "partial_repayment_recorded");
  }
  document.getElementById("partial-payment-modal")?.remove();
  document.body.style.overflow = "";
  await loadLiveState();
  showToast(isFinalClearance ? `✓ Loan closed. Final payment of ${money(amount)} recorded.` : `✓ Partial repayment of ${money(amount)} recorded.`);
  render();
}

async function requestLoan(data) {
  const user = currentUser();
  const loanType = data.loan_type || "full";
  const tenureMonths = loanType === "emi" ? Number(data.tenure_months) : null;
  if (!Number(data.amount) || Number(data.amount) < 10000) throw new Error("Minimum loan amount is ₹10,000.");

  // Check max loan limit — show inline error below submit button
  const maxLoanLimit = Number(state.settings.maxLoanPerMember || 0);
  if (maxLoanLimit > 0) {
    const currentOutstanding = state.loans
      .filter(l => l.status === "active" && loanBelongsToMember(l, user))
      .reduce((s, l) => s + loanOutstanding(l), 0);
    const limitErr = document.getElementById("lr-limit-error");
    let errMsg = "";
    if (currentOutstanding >= maxLoanLimit) {
      errMsg = `⚠️ You have reached the maximum loan limit of ${money(maxLoanLimit)}. Your current outstanding is ${money(currentOutstanding)}. Please repay before applying again.`;
    } else if (currentOutstanding + Number(data.amount) > maxLoanLimit) {
      errMsg = `⚠️ This loan would exceed the maximum limit of ${money(maxLoanLimit)}. Your current outstanding is ${money(currentOutstanding)}, so you can borrow at most ${money(maxLoanLimit - currentOutstanding)}.`;
    }
    if (errMsg) {
      if (limitErr) { limitErr.textContent = errMsg; limitErr.style.display = "block"; }
      const lrForm = document.querySelector("[data-form='loan-request']");
      if (lrForm) setFormLoading(lrForm, false);
      return;
    }
    if (limitErr) limitErr.style.display = "none";
  }

  if (loanType === "emi") {
    if (!tenureMonths || tenureMonths < 1) throw new Error("Please enter a valid tenure (months).");
    const maxT = emiMaxTenure(Number(data.amount));
    if (tenureMonths > maxT) throw new Error(`Maximum tenure for ₹${Number(data.amount).toLocaleString("en-IN")} is ${maxT} months.`);
  }
  if (liveBackendReady) {
    await liveQuery(supabaseClient.from("loan_requests").insert({
      profile_id: user.id,
      amount: Number(data.amount),
      reason: data.reason.trim(),
      loan_type: loanType,
      tenure_months: tenureMonths,
    }));
    await addLiveAudit(`${user.name} requested loan ${money(data.amount)}${loanType === "emi" ? ` (EMI ${tenureMonths}mo)` : ""}.`, "loan_requested");
    const admins = state.members.filter(m => m.role === "president" && m.status === "active");
    for (const admin of admins) {
      // Notifications disabled — re-enable when ready
    }
    const allMemberBody = loanType === "emi"
      ? `${user.name} has applied for an EMI loan of ${money(Number(data.amount))} for ${tenureMonths} months. Pending admin approval.`
      : `${user.name} has applied for a loan of ${money(Number(data.amount))} (full repayment). Pending admin approval.`;
    await notifyAdmin("loan_requested", "New loan request", allMemberBody);
    await loadLiveState();
    showToast("Loan request submitted.");
    render();
    return;
  }

  state.loanRequests.push({ id: uid("q"), memberId: user.id, amount: Number(data.amount), reason: data.reason.trim(), status: "pending", date: today(), loanType, tenureMonths });
  state.audit.push({ id: uid("a"), date: today(), text: `${user.name} requested loan ${money(data.amount)}.` });
  saveState();
  showToast("Loan request submitted.");
  render();
}

async function addManualLoan(data) {
  if (!isAdmin()) throw new Error("Only admin can add current loans.");
  const memberName = String(data.memberName || "").trim();
  if (!memberName) throw new Error("Enter member name.");
  const memberPhone = requireValidPhone(data.memberPhone);
  const amount = parseRupeeAmount(data.amount);
  const loanDate = data.from || today();
  const renewalDate = data.renewalOrReturnDate || "";
  if (!Number.isFinite(amount) || amount <= 0) throw new Error("Enter a valid loan amount.");
  if (!renewalDate) throw new Error("Enter renewal date.");

  if (liveBackendReady) {
    await liveQuery(supabaseClient.from("current_loans").insert({
      member_name: memberName,
      member_phone: memberPhone,
      principal: amount,
      principal_paid: 0,
      interest_paid: 0,
      interest_rate_monthly: state.settings.loanInterestRateMonthly,
      status: "active",
      disbursed_at: loanDate,
      renewal_or_return_date: renewalDate,
      created_by: currentProfileId(),
    }));
    await addLiveAudit(`Added current loan ${money(amount)} for ${memberName}.`, "current_loan_added");
    await loadLiveState();
    showToast("Current loan added.");
    render();
    return;
  }

  state.loans.unshift({
    id: uid("l"),
    memberName,
    memberPhone,
    amount,
    principalPaid: 0,
    interestPaid: 0,
    interestRateMonthly: state.settings.loanInterestRateMonthly,
    from: loanDate,
    renewalOrReturnDate: renewalDate,
    status: "active",
  });
  state.audit.push({ id: uid("a"), date: today(), text: `Added current loan ${money(amount)} for ${memberName}.` });
  saveState();
  showToast("Current loan added.");
  render();
}

async function clearCurrentLoan(id) {
  if (!isAdmin()) throw new Error("Only admin can clear current loans.");
  const loan = state.loans.find((item) => item.id === id);
  if (!loan) throw new Error("Loan not found.");
  const closedAt = today();
  const interestPaid = calculatedInterestPaid(loan, closedAt);
  const remainingPrincipal = loanOutstanding(loan);
  const openModal = document.getElementById("loan-year-modal");
  const openYearKey = openModal?.dataset.yearKey || null;

  if (liveBackendReady) {
    await liveQuery(supabaseClient.from("current_loans").update({
      status: "clear",
      principal_paid: loan.amount,
      interest_paid: interestPaid,
      closed_at: closedAt,
    }).eq("id", id));
    await addLiveAudit(`Marked loan clear for ${loanMemberName(loan)}. Interest paid ${money(interestPaid)}.`, "current_loan_cleared");
    await _silentResetAcks();
    await loadLiveState();
    if (remainingPrincipal > 0) await insertStatement("credit", remainingPrincipal, `${loanMemberName(loan)} credited · loan cleared`, id);
    const loanOwner = state.members.find(m => loanBelongsToMember(loan, m));
    if (loanOwner) {
      await notifyMember(loanOwner.id, "loan_cleared", "Loan cleared ✓",
        `Hi ${loanOwner.name.split(" ")[0]}, your loan of ${money(loan.amount)} has been marked as cleared${remainingPrincipal > 0 ? ` (${money(remainingPrincipal)} received)` : ""}. No more interest from next month.`, id);
    }
    showToast("Loan marked clear.");
    render();
    if (openYearKey) showLoanYearModal(openYearKey);
    return;
  }

  loan.status = "clear";
  loan.principalPaid = loan.amount;
  loan.interestPaid = interestPaid;
  loan.closedAt = closedAt;
  state.audit.push({ id: uid("a"), date: today(), text: `Marked loan clear for ${loanMemberName(loan)}. Interest paid ${money(interestPaid)}.` });
  saveState();
  showToast("Loan marked clear.");
  render();
}

async function deleteCurrentLoan(id) {
  if (!isAdmin()) throw new Error("Only admin can delete current loans.");
  const loan = state.loans.find((item) => item.id === id);
  if (!loan) throw new Error("Loan not found.");

  if (liveBackendReady) {
    await liveQuery(supabaseClient.from("current_loans").delete().eq("id", id));
    await addLiveAudit(`Deleted current loan for ${loanMemberName(loan)}.`, "current_loan_deleted");
    await _silentResetAcks();
    await loadLiveState();
    showToast("Current loan deleted.");
    render();
    return;
  }

  state.loans = state.loans.filter((item) => item.id !== id);
  state.audit.push({ id: uid("a"), date: today(), text: `Deleted current loan for ${loanMemberName(loan)}.` });
  saveState();
  showToast("Current loan deleted.");
  render();
}

async function approveSignup(id) {
  const request = state.signupRequests.find((item) => item.id === id);
  if (!request) return;
  if (liveBackendReady) {
    await liveQuery(supabaseClient.from("profiles").update({
      status: "active",
      role: "member",
      approved_at: new Date().toISOString(),
      approved_by: currentProfileId(),
    }).eq("id", id));
    await addLiveAudit(`Approved new member ${request.name}.`, "member_approved");
    await notifyMember(id, "signup_approved", "Welcome to Banakar FinClub!", `Hi ${request.name}, your membership has been approved! You can now log in to the app.`);
    await loadLiveState();
    showToast("Member approved.");
    render();
    return;
  }

  state.members.push({ id: uid("m"), name: request.name, phone: request.phone, role: "member", status: "active", password: request.password });
  state.signupRequests = state.signupRequests.filter((item) => item.id !== id);
  state.audit.push({ id: uid("a"), date: today(), text: `Approved new member ${request.name}.` });
  saveState();
  showToast("Member approved.");
  render();
}

// Admin adds a demo user from the Members page. The add-demo-user Edge Function creates the
// login (user ID = phone number), saves the profile as "Demo N" with status "demo" (never
// counted as a member), keeps the real name in the admin-only demo_accounts table, and
// texts the app link, user ID and password to the person.
function showAddDemoUserModal() {
  if (!isAdmin() || !liveBackendReady) return;
  document.getElementById("add-demo-modal")?.remove();
  const letters = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const suggested = Array.from({ length: 8 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
  const modal = document.createElement("div");
  modal.id = "add-demo-modal";
  modal.className = "demo-add-overlay";
  modal.innerHTML = `
    <div class="demo-add-dialog" role="dialog" aria-modal="true" aria-labelledby="demo-add-title">
      <div class="demo-add-head">
        <div>
          <h3 id="demo-add-title">Add demo user</h3>
          <p>They can view the app and play games. Members see them as "Demo".</p>
        </div>
        <button class="demo-add-close" type="button" data-close-demo aria-label="Close">✕</button>
      </div>
      <form data-form="add-demo-user" class="demo-add-form" novalidate>
        <label class="field"><span>Full name</span>
          <input id="demo-name" name="name" type="text" required autocomplete="off" placeholder="Their real name" /></label>
        <label class="field"><span>Mobile number (user ID)</span>
          <input id="demo-phone" name="phone" type="tel" inputmode="numeric" maxlength="10" required placeholder="10-digit number" /></label>
        <label class="field"><span>Password</span>
          <input id="demo-password" name="password" type="text" required minlength="6" autocomplete="off" value="${suggested}" /></label>
        <p class="demo-add-note">An SMS with the app link, user ID and password is sent to this number.</p>
        <p class="demo-add-error" id="demo-add-error" role="alert" hidden></p>
        <div class="demo-add-actions">
          <button class="secondary" type="button" data-close-demo>Cancel</button>
          <button class="primary" type="submit">Add &amp; send SMS</button>
        </div>
      </form>
    </div>`;
  document.body.appendChild(modal);
  const close = () => modal.remove();
  modal.querySelectorAll("[data-close-demo]").forEach((b) => b.addEventListener("click", close));
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  setTimeout(() => modal.querySelector("#demo-name")?.focus(), 50);
}

async function addDemoUser(data) {
  if (!isAdmin() || !liveBackendReady) return;
  const errBox = document.getElementById("demo-add-error");
  const showErr = (msg) => { if (errBox) { errBox.textContent = msg; errBox.hidden = false; } throw new Error(msg); };
  if (errBox) errBox.hidden = true;
  const name = String(data.name || "").trim();
  const phone = String(data.phone || "").replace(/\D/g, "").slice(-10);
  const password = String(data.password || "");
  if (!name) showErr("Enter the person's name.");
  if (!/^[6-9]\d{9}$/.test(phone)) showErr("Enter a valid 10-digit mobile number.");
  if (password.length < 6) showErr("Password must be at least 6 characters.");

  const { data: res, error } = await supabaseClient.functions.invoke("add-demo-user", {
    body: { name, phone, password },
  });
  if (error) {
    let msg = "Could not add the demo user. Please try again.";
    try { const body = await error.context?.json?.(); if (body?.error) msg = body.error; else if (body?.message) msg = body.message; } catch (_) {}
    showErr(msg);
  }
  document.getElementById("add-demo-modal")?.remove();
  await loadLiveState();
  render();
  if (res?.sms === "sent") showToast(`${name} added as Demo ${res.demo_number}. SMS sent.`);
  else window.alert(`${name} was added as Demo ${res?.demo_number}, but the SMS was not sent.\n\nReason: ${res?.sms_detail || "unknown"}\n\nShare the login details yourself, or use "Resend SMS" in the Members list.`);
}

// Admin: set a new password for a demo user and text the login details again.
async function resendDemoSms(profileId) {
  const m = memberById(profileId);
  if (!isAdmin() || !liveBackendReady || !m?.isDemo) return;
  const letters = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  const suggested = Array.from({ length: 8 }, () => letters[Math.floor(Math.random() * letters.length)]).join("");
  const pwd = window.prompt(`Send login SMS again to ${m.name} (${m.phone})?\n\nThis sets a NEW password. Keep or change it:`, suggested);
  if (pwd === null) return;
  if (pwd.trim().length < 6) { showToast("Password must be at least 6 characters."); return; }
  showToast("Sending…");
  const { data: res, error } = await supabaseClient.functions.invoke("add-demo-user", {
    body: { mode: "resend", profile_id: profileId, password: pwd.trim() },
  });
  if (error) {
    let msg = "Could not resend the SMS.";
    try { const body = await error.context?.json?.(); if (body?.error) msg = body.error; } catch (_) {}
    window.alert(msg);
    return;
  }
  if (res?.sms === "sent") showToast(`New password set and SMS sent to ${m.name}.`);
  else window.alert(`New password is set, but the SMS was not sent.\n\nReason: ${res?.sms_detail || "unknown"}\n\nNew password: ${pwd.trim()}`);
}

async function rejectSignup(id) {
  const request = state.signupRequests.find((item) => item.id === id);
  if (liveBackendReady) {
    await liveQuery(supabaseClient.from("profiles").update({ status: "rejected" }).eq("id", id));
    await addLiveAudit(`Rejected signup ${request?.name || id}.`, "member_rejected");
    await notifyMember(id, "signup_rejected", "Membership request not approved", `Hi ${request?.name || "there"}, your membership request could not be approved at this time. Please contact the admin for more details.`);
    await loadLiveState();
    render();
    return;
  }

  state.signupRequests = state.signupRequests.filter((item) => item.id !== id);
  state.audit.push({ id: uid("a"), date: today(), text: `Rejected signup ${request?.name || id}.` });
  saveState();
  render();
}

async function revokeMemberAccess(id) {
  const member = memberById(id);
  if (!member || !isAdmin()) return;
  if (member.id === currentProfileId()) {
    showToast("Cannot revoke your own access.");
    return;
  }
  const confirmed = window.confirm(`Revoke ${member.name}'s access?\n\nThey will be blocked from logging in but can signup again to re-request access.`);
  if (!confirmed) return;

  if (liveBackendReady) {
    await liveQuery(supabaseClient.rpc("revoke_member_access", { p_profile_id: id }));
    await addLiveAudit(`Revoked access for ${member.name}.`, "member_access_revoked");
    await loadLiveState();
    showToast("Access revoked.");
    render();
    return;
  }

  state.members = state.members.filter((item) => item.id !== id);
  state.signupRequests = state.signupRequests.filter((item) => item.id !== id);
  state.audit.push({ id: uid("a"), date: today(), text: `Revoked access for ${member.name}.` });
  saveState();
  showToast("Access revoked.");
  render();
}

async function approveLoan(id) {
  const request = state.loanRequests.find((item) => item.id === id);
  if (!request) return;
  const member = memberById(request.memberId);
  const loanType = request.loanType || "full";
  const tenure = request.tenureMonths || null;
  const renewalDateStr = oneYearAfter(today());
  const interestRate = loanType === "emi"
    ? Number(state.settings.emiLoanInterestRateMonthly || 1.25)
    : Number(state.settings.loanInterestRateMonthly || 1.25);
  const emiCalc = loanType === "emi" ? calcEmi(request.amount, tenure) : null;

  if (liveBackendReady) {
    await liveQuery(supabaseClient.from("loan_requests").update({
      status: "approved",
      decided_at: new Date().toISOString(),
      decided_by: currentProfileId(),
    }).eq("id", id));
    const loanRow = await liveQuery(supabaseClient.from("current_loans").insert({
      profile_id: request.memberId,
      member_name: member?.name || "",
      member_phone: member?.phone || "",
      principal: request.amount,
      principal_paid: 0,
      interest_paid: 0,
      interest_rate_monthly: interestRate,
      monthly_interest: loanType === "full" ? Math.round(request.amount * interestRate / 100) : 0,
      status: "active",
      purpose: request.reason,
      disbursed_at: today(),
      renewal_or_return_date: renewalDateStr,
      created_by: currentProfileId(),
      loan_type: loanType,
      tenure_months: tenure,
      emi_amount: emiCalc ? emiCalc.emiAmount : null,
      emis_paid: 0,
    }).select("id").single());
    // Generate EMI schedule for EMI-type loans
    if (loanType === "emi" && loanRow?.id && tenure) {
      // First EMI is due the month after approval (like interest on a normal loan).
      const startMonth = nextMonthKey(currentMonth());
      const [sy, sm] = startMonth.split("-").map(Number);
      const emiRows = Array.from({ length: tenure }, (_, i) => {
        const d = new Date(sy, sm - 1 + i);
        const dueMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
        return {
          loan_id: loanRow.id, emi_number: i + 1, due_month: dueMonth,
          amount: emiCalc.emiAmount, principal_part: emiCalc.principalPart,
          interest_part: emiCalc.interestPart, status: "pending",
        };
      });
      await liveQuery(supabaseClient.from("loan_emis").insert(emiRows));
    }
    await addLiveAudit(`Approved ${loanType === "emi" ? `EMI loan (${tenure}mo)` : "loan"} ${money(request.amount)} for ${member?.name}.`, "loan_approved");
    if (request.memberId) {
      await notifyMember(
        request.memberId, "loan_approved", "Loan approved",
        `Your ${loanType === "emi" ? `EMI loan of ${money(request.amount)} (${tenure} months, ${money(emiCalc?.emiAmount)}/mo)` : `loan of ${money(request.amount)}`} has been approved.`,
        id
      );
    }
    await announceLoanDecision(request, `${member?.name || "A member"}'s ${loanType === "emi" ? `EMI loan of ${money(request.amount)} (${tenure} months)` : `loan of ${money(request.amount)}`} has been approved.`, "Loan approved", id);
    await _silentResetAcks();
    await loadLiveState();
    await insertStatement("debit", request.amount, `${member?.name || "Member"} debited`, id);
    showToast("Loan approved.");
    render();
    return;
  }

  request.status = "approved";
  state.loans.push({ id: uid("l"), memberId: request.memberId, memberName: member?.name || "", amount: request.amount, principalPaid: 0, from: today(), renewalOrReturnDate: renewalDateStr, status: "active", purpose: request.reason, loanType, tenureMonths: tenure, emiAmount: emiCalc?.emiAmount || 0, emisPaid: 0 });
  state.audit.push({ id: uid("a"), date: today(), text: `Approved loan ${money(request.amount)} for ${member?.name}.` });
  saveState();
  showToast("Loan approved.");
  render();
}

async function rejectLoan(id) {
  const request = state.loanRequests.find((item) => item.id === id);
  if (!request) return;
  if (liveBackendReady) {
    await liveQuery(supabaseClient.from("loan_requests").update({
      status: "rejected",
      decided_at: new Date().toISOString(),
      decided_by: currentProfileId(),
    }).eq("id", id));
    await addLiveAudit(`Rejected loan request for ${memberById(request.memberId)?.name}.`, "loan_rejected");
    await notifyMember(request.memberId, "loan_rejected", "Loan request not approved", `Your ${request.loanType === "emi" ? "EMI loan" : "loan"} request of ${money(request.amount)} could not be approved at this time. Please contact the admin for more information.`);
    await announceLoanDecision(request, `${memberById(request.memberId)?.name || "A member"}'s ${request.loanType === "emi" ? "EMI loan" : "loan"} request of ${money(request.amount)} was not approved.`, "Loan request not approved", id);
    await loadLiveState();
    render();
    return;
  }

  request.status = "rejected";
  state.audit.push({ id: uid("a"), date: today(), text: `Rejected loan request for ${memberById(request.memberId)?.name}.` });
  saveState();
  render();
}

// Tell every other active member about a loan decision (in-app + SMS + push).
// Uses the announcement type the notify-email function already sends by SMS/push.
async function announceLoanDecision(request, body, title, relatedId) {
  for (const m of state.members.filter(x => x.status === "active" && x.id !== request.memberId)) {
    await notifyMember(m.id, "loan_extension_announcement", title, body, relatedId);
  }
}

const TEST_MODE_SUPPRESS_BROADCAST = true; // set false before going live

async function notifyAllActiveMembers(type, title, body, relatedId = null) {
  if (state.settings.notificationsForAll) {
    const active = state.members.filter(m => m.status === "active");
    for (const m of active) await notifyMember(m.id, type, title, body, relatedId);
  } else {
    const admin = state.members.find(m => m.role === "president" && m.status === "active");
    if (admin) await notifyMember(admin.id, type, title, body, relatedId);
  }
}
async function notifyAdmin(type, title, body, relatedId = null) {
  const admin = state.members.find(m => m.role === "president" && m.status === "active");
  if (admin) await notifyMember(admin.id, type, title, body, relatedId);
}

async function notifyMember(profileId, type, title, body, relatedId = null) {
  if (NOTIFICATIONS_OFF) return;
  if (!ALLOWED_NOTIFICATION_TYPES.has(type)) return;
  if (!liveBackendReady || !profileId) return;
  if (!state.settings.notificationsForAll) {
    const target = state.members.find(m => m.id === profileId);
    if (!target || target.role !== "president") return;
  }
  try {
    await supabaseClient.from("notifications").insert({
      profile_id: profileId, type, title, body, related_id: relatedId || null, is_read: false,
    });
  } catch (_) {}
}

async function sendNotificationToSelf(type, title, body) {
  if (NOTIFICATIONS_OFF) return;
  if (!liveBackendReady) return;
  const profileId = currentProfileId();
  if (!profileId) return;
  // The notify-email function sends email, SMS and push for every new notification row.
  try {
    await supabaseClient.from("notifications").insert({
      profile_id: profileId, type, title, body, related_id: null, is_read: false,
    });
  } catch (_) {}
}

async function requestExtension(loanId) {
  const loan = state.loans.find((l) => l.id === loanId);
  if (!loan) { showToast("Loan not found."); return; }
  if (!liveBackendReady) { showToast("Live backend required for extension requests."); return; }

  const existing = (state.extensionRequests || []).find((e) => e.loanId === loanId && e.status === "pending");
  if (existing) { showToast("Extension already requested."); return; }

  await liveQuery(supabaseClient.from("loan_extension_requests").insert({
    loan_id: loanId,
    profile_id: currentProfileId(),
    status: "pending",
  }));

  const memberName = loanMemberName(loan);
  // The President and every other active member are told by the database itself
  // (trigger trg_extension_request_notify_all, dev/extension_request_notify_all.sql).

  await addLiveAudit(`${memberName} requested loan extension for ${money(loan.amount)}.`, "loan_extension_requested");
  await loadLiveState();
  showToast("Extension request submitted. All members notified.");
  render();
}

async function approveExtension(id, loanId) {
  if (!isAdmin()) { showToast("Admin access required."); return; }
  const loan = state.loans.find((l) => l.id === loanId);
  if (!loan || !liveBackendReady) { showToast("Cannot approve extension."); return; }

  const newRenewal = new Date(loanRenewalDate(loan) || today());
  newRenewal.setFullYear(newRenewal.getFullYear() + 1);
  const newRenewalStr = newRenewal.toISOString().slice(0, 10);

  await liveQuery(supabaseClient.from("loan_extension_requests").update({
    status: "approved",
    decided_at: new Date().toISOString(),
    decided_by: currentProfileId(),
  }).eq("id", id));

  await liveQuery(supabaseClient.from("current_loans").update({
    renewal_or_return_date: newRenewalStr,
  }).eq("id", loanId));

  const memberName = loanMemberName(loan);
  const loanOwner = state.members.find(m => loanBelongsToMember(loan, m));
  const newRenewalMonth = fmtMonthLong(newRenewalStr.slice(0, 7));
  if (loanOwner) {
    await notifyMember(loanOwner.id,
      "loan_extension_approved",
      "Loan extension approved",
      `Hi ${loanOwner.name.split(" ")[0]}, your loan of ${money(loanOutstanding(loan))} has been extended by one year. Next renewal: ${newRenewalMonth}.`,
      loanId
    );
  }
  // Let every other member know (SMS + push + in-app).
  for (const m of state.members.filter(x => x.status === "active" && x.id !== loanOwner?.id)) {
    await notifyMember(m.id,
      "loan_extension_announcement",
      "Loan extended",
      `${memberName}'s loan of ${money(loanOutstanding(loan))} has been extended by one year (next renewal: ${newRenewalMonth}).`,
      loanId
    );
  }

  await addLiveAudit(`Approved loan extension for ${memberName}. New renewal: ${newRenewalStr}.`, "loan_extension_approved");
  await loadLiveState();
  showToast("Extension approved. New renewal date set to " + newRenewalStr + ".");
  render();
}

async function rejectExtension(id, profileId) {
  if (!liveBackendReady) { showToast("Live backend required."); return; }

  await liveQuery(supabaseClient.from("loan_extension_requests").update({
    status: "rejected",
    decided_at: new Date().toISOString(),
    decided_by: currentProfileId(),
  }).eq("id", id));

  await notifyMember(
    profileId,
    "loan_extension_rejected",
    "Loan extension request rejected",
    "Your loan extension request has been rejected by the admin. Please contact the president for details.",
    id
  );

  await addLiveAudit(`Rejected loan extension request ${id}.`, "loan_extension_rejected");
  await loadLiveState();
  showToast("Extension request rejected.");
  render();
}

// ── Partial Repayment Request Flow ────────────────────────────────────────────

function showPartialRepaymentRequestModal(loanId) {
  const loan = state.loans.find(l => l.id === loanId);
  if (!loan) return;
  const { outstanding, minPartial, maxPartial, mustClear: isFinalClearance } = partialRepaymentRule(loan);
  const existing = document.getElementById("partial-req-modal");
  if (existing) existing.remove();
  const modal = document.createElement("div");
  modal.id = "partial-req-modal";
  modal.className = "rules-modal-overlay";
  modal.style.zIndex = "2000";
  modal.innerHTML = `
    <div class="rules-modal-sheet">
      <div class="rules-modal-header">
        <h3 style="margin:0;">${isFinalClearance ? "Final Loan Clearance" : "Notify Partial Payment"}</h3>
        <button class="rules-modal-close" data-action="close-partial-req-modal">✕</button>
      </div>
      <div class="rules-modal-body">
        <p style="font-size:13px;color:var(--muted);margin-bottom:12px;">Outstanding balance: <strong style="color:var(--ink);">${money(outstanding)}</strong></p>
        ${isFinalClearance ? `<div style="background:#fef9ec;border:1.5px solid #fbbf24;border-radius:10px;padding:12px 14px;margin-bottom:14px;font-size:13px;color:#92400e;line-height:1.5;">
          Your remaining balance is <strong>${money(outstanding)}</strong>. A part payment must be at least ${money(minPartial)} and leave at least ${money(minPartial)} (30% each), so now the full amount must be paid to close this loan.
        </div>` : ""}
        <label class="field">
          <span>Amount to repay (₹)</span>
          <input id="partial-req-amount" type="number" min="${isFinalClearance ? outstanding : minPartial}" max="${outstanding}" step="1"
            value="${isFinalClearance ? outstanding : ""}"
            placeholder="${isFinalClearance ? money(outstanding) : "Min " + money(minPartial)}"
            ${isFinalClearance ? "readonly" : ""} style="font-size:16px;${isFinalClearance ? "font-weight:700;" : ""}" />
          <span style="font-size:11px;color:var(--muted);">${isFinalClearance ? "This will notify admin to close your loan." : "Part payment: " + money(minPartial) + " – " + money(maxPartial) + " (at least 30% must stay), or " + money(outstanding) + " to close the loan."}</span>
        </label>
        <button class="primary" data-action="submit-partial-repayment-request" data-loan-id="${loanId}" type="button" style="width:100%;margin-bottom:10px;margin-top:8px;">${isFinalClearance ? "Notify Admin — Close Loan" : "Notify Admin"}</button>
        <button class="secondary" data-action="close-partial-req-modal" type="button" style="width:100%;">Cancel</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  document.body.style.overflow = "hidden";
  document.getElementById("partial-req-amount")?.focus();
}

async function requestPartialRepayment(loanId, amount) {
  const loan = state.loans.find(l => l.id === loanId);
  if (!loan) { showToast("Loan not found."); return; }
  if (!liveBackendReady) { showToast("Live backend required."); return; }
  const outstanding = loanOutstanding(loan);
  const isFinalClearance = amount >= outstanding - 0.5;
  const ruleError = partialRepaymentError(loan, amount);
  if (ruleError) {
    showToast(ruleError);
    const btn = document.querySelector("[data-action='submit-partial-repayment-request']");
    if (btn) btn.disabled = false;
    return;
  }
  const existing = (state.partialRepaymentRequests || []).find(r => r.loanId === loanId && r.status === "pending");
  if (existing) { showToast("You already have a pending notification for this loan."); return; }

  await liveQuery(supabaseClient.from("partial_repayment_requests").insert({
    loan_id: loanId, profile_id: currentProfileId(), amount, status: "pending",
  }));

  const memberName = loanMemberName(loan);
  // Notify admin
  const adminMember = state.members.find(m => m.role === "admin");
  if (adminMember) {
    await notifyMember(
      adminMember.id,
      "partial_repayment_requested",
      "Loan Payment Notification",
      `${memberName} has paid ${money(amount)} towards their loan (outstanding: ${money(outstanding)}). Please record it.`
    );
  }
  // await notifyAllActiveMembers(
  //   "partial_repayment_requested",
  //   "Loan Payment Notification",
  //   `${memberName} has paid ${money(amount)} towards their loan (outstanding: ${money(outstanding)}). Awaiting admin recording.`
  // );

  document.getElementById("partial-req-modal")?.remove();
  document.body.style.overflow = "";
  await loadLiveState();
  showToast("Admin notified! Your payment will be recorded shortly.");
  render();
}

async function approvePartialRepaymentRequest(requestId) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const req = (state.partialRepaymentRequests || []).find(r => r.id === requestId);
  if (!req) { showToast("Request not found."); return; }
  const loan = state.loans.find(l => l.id === req.loanId);
  if (!loan) { showToast("Loan not found."); return; }
  const outstanding = loanOutstanding(loan);
  const isFinalClearance = req.amount >= outstanding;
  const memberName = loanMemberName(loan);

  // Mark request approved
  await liveQuery(supabaseClient.from("partial_repayment_requests").update({
    status: "approved", decided_at: new Date().toISOString(),
  }).eq("id", requestId));

  await liveQuery(supabaseClient.from("loan_partial_payments").insert({
    loan_id: req.loanId, amount: req.amount, paid_on: today(), recorded_by: currentProfileId(),
  }));

  if (isFinalClearance) {
    const interestPaid = calculatedInterestPaid(loan, today());
    await liveQuery(supabaseClient.from("current_loans").update({
      principal_paid: loan.amount,
      interest_paid: interestPaid,
      status: "clear",
      closed_at: today(),
    }).eq("id", req.loanId));
    await insertStatement("credit", req.amount, `Final loan clearance — ${memberName}`, req.loanId);
    await addLiveAudit(`Final clearance ${money(req.amount)} approved for ${memberName}. Loan closed.`, "partial_repayment_approved");
    await notifyMember(req.profileId, "loan_cleared", "Loan cleared ✓",
      `Hi ${memberName.split(" ")[0]}, your final payment of ${money(req.amount)} has been received and your loan of ${money(loan.amount)} is now closed. No more interest from next month.`, req.loanId);
  } else {
    const { data: freshRow } = await supabaseClient.from("current_loans").select("principal_paid").eq("id", req.loanId).single();
    const newPrincipalPaid = Number(freshRow?.principal_paid || 0) + req.amount;
    const newOutstanding = Math.max(0, Number(loan.amount) - newPrincipalPaid);
    const rate = Number(loan.interestRateMonthly || state.settings.loanInterestRateMonthly || 1.25);
    const newMonthlyInterest = Math.round((newOutstanding * rate) / 100);
    await liveQuery(supabaseClient.from("current_loans").update({ principal_paid: newPrincipalPaid, monthly_interest: newMonthlyInterest }).eq("id", req.loanId));
    await insertStatement("credit", req.amount, `${memberName.split(" ")[0]} Partial Payment`, req.loanId);
    await addLiveAudit(`Recorded partial repayment of ${money(req.amount)} for ${memberName}.`, "partial_repayment_approved");
    await notifyMember(req.profileId, "partial_repayment_approved", "Partial repayment received ✓",
      `Hi ${memberName.split(" ")[0]}, your repayment of ${money(req.amount)} has been recorded. Remaining loan: ${money(newOutstanding)}. New monthly interest: ${money(newMonthlyInterest)}.`, req.loanId);
  }

  await loadLiveState();
  showToast(isFinalClearance ? `✓ Loan closed. Final payment of ${money(req.amount)} recorded for ${memberName}.` : `✓ Payment of ${money(req.amount)} recorded for ${memberName}.`);
  render();
}

async function rejectPartialRepaymentRequest(requestId) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const req = (state.partialRepaymentRequests || []).find(r => r.id === requestId);
  if (!req) { showToast("Request not found."); return; }

  await liveQuery(supabaseClient.from("partial_repayment_requests").update({
    status: "rejected", decided_at: new Date().toISOString(),
  }).eq("id", requestId));

  await notifyMember(
    req.profileId,
    "partial_repayment_rejected",
    "Payment Not Received",
    `Your payment notification of ${money(req.amount)} was marked as not received by admin. Please contact the president for details.`,
    requestId
  );

  await addLiveAudit(`Marked partial repayment of ${money(req.amount)} as not received.`, "partial_repayment_rejected");
  await loadLiveState();
  showToast("Marked as not received.");
  render();
}

// ── Year Close / New Year Start ───────────────────────────────────────────────

async function saveMeetingExpense(amount) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const activeYearDbYear = 2020 + (state.settings.activeYearNumber || 6);
  const roundedAmount = Math.round(amount);
  await liveQuery(supabaseClient.from("deposit_summaries")
    .update({ expenditure: roundedAmount })
    .eq("year", activeYearDbYear));
  const lastBalance = state.statementRows[0]?.balance || 0;
  await liveQuery(supabaseClient.from("statements").insert({
    date: today(),
    type: "debit",
    amount: roundedAmount,
    description: `Year ${state.settings.activeYearNumber || 6} annual meeting expense`,
    balance: lastBalance - roundedAmount,
  }));
  await loadLiveState();
  showToast(`Meeting expense of ${money(roundedAmount)} saved.`);
  render();
}

async function saveMeetingNotes(yearDbYear, data) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const existing = state.meetingRecords.find(r => r.year === yearDbYear);
  if (existing) {
    await liveQuery(supabaseClient.from("meeting_records")
      .update({ date: data.date, venue: data.venue, notes: data.notes, decisions: data.decisions, updated_at: new Date().toISOString() })
      .eq("year", yearDbYear));
  } else {
    await liveQuery(supabaseClient.from("meeting_records")
      .insert({ year: yearDbYear, date: data.date, venue: data.venue, notes: data.notes, decisions: data.decisions }));
  }
  // Update deposit_summaries expenditure + recompute closing balance
  if (data.expense !== undefined) {
    const depRow = state.deposits.find(d => d.year === yearDbYear);
    if (depRow) {
      const prevExpenditure = Number(depRow.expenditure || 0);
      const newExpenditure = data.expense;
      // Move the saved balance only by the change in expenses, so other parts of it
      // (e.g. a member settlement) are kept.
      const newBalance = depRow.balance != null
        ? Number(depRow.balance) + prevExpenditure - Number(newExpenditure || 0)
        : depRow.principal + depRow.interest - (depRow.exit_payouts || 0) - newExpenditure;
      await liveQuery(supabaseClient.from("deposit_summaries")
        .update({ expenditure: newExpenditure, balance: newBalance })
        .eq("year", yearDbYear));
      // Save timestamp so Share Summary button unlocks for 2 days
      await updateActiveYearInfo({ expenditureSavedAt: new Date().toISOString() });
      // Add statement entry for expense change
      if (newExpenditure !== prevExpenditure) {
        const diff = newExpenditure - prevExpenditure;
        const yearLabel = depRow.label || `Year ${yearDbYear - 2020}`;
        const stmtType = diff > 0 ? "debit" : "credit";
        await insertStatement(stmtType, Math.abs(diff), `Meeting expenses — ${yearLabel}`, null);
      }
    }
  }
  await loadLiveState();
  showToast("Meeting notes saved.");
}

async function uploadMeetingPhoto(yearDbYear, file) {
  if (!liveBackendReady) throw new Error("Live backend required.");
  const blob = await compressImage(file, 1200, 0.85);
  if (!blob) throw new Error("This photo's format could not be read.");
  const suffix = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
  const path = `year-${yearDbYear}/${suffix}.jpg`;
  const { error } = await supabaseClient.storage.from("meeting-photos").upload(path, blob, { contentType: "image/jpeg" });
  if (error) throw error;
  const { data: urlData } = supabaseClient.storage.from("meeting-photos").getPublicUrl(path);
  const existing = state.meetingRecords.find(r => r.year === yearDbYear);
  const currentPhotos = existing?.photos || [];
  if (existing) {
    await liveQuery(supabaseClient.from("meeting_records")
      .update({ photos: [...currentPhotos, urlData.publicUrl], updated_at: new Date().toISOString() })
      .eq("year", yearDbYear));
  } else {
    await liveQuery(supabaseClient.from("meeting_records")
      .insert({ year: yearDbYear, photos: [urlData.publicUrl] }));
  }
}

async function deleteMeetingPhoto(yearDbYear, urlToRemove) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const existing = state.meetingRecords.find(r => r.year === yearDbYear);
  const currentPhotos = existing?.photos || [];
  await liveQuery(supabaseClient.from("meeting_records")
    .update({ photos: currentPhotos.filter(u => u !== urlToRemove), updated_at: new Date().toISOString() })
    .eq("year", yearDbYear));
  await loadLiveState();
  showToast("Photo removed.");
}


// Changes only the given keys of settings.active_year_info and keeps every other key
// (notificationsForAll, yearCloseEnabled, etc.) exactly as stored.
async function updateActiveYearInfo(patch) {
  const { data } = await supabaseClient.from("settings").select("value").eq("id", "active_year_info").maybeSingle();
  await liveQuery(supabaseClient.from("settings").upsert({
    id: "active_year_info",
    value: { ...(data?.value || {}), ...patch },
  }));
}

async function startNextYear(data) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const renewalFeePerMember = Number(data.renewalFee) || 0;
  const monthlyDeposit = Number(data.monthlyDeposit) || 0;
  const maxLoan = Number(data.maxLoan) || 0;
  const totalRenewalFee = renewalFeePerMember * activeMembers().length;

  const current = state.settings;
  await updateActiveYearInfo({
    yearClosed: false,
    yearStarted: true,
    yearCloseEnabled: false,
    activeYearRenewalFee: totalRenewalFee,
    activeYearRenewalFeePerMember: renewalFeePerMember,
    financialSignoffEnabled: false,
    meetingSignoffEnabled: false,
  });
  await liveQuery(supabaseClient.from("settings").upsert({ id: "monthly_deposit", value: { amount: monthlyDeposit } }));
  await liveQuery(supabaseClient.from("settings").upsert({ id: "loan_settings", value: { maxLoanPerMember: maxLoan } }));

  await loadLiveState();
  render();
  showToast(`✓ Year ${current.activeYearNumber} started — ₹${monthlyDeposit}/month · ₹${renewalFeePerMember} renewal`);
}

function showCloseYearConfirmModal() {
  if (document.getElementById("close-year-confirm-modal")) return;
  const yearNum = state.settings.activeYearNumber || 6;
  const yearDbYear = 2020 + yearNum;
  const modal = document.createElement("div");
  modal.id = "close-year-confirm-modal";
  modal.className = "rules-modal-overlay";
  modal.innerHTML = `
    <div class="rules-modal-sheet" style="max-width:360px;">
      <div style="text-align:center;padding:8px 0 16px;">
        <span style="font-size:36px;">⚠️</span>
        <h3 style="margin:10px 0 6px;">Close ${yearDbYear} Year?</h3>
        <p style="font-size:13px;color:var(--muted);margin:0 0 20px;">This will consolidate deposits, carry loans forward, and start Year ${yearNum + 1}. This cannot be undone.</p>
        <button class="primary" data-action="confirm-close-year" type="button" style="width:100%;background:#dc2626;border-color:#dc2626;margin-bottom:10px;">Yes, Close ${yearDbYear} Year</button>
        <button class="secondary" data-action="dismiss-close-year-modal" type="button" style="width:100%;">Cancel</button>
      </div>
    </div>`;
  modal.addEventListener("click", e => { if (e.target === modal || e.target.dataset.action === "dismiss-close-year-modal") modal.remove(); });
  document.body.appendChild(modal);
}

async function closeCurrentYear() {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const yearNum = state.settings.activeYearNumber || 6;
  const yearDbYear = 2020 + yearNum;
  const ORDINALS = ["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"];
  const yearLabel = state.settings.activeYearLabel || `${ORDINALS[yearNum - 1] || `Year ${yearNum}`} Year`;

  // ── 1. Compute consolidated figures (same as signoff modal) ─────────────
  const activeYearStart = activeYearCutoffMonth();
  // Year 6: hardcode cutoff to "2026-07" regardless of activeYearStart in settings
  const livePaymentsCutoff = yearNum === 6 ? "2026-07" : activeYearStart;
  const livePayments = state.monthlyPayments.filter(p => p.status === "paid" && p.month >= livePaymentsCutoff);
  let liveTotalDeposit = 0, liveTotalInterest = 0;
  livePayments.forEach(p => {
    const mem = memberById(p.memberId);
    if (!mem) return;
    const paid = Number(p.paidAmount || p.amount || 0);
    const split = splitOfPayment(p, mem, paid);
    liveTotalDeposit += split.dep;
    liveTotalInterest += split.interest;
  });

  let totalDeposits, totalInterest, runningBalance, exitPayouts;
  if (yearNum === 6) {
    // Same figures as the Deposits page and the review members acknowledged.
    const fin = activeYearFinancials();
    exitPayouts = fin.exitTotal;
    totalDeposits  = fin.totalDep;
    totalInterest  = fin.totalInt;
    runningBalance = fin.totalDep + fin.totalInt - fin.exitTotal + fin.settlement;
  } else {
    const activeYearExits = state.settings.activeYearExits || [];
    exitPayouts = activeYearExits.reduce((s, e) => s + Number(e.payout || 0), 0);
    totalDeposits  = liveTotalDeposit;
    totalInterest  = liveTotalInterest;
    const histBase = Number(state.deposits.find(d => d.year === yearDbYear)?.balance || 0);
    runningBalance = histBase - exitPayouts + livePayments.reduce((s, p) => s + Number(p.paidAmount || p.amount || 0), 0);
  }

  // ── 2. Consolidate deposit_summaries row (with breakdown for detail view) ─
  const depRow = state.deposits.find(d => d.year === yearDbYear);
  const expenditure = depRow?.expenditure || 0;
  runningBalance = runningBalance - expenditure;

  // Build simplified 5-line breakdown for closed year display
  const breakdown = [];
  if (yearNum === 6) {
    const renewalFee = 21000;
    const monthlyDeposits = totalDeposits - renewalFee;
    breakdown.push({ description: "Renewal Fee",      details: "Nov 2025 · ₹3,000 × 7 members",           amount: renewalFee });
    breakdown.push({ description: "Total Deposits",   details: "Monthly collections (Nov 2025 – close)",   amount: monthlyDeposits });
    breakdown.push({ description: "Total Interest",   details: "Loan interest earned",                     amount: totalInterest });
    breakdown.push({ description: "Member Out",       details: YEAR6_EXIT_SETTLEMENT_NOTE,                 amount: -exitPayouts });
    breakdown.push({ description: "Member Settlement", details: "Sarpabhushana Banakar – balance paid 15 Mar 2026", amount: YEAR6_MEMBER_SETTLEMENT });
  } else {
    const activeYearExits = state.settings.activeYearExits || [];
    // The renewal fee is paid inside the first month's payment, so it is already part of
    // liveTotalDeposit; show it as its own line and take it out of Total Deposits.
    const renewalPerMember = Number(state.settings.activeYearRenewalFeePerMember || 0);
    const renewalCollected = renewalPerMember > 0
      ? Math.min(liveTotalDeposit, renewalPerMember * livePayments.filter(p => p.month === activeYearStart).length)
      : 0;
    if (renewalCollected > 0) breakdown.push({ description: "Renewal Fee",    details: "Annual renewal collected",              amount: renewalCollected });
    breakdown.push({ description: "Total Deposits",   details: "Monthly collections for the year",         amount: liveTotalDeposit - renewalCollected });
    breakdown.push({ description: "Total Interest",   details: "Loan interest earned",                     amount: liveTotalInterest });
    activeYearExits.forEach(e => breakdown.push({ description: "Member Out", details: `${e.name} – exit payout`, amount: -Number(e.payout || 0) }));
  }
  if (expenditure > 0) breakdown.push({ description: "Meeting Expenses", details: "Annual meeting cost", amount: -expenditure });

  await liveQuery(supabaseClient.from("deposit_summaries").upsert({
    id: depRow?.id || crypto.randomUUID(),
    year: yearDbYear,
    label: yearLabel,
    principal: totalDeposits,
    interest: totalInterest,
    balance: runningBalance,
    exit_payouts: exitPayouts,
    expenditure,
    breakdown,
  }, { onConflict: "id" }));

  // ── 3. Snapshot all loans to loan_history for the closed year (fresh from DB) ────────
  const { data: freshLoans } = await supabaseClient.from("current_loans").select("*");
  const allLoansForSnapshot = (freshLoans || []).filter(l => !(l.notes || "").includes("emi_entry") || l.loan_type === "emi");
  if (allLoansForSnapshot.length > 0) {
    const historyRows = allLoansForSnapshot.map(loan => {
      const isCleared = loan.status === "clear" || loan.status === "cleared";
      const memberLocal = state.members.find(m => m.id === loan.profile_id);

      const loanMonthlyInt = Number(loan.monthly_interest || 0) ||
        (Number(loan.principal || 0) * Number(loan.interest_rate_monthly || 1.25) / 100);
      let totalInterestPaid = 0;
      if (!loan.is_interest_free) {
        if (yearNum === 6) {
          // Year 6 predates per-loan interest records: count only the months this loan was held
          // (from the month after it was taken, Nov 2025 at the earliest, until cleared or year end).
          const yearFirst = "2025-11";
          const yearLast = currentMonth();
          const takenMonth = String(loan.disbursed_at || "").slice(0, 7);
          const firstInterestMonth = takenMonth ? nextMonthKey(takenMonth) : yearFirst;
          const from = firstInterestMonth > yearFirst ? firstInterestMonth : yearFirst;
          const closedMonth = isCleared && loan.closed_at ? String(loan.closed_at).slice(0, 7) : "";
          const to = closedMonth && closedMonth < yearLast ? closedMonth : yearLast;
          totalInterestPaid = monthsInclusive(from, to) * loanMonthlyInt;
        } else {
          totalInterestPaid = (state.loanInterestPayments || [])
            .filter(p => p.loanId === loan.id && p.month >= activeYearStart)
            .reduce((s, p) => s + Number(p.amount || 0), 0);
        }
      }

      return {
        id: crypto.randomUUID(),
        year: yearLabel,
        profile_id: loan.profile_id,
        member_name: memberLocal?.name || loan.member_name || "",
        from_date: loan.disbursed_at || null,
        principal: Number(loan.principal || 0),
        monthly_interest: loanMonthlyInt,
        interest_text: loan.interest_text || "",
        renewal_or_return: loan.renewal_or_return || "",
        status: isCleared ? "Cleared" : "Carried Forward",
        total_paid: totalInterestPaid,
        is_interest_free: Boolean(loan.is_interest_free),
        notes: loan.notes || "",
        loan_id: loan.id,
      };
    });
    await liveQuery(supabaseClient.from("loan_history").insert(historyRows));
  }

  // Delete cleared loans from current_loans — query DB directly to avoid stale in-memory state
  const { data: clearedFromDb } = await supabaseClient.from("current_loans").select("id").in("status", ["clear", "cleared"]);
  for (const loan of (clearedFromDb || [])) {
    await liveQuery(supabaseClient.from("current_loans").delete().eq("id", loan.id));
  }

  // ── 4. Advance settings to next year ─────────────────────────────────
  const ORDINALS_NEXT = ["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"];
  const nextYearNum = yearNum + 1;
  const nextYearLabel = `${ORDINALS_NEXT[nextYearNum - 1] || `Year ${nextYearNum}`} Year`;
  const nextYearDbYear = 2020 + nextYearNum;
  const _now = new Date();
  const _nm = new Date(_now.getFullYear(), _now.getMonth() + 1, 1);
  const nextMonthStart = `${_nm.getFullYear()}-${String(_nm.getMonth() + 1).padStart(2, "0")}`;
  const nextMonthStartFull = `${nextMonthStart}-01`;

  // Reset disbursed_at to new year start for all carried-forward (still active) loans
  // Keep the real first-taken date in original_disbursed_at before the yearly reset.
  const { data: activeLoansForReset } = await supabaseClient.from("current_loans").select("id, disbursed_at, original_disbursed_at").eq("status", "active");
  for (const loan of (activeLoansForReset || [])) {
    await liveQuery(supabaseClient.from("current_loans").update({
      disbursed_at: nextMonthStartFull,
      original_disbursed_at: loan.original_disbursed_at || loan.disbursed_at,
    }).eq("id", loan.id));
  }
  await updateActiveYearInfo({
    activeYearNumber: nextYearNum,
    activeYearStart: nextMonthStart,
    activeYearLabel: nextYearLabel,
    yearClosed: false,
    yearStarted: false,
    yearCloseEnabled: false,
    activeYearRenewalFee: 0,
    activeYearRenewalFeePerMember: 0,
    activeYearExits: [],
    financialSignoffEnabled: false,
    meetingSignoffEnabled: false,
  });

  // ── 5. Create blank deposit_summaries stub for next year ─────────────
  const existingNext = state.deposits.find(d => d.year === nextYearDbYear);
  if (!existingNext) {
    await liveQuery(supabaseClient.from("deposit_summaries").insert({
      id: crypto.randomUUID(),
      year: nextYearDbYear,
      label: nextYearLabel,
      principal: 0,
      interest: 0,
      balance: 0,
      exit_payouts: 0,
      expenditure: 0,
      breakdown: [],
    }));
  }

  await loadLiveState();
  render();
  showToast(`✓ Year ${yearNum} closed. Year ${nextYearNum} started.`);
}

function showFinancialSignoffModal() {
  if (document.getElementById("signoff-modal")) return;
  const yearNum = state.settings.activeYearNumber || 6;
  const ORDINALS = ["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"];
  const yearLabel = state.settings.activeYearLabel || `${ORDINALS[yearNum - 1] || `Year ${yearNum}`} Year`;

  // Same totals as the Deposits page, so members review exactly what they see there.
  const fin = activeYearFinancials();
  const depRowForYear = state.deposits.find(d => d.year === 2020 + yearNum) || {};
  const meetingExpenses = fin.expenditure || Number(depRowForYear.expenditure || 0);
  const totalDeposits = fin.totalDep;
  const totalInterest = fin.totalInt;
  const runningBalance = fin.totalDep + fin.totalInt - fin.exitTotal + fin.settlement - meetingExpenses;

  const bankBal = expectedBankBalance();
  const loanOutstandingTotal = currentLoans().filter(l => l.notes !== "emi_entry").reduce((s, l) => s + loanOutstanding(l), 0);
  const isDark = document.documentElement.getAttribute("data-theme") === "dark"
    || (!document.documentElement.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme:dark)").matches);
  const sheetBg = isDark ? "#1e2535" : "#ffffff";
  const rowBg   = isDark ? "#252d3d" : "#f3f4f6";
  const textCol  = isDark ? "#e2e8f0" : "#111827";
  const mutedCol = isDark ? "#94a3b8" : "#6b7280";

  // Member exits for this year
  const exits = yearNum === 6
    ? [{ name: "Sarpabhushana Banakar", payout: 121834 }]
    : (state.settings.activeYearExits || []);

  const row = (label, val, red = false) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:11px 14px;background:${rowBg};border-radius:10px;">
      <span style="font-size:13px;color:${mutedCol};">${label}</span>
      <strong style="font-size:13px;color:${red ? "#dc2626" : textCol};">${val}</strong>
    </div>`;

  const html = `
    <div id="signoff-modal" data-action="close-signoff-modal" style="position:fixed;inset:0;background:rgba(0,0,0,0.65);z-index:9999;display:flex;align-items:flex-end;justify-content:center;">
      <div style="background:${sheetBg};border-radius:20px 20px 0 0;width:100%;max-width:480px;padding:24px 20px 40px;box-shadow:0 -4px 32px rgba(0,0,0,0.25);max-height:85vh;overflow-y:auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
          <div style="width:36px;height:4px;background:${rowBg};border-radius:2px;flex:1;margin-right:auto;margin-left:auto;max-width:36px;"></div>
          <button data-action="close-signoff-modal" type="button" style="background:${rowBg};border:none;color:${mutedCol};font-size:18px;line-height:1;width:32px;height:32px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">×</button>
        </div>
        <h3 style="font-size:17px;font-weight:700;margin:0 0 4px;color:${textCol};">Year ${yearNum} Financial Records</h3>
        <p style="font-size:13px;color:${mutedCol};margin:0 0 20px;">Please review the ${yearLabel} summary below and confirm everything looks correct.</p>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:24px;">
          ${row("Total Deposits", money(totalDeposits))}
          ${row("Total Interest Collected", money(totalInterest))}
          ${exits.map(e => row(`${escapeHtml(e.name)} — Exit Payout`, `−${money(Number(e.payout || 0))}`, true)).join("")}
          ${yearNum === 6 ? `<p style="margin:0;padding:2px 14px 4px;font-size:12px;line-height:1.5;color:${mutedCol};">Share set off against his loans · ${settlementLinkHtml()}</p>` : ""}
          ${fin.settlement > 0 ? row("Member Settlement (paid 15 Mar 2026)", `+${money(fin.settlement)}`) : ""}
          ${meetingExpenses > 0 ? row("Meeting Expenses", `−${money(meetingExpenses)}`, true) : ""}
          ${row("Corpus / Running Balance", money(runningBalance))}
          ${row("Bank Balance", money(bankBal))}
          ${row("Loans Outstanding", money(loanOutstandingTotal))}
        </div>
        <p style="margin:-12px 0 20px;font-size:12px;line-height:1.5;color:${mutedCol};">📧 The complete year-by-year breakdown (Year 1 to Year ${yearNum}) will be shared with you by email.</p>
        <button class="primary" data-action="acknowledge-financial" type="button" style="width:100%;padding:14px;">Records Look Good ✓</button>
      </div>
    </div>`;
  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";
}

function showMeetingSignoffModal() {
  if (document.getElementById("signoff-modal")) return;
  const yearNum = state.settings.activeYearNumber || 6;
  const yearDbYear = 2020 + yearNum;
  const ORDINALS = ["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"];
  const yearLabel = state.settings.activeYearLabel || `${ORDINALS[yearNum - 1] || `Year ${yearNum}`} Year`;
  const mr = state.meetingRecords.find(r => r.year === yearDbYear);
  const isDark = document.documentElement.getAttribute("data-theme") === "dark"
    || (!document.documentElement.getAttribute("data-theme") && window.matchMedia("(prefers-color-scheme:dark)").matches);
  const sheetBg = isDark ? "#1e2535" : "#ffffff";
  const rowBg   = isDark ? "#252d3d" : "#f3f4f6";
  const textCol  = isDark ? "#e2e8f0" : "#111827";
  const mutedCol = isDark ? "#94a3b8" : "#6b7280";

  const rows = [
    ["Monthly Deposit", money(state.settings.monthlyDeposit || 0)],
    ["Renewal Fee / Member", money(state.settings.activeYearRenewalFeePerMember || 0)],
    ["Max Loan / Member", money(state.settings.maxLoanPerMember || 0)],
    ["Loan Interest Rate", `${state.settings.loanInterestRateMonthly || 0}% per month`],
    mr?.date ? ["Meeting Date", mr.date] : null,
    mr?.venue ? ["Venue", mr.venue] : null,
  ].filter(Boolean);

  const decisions = mr?.decisions || [];

  const row = (label, val) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:11px 14px;background:${rowBg};border-radius:10px;">
      <span style="font-size:13px;color:${mutedCol};">${escapeHtml(label)}</span>
      <strong style="font-size:13px;color:${textCol};">${escapeHtml(val)}</strong>
    </div>`;

  const html = `
    <div id="signoff-modal" data-action="close-signoff-modal" style="position:fixed;inset:0;background:rgba(0,0,0,0.65);z-index:9999;display:flex;align-items:flex-end;justify-content:center;">
      <div style="background:${sheetBg};border-radius:20px 20px 0 0;width:100%;max-width:480px;padding:24px 20px 40px;box-shadow:0 -4px 32px rgba(0,0,0,0.25);max-height:85vh;overflow-y:auto;">
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:20px;">
          <div style="width:36px;height:4px;background:${rowBg};border-radius:2px;flex:1;margin-right:auto;margin-left:auto;max-width:36px;"></div>
          <button data-action="close-signoff-modal" type="button" style="background:${rowBg};border:none;color:${mutedCol};font-size:18px;line-height:1;width:32px;height:32px;border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">×</button>
        </div>
        <h3 style="font-size:17px;font-weight:700;margin:0 0 4px;color:${textCol};">${yearLabel} Annual Meeting</h3>
        <p style="font-size:13px;color:${mutedCol};margin:0 0 20px;">Decisions and changes agreed upon at the annual meeting. Please review and acknowledge.</p>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:${decisions.length > 0 ? "16px" : "24px"};">
          ${rows.map(([label, val]) => row(label, val)).join("")}
        </div>
        ${decisions.length > 0 ? `
        <div style="margin-bottom:24px;">
          <p style="font-size:11px;font-weight:700;color:${mutedCol};text-transform:uppercase;letter-spacing:0.5px;margin:0 0 8px;">Decisions Taken</p>
          ${decisions.map(d => `<div style="font-size:13px;color:${textCol};padding:8px 14px;background:${rowBg};border-radius:8px;margin-bottom:6px;">• ${escapeHtml(d)}</div>`).join("")}
        </div>` : ""}
        <button class="primary" data-action="acknowledge-records" type="button" style="width:100%;padding:14px;">I Acknowledge ✓</button>
      </div>
    </div>`;
  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";
}

async function toggleFinancialSignoff(enabled) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  await updateActiveYearInfo({ financialSignoffEnabled: Boolean(enabled) });
  await loadLiveState();

  if (enabled) {
    showToast("Member signoff enabled.");
  } else {
    showToast("Member signoff disabled.");
  }
  render();
}

async function toggleMeetingSignoff(enabled) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  await updateActiveYearInfo({ meetingSignoffEnabled: Boolean(enabled) });
  await loadLiveState();
  showToast(enabled ? "Meeting signoff enabled — members will now see the prompt." : "Meeting signoff disabled.");
  render();
}

async function toggleNotificationsForAll(enabled) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  await updateActiveYearInfo({ notificationsForAll: Boolean(enabled) });
  await loadLiveState();
  showToast(enabled ? "Notifications enabled for all members." : "Notifications restricted to admin only.");
  render();
}

async function toggleYearClose(enabled) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  await updateActiveYearInfo({ yearCloseEnabled: Boolean(enabled) });
  await loadLiveState();
  showToast(enabled ? "Year close unlocked." : "Year close locked.");
  render();
}

async function shareMeetingSummary({ testOnly = false } = {}) {
  if (NOTIFICATIONS_OFF) { showToast("Notifications are switched off — summary was not sent."); return; }
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const btn = document.querySelector("[data-action='share-summary']");
  if (!testOnly && btn) { btn.disabled = true; btn.textContent = "Sending…"; }

  try {
    const activeYearNum = state.settings.activeYearNumber || 7;
    const closedYearNum = activeYearNum - 1;
    const closedDbYear  = 2020 + closedYearNum;
    const ORDINALS = ["First","Second","Third","Fourth","Fifth","Sixth","Seventh","Eighth","Ninth","Tenth"];
    const closedYearLabel = ORDINALS[closedYearNum - 1] ? ORDINALS[closedYearNum - 1] + " Year" : `Year ${closedYearNum}`;

    const depRow = state.deposits.find(d => d.year === closedDbYear) || {};
    const mr     = state.meetingRecords.find(r => r.year === closedDbYear) || {};

    const loansOutstanding = currentLoans()
      .filter(l => l.notes !== "emi_entry")
      .reduce((s, l) => s + loanOutstanding(l), 0);

    const poolBalance = Number(depRow.balance || 0) + loansOutstanding;

    const allYears = state.deposits
      .filter(d => d.year <= closedDbYear)
      .map(d => ({
        year: d.year,
        label: d.label || (ORDINALS[d.year - 2021] ? ORDINALS[d.year - 2021] + " Year" : `Year ${d.year - 2020}`),
        principal: Number(d.principal || 0),
        interest: Number(d.interest || 0),
        expenditure: Number(d.expenditure || 0),
        exit_payouts: Number(d.exit_payouts || 0),
        balance: Number(d.balance || 0),
      }));

    const payload = {
      type: "annual_meeting",
      test_only: testOnly,
      test_profile_id: testOnly ? currentProfileId() : undefined,
      yearNum: closedYearNum,
      yearLabel: closedYearLabel,
      date: mr.date || "",
      venue: mr.venue || "",
      notes: mr.notes || "",
      decisions: mr.decisions || [],
      principal: Number(depRow.principal || 0),
      interest: Number(depRow.interest || 0),
      expenditure: Number(depRow.expenditure || 0),
      exitPayouts: Number(depRow.exit_payouts || 0),
      exitNote: closedYearNum === 6 ? `${YEAR6_EXIT_SETTLEMENT_NOTE}. The signed settlement statement is available in the app (Deposits → Year 6).` : "",
      memberSettlement: closedYearNum === 6 ? YEAR6_MEMBER_SETTLEMENT : 0,
      balance: Number(depRow.balance || 0),
      loansOutstanding,
      poolBalance,
      allYears,
      nextYearNum: activeYearNum,
      nextYearRenewalFee: Number(state.settings.activeYearRenewalFeePerMember || state.settings.activeYearRenewalFee || 0),
      nextYearMonthlyDeposit: Number(state.settings.monthlyDeposit || 0),
      nextYearMaxLoan: Number(state.settings.maxLoanPerMember || 0),
      notificationsForAll: Boolean(state.settings.notificationsForAll),
    };

    const { data: { session } } = await supabaseClient.auth.getSession();
    const resp = await fetch(
      `${appConfig.supabaseUrl}/functions/v1/send-meeting-summary`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${session?.access_token}`,
          "apikey": appConfig.supabaseAnonKey,
        },
        body: JSON.stringify(payload),
      }
    );
    const result = await resp.json();
    if (result.ok) {
      showToast(`Summary sent to ${result.sent} members via email + SMS.`);
    } else {
      showToast("Failed to send summary. Check console.");
      console.error("share-summary error:", result);
    }
  } catch (err) {
    showToast("Failed to send summary. Please try again.");
    console.error("shareMeetingSummary error:", err);
  } finally {
    if (!testOnly && btn) { btn.disabled = false; btn.textContent = "Share Summary →"; }
  }
}

async function saveAnnualMeetingDecisions(data) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  const yearNum = state.settings.activeYearNumber || 6;
  const yearDbYear = 2020 + yearNum;

  // Update meeting_records
  const existing = state.meetingRecords.find(r => r.year === yearDbYear);
  if (existing) {
    await liveQuery(supabaseClient.from("meeting_records")
      .update({ date: data.meetingDate || null, venue: data.venue || null })
      .eq("id", existing.id));
  } else {
    await liveQuery(supabaseClient.from("meeting_records")
      .insert({ year: yearDbYear, date: data.meetingDate || null, venue: data.venue || null, decisions: [], photos: [] }));
  }

  // Update rules settings (monthly deposit, interest rate)
  const existingRules = (await liveQuery(supabaseClient.from("settings").select("value").eq("id", "rules").single()))?.data;
  const rulesVal = existingRules?.value || {};
  await liveQuery(supabaseClient.from("settings").upsert({
    id: "rules",
    value: {
      ...rulesVal,
      monthlyDeposit: data.monthlyDeposit,
      loanInterestRateMonthly: data.loanInterestRate,
    },
  }));

  // Update loan settings (max loan)
  await liveQuery(supabaseClient.from("settings").upsert({
    id: "loan_settings",
    value: { maxLoanPerMember: data.maxLoan },
  }));

  // Update active_year_info with renewal fee
  await updateActiveYearInfo({
    activeYearRenewalFee: data.renewalFee * (activeMembers().length),
    activeYearRenewalFeePerMember: data.renewalFee,
  });

  // Debit meeting expense from bank + statement
  if (data.meetingExpense > 0) {
    await saveMeetingExpense(data.meetingExpense);
  } else {
    await loadLiveState();
    render();
  }

  showToast("Meeting decisions saved.");
}

async function acknowledgeFinancialRecords() {
  if (!liveBackendReady) { showToast("Live backend required."); return; }
  const pid = currentProfileId();
  if (!pid) { showToast("Not logged in."); return; }
  const yearDbYear = 2020 + (state.settings.activeYearNumber || 6);
  await liveQuery(supabaseClient.from("meeting_acknowledgements")
    .upsert({ profile_id: pid, year: yearDbYear, type: "financial", acknowledged_at: new Date().toISOString() },
             { onConflict: "profile_id,year,type" }));
  state.meetingAcknowledgements = state.meetingAcknowledgements.filter(
    a => !(a.profileId === pid && a.year === yearDbYear && a.type === "financial")
  );
  state.meetingAcknowledgements.push({ id: `local-${pid}-f`, profileId: pid, year: yearDbYear, type: "financial", acknowledgedAt: new Date().toISOString() });
  document.getElementById("signoff-modal")?.remove();
  document.body.style.overflow = "";
  render();
  showToast("✓ Financial records confirmed.");
  await loadLiveState();
  render();
}

async function acknowledgeMeetingRecords() {
  if (!liveBackendReady) { showToast("Live backend required."); return; }
  const pid = currentProfileId();
  if (!pid) { showToast("Not logged in."); return; }
  const yearDbYear = 2020 + (state.settings.activeYearNumber || 6);
  await liveQuery(supabaseClient.from("meeting_acknowledgements")
    .upsert({ profile_id: pid, year: yearDbYear, type: "meeting", acknowledged_at: new Date().toISOString() },
             { onConflict: "profile_id,year,type" }));
  state.meetingAcknowledgements = state.meetingAcknowledgements.filter(
    a => !(a.profileId === pid && a.year === yearDbYear && a.type === "meeting")
  );
  state.meetingAcknowledgements.push({ id: `local-${pid}-m`, profileId: pid, year: yearDbYear, type: "meeting", acknowledgedAt: new Date().toISOString() });
  document.getElementById("signoff-modal")?.remove();
  document.body.style.overflow = "";
  render();
  showToast("✓ Meeting decisions acknowledged.");
  await loadLiveState();
  render();
}

async function _silentResetAcks() {
  const yearDbYear = 2020 + (state.settings.activeYearNumber || 6);
  const hasAcks = state.meetingAcknowledgements.some(a => a.year === yearDbYear);
  if (!hasAcks) return;
  await liveQuery(supabaseClient.from("meeting_acknowledgements").delete().eq("year", yearDbYear));
}


async function sendMeetingSummaryEmail(data) {
  if (NOTIFICATIONS_OFF) { showToast("Notifications are switched off — summary was not sent."); return; }
  if (!liveBackendReady) { showToast("Live backend required."); return; }
  try {
    showToast("Sending meeting summary to all members…");
    const { error } = await supabaseClient.functions.invoke("send-meeting-summary", { body: data });
    if (error) throw error;
    // Mark annual report as sent so admin panel shows "✓ Report sent."
    if (data.yearNum) {
      await liveQuery(supabaseClient.from("settings").upsert({
        id: "annual_report_status",
        value: { annualReportSentYear: data.yearNum, sentAt: new Date().toISOString() },
        updated_at: new Date().toISOString(),
      }));
    }
    await loadLiveState();
    render();
    showToast("✓ Meeting summary sent to all members.");
  } catch (e) {
    console.error("send-meeting-summary error:", e);
    showToast("Email send failed — check edge function logs.");
  }
}




// ── Storage Usage ────────────────────────────────────────────────────────────

async function loadStorageUsage() {
  const body = document.getElementById("storage-usage-body");
  if (!body || !liveBackendReady) return;
  body.innerHTML = `<p style="font-size:13px;color:var(--muted);text-align:center;padding:8px 0;">Loading…</p>`;

  async function bucketSize(bucketName) {
    let totalBytes = 0, count = 0;
    const listAll = async (prefix = "") => {
      const { data } = await supabaseClient.storage.from(bucketName).list(prefix, { limit: 1000 });
      if (!data) return;
      for (const item of data) {
        if (item.metadata?.size) { totalBytes += item.metadata.size; count++; }
        else if (!item.metadata) await listAll(prefix ? `${prefix}/${item.name}` : item.name);
      }
    };
    await listAll();
    return { bytes: totalBytes, count };
  }

  const [gallery, meeting, avatars] = await Promise.all([
    bucketSize("club-gallery").catch(() => ({ bytes: 0, count: 0 })),
    bucketSize("meeting-photos").catch(() => ({ bytes: 0, count: 0 })),
    bucketSize("Avatars").catch(() => ({ bytes: 0, count: 0 })),
  ]);

  const totalBytes = gallery.bytes + meeting.bytes + avatars.bytes;
  const LIMIT_BYTES = 1024 * 1024 * 1024; // 1 GB
  const pct = Math.min(100, (totalBytes / LIMIT_BYTES) * 100).toFixed(1);
  const usedColor = pct >= 80 ? "#dc2626" : pct >= 50 ? "#f59e0b" : "#16a34a";

  const fmt = (b) => b >= 1024 * 1024 ? `${(b / (1024 * 1024)).toFixed(1)} MB` : b >= 1024 ? `${(b / 1024).toFixed(0)} KB` : `${b} B`;

  const row = (label, info, bytes) => `
    <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border,#e5e7eb);">
      <span style="font-size:13px;color:var(--muted);">${label} <span style="font-size:11px;">(${info})</span></span>
      <span style="font-size:13px;font-weight:600;">${fmt(bytes)}</span>
    </div>`;

  body.innerHTML = `
    <div style="padding:4px 0 12px;">
      ${row("🖼️ Gallery", `${gallery.count} photos`, gallery.bytes)}
      ${row("📅 Meeting Photos", `${meeting.count} photos`, meeting.bytes)}
      ${row("👤 Avatars", `${avatars.count} files`, avatars.bytes)}
      <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 0 8px;">
        <span style="font-size:13px;font-weight:700;">Total Used</span>
        <span style="font-size:13px;font-weight:700;color:${usedColor};">${fmt(totalBytes)} / 1 GB</span>
      </div>
      <div style="height:8px;background:var(--border,#e5e7eb);border-radius:4px;overflow:hidden;">
        <div style="height:100%;width:${pct}%;background:${usedColor};border-radius:4px;transition:width 0.4s;"></div>
      </div>
      <p style="font-size:11px;color:var(--muted);margin:6px 0 0;text-align:right;">${pct}% used · ${(100 - Number(pct)).toFixed(1)}% free</p>
    </div>`;
}

// ── Club Gallery ──────────────────────────────────────────────────────────────

function renderGallery() {
  const photos = state.galleryPhotos || [];
  return `
    <section class="page-title"><p>Club</p><h2>Gallery</h2></section>
    <section class="grid">
      <div class="card" style="padding:0;overflow:hidden;">
        <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px 12px;">
          <div>
            <h3 style="margin:0;font-size:15px;">Club Photos</h3>
            <p style="margin:4px 0 0;font-size:12px;color:var(--muted);">${photos.length} photo${photos.length !== 1 ? "s" : ""} · shared memories</p>
          </div>
          <label style="cursor:pointer;display:inline-flex;align-items:center;gap:6px;padding:8px 14px;background:var(--accent,#2563eb);color:#fff;border-radius:8px;font-size:13px;font-weight:600;flex-shrink:0;">
            <input type="file" accept="image/*" multiple data-action="upload-gallery-photos" style="display:none;" />
            + Upload
          </label>
        </div>
        ${photos.length === 0 ? `
          <div style="text-align:center;padding:48px 20px 40px;color:var(--muted);">
            <div style="font-size:44px;margin-bottom:12px;">🖼️</div>
            <div style="font-size:14px;font-weight:600;color:var(--text);">No photos yet</div>
            <div style="font-size:13px;margin-top:6px;">Be the first to upload a memory!</div>
          </div>
        ` : `
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:2px;padding-bottom:4px;">
            ${photos.map((photo, i) => `
              <div style="position:relative;aspect-ratio:1;overflow:hidden;background:var(--panel,#f3f4f6);">
                <img src="${escapeHtml(photo.url)}" alt="${escapeHtml(photo.caption || "Club photo")}"
                     loading="lazy" data-action="open-gallery-photo" data-index="${i}"
                     style="width:100%;height:100%;object-fit:cover;display:block;cursor:pointer;" />
                ${isAdmin() ? `
                  <button data-action="delete-gallery-photo" data-id="${escapeHtml(photo.id)}" data-path="${escapeHtml(photo.storagePath)}"
                          style="position:absolute;top:4px;right:4px;background:rgba(0,0,0,0.55);color:#fff;border:none;border-radius:50%;width:22px;height:22px;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;line-height:1;">✕</button>
                ` : ""}
              </div>
            `).join("")}
          </div>
        `}
      </div>
    </section>`;
}

let pendingGalleryFiles = [];
let galleryLbIndex = 0;
let galleryLbTouchX = null;

function showGalleryUploadModal(files) {
  pendingGalleryFiles = Array.from(files);
  document.getElementById("gallery-upload-modal")?.remove();
  const count = pendingGalleryFiles.length;
  const el = document.createElement("div");
  el.id = "gallery-upload-modal";
  el.className = "rules-modal-overlay";
  el.dataset.action = "close-gallery-upload-modal";
  el.innerHTML = `
    <div class="rules-modal-sheet" style="max-width:360px;">
      <div class="rules-modal-header">
        <div><h3>Upload ${count} Photo${count !== 1 ? "s" : ""}</h3><p>Add an optional caption for this batch</p></div>
        <button class="rules-modal-close" data-action="close-gallery-upload-modal">✕</button>
      </div>
      <div style="padding:16px;">
        <textarea id="gallery-caption-input" placeholder="Add a caption… (optional)" rows="3"
                  style="width:100%;border:1.5px solid var(--border,#e5e7eb);border-radius:10px;padding:10px 12px;font-size:14px;font-family:inherit;resize:none;background:var(--bg);color:var(--text);box-sizing:border-box;"></textarea>
        <button class="primary" style="width:100%;margin-top:12px;" data-action="confirm-gallery-upload">
          Upload ${count} Photo${count !== 1 ? "s" : ""}
        </button>
        <button class="secondary" style="width:100%;margin-top:8px;" data-action="confirm-gallery-upload" data-skip-caption="true">
          Skip & Upload
        </button>
      </div>
    </div>`;
  document.body.appendChild(el);
  document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById("gallery-caption-input")?.focus(), 100);
}

// Uploads photos one after another (several big photos at once can run a phone out of
// memory), shrinking each first; if shrinking fails the original is uploaded instead.
async function uploadGalleryPhotos(files, caption) {
  if (!liveBackendReady) { showToast("Live backend required."); return; }
  const user = state.members.find(m => m.id === currentProfileId()) || state.allMembers?.find(m => m.id === currentProfileId());
  const uploaderName = user?.name || "Member";
  const total = files.length;
  let done = 0, failed = 0;
  for (let n = 0; n < total; n++) {
    const file = files[n];
    showToast(`Uploading ${total > 1 ? `${n + 1} of ${total}` : "photo"}…`);
    try {
      const shrunk = await compressImage(file, 1200, 0.85);
      const isImage = /^image\/(jpeg|png|webp|gif)$/i.test(file.type || "");
      const blob = shrunk || (isImage ? file : null);
      if (!blob) throw new Error("This photo's format could not be read.");
      const ext = shrunk ? "jpg" : (file.type.split("/")[1] || "jpg").replace("jpeg", "jpg");
      const suffix = Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
      const path = `${currentProfileId()}/${suffix}.${ext}`;
      const { error } = await supabaseClient.storage.from("club-gallery")
        .upload(path, blob, { contentType: shrunk ? "image/jpeg" : file.type });
      if (error) throw error;
      const { data: urlData } = supabaseClient.storage.from("club-gallery").getPublicUrl(path);
      await liveQuery(supabaseClient.from("gallery_photos").insert({
        profile_id: currentProfileId(),
        uploader_name: uploaderName,
        storage_path: path,
        url: urlData.publicUrl,
        caption: caption || null,
      }));
      done++;
    } catch (e) {
      failed++;
      console.error("Gallery upload error:", e);
    }
  }
  await loadLiveState();
  render();
  showToast(failed
    ? `${done} uploaded, ${failed} failed. Try the failed ${failed === 1 ? "photo" : "photos"} again.`
    : `${done} photo${done !== 1 ? "s" : ""} uploaded.`);
}

async function deleteGalleryPhoto(photoId, storagePath) {
  if (!liveBackendReady || !isAdmin()) { showToast("Admin access required."); return; }
  if (!confirm("Delete this photo? This cannot be undone.")) return;
  await supabaseClient.storage.from("club-gallery").remove([storagePath]).catch(() => {});
  await liveQuery(supabaseClient.from("gallery_photos").delete().eq("id", photoId));
  await loadLiveState();
  render();
  showToast("Photo deleted.");
}

async function downloadGalleryPhoto(url, filename) {
  try {
    showToast("Downloading…");
    const res = await fetch(url);
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(a.href);
  } catch {
    showToast("Download failed. Long-press the image to save.");
  }
}

function openGalleryLightbox(index) {
  galleryLbIndex = index;
  renderGalleryLightbox();
}

function renderGalleryLightbox() {
  document.getElementById("gallery-lightbox")?.remove();
  const photos = state.galleryPhotos || [];
  if (!photos.length) return;
  galleryLbIndex = ((galleryLbIndex % photos.length) + photos.length) % photos.length;
  const photo = photos[galleryLbIndex];
  const multi = photos.length > 1;
  const dateStr = photo.createdAt
    ? new Date(photo.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
    : "";

  const lb = document.createElement("div");
  lb.id = "gallery-lightbox";
  lb.className = "photo-lightbox";
  lb.style.cssText = "display:flex;flex-direction:column;";
  lb.innerHTML = `
    <button class="photo-lightbox-close" data-action="close-gallery-lightbox">✕</button>
    ${multi ? `<button class="photo-lightbox-nav photo-lightbox-prev" data-action="gallery-lb-prev">‹</button>` : ""}
    <img src="${escapeHtml(photo.url)}" alt="${escapeHtml(photo.caption || "Club photo")}"
         style="flex:1;min-height:0;width:100%;object-fit:contain;" />
    ${multi ? `<button class="photo-lightbox-nav photo-lightbox-next" data-action="gallery-lb-next">›</button>` : ""}
    <div style="background:rgba(0,0,0,0.78);padding:12px 16px;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-shrink:0;">
      <div style="min-width:0;overflow:hidden;">
        <div style="font-size:13px;font-weight:600;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(photo.uploaderName)}</div>
        <div style="font-size:11px;color:rgba(255,255,255,0.55);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
          ${dateStr}${photo.caption ? ` · ${escapeHtml(photo.caption)}` : ""}
        </div>
      </div>
      <button data-action="download-gallery-photo"
              data-url="${escapeHtml(photo.url)}"
              data-filename="banakar-finclub-${galleryLbIndex + 1}.jpg"
              style="flex-shrink:0;padding:8px 14px;background:rgba(255,255,255,0.15);color:#fff;border:1px solid rgba(255,255,255,0.3);border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;white-space:nowrap;">
        ↓ Save
      </button>
    </div>
    ${multi ? `<div class="photo-lightbox-counter">${galleryLbIndex + 1} / ${photos.length}</div>` : ""}`;

  document.body.appendChild(lb);
  document.body.style.overflow = "hidden";

  lb.addEventListener("click", e => { if (e.target === lb) { lb.remove(); document.body.style.overflow = ""; } });
  lb.addEventListener("touchstart", e => { galleryLbTouchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", e => {
    if (galleryLbTouchX === null) return;
    const dx = e.changedTouches[0].clientX - galleryLbTouchX;
    galleryLbTouchX = null;
    if (Math.abs(dx) < 40) return;
    galleryLbIndex = ((galleryLbIndex + (dx < 0 ? 1 : -1) + photos.length) % photos.length);
    renderGalleryLightbox();
  }, { passive: true });
}


// ── Session idle timeout (40 minutes) ────────────────────────────────────────
const IDLE_TIMEOUT_MS = 40 * 60 * 1000;
const IDLE_TS_KEY = "bfc_last_activity";
let idleTimer = null;

function resetIdleTimer() {
  if (!state.currentUserId) return;
  localStorage.setItem(IDLE_TS_KEY, Date.now().toString());
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (!state.currentUserId) return;
    if (mpinSet()) {
      sessionStorage.removeItem("mpinVerified");
      mpinPending = true;
      mpinEntry = "";
      render();
    } else {
      state.currentUserId = null;
      localStorage.removeItem(IDLE_TS_KEY);
      saveState();
      render();
    }
  }, IDLE_TIMEOUT_MS);
}

async function checkIdleExpiry() {
  const last = parseInt(localStorage.getItem(IDLE_TS_KEY) || "0", 10);
  if (!last) return;
  if (Date.now() - last > IDLE_TIMEOUT_MS) {
    if (mpinSet()) {
      sessionStorage.removeItem("mpinVerified");
      mpinPending = true;
      mpinEntry = "";
    } else {
      state.currentUserId = null;
      localStorage.removeItem(IDLE_TS_KEY);
      saveState();
    }
  }
}

["click", "touchstart", "keydown", "scroll", "mousemove"].forEach((evt) =>
  document.addEventListener(evt, resetIdleTimer, { passive: true })
);
// ─────────────────────────────────────────────────────────────────────────────

function showPaymentReturnPopup() {
  if (document.querySelector(".pay-return-overlay")) return;
  const overlay = document.createElement("div");
  overlay.className = "pay-return-overlay";
  overlay.innerHTML = `
    <div class="pay-return-popup">
      <div class="pay-return-header">
        <div class="pay-return-icon">✅</div>
        <h3>Payment Done!</h3>
        <p>Your payment has been initiated successfully.</p>
      </div>
      <div class="pay-return-body">
        <div class="pay-return-step">
          <span class="pay-return-num">1</span>
          <span>Take a screenshot of your payment confirmation</span>
        </div>
        <div class="pay-return-step">
          <span class="pay-return-num">2</span>
          <span>Share it to admin on WhatsApp for approval</span>
        </div>
        <div class="pay-return-step">
          <span class="pay-return-num">3</span>
          <span>Your status will update to <strong>Paid</strong> once approved</span>
        </div>
      </div>
      <button class="primary pay-return-close-btn">Got it</button>
    </div>`;
  document.body.appendChild(overlay);
  overlay.querySelector(".pay-return-close-btn").addEventListener("click", () => overlay.remove());
  overlay.addEventListener("click", (e) => { if (e.target === overlay) overlay.remove(); });
}

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && localStorage.getItem(`payInitiated_${currentMonth()}`)) {
    localStorage.removeItem(`payInitiated_${currentMonth()}`);
    showPaymentReturnPopup();
  }
});

function showMarkPaymentModal(memberId) {
  const member = memberById(memberId);
  if (!member) return;
  document.getElementById("mark-payment-modal")?.remove();

  // Build list of all months from year start → current month
  const yearStart = state.settings.activeYearStart || currentMonth();
  const cur = currentMonth();
  const allMonths = [];
  let [y, mo] = yearStart.split("-").map(Number);
  const [ey, em] = cur.split("-").map(Number);
  while (y < ey || (y === ey && mo <= em)) {
    allMonths.push(`${y}-${String(mo).padStart(2, "0")}`);
    mo++; if (mo > 12) { mo = 1; y++; }
  }

  // Keep only months with no paid record AND where something is actually owed
  const unpaidMonths = allMonths.filter(m => {
    if (state.monthlyPayments.find(p => p.memberId === memberId && p.month === m && p.status === "paid")) return false;
    // The whole due for that month: deposit + loan interest + EMI. The President's December
    // deposit is ₹0, but any loan interest is still owed, so the month stays payable.
    return memberDueForMonth(member, m).total > 0;
  });

  if (!unpaidMonths.length) { showToast(`${member.name} has no pending months.`); return; }

  function fmtMonth(m) {
    const [yr, mn] = m.split("-");
    return new Date(Number(yr), Number(mn) - 1, 1).toLocaleString("en-IN", { month: "long", year: "numeric" });
  }

  const isCurrent = (m) => m === cur;

  const html = `
    <div id="mark-payment-modal" class="rules-modal-overlay" data-action="close-mark-payment-modal" style="z-index:1100;">
      <div class="rules-modal-sheet" style="max-width:380px;">
        <div class="rules-modal-header">
          <div>
            <h3>Mark Payment Paid</h3>
            <p>${escapeHtml(member.name)} · Select the month to mark</p>
          </div>
          <button class="rules-modal-close" data-action="close-mark-payment-modal">✕</button>
        </div>
        <div class="rules-modal-body" style="padding:12px 16px;">
          ${unpaidMonths.map(m => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;margin-bottom:8px;border-radius:10px;border:1.5px solid ${isCurrent(m) ? "var(--accent,#2563eb)" : "var(--border,#e5e7eb)"};background:${isCurrent(m) ? "var(--accent-bg,#eff6ff)" : "var(--bg,#fff)"};">
              <div>
                <div style="font-size:14px;font-weight:600;color:var(--text);">${fmtMonth(m)}</div>
                <div style="font-size:12px;color:var(--muted);">${isCurrent(m) ? "Current month" : "Missed month"} · ${money(memberDueForMonth(member, m).total)}</div>
              </div>
              <button class="primary small" data-action="confirm-mark-paid" data-member-id="${memberId}" data-month="${m}" style="${isCurrent(m) ? "" : "background:#f59e0b;border-color:#f59e0b;"}">
                Mark Paid
              </button>
            </div>`).join("")}
        </div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";
}

// Payments being saved right now, so the same member+month cannot be recorded twice.
const markPaidInFlight = new Set();

async function markPaymentPaid(memberId, month = currentMonth()) {
  const member = memberById(memberId);
  if (!member) return;
  const key = `${memberId}|${month}`;
  if (markPaidInFlight.has(key)) { showToast(`${member.name}'s payment is already being recorded.`); return; }
  if (state.monthlyPayments.some(p => p.memberId === memberId && p.month === month && p.status === "paid")) {
    showToast(`${member.name} is already marked as paid for ${fmtMonthLong(month)}.`);
    return;
  }
  markPaidInFlight.add(key);
  try {
    await markPaymentPaidSteps(member, memberId, month);
  } finally {
    markPaidInFlight.delete(key);
  }
}

async function markPaymentPaidSteps(member, memberId, month) {
  const due = memberDueForMonth(member, month);
  const amount = due.total;
  if (liveBackendReady) {
    const split = due.isCurrent ? paymentSplit(member, month, amount) : due.split;

    // 1. The payment itself. Everything else depends on this succeeding.
    await liveQuery(supabaseClient.from("monthly_payments").upsert({
      profile_id: memberId,
      month,
      expected_amount: amount,
      paid_amount: amount,
      deposit_amount: split.dep,
      interest_amount: split.interest,
      status: "paid",
      source: "manual",
    }, { onConflict: "profile_id,month" }));

    // 2. Work out the follow-up writes from the data already loaded…
    const emiWork = state.loans
      .filter(l => l.loanType === "emi" && l.status === "active" && loanBelongsToMember(l, member))
      .map(loan => ({ loan, nextEmi: emiRowForMonth(loan, month) }))
      .filter(x => x.nextEmi && x.nextEmi.status === "pending");
    const interestRows = month >= "2026-11"
      ? (due.isCurrent
          ? state.loans
              .filter(l => loanOpenIn(l, month) && !l.isInterestFree && loanBelongsToMember(l, member) && l.notes !== "emi_entry" && l.loanType !== "emi")
              .map(l => ({ loan: l, amount: loanInterestForMonth(l) }))
          : due.interestLoans
        ).filter(x => x.amount > 0)
      : [];
    const legacyEmiLoan = state.loans.find(l => l.notes === "emi_entry" && l.status === "active" && loanBelongsToMember(l, member));

    // 3. …and run them together instead of one after another.
    const followUps = [_silentResetAcks()];

    for (const { loan, nextEmi } of emiWork) {
      followUps.push((async () => {
        await liveQuery(supabaseClient.from("loan_emis").update({ status: "paid", paid_at: today() }).eq("id", nextEmi.id));
        const newEmisPaid = loan.emisPaid + 1;
        const allPaid = newEmisPaid >= loan.tenureMonths;
        await liveQuery(supabaseClient.from("current_loans").update({
          emis_paid: newEmisPaid,
          ...(allPaid ? { status: "clear", principal_paid: loan.amount, closed_at: today() } : {}),
        }).eq("id", loan.id));
        if (allPaid) {
          showToast(`${loanMemberName(loan)} — all EMIs paid, loan closed!`);
          await notifyMember(memberId, "emi_completed", "EMI Loan fully paid! 🎉", `Congratulations ${member.name}! You have successfully completed all ${loan.tenureMonths} EMI payments. Your loan is now closed. Thank you!`);
        }
      })());
    }

    // Per-loan interest (from Year 7 / Nov 2026): one call for all loans. A failure here
    // must not stop the bank statement and notification.
    if (interestRows.length) {
      followUps.push(
        liveQuery(supabaseClient.from("loan_interest_payments").upsert(
          interestRows.map(({ loan, amount: interestAmt }) => ({
            loan_id: loan.id,
            profile_id: memberId,
            month,
            amount: interestAmt,
            paid_on: today(),
            source: "monthly_payment",
          })),
          { onConflict: "loan_id,month" }
        )).catch(err => {
          console.error("loan_interest_payments save failed:", err);
          showToast("Payment recorded, but the per-loan interest record could not be saved. Please tell the developer.");
        })
      );
    }

    // Legacy catch-up EMI (emi_entry): count this payment and close it when complete.
    if (legacyEmiLoan) {
      followUps.push((async () => {
        const newPaid = (legacyEmiLoan.emisPaid || 0) + 1;
        const tenure = legacyEmiLoan.tenureMonths || 0;
        const allDone = tenure > 0 && newPaid >= tenure;
        await liveQuery(supabaseClient.from("current_loans").update({
          emis_paid: newPaid,
          ...(allDone ? { status: "clear", principal_paid: legacyEmiLoan.amount, closed_at: today() } : {}),
        }).eq("id", legacyEmiLoan.id));
        if (allDone) {
          showToast(`${member.name} — catch-up deposits complete, loan closed!`);
          await notifyMember(memberId, "emi_completed", "Catch-up complete! 🎉", `Congratulations ${member.name}! You have completed all ${legacyEmiLoan.tenureMonths} catch-up payments. Your loan is now closed.`);
        }
      })());
    }

    followUps.push(insertStatement("credit", amount, `${member.name} credited · ${fmtMonthLong(month)} dues`));
    followUps.push(notifyMember(memberId, "payment_confirmed", "Payment confirmed ✓", `Hi ${member.name}, your payment of ${money(amount)} for ${month} has been recorded successfully. Thank you!`));

    const failed = (await Promise.allSettled(followUps)).filter(r => r.status === "rejected");
    if (failed.length) {
      console.error("mark-paid follow-up steps failed:", failed.map(r => r.reason));
      showToast("Payment saved, but some steps failed. Pull down to refresh and check the statement.");
    }

    // 4. Reload once at the end.
    await loadLiveState();
  } else {
    const existing = state.monthlyPayments.find((p) => p.memberId === memberId && p.month === month);
    if (existing) existing.status = "paid";
    else state.monthlyPayments.push({ id: uid("p"), memberId, month, amount, status: "paid", source: "manual" });
  }
  render();
  showToast(`${member.name} marked as paid.`);
}

async function initApp() {
  // Splash screen — show immediately, run app load in parallel
  const splash = document.createElement("div");
  splash.id = "splash-screen";
  // 16 particles: [left%, size_px, delay_s, duration_s]
  const pts = [
    [4,3,0.2,3.8],[10,5,0.9,3.2],[17,2,0.4,4.1],[24,6,1.1,2.9],
    [31,4,0.1,3.6],[40,3,0.7,3.3],[50,7,0.3,2.8],[58,4,0.8,3.5],
    [66,5,0.5,3.0],[73,3,1.2,3.9],[80,6,0.2,3.1],[88,4,0.6,3.7],
    [94,3,1.0,3.4],[20,2,1.5,2.7],[62,5,1.3,3.6],[45,4,0.4,4.0],
  ];
  const pHtml = pts.map(([l,s,d,dur]) =>
    `<div class="sp-dot" style="left:${l}%;width:${s}px;height:${s}px;animation-duration:${dur}s;animation-delay:${d}s"></div>`
  ).join("");

  splash.innerHTML = `
    <div class="sp-particles">${pHtml}</div>

    <div class="sp-center">
      <div class="sp-glow-orb"></div>
      <svg class="sp-emblem-svg" viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="sp-gv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%"   stop-color="#F8E878"/>
            <stop offset="45%"  stop-color="#D4A020"/>
            <stop offset="100%" stop-color="#8C6008"/>
          </linearGradient>
          <linearGradient id="sp-gh" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%"   stop-color="#F0D050"/>
            <stop offset="100%" stop-color="#B07810"/>
          </linearGradient>
          <filter id="sp-glow-f" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="sp-shadow-f">
            <feDropShadow dx="0" dy="2" stdDeviation="5" flood-color="#D4A020" flood-opacity="0.55"/>
          </filter>
        </defs>

        <!-- Outer ring — draws itself -->
        <circle class="sp-ring-outer" cx="110" cy="110" r="104"
          stroke="url(#sp-gv)" stroke-width="2" fill="none"
          filter="url(#sp-glow-f)"/>

        <!-- Dashed ring — rotates slowly -->
        <circle class="sp-ring-deco" cx="110" cy="110" r="95"
          stroke="#C89018" stroke-width="0.7"
          stroke-dasharray="7 5" fill="none" opacity="0.5"/>

        <!-- Inner ring — draws itself -->
        <circle class="sp-ring-inner" cx="110" cy="110" r="84"
          stroke="url(#sp-gv)" stroke-width="1.5" fill="none"/>

        <!-- Four cardinal diamonds -->
        <polygon class="sp-cardinal sp-c1" fill="url(#sp-gv)"
          points="110,3 114,12 110,21 106,12" filter="url(#sp-shadow-f)"/>
        <polygon class="sp-cardinal sp-c2" fill="url(#sp-gv)"
          points="217,110 208,106 199,110 208,114" filter="url(#sp-shadow-f)"/>
        <polygon class="sp-cardinal sp-c3" fill="url(#sp-gv)"
          points="110,217 114,208 110,199 106,208" filter="url(#sp-shadow-f)"/>
        <polygon class="sp-cardinal sp-c4" fill="url(#sp-gv)"
          points="3,110 12,106 21,110 12,114" filter="url(#sp-shadow-f)"/>

        <!-- Centre monogram -->
        <g class="sp-mono" filter="url(#sp-shadow-f)">
          <text x="110" y="150"
            text-anchor="middle"
            font-family="Georgia,'Times New Roman',serif"
            font-weight="900" font-size="170"
            fill="url(#sp-gv)" opacity="0.16">$</text>
          <text x="110" y="150"
            text-anchor="middle"
            font-family="Georgia,'Times New Roman',serif"
            font-weight="900" font-size="115"
            fill="url(#sp-gv)">B</text>
          <rect x="64" y="156" width="92" height="3" rx="1.5"
            fill="url(#sp-gh)" opacity="0.9"/>
        </g>
      </svg>
    </div>

    <div class="sp-brand">
      <div class="sp-brand-name">BANAKAR</div>
      <div class="sp-brand-row">
        <em></em><span>FINCLUB</span><em></em>
      </div>
      <div class="sp-tagline">SAVE &bull; INVEST &bull; GROW TOGETHER</div>
    </div>

    <div class="sp-progress-wrap">
      <div class="sp-progress-bar"></div>
    </div>`;
  document.body.appendChild(splash);
  const splashTimer = new Promise((r) => setTimeout(r, 5000));

  document.querySelector("#app").innerHTML = "";

  if (liveBackendReady) {
    if (window.location.hash.includes("type=recovery")) {
      supabaseClient.auth.onAuthStateChange((event) => {
        if (event === "PASSWORD_RECOVERY") renderSetNewPassword();
      });
      const { data: { session } } = await supabaseClient.auth.getSession();
      if (session) renderSetNewPassword();
      await splashTimer;
      splash.classList.add("splash-exit");
      setTimeout(() => splash.remove(), 700);
      return;
    }
    try {
      await checkIdleExpiry();
      await loadLiveState();
    } catch (error) {
      showToast(error.message || "Could not load live data.");
    }
  }

  await splashTimer;
  splash.classList.add("splash-exit");
  await new Promise((r) => setTimeout(r, 700));
  splash.remove();
  // Require MPIN before entering the app whenever one is set — whether the live
  // session is available or only the cached identity is (app reopened after a
  // long gap). mpinSet() checks both, so this also covers the expired-session case.
  if (mpinSet() && !sessionStorage.getItem("mpinVerified")) mpinPending = true;
  render();
}

// Reload all live data and redraw the current screen.
let liveRefreshInFlight = false;
async function refreshLiveData() {
  if (!liveBackendReady) { showToast("Not connected to live data."); return false; }
  if (liveRefreshInFlight) return false;
  liveRefreshInFlight = true;
  try {
    await loadLiveState();
    render();
    return true;
  } catch (_) {
    showToast("Refresh failed. Check connection.");
    return false;
  } finally {
    liveRefreshInFlight = false;
  }
}

// Pull-to-refresh that only fires on a deliberate pull from the top of the page.
// It stays off when the page has just been scrolled to the top, when a pop-up or panel is open,
// when the finger is on something that scrolls by itself, or when the drag is not clearly downward.
function initPullToRefresh() {
  const TRIGGER = 90;          // px of finger travel needed to refresh
  const SETTLE_MS = 300;       // page must have been resting at the top this long
  let lastScrollAt = 0;
  let startX = 0, startY = 0;
  let armed = false, active = false, ready = false;

  // The page itself never scrolls (html/body are fixed); the main screen scrolls inside main.content,
  // which is re-created on every render, so listen for scroll events in the capture phase.
  const scroller = () => document.querySelector("main.content");
  document.addEventListener("scroll", (e) => {
    if (e.target === scroller()) lastScrollAt = Date.now();
  }, { passive: true, capture: true });

  function bar() {
    let el = document.getElementById("ptr-bar");
    if (!el) {
      el = document.createElement("div");
      el.id = "ptr-bar";
      el.setAttribute("aria-live", "polite");
      el.innerHTML = '<span id="ptr-spinner"></span><span id="ptr-text">Pull to refresh</span>';
      document.body.appendChild(el);
    }
    return el;
  }
  function show(height, text, spinning) {
    const el = bar();
    el.style.height = height + "px";
    el.classList.toggle("ptr-ready", text === "Release to refresh");
    document.getElementById("ptr-text").textContent = text;
    document.getElementById("ptr-spinner").classList.toggle("ptr-spin", Boolean(spinning));
  }
  function hide() { const el = document.getElementById("ptr-bar"); if (el) el.style.height = "0"; }

  function overlayOpen() {
    if (document.body.style.overflow === "hidden") return true;
    if (chatOpen || aiChatOpen) return true;
    return Boolean(document.querySelector(
      ".rules-modal-overlay, .notif-panel-wrap, #signoff-modal, #mark-payment-modal, #loan-detail-modal, #loan-year-modal, #deposit-year-modal, .lightbox, #gallery-lightbox"
    ));
  }
  function insideOwnScroller(target) {
    const main = scroller();
    for (let el = target; el && el !== main && el !== document.body && el !== document.documentElement; el = el.parentElement) {
      if (el.scrollHeight > el.clientHeight + 1) {
        const oy = getComputedStyle(el).overflowY;
        if (oy === "auto" || oy === "scroll") return true;
      }
    }
    return false;
  }
  function atTop() { const main = scroller(); return Boolean(main) && main.scrollTop <= 0; }

  document.addEventListener("touchstart", (e) => {
    armed = false; active = false; ready = false;
    if (liveRefreshInFlight || e.touches.length !== 1) return;
    if (!atTop() || Date.now() - lastScrollAt < SETTLE_MS) return;
    if (!scroller()?.contains(e.target)) return;   // only pulls on the main screen
    if (overlayOpen() || insideOwnScroller(e.target)) return;
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
    armed = true;
  }, { passive: true });

  document.addEventListener("touchmove", (e) => {
    if (!armed) return;
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    if (!atTop() || dy <= 0 || (!active && Math.abs(dx) > dy)) {
      armed = false; active = false; ready = false; hide(); return;
    }
    if (!active && dy < 15) return;   // ignore tiny wobbles
    active = true;
    const pull = Math.min(dy * 0.5, 110);
    ready = dy >= TRIGGER;
    show(Math.min(pull, 60), ready ? "Release to refresh" : "Pull to refresh", false);
  }, { passive: true });

  const finish = async () => {
    const shouldRefresh = armed && active && ready;
    armed = false; active = false; ready = false;
    if (!shouldRefresh) { hide(); return; }
    show(52, "Refreshing…", true);
    const ok = await refreshLiveData();
    if (ok) showToast("Data refreshed.");
    hide();
  };
  document.addEventListener("touchend", finish, { passive: true });
  document.addEventListener("touchcancel", () => { armed = false; active = false; ready = false; hide(); }, { passive: true });
}

// ── Chat ──────────────────────────────────────────────────────────────────

let chatOpen = false;
let chatChannel = null;

// ── AI Chat ───────────────────────────────────────────────────────────────

let aiChatOpen = false;
let aiHistory = [];
let aiLoading = false;

function chatUnreadCount() {
  if (!currentProfileId()) return 0;
  const lastRead = localStorage.getItem("chatLastRead") || "1970-01-01T00:00:00Z";
  return (state.messages || []).filter(
    (m) => m.profileId !== currentProfileId() && m.createdAt > lastRead
  ).length;
}

function renderChatFab() {
  const existing = document.getElementById("chat-fab");
  if (existing) existing.remove();
  if (!currentUser() || !liveBackendReady) return;

  const unread = chatUnreadCount();
  const fab = document.createElement("button");
  fab.id = "chat-fab";
  fab.setAttribute("aria-label", "Open group chat");
  fab.innerHTML = `💬${unread > 0 ? `<span id="chat-fab-badge">${unread > 99 ? "99+" : unread}</span>` : ""}`;
  document.body.appendChild(fab);
  makeChatFabDraggable(fab);
}

function makeChatFabDraggable(fab) {
  const DRAG_THRESHOLD = 8;
  let startX = 0, startY = 0, startLeft = 0, startTop = 0;
  let dragging = false, moved = false;

  function clamp(top, left) {
    const maxTop = window.innerHeight - fab.offsetHeight - 8;
    const maxLeft = window.innerWidth - fab.offsetWidth - 8;
    return { top: Math.max(8, Math.min(top, maxTop)), left: Math.max(8, Math.min(left, maxLeft)) };
  }

  function applyPos(top, left) {
    const pos = clamp(top, left);
    fab.style.top = pos.top + "px";
    fab.style.left = pos.left + "px";
    fab.style.bottom = "auto";
    fab.style.right = "auto";
  }

  // Restore saved position
  try {
    const saved = JSON.parse(localStorage.getItem("chatFabPos") || "null");
    if (saved) applyPos(saved.top, saved.left);
  } catch (_) {}

  fab.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    startX = t.clientX; startY = t.clientY;
    const r = fab.getBoundingClientRect();
    startLeft = r.left; startTop = r.top;
    dragging = true; moved = false;
  }, { passive: true });

  fab.addEventListener("touchmove", (e) => {
    if (!dragging) return;
    const t = e.touches[0];
    const dx = t.clientX - startX, dy = t.clientY - startY;
    if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) {
      moved = true;
      e.preventDefault();
      applyPos(startTop + dy, startLeft + dx);
    }
  }, { passive: false });

  fab.addEventListener("touchend", () => {
    if (!dragging) return;
    dragging = false;
    if (moved) {
      const r = fab.getBoundingClientRect();
      localStorage.setItem("chatFabPos", JSON.stringify({ top: r.top, left: r.left }));
    } else {
      openChatPanel();
    }
  });

  // Mouse drag (desktop/dev)
  fab.addEventListener("mousedown", (e) => {
    startX = e.clientX; startY = e.clientY;
    const r = fab.getBoundingClientRect();
    startLeft = r.left; startTop = r.top;
    dragging = true; moved = false;
    e.preventDefault();
  });
  document.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) > DRAG_THRESHOLD || Math.abs(dy) > DRAG_THRESHOLD) {
      moved = true;
      applyPos(startTop + dy, startLeft + dx);
    }
  });
  document.addEventListener("mouseup", () => {
    if (!dragging) return;
    dragging = false;
    if (moved) {
      const r = fab.getBoundingClientRect();
      localStorage.setItem("chatFabPos", JSON.stringify({ top: r.top, left: r.left }));
    } else {
      openChatPanel();
    }
  });

  // Click fallback for non-drag taps (when no touchend fires as a click)
  fab.addEventListener("click", () => {
    if (!moved) openChatPanel();
    moved = false;
  });
}

function updateChatBadge() {
  const fab = document.getElementById("chat-fab");
  if (!fab) return;
  const unread = chatUnreadCount();
  let badge = document.getElementById("chat-fab-badge");
  if (unread > 0) {
    if (!badge) {
      badge = document.createElement("span");
      badge.id = "chat-fab-badge";
      fab.appendChild(badge);
    }
    badge.textContent = unread > 99 ? "99+" : String(unread);
  } else if (badge) {
    badge.remove();
  }
}

function fmtChatTime(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const now = new Date();
  const isToday = d.toDateString() === now.toDateString();
  if (isToday) return d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) + " " + d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
}

function fmtChatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return "Today";
  const yesterday = new Date(now); yesterday.setDate(now.getDate() - 1);
  if (d.toDateString() === yesterday.toDateString()) return "Yesterday";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

function buildChatMessagesHtml(msgs) {
  if (!msgs.length) return `<div style="text-align:center;padding:40px 16px;color:var(--muted);font-size:14px;">No messages yet. Say hello! 👋</div>`;
  let html = "";
  let lastDate = "";
  for (const msg of msgs) {
    const msgDate = fmtChatDate(msg.createdAt);
    if (msgDate !== lastDate) {
      html += `<div class="chat-date-divider">${escapeHtml(msgDate)}</div>`;
      lastDate = msgDate;
    }
    const mine = msg.profileId === currentProfileId();
    const sender = state.members.find((m) => m.id === msg.profileId);
    const name = sender?.name || "Member";
    html += `
      <div class="chat-msg ${mine ? "mine" : "theirs"}">
        ${!mine ? `<span class="chat-msg-name">${escapeHtml(name)}</span>` : ""}
        <div class="chat-bubble">${escapeHtml(msg.body)}</div>
        <span class="chat-msg-time">${fmtChatTime(msg.createdAt)}</span>
      </div>`;
  }
  return html;
}

function openChatPanel() {
  const existing = document.getElementById("chat-panel");
  if (existing) { existing.remove(); chatOpen = false; return; }

  chatOpen = true;
  localStorage.setItem("chatLastRead", new Date().toISOString());
  updateChatBadge();

  const html = `
    <div id="chat-panel" class="chat-panel-overlay">
      <div class="chat-panel-sheet" id="chat-panel-sheet">
        <div class="chat-panel-header">
          <div><h3>💬 Member Chat</h3><p>All members · ${state.members.filter(m => m.status === "active").length} active</p></div>
          <button class="rules-modal-close" data-action="close-chat">✕</button>
        </div>
        <div class="chat-messages" id="chat-messages">
          ${buildChatMessagesHtml(state.messages || [])}
        </div>
        <div class="chat-input-wrap">
          <input id="chat-input" class="chat-input" placeholder="Type a message…" maxlength="1000" autocomplete="off" />
          <button id="chat-send-btn" class="chat-send-btn" data-action="send-chat">Send</button>
        </div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";

  const messagesEl = document.getElementById("chat-messages");
  if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;

  const input = document.getElementById("chat-input");
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendChatMessage(); }
    });
    setTimeout(() => input.focus(), 100);
  }
}

function closeChatPanel() {
  const panel = document.getElementById("chat-panel");
  if (panel) { panel.remove(); document.body.style.overflow = ""; }
  chatOpen = false;
}

function refreshChatMessages() {
  const messagesEl = document.getElementById("chat-messages");
  if (!messagesEl) return;
  const atBottom = messagesEl.scrollHeight - messagesEl.scrollTop - messagesEl.clientHeight < 60;
  messagesEl.innerHTML = buildChatMessagesHtml(state.messages || []);
  if (atBottom) messagesEl.scrollTop = messagesEl.scrollHeight;
}

async function sendChatMessage() {
  const input = document.getElementById("chat-input");
  const body = (input?.value || "").trim();
  if (!body || !liveBackendReady || !currentProfileId()) return;

  const btn = document.getElementById("chat-send-btn");
  if (btn) btn.disabled = true;
  input.value = "";

  try {
    await liveQuery(supabaseClient.from("messages").insert({
      profile_id: currentProfileId(),
      body,
    }));
  } catch (err) {
    showToast("Failed to send message.");
    input.value = body;
  } finally {
    if (btn) btn.disabled = false;
    input?.focus();
  }
}

// ── Online / last seen ────────────────────────────────────────────────────
// "Online now" comes from a Realtime presence channel; "last seen" is saved in
// profiles.last_seen_at through the touch_last_seen() RPC (own row only).
let presenceChannel = null;
let onlineMemberIds = new Set();
let lastSeenTouchedAt = 0;

function touchLastSeen(force = false) {
  if (!liveBackendReady || !currentProfileId()) return;
  if (!force && Date.now() - lastSeenTouchedAt < 60 * 1000) return;
  lastSeenTouchedAt = Date.now();
  supabaseClient.rpc("touch_last_seen").then(() => {}, () => {});
}

function isMemberOnline(memberId) {
  return memberId === currentProfileId() || onlineMemberIds.has(memberId);
}

// Exact date and time, e.g. "Last seen today, 4:35 PM" / "yesterday, 9:10 AM" / "21 Oct 2026, 7:02 PM".
function lastSeenLabel(iso) {
  if (!iso) return "Not seen yet";
  const seen = new Date(iso);
  if (Date.now() - seen.getTime() < 60 * 1000) return "Last seen just now";
  const time = seen.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true }).toUpperCase();
  const startOfToday = new Date(); startOfToday.setHours(0, 0, 0, 0);
  const startOfYesterday = new Date(startOfToday.getTime() - 24 * 60 * 60 * 1000);
  if (seen >= startOfToday) return `Last seen today, ${time}`;
  if (seen >= startOfYesterday) return `Last seen yesterday, ${time}`;
  const date = seen.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  return `Last seen ${date}, ${time}`;
}

function onlineSummaryText() {
  const active = state.members.filter(m => m.status === "active");
  return `${active.filter(m => isMemberOnline(m.id)).length} of ${active.length} online now`;
}

// Updates dots and labels in place so an open Members page refreshes without a full re-render.
function refreshPresenceDom() {
  document.querySelectorAll("[data-presence-for]").forEach(el => {
    const id = el.dataset.presenceFor;
    const member = state.members.find(m => m.id === id);
    const online = isMemberOnline(id);
    el.classList.toggle("is-online", online);
    const card = el.closest(".mbr");
    if (card) card.dataset.mbrOnline = online ? "1" : "0";
    if (el.classList.contains("presence-text")) {
      el.textContent = online ? "Online now" : lastSeenLabel(member?.lastSeenAt);
    }
  });
  const summary = document.getElementById("online-summary");
  if (summary) summary.textContent = onlineSummaryText();
}

function setPresence(visible) {
  if (!presenceChannel) return;
  if (visible) presenceChannel.track({ online_at: new Date().toISOString() }).catch(() => {});
  else presenceChannel.untrack().catch(() => {});
}

function initPresence() {
  if (!liveBackendReady || !currentProfileId() || presenceChannel) return;
  presenceChannel = supabaseClient.channel("online-members", { config: { presence: { key: currentProfileId() } } });
  presenceChannel
    .on("presence", { event: "sync" }, () => {
      const now = new Set(Object.keys(presenceChannel.presenceState()));
      // Anyone who just went offline was last seen now.
      onlineMemberIds.forEach(id => {
        if (!now.has(id)) {
          const m = state.members.find(x => x.id === id);
          if (m) m.lastSeenAt = new Date().toISOString();
        }
      });
      onlineMemberIds = now;
      refreshPresenceDom();
    })
    .subscribe((status) => {
      if (status === "SUBSCRIBED" && document.visibilityState === "visible") setPresence(true);
    });

  document.addEventListener("visibilitychange", () => {
    if (!currentProfileId()) return;
    const visible = document.visibilityState === "visible";
    setPresence(visible);
    touchLastSeen(!visible);
  });
  setInterval(() => { if (document.visibilityState === "visible") touchLastSeen(); }, 5 * 60 * 1000);
}

function initRealtimeChat() {
  if (!liveBackendReady || !currentProfileId() || chatChannel) return;
  chatChannel = supabaseClient
    .channel("group-chat")
    .on("postgres_changes", { event: "INSERT", schema: "public", table: "messages" }, (payload) => {
      const msg = liveMessageToLocal(payload.new);
      state.messages = [...(state.messages || []), msg];
      if (chatOpen) {
        localStorage.setItem("chatLastRead", new Date().toISOString());
        refreshChatMessages();
      } else {
        updateChatBadge();
      }
    })
    .subscribe();
}

// ── AI Assistant ──────────────────────────────────────────────────────────

function renderAiFab() {
  const existing = document.getElementById("ai-fab");
  if (existing) existing.remove();
  if (!currentUser() || !liveBackendReady) return;

  const fab = document.createElement("button");
  fab.id = "ai-fab";
  fab.setAttribute("aria-label", "Open AI assistant");
  fab.setAttribute("data-action", "open-ai-chat");
  fab.innerHTML = `<span class="ai-fab-icon">✦</span>`;
  document.body.appendChild(fab);
}

function aiEmptyHtml() {
  const user = currentUser();
  const isAdm = isAdmin();
  const suggestions = isAdm
    ? ["Who hasn't paid this month?", "Show me all active loans", "What's the bank balance?", "Give me a club overview"]
    : ["Have I paid this month?", "What's my loan outstanding?", "Show my payment history", "When is my next EMI?"];
  return `
    <div class="ai-empty">
      <div class="ai-empty-icon">✦</div>
      <p class="ai-empty-title">Hi ${escapeHtml(user?.name?.split(" ")[0] || "there")}!</p>
      <p class="ai-empty-sub">Ask me anything about your account or general finance questions.</p>
      <div class="ai-suggestions">
        ${suggestions.map(s => `<button class="ai-suggestion" data-suggestion="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join("")}
      </div>
    </div>`;
}

function openAiPanel() {
  const existing = document.getElementById("ai-panel");
  if (existing) { existing.remove(); document.body.style.overflow = ""; aiChatOpen = false; return; }

  aiChatOpen = true;

  const html = `
    <div id="ai-panel" class="ai-panel-overlay">
      <div class="ai-panel-sheet" id="ai-panel-sheet">
        <div class="ai-panel-header">
          <div class="ai-panel-header-left">
            <span class="ai-panel-logo">✦</span>
            <div>
              <h3>Banakar AI</h3>
              <p>Powered by Groq · Your personal finance assistant</p>
            </div>
          </div>
          <div class="ai-panel-header-actions">
            <button class="ai-icon-btn" data-action="clear-ai-chat" title="Clear chat">↺</button>
            <button class="ai-icon-btn" data-action="close-ai-chat" title="Close">✕</button>
          </div>
        </div>
        <div class="ai-messages" id="ai-messages">
          ${aiHistory.length === 0 ? aiEmptyHtml() : renderAiHistory()}
        </div>
        <div class="ai-input-wrap">
          <input id="ai-input" class="ai-input" placeholder="Ask anything…" maxlength="500" autocomplete="off" />
          <button id="ai-send-btn" class="ai-send-btn" data-action="send-ai-message">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
        </div>
      </div>
    </div>`;

  document.body.insertAdjacentHTML("beforeend", html);
  document.body.style.overflow = "hidden";

  const messagesEl = document.getElementById("ai-messages");
  if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;

  const input = document.getElementById("ai-input");
  if (input) {
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendAiMessage(); }
    });
    setTimeout(() => input.focus(), 120);
  }

  // Suggestion chip clicks
  document.getElementById("ai-panel")?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-suggestion]");
    if (chip) {
      const text = chip.dataset.suggestion;
      const inp = document.getElementById("ai-input");
      if (inp && text) { inp.value = text; inp.focus(); }
    }
  });
}

function closeAiPanel() {
  const panel = document.getElementById("ai-panel");
  if (panel) { panel.remove(); document.body.style.overflow = ""; }
  aiChatOpen = false;
}

function renderAiHistory() {
  let html = "";
  for (const turn of aiHistory) {
    const role = turn.role;
    const text = turn.content || "";
    if (!text) continue;
    if (role === "user") {
      html += `<div class="ai-msg ai-msg-user"><div class="ai-bubble ai-bubble-user">${escapeHtml(text)}</div></div>`;
    } else if (role === "assistant") {
      html += `<div class="ai-msg ai-msg-ai"><span class="ai-avatar">✦</span><div class="ai-bubble ai-bubble-ai">${formatAiText(text)}</div></div>`;
    }
  }
  return html;
}

function formatAiText(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/^[-*•]\s+(.+)$/gm, "<li>$1</li>")
    .replace(/(<li>.*<\/li>)/gs, "<ul>$1</ul>")
    .replace(/^\d+\.\s+(.+)$/gm, "<li>$1</li>")
    .replace(/\n/g, "<br>");
}

function appendAiMessage(role, text) {
  const messagesEl = document.getElementById("ai-messages");
  if (!messagesEl) return;

  // Remove empty state if present
  const empty = messagesEl.querySelector(".ai-empty");
  if (empty) empty.remove();

  const div = document.createElement("div");
  div.className = `ai-msg ai-msg-${role === "user" ? "user" : "ai"}`;
  if (role === "user") {
    div.innerHTML = `<div class="ai-bubble ai-bubble-user">${escapeHtml(text)}</div>`;
  } else {
    div.innerHTML = `<span class="ai-avatar">✦</span><div class="ai-bubble ai-bubble-ai">${formatAiText(text)}</div>`;
  }
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function showAiTyping() {
  const messagesEl = document.getElementById("ai-messages");
  if (!messagesEl || document.getElementById("ai-typing")) return;
  const div = document.createElement("div");
  div.id = "ai-typing";
  div.className = "ai-msg ai-msg-ai";
  div.innerHTML = `<span class="ai-avatar">✦</span><div class="ai-bubble ai-bubble-ai ai-typing-indicator"><span></span><span></span><span></span></div>`;
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function removeAiTyping() {
  document.getElementById("ai-typing")?.remove();
}

async function sendAiMessage() {
  const input = document.getElementById("ai-input");
  const message = (input?.value || "").trim();
  if (!message || aiLoading || !liveBackendReady) return;

  const btn = document.getElementById("ai-send-btn");
  input.value = "";
  aiLoading = true;
  if (btn) btn.setAttribute("disabled", "true");

  appendAiMessage("user", message);
  showAiTyping();

  try {
    const { data: { session } } = await supabaseClient.auth.getSession();
    if (!session) throw new Error("No session");

    const edgeFnUrl = `${appConfig.supabaseUrl}/functions/v1/ai-chat`;
    const res = await fetch(edgeFnUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${session.access_token}`,
        "apikey": appConfig.supabaseAnonKey,
      },
      body: JSON.stringify({ message, history: aiHistory }),
    });

    const json = await res.json();
    removeAiTyping();

    if (!res.ok || json.error) {
      appendAiMessage("ai", `⚠️ ${json.error || "Something went wrong. Please try again."}`);
    } else {
      appendAiMessage("ai", json.response);
      aiHistory = json.updatedHistory || aiHistory;
    }
  } catch (err) {
    removeAiTyping();
    appendAiMessage("ai", "⚠️ Could not reach the AI service. Check your connection and try again.");
  } finally {
    aiLoading = false;
    if (btn) btn.removeAttribute("disabled");
    input?.focus();
  }
}

initApp().then(() => {
  initPullToRefresh();
  initRealtimeChat();
  // Stamp the initial history entry so the back button has a base state to land on
  history.replaceState({ bfc: true, tab: state.activeTab }, "");
});

// Handle Android/browser back button
window.addEventListener("popstate", (e) => {
  // If any modal/panel is open, close it and re-push the current tab state
  // so the back stack stays intact for the next press
  const modal = document.querySelector(
    "#rules-modal, #loans-modal, #photos-modal, #photo-lightbox, " +
    "#deposit-year-modal, #loan-year-modal, #post-close-modal, .notif-panel-wrap, " +
    "#signoff-modal, #partial-payment-modal, #chat-panel, #ai-panel"
  );
  if (modal) {
    modal.remove();
    document.body.style.overflow = "";
    history.pushState({ bfc: true, tab: state.activeTab }, "");
    return;
  }
  // No modal — navigate to the tab stored in the popped state
  if (e.state?.bfc && e.state.tab) {
    state.activeTab = e.state.tab;
    saveState();
    render();
  }
});
