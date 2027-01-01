// ================= FULL ADMIN-EDITABLE CORPORATE CONFIG (v7 COMPLETE SUITE) =================
const KEYS = {
  SURVEYS: "amarnath_solar_surveys_v6",
  LEADS: "amarnath_solar_leads_v6",
  CAREERS: "amarnath_solar_careers_v6",
  STAFF_REQUESTS: "amarnath_solar_staff_req_v6",
  PROJECTS: "amarnath_solar_projects_v6",
  UPDATES: "amarnath_solar_updates_v6",
  HR_NOTICES: "amarnath_solar_hr_notices_v6",
  STARS: "amarnath_solar_stars_v6",
  TEAMS: "amarnath_solar_teams_v6",
  DUTY_ROSTER: "amarnath_solar_duty_roster_v24",
  HOME_BANNERS: "amarnath_solar_home_banners_v25",
  CMS_CONFIG: "amarnath_solar_cms_v27",
  SALARY_RATES: "amarnath_solar_salary_rates_v30",
  TADA: "amarnath_solar_tada_v30",
  TESTIMONIALS: "amarnath_solar_testimonials_v6",
  GALLERY: "amarnath_solar_gallery_v6",
  SETTINGS: "amarnath_solar_settings_v6",
  PASS: "amarnath_solar_admin_pass_v6",
  // v7 New Operational Modules
  WORKERS: "amarnath_solar_workers_v7",
  ATTENDANCE: "amarnath_solar_attendance_v7",
  ATTENDANT_CREDS: "amarnath_solar_attendant_creds_v7",
  TRACKERS: "amarnath_solar_trackers_v7",
  VIDEOS: "amarnath_solar_videos_v7",
  REFERRALS: "amarnath_solar_referrals_v7",
  TICKETS: "amarnath_solar_tickets_v7",
  LANG: "amarnath_solar_lang_v7"
};

const DEFAULT_SETTINGS = {
  companyName: "M/S. Amarnath Solar",
  tagline: "Odisha Rooftop Solar EPC & PM Surya Ghar Partner",
  announcement: "☀️ PM Surya Ghar Muft Bijli Yojana: Up to ₹78,000 Direct Bank Subsidy across Odisha • Gandhichhak, Basta, Balasore Head Office",
  heroBadge: "GST Registered (21CPZPP9259L1ZS) • Gandhichhak, Basta, Balasore",
  heroTitle: "Powering Odisha Homes & Industries with Reliable Rooftop Solar",
  heroSubtitle: "Led by CEO Mr. Arupananda Pradhan, M/S. Amarnath Solar delivers turnkey residential, commercial, and industrial solar plants with complete TPNODL, TPCODL, TPWODL & TPSODL net metering and PM Surya Ghar subsidy processing.",
  ceoName: "Mr. Arupananda Pradhan",
  firmSubtitle: "M/S. Amarnath Solar • Founded September 2025",
  ceoMessage: "When we began in September 2025 with 10 committed workers in Basta, Balasore, our promise was simple: never compromise on mounting strength, electrical safety, or customer transparency. Today, with ~250 dedicated team members and 20 active field squads across Odisha, every rooftop we commission carries our personal guarantee of 25-year performance and timely local service.",
  foundedDate: "September 2025",
  workforceCount: "250+",
  fieldTeamsCount: "20",
  phones: [
    "+91 63706 27825",
    "+91 94384 89664",
    "+91 63709 59991",
    "+91 77358 69473"
  ],
  email: "info@amarnathsolar.in",
  address: "Gandhichhak, Basta, Balasore, Odisha",
  gstin: "21CPZPP9259L1ZS",
  regType: "GST Registered Firm (M/S. Amarnath Solar)",
  prices: { 1: 75000, 2: 140000, 3: 195000, 5: 300000 },
  // v7 Editable Settings
  referralReward: "₹2,500",
  mapQuery: "Gandhichhak, Basta, Balasore, Odisha",
  mapDirectionsUrl: "https://www.google.com/maps/search/?api=1&query=Gandhichhak,+Basta,+Balasore,+Odisha",
  amcPlans: { basic: 2499, standard: 4499, premium: 7999 },
  quoteTerms: "Includes ALMM-approved Tier-1 PV Modules, MNRE Inverter, HDG Cyclone-Tested Structure, IP65 ACDB/DCDB, 3 Earthing Pits, Lightning Arrestor & 100% DISCOM Net-Metering + PM Surya Ghar Subsidy paperwork."
};

const DEFAULT_ATTENDANT_CREDS = {
  user: "attendant",
  pass: "duty2026"
};

const DEFAULT_WORKERS = [
  { id: "AS-W001", name: "Rakesh Kumar Das", role: "Head of Technician", team: "Basta Head Office", phone: "", blood: "O+" },
  { id: "AS-W002", name: "Smita Mohanty", role: "HR Manager", team: "Basta Head Office", phone: "", blood: "B+" },
  { id: "AS-W003", name: "Biswajit Sahoo", role: "Accountant", team: "Basta Head Office", phone: "", blood: "A+" },
  { id: "AS-W004", name: "Prakash Jena", role: "Attendance & Duty Coordinator", team: "Basta Head Office", phone: "", blood: "O+" },
  { id: "AS-W005", name: "Manoj Behera", role: "Site Survey Engineer", team: "Survey Team", phone: "", blood: "B+" },
  { id: "AS-W006", name: "Satyajit Nayak", role: "Lead Field Technician", team: "Field Team #01", phone: "", blood: "A+" },
  { id: "AS-W007", name: "Bikash Parida", role: "Helper Technician", team: "Field Team #01", phone: "", blood: "O+" },
  { id: "AS-W008", name: "Tapas Patra", role: "Helper Technician", team: "Field Team #01", phone: "", blood: "B+" },
  { id: "AS-W009", name: "Dipak Mallick", role: "Helper Technician", team: "Field Team #01", phone: "", blood: "AB+" },
  { id: "AS-W010", name: "Chandan Swain", role: "Lead Field Technician", team: "Field Team #02", phone: "", blood: "O+" },
  { id: "AS-W011", name: "Subham Rout", role: "Helper Technician", team: "Field Team #02", phone: "", blood: "A+" },
  { id: "AS-W012", name: "Srikant Panda", role: "Lead Field Technician", team: "Field Team #03", phone: "", blood: "B+" }
];

const DEFAULT_TRACKERS = [
  {
    id: 701,
    appId: "AS-2026-101",
    name: "Subhashish Mohanty",
    phone: "9861001122",
    discom: "TPNODL",
    capacity: "3 kW Residential",
    stage: 5,
    updated: "18 Dec 2026",
    note: "₹78,000 PM Surya Ghar subsidy credited to bank account. Plant generating 13–15 units/day."
  },
  {
    id: 702,
    appId: "AS-2026-102",
    name: "Pradeep Kumar Nayak",
    phone: "9437002233",
    discom: "TPNODL",
    capacity: "5 kW Residential",
    stage: 3,
    updated: "19 Dec 2026",
    note: "Rooftop installation completed by Field Team #01. Bi-directional net meter testing scheduled."
  },
  {
    id: 703,
    appId: "AS-2026-103",
    name: "Debasis Patra",
    phone: "9937003344",
    discom: "TPCODL",
    capacity: "3 kW Residential",
    stage: 2,
    updated: "19 Dec 2026",
    note: "Site survey & TPCODL feasibility approved. Material dispatch scheduled from Basta store."
  }
];

const DEFAULT_VIDEOS = [
  {
    id: 801,
    title: "PM Surya Ghar 3 kW Rooftop Solar — Full Process & Subsidy Guide",
    category: "Installation Guide",
    location: "Basta, Balasore, Odisha",
    url: "https://www.youtube.com/watch?v=xKxrkht7CpY",
    desc: "Step-by-step overview of how rooftop solar panels generate clean electricity and cut monthly bills."
  },
  {
    id: 802,
    title: "Solar Electrical Safety, ACDB/DCDB & Earthing Standards",
    category: "Safety & Tech",
    location: "Odisha Field Teams",
    url: "https://www.youtube.com/watch?v=L_q6LRgKpTw",
    desc: "How proper DC isolation, SPD surge protection, and earthing protect your home solar plant."
  }
];

const DEFAULT_TEAMS = [
  { id: 1, name: "Jitendra Team", lead: "Jitendra", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Rajghat / Basta" },
  { id: 2, name: "Chandan Team", lead: "Chandan", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Basta Circle" },
  { id: 3, name: "Satya Team", lead: "Satya", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Hatighar" },
  { id: 4, name: "Sumon Team", lead: "Sumon", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Bhograi" },
  { id: 5, name: "Sujay Team", lead: "Sujay", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Bhograi" },
  { id: 6, name: "Srikanto Team", lead: "Srikanto", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Bhograi" },
  { id: 7, name: "Shivshankar Team", lead: "Shivshankar", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Chandaneswar" },
  { id: 8, name: "Bankim Team", lead: "Bankim", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Dehurda" },
  { id: 9, name: "Rajesh Barik Team", lead: "Rajesh Barik", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Bhograi" },
  { id: 10, name: "Satyabrata Sahu Team", lead: "Satyabrata Sahu", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Jamsuli" },
  { id: 11, name: "Raj Kumar Team", lead: "Raj Kumar", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Hatighar" },
  { id: 12, name: "Rabindra Behera Team", lead: "Rabindra Behera", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Bhograi" },
  { id: 13, name: "Avijit Team", lead: "Avijit", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Dehurda" },
  { id: 14, name: "Tofan Team", lead: "Tofan", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Jajpur" },
  { id: 15, name: "Sagar Team", lead: "Sagar", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Sarghar" },
  { id: 16, name: "Arupananda Team", lead: "Arupananda", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Sarghar" },
  { id: 17, name: "Ranjan Biswal Team", lead: "Ranjan Biswal", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Bhograi" },
  { id: 18, name: "Gopal Team", lead: "Gopal", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Bhograi" },
  { id: 19, name: "Field Team #19", lead: "Lead Technician", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "Balasore South" },
  { id: 20, name: "Field Team #20", lead: "Lead Technician", members: "3 Helper Techs", structure: "1 Lead Technician + 3 Helper Techs", zone: "O&M / Rapid Support" }
];

const DEFAULT_TESTIMONIALS = [
  {
    id: 501,
    name: "Subhashish Mohanty",
    meta: "3 kW Residential • Basta, Balasore",
    quote: "Basta office team completed our 3 kW rooftop plant in just 2 days with super clean wiring. TPNODL net meter and ₹78,000 subsidy came smoothly without us running around."
  },
  {
    id: 502,
    name: "Pradeep Kumar Nayak",
    meta: "25 kW Commercial • Bhadrak",
    quote: "Very disciplined field technicians. They wore full safety gear, used heavy galvanized cyclone structures, and our monthly electricity bill dropped by more than 70%."
  },
  {
    id: 503,
    name: "Debasis Patra",
    meta: "5 kW Hybrid Home • Bhubaneswar",
    quote: "The Survey Team explained shadow angles clearly before quoting. Transparent GST billing and fast support whenever we call their helpline."
  }
];

const DEFAULT_PROJECTS = [
  {
    id: 101,
    category: "Residential",
    title: "3 kW On-Grid Rooftop System",
    location: "Basta, Balasore, Odisha",
    discom: "TPNODL",
    capacity: "3 kW",
    kwNum: 3,
    team: "Field Team #01",
    image: "completed-rooftop.svg",
    desc: "High-efficiency Bifacial panels with elevated cyclone-tested GI mounting structure and bi-directional net metering."
  },
  {
    id: 102,
    category: "Commercial",
    title: "25 kW Cold Storage Solar Plant",
    location: "Bhadrak, Odisha",
    discom: "TPNODL",
    capacity: "25 kW",
    kwNum: 25,
    team: "Field Teams #07 & #08",
    image: "commercial-plant.svg",
    desc: "Commercial EPC installation reducing daytime industrial electricity bills by over 72%."
  },
  {
    id: 103,
    category: "Residential",
    title: "5 kW Hybrid Home Solar Setup",
    location: "Bhubaneswar, Odisha",
    discom: "TPCODL",
    capacity: "5 kW",
    kwNum: 5,
    team: "Field Team #12",
    image: "completed-rooftop.svg",
    desc: "Complete rooftop plant with battery backup and seamless PM Surya Ghar subsidy disbursement."
  },
  {
    id: 104,
    category: "Industrial",
    title: "50 kW Rice Mill Solar EPC",
    location: "Baripada, Mayurbhanj, Odisha",
    discom: "TPNODL",
    capacity: "50 kW",
    kwNum: 50,
    team: "Field Teams #03, #04 & Survey Team",
    image: "field-installation.svg",
    desc: "Non-penetrating industrial tin-shed solar array with IP65 ACDB/DCDB protection and lightning arrestors."
  },
  {
    id: 105,
    category: "Residential",
    title: "3 kW PM Surya Ghar Residential Plant",
    location: "Jaleswar, Balasore, Odisha",
    discom: "TPNODL",
    capacity: "3 kW",
    kwNum: 3,
    team: "Field Team #02",
    image: "field-installation.svg",
    desc: "Complete turnkey installation with ₹78,000 DBT subsidy assistance and TPNODL net-metering."
  },
  {
    id: 106,
    category: "Commercial",
    title: "15 kW Institutional Rooftop Solar",
    location: "Cuttack, Odisha",
    discom: "TPCODL",
    capacity: "15 kW",
    kwNum: 15,
    team: "Field Team #10",
    image: "commercial-plant.svg",
    desc: "Clean daytime generation engineered for school classrooms, computer labs, and fans."
  }
];

const DEFAULT_UPDATES = [
  {
    id: 1,
    tag: "Subsidy News",
    date: "Dec 2026",
    title: "₹78,000 PM Surya Ghar Subsidy Active Across Odisha DISCOMs",
    desc: "Residential consumers under TPNODL, TPCODL, TPWODL & TPSODL installing 3 kW or above receive ₹78,000 directly into their bank account."
  },
  {
    id: 2,
    tag: "Company Milestone",
    date: "Dec 2026",
    title: "250+ Workforce & 20 Active Field Execution Teams from Basta, Balasore",
    desc: "Founded in September 2025 with 10 workers under CEO Mr. Arupananda Pradhan, M/S. Amarnath Solar now deploys 20 field teams and a dedicated Survey Wing."
  },
  {
    id: 3,
    tag: "Partner Notice",
    date: "Dec 2026",
    title: "District Channel Partner Onboarding Open Across Odisha",
    desc: "Become an authorized referral partner of M/S. Amarnath Solar (Gandhichhak, Basta office) and earn structured payouts per kW."
  }
];

const DEFAULT_HR_NOTICES = [
  {
    id: 201,
    tag: "Duty & Attendance",
    date: "19 Dec 2026",
    title: "Daily Morning Attendance Cut-off: 8:30 AM Sharp",
    desc: "All 20 Field Teams (1 Lead Technician + 3 Helper Techs) and Survey Team must report daily present status to the Attendance & Duty Coordinator at Gandhichhak, Basta office before 8:30 AM."
  },
  {
    id: 202,
    tag: "Safety Mandatory",
    date: "15 Dec 2026",
    title: "Mandatory Full-Body Harness & Insulated Gloves on All Rooftops",
    desc: "Head of Technician inspection teams verify PPE kits (helmet, safety shoes, DC insulated gloves, and harness) before starting any rooftop installation."
  },
  {
    id: 203,
    tag: "HR & Accounts",
    date: "10 Dec 2026",
    title: "Weekly Site Expense & Tool Voucher Submission",
    desc: "Field Team Leaders must submit site transport bills and material vouchers to the Office Accountant every Saturday by 5:00 PM."
  }
];

const DEFAULT_STARS = [
  {
    id: 301,
    award: "Best Field Team of the Month",
    name: "Field Team #01 (Basta – Balasore)",
    role: "1 Lead Technician + 3 Helper Techs",
    note: "Completed 14 residential rooftop installations with 100% safety compliance and zero punch-list rework."
  },
  {
    id: 302,
    award: "Star Site Survey Performance",
    name: "Odisha Survey Wing",
    role: "Technical Feasibility & Shadow Analysis Team",
    note: "Delivered 60+ accurate rooftop CAD layouts and DISCOM feasibility reports across TPNODL & TPCODL."
  },
  {
    id: 303,
    award: "Zero-Delay Operations Excellence",
    name: "Gandhichhak, Basta Office Desk",
    role: "Head of Tech, HR, Accountant, Duty Coordinator & 4 Staff",
    note: "Seamless daily attendance tracking, tool dispatch, and timely payroll management for ~250 workforce."
  }
];

const DEFAULT_GALLERY = [
  {
    id: 401,
    category: "Field Teams",
    title: "Field Team #01 — 3 kW Rooftop Structure Erection",
    location: "Basta, Balasore, Odisha",
    date: "Dec 2026",
    image: "field-installation.svg",
    desc: "1 Lead Technician and 3 Helper Techs installing hot-dip galvanized cyclone-proof solar mounting structures."
  },
  {
    id: 402,
    category: "Survey Team",
    title: "Pre-Installation Shadow & Roof Load Survey",
    location: "Bhadrak, Odisha",
    date: "Dec 2026",
    image: "survey-team.svg",
    desc: "Dedicated Survey Team measuring rooftop azimuth, tilt angle, and TPNODL consumer load feasibility."
  },
  {
    id: 403,
    category: "Completed Rooftops",
    title: "5 kW Residential Elevated Solar Plant",
    location: "Bhubaneswar, Odisha",
    date: "Nov 2026",
    image: "completed-rooftop.svg",
    desc: "Finished high-rise terrace solar installation keeping 100% roof space usable for the homeowner."
  },
  {
    id: 404,
    category: "Office & Leadership",
    title: "Gandhichhak, Basta Head Office & Deployment Desk",
    location: "Gandhichhak, Basta, Balasore",
    date: "Nov 2026",
    image: "office-team.svg",
    desc: "Head of Technician, HR, Accountant, Duty Coordinator, and 4 office staff coordinating 20 active field teams."
  },
  {
    id: 405,
    category: "Safety & Events",
    title: "Monthly Electrical & Rooftop Safety Drill",
    location: "Basta Training Yard, Balasore",
    date: "Oct 2026",
    image: "safety-training.svg",
    desc: "Hands-on PPE, DC isolation, and earthing safety briefing for newly onboarded helper technicians."
  },
  {
    id: 406,
    category: "Completed Rooftops",
    title: "25 kW Commercial Rooftop Commissioning",
    location: "Cuttack, Odisha",
    date: "Oct 2026",
    image: "commercial-plant.svg",
    desc: "Bi-directional net metering commissioned under TPCODL with smart smartphone generation monitoring."
  }
];

function esc(str) {
  return String(str || "").replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function getStore(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function setStore(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}

function getSettings() {
  const saved = getStore(KEYS.SETTINGS, DEFAULT_SETTINGS);
  const phones = Array.isArray(saved.phones) && saved.phones.length
    ? saved.phones.filter(Boolean)
    : DEFAULT_SETTINGS.phones;
  const amcPlans = { ...DEFAULT_SETTINGS.amcPlans, ...(saved.amcPlans || {}) };
  const prices = { ...DEFAULT_SETTINGS.prices, ...(saved.prices || {}) };
  const merged = { ...DEFAULT_SETTINGS, ...saved, phones, amcPlans, prices };

  // Company-wide CEO name correction: migrate any previously saved value.
  if (/^\s*(Mr\.?\s*)?Arup(?:ananda)?\s+Pradhan\s*$/i.test(String(merged.ceoName || ""))) {
    merged.ceoName = "Mr. Arupananda Pradhan";
    try { setStore(KEYS.SETTINGS, merged); } catch (_) {}
  }
  return merged;
}

function getAttendantCreds() {
  const saved = getStore(KEYS.ATTENDANT_CREDS, DEFAULT_ATTENDANT_CREDS);
  return {
    user: saved && saved.user ? saved.user : DEFAULT_ATTENDANT_CREDS.user,
    pass: saved && saved.pass ? saved.pass : DEFAULT_ATTENDANT_CREDS.pass
  };
}

function formatINR(num) {
  return "₹" + Math.round(Number(num)).toLocaleString("en-IN");
}

function cleanPhoneForWA(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  return digits.length === 10 ? "91" + digits : digits;
}

function copyText(text, btn) {
  if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      if (btn) {
        const orig = btn.textContent;
        btn.textContent = "✓ Copied!";
        setTimeout(() => (btn.textContent = orig), 1600);
      }
    });
  }
}

function getTodayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}


// ================= v8 OPERATIONAL EXTENSIONS (INVENTORY, EXPENSES, SITE SURVEYS, LEDGER, PAYROLL) =================
Object.assign(KEYS, {
  INVENTORY: "amarnath_solar_inventory_v8",
  EXPENSES: "amarnath_solar_expenses_v8",
  SITE_SURVEYS: "amarnath_solar_site_surveys_v8",
  LEDGER: "amarnath_solar_ledger_v8",
  PAYROLL_ADVANCES: "amarnath_solar_payroll_adv_v8"
});

const DEFAULT_INVENTORY = [
  { id: 901, item: "550W Bifacial TOPCon Solar Panels (ALMM)", unit: "Panels", qty: 180, minStock: 40, lastDispatch: "Field Team #01 (12 pcs)" },
  { id: 902, item: "3 kW On-Grid Solar Inverter (Wi-Fi)", unit: "Units", qty: 24, minStock: 8, lastDispatch: "Field Team #02 (2 units)" },
  { id: 903, item: "5 kW On-Grid / Hybrid Solar Inverter", unit: "Units", qty: 12, minStock: 5, lastDispatch: "Field Team #12 (1 unit)" },
  { id: 904, item: "HDG Cyclone Mounting Structure Kit (3 kW)", unit: "Kits", qty: 28, minStock: 10, lastDispatch: "Field Team #01 (2 kits)" },
  { id: 905, item: "IP65 ACDB + DCDB Protection Combo Box", unit: "Sets", qty: 35, minStock: 10, lastDispatch: "Field Team #04 (3 sets)" },
  { id: 906, item: "4 sq.mm UV DC Solar Cable (Red & Black)", unit: "Meters", qty: 1400, minStock: 400, lastDispatch: "Field Team #03 (120 m)" },
  { id: 907, item: "Copper Earthing Pit + Lightning Arrestor Kit", unit: "Sets", qty: 30, minStock: 10, lastDispatch: "Field Team #05 (2 sets)" }
];

const DEFAULT_LEDGER = [
  { id: 951, appId: "AS-2026-101", customer: "Subhashish Mohanty", phone: "9861001122", capacity: "3 kW", total: 195000, paid: 195000, note: "Full payment received; subsidy credited" },
  { id: 952, appId: "AS-2026-102", customer: "Pradeep Kumar Nayak", phone: "9437002233", capacity: "5 kW", total: 300000, paid: 240000, note: "Balance ₹60,000 due on net-meter commissioning" },
  { id: 953, appId: "AS-2026-103", customer: "Debasis Patra", phone: "9937003344", capacity: "3 kW", total: 195000, paid: 50000, note: "Booking advance received; material dispatch pending" }
];

function getCurrentMonthISO() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

function getDaysInMonth(ym) {
  const [y, m] = String(ym || getCurrentMonthISO()).split("-").map(Number);
  return new Date(y, m, 0).getDate();
}


// ================= v9 ENTERPRISE ERP EXTENSIONS (DISPATCH, QC HANDOVER, DISCOM PIPELINE, TOOL REGISTER, COMMISSIONS) =================
Object.assign(KEYS, {
  DISPATCH: "amarnath_solar_dispatch_v9",
  QC_REPORTS: "amarnath_solar_qc_reports_v9",
  DISCOM_PIPE: "amarnath_solar_discom_pipe_v9",
  TOOL_ISSUES: "amarnath_solar_tool_issues_v9",
  COMMISSIONS: "amarnath_solar_commissions_v9"
});

const DEFAULT_DISPATCH = [
  { id: 1101, date: getTodayISO(), team: "Field Team #01", customer: "Ramesh Chandra Das", site: "Basta Market, Balasore", kw: "3 kW", task: "Structure & Panel Mounting", status: "On-Site" },
  { id: 1102, date: getTodayISO(), team: "Field Team #04", customer: "Sarat Kumar Panda", site: "Charampa, Bhadrak", kw: "5 kW", task: "ACDB/DCDB Wiring & Earthing", status: "Scheduled" },
  { id: 1103, date: getTodayISO(), team: "Survey Team", customer: "Kalyani Rice Mill", site: "Baripada, Mayurbhanj", kw: "50 kW", task: "Shadow & Load Technical Survey", status: "Completed" }
];

const DEFAULT_DISCOM_PIPE = [
  { id: 1201, portalId: "PMSG-OD-2026-8841", customer: "Subhashish Mohanty", discom: "TPNODL", kw: "3 kW", feasibility: "Approved", agreement: "Signed", meterDate: "12 Dec 2026", subsidyStatus: "Disbursed" },
  { id: 1202, portalId: "PMSG-OD-2026-9102", customer: "Pradeep Kumar Nayak", discom: "TPNODL", kw: "5 kW", feasibility: "Approved", agreement: "Signed", meterDate: "Pending", subsidyStatus: "Claim Pending" },
  { id: 1203, portalId: "PMSG-OD-2026-9245", customer: "Debasis Patra", discom: "TPCODL", kw: "3 kW", feasibility: "Approved", agreement: "Pending", meterDate: "Pending", subsidyStatus: "Pending" }
];

const DEFAULT_TOOL_ISSUES = [
  { id: 1301, tool: "Bosch Hammer Drill Machine #01", team: "Field Team #01", issueDate: "18 Dec 2026", qty: 1, status: "Issued" },
  { id: 1302, tool: "Fluke Digital Multimeter & Clamp Meter", team: "Field Team #02", issueDate: "18 Dec 2026", qty: 1, status: "Issued" },
  { id: 1303, tool: "Full-Body Safety Harness Kit (Set of 4)", team: "Field Team #04", issueDate: "17 Dec 2026", qty: 4, status: "Issued" },
  { id: 1304, tool: "MC4 Crimping Tool & Spanner Kit", team: "Field Team #03", issueDate: "15 Dec 2026", qty: 1, status: "Returned" }
];

const DEFAULT_COMMISSIONS = [
  { id: 1401, partner: "Bikram Solar Associates (Bhadrak)", phone: "9861112233", customer: "Pradeep Kumar Nayak", kw: 5, ratePerKw: 2000, paid: 5000, note: "50% paid on installation" },
  { id: 1402, partner: "Jaleswar Energy Desk", phone: "9437223344", customer: "Manoranjan Jena", kw: 3, ratePerKw: 2000, paid: 6000, note: "Full commission settled via UPI" }
];


// ================= v10 ENTERPRISE EXTENSIONS (SUPPLIERS, OVERTIME, PENDING REVIEWS, ROLE CREDS, AUDIT LOG, THEME) =================
Object.assign(KEYS, {
  SUPPLIERS: "amarnath_solar_suppliers_v10",
  OVERTIME: "amarnath_solar_overtime_v10",
  PENDING_REVIEWS: "amarnath_solar_pending_reviews_v10",
  ROLE_CREDS: "amarnath_solar_role_creds_v10",
  AUDIT_LOG: "amarnath_solar_audit_log_v10",
  THEME: "amarnath_solar_theme_v10"
});

const DEFAULT_ROLE_CREDS = {
  accountantUser: "accountant",
  accountantPass: "acc2026",
  hrUser: "hrops",
  hrPass: "hr2026"
};

const DEFAULT_SUPPLIERS = [
  { id: 1501, supplier: "Odisha Solar PV Distributors (Bhubaneswar)", invoice: "INV-OSPV-441", material: "550W Bifacial TOPCon Panels (100 pcs)", total: 1150000, paid: 900000, note: "Balance ₹2.5L due in 15 days" },
  { id: 1502, supplier: "East Coast Inverter & ACDB Hub (Cuttack)", invoice: "INV-ECI-219", material: "3 kW & 5 kW Wi-Fi Grid-Tie Inverters (15 units)", total: 420000, paid: 420000, note: "Settled via NEFT" },
  { id: 1503, supplier: "Balasore HDG Fabrication Works", invoice: "INV-BHF-108", material: "Cyclone-Grade Hot-Dip GI Structures (20 kits)", total: 280000, paid: 200000, note: "Partial payment cleared" }
];

function getRoleCreds() {
  const saved = getStore(KEYS.ROLE_CREDS, DEFAULT_ROLE_CREDS);
  return { ...DEFAULT_ROLE_CREDS, ...(saved || {}) };
}

function logAdminActivity(action, detail) {
  const logs = getStore(KEYS.AUDIT_LOG, []);
  const role = sessionStorage.getItem("amarnath_admin_role_v10") || "CEO Admin";
  logs.unshift({
    id: Date.now(),
    time: new Date().toLocaleString("en-IN"),
    role,
    action,
    detail: String(detail || "")
  });
  setStore(KEYS.AUDIT_LOG, logs.slice(0, 200));
}


// ================= v15 GLOBAL LIVE TEAMS & CIRCLES SYNC (ALL PAGES + ADMIN) =================
function syncAllTeamSelectsAndViews() {
  if (typeof getStore !== "function" || typeof KEYS === "undefined") return;
  const teams = getStore(KEYS.TEAMS, DEFAULT_TEAMS);
  const s = typeof getSettings === "function" ? getSettings() : { workforceCount: "250+" };

  const statTeams = document.getElementById("statTeams");
  if (statTeams) statTeams.textContent = teams.length + " Teams";
  const heroTeamsStat = document.getElementById("heroTeamsStat");
  if (heroTeamsStat) heroTeamsStat.textContent = (s.workforceCount || "250+") + " Workforce • " + teams.length + " Teams";

  const homeGrid = document.getElementById("homeTeamsGrid");
  if (homeGrid) {
    homeGrid.innerHTML = teams.map(t => `
      <div class="home-team-pill">
        <strong>${esc(t.name)}</strong>
        <span class="team-circle-badge">📍 ${esc(t.zone)}</span>
        <small>${esc(t.structure || "1 Lead Technician + 3 Helper Techs")}${t.lead ? " • Lead: " + esc(t.lead) : ""}</small>
      </div>
    `).join("");
  }

  if (typeof renderTwentyFieldTeams === "function" && document.getElementById("twentyTeamsGrid")) {
    const dp = document.getElementById("dpTeam");
    if (dp) dp.dataset.loaded = "";
    renderTwentyFieldTeams();
  }

  const selectIds = ["dpTeam", "expTeam", "qcTeam", "dspTeam", "tlTeam", "chTeam"];
  const extraOpts = '<option value="Survey Team">Survey Team</option><option value="Basta Head Office">Basta Head Office</option>';
  selectIds.forEach(id => {
    const sel = document.getElementById(id);
    if (!sel) return;
    const prevVal = sel.value;
    sel.innerHTML = teams.map(t => `<option value="${esc(t.name)}">${esc(t.name)} (${esc(t.zone)})</option>`).join("") + extraOpts;
    if (prevVal && Array.from(sel.options).some(o => o.value === prevVal)) {
      sel.value = prevVal;
    }
  });
  if (typeof window.renderTadaTeamSelects === "function") window.renderTadaTeamSelects();
}

document.addEventListener("DOMContentLoaded", syncAllTeamSelectsAndViews);
window.addEventListener("amarnath:cloudSynced", syncAllTeamSelectsAndViews);


// ================= v16 UNIVERSAL LEFT/RIGHT SWIPE FOR ALL TABBED PAGES =================
(function initUniversalTabSwipe() {
  let toastTimer = null;

  function showSwipeToast(text) {
    let el = document.getElementById("tabSwipeToast");
    if (!el) {
      el = document.createElement("div");
      el.id = "tabSwipeToast";
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 950);
  }

  function getActiveTabGroup() {
    const activePane = document.querySelector(".sec-tab-pane.active[data-pane-group]");
    if (!activePane) return null;
    const group = activePane.getAttribute("data-pane-group");
    const buttons = Array.from(document.querySelectorAll('.sec-tab-btn[data-tab-group="' + group + '"]'))
      .filter(b => b.offsetParent !== null);
    if (buttons.length < 2) return null;
    const activeIdx = buttons.findIndex(b => b.classList.contains("active"));
    return { group, buttons, activeIdx: activeIdx >= 0 ? activeIdx : 0 };
  }

  function stepTab(dir) {
    const info = getActiveTabGroup();
    if (!info) return false;
    const nextIdx = (info.activeIdx + dir + info.buttons.length) % info.buttons.length;
    const targetBtn = info.buttons[nextIdx];
    if (!targetBtn) return false;

    // Trigger existing onclick handler cleanly so all page-specific hooks run
    targetBtn.click();

    // Apply smooth GPU directional slide-in animation on newly active pane
    const newPane = document.querySelector('.sec-tab-pane.active[data-pane-group="' + info.group + '"]');
    if (newPane) {
      newPane.classList.remove("swipe-in-right", "swipe-in-left");
      void newPane.offsetWidth;
      newPane.classList.add(dir > 0 ? "swipe-in-right" : "swipe-in-left");
    }

    // Keep active tab pill neatly visible
    try {
      targetBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    } catch (_) {}

    const label = (targetBtn.textContent || "").trim();
    showSwipeToast(label + "  (" + (nextIdx + 1) + "/" + info.buttons.length + ")");
    return true;
  }

  function shouldIgnoreTarget(target) {
    if (!target || !target.closest) return true;
    // Do not hijack Home Functions Carousel, sliders, inputs, or scrollable tables
    if (target.closest("#fnViewport, input, textarea, select, .ba-wrap, #baSlider, .comp-table-wrap, .table-wrap, .lightbox-overlay")) {
      return true;
    }
    return false;
  }

  let sx = 0, sy = 0, tracking = false;

  document.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    if (!getActiveTabGroup()) return;
    if (shouldIgnoreTarget(e.target)) return;
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    tracking = true;
  }, { passive: true });

  document.addEventListener("touchend", (e) => {
    if (!tracking || !e.changedTouches || !e.changedTouches.length) return;
    tracking = false;
    const dx = e.changedTouches[0].clientX - sx;
    const dy = e.changedTouches[0].clientY - sy;
    if (window.__AMARNATH_CMS__ && window.__AMARNATH_CMS__.animations && window.__AMARNATH_CMS__.animations.tabSwipe === false) return;
    if (Math.abs(dx) >= 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
      stepTab(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  document.addEventListener("touchcancel", () => { tracking = false; }, { passive: true });
})();
