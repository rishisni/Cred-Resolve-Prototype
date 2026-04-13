export type RiskLevel = "high" | "medium" | "low";

export type Interaction = {
  date: string;
  note: string;
  outcome: string;
};

export type Customer = {
  id: string;
  name: string;
  loanType: string;
  loanAmount: number;
  dueAmount: number;
  daysPastDue: number;
  phone: string;
  address: string;
  languagePreference: "English" | "Hindi";
  riskLevel: RiskLevel;
  riskFlags: string[];
  interactions: Interaction[];
};

export type AgentStats = {
  agentName: string;
  escalationRate30d: number;
  rbiLimit: number;
  visitsToday: number;
};

export const agentStats: AgentStats = {
  agentName: "Priya Sharma",
  escalationRate30d: 2.8,
  rbiLimit: 3.5,
  visitsToday: 4,
};

export const mandatoryChecks = [
  { id: "id-check", label: "Government ID Verified" },
  { id: "auth-check", label: "Authorization Letter Available" },
  { id: "script-check", label: "RBI Script Reviewed" },
];

export const customers: Customer[] = [
  {
    id: "CUST-1001",
    name: "Arjun Nair",
    loanType: "Personal Loan",
    loanAmount: 220000,
    dueAmount: 18450,
    daysPastDue: 17,
    phone: "+91 99887 44321",
    address: "HSR Layout, Bengaluru",
    languagePreference: "English",
    riskLevel: "medium",
    riskFlags: ["Prior missed callback", "Sensitive family context"],
    interactions: [
      {
        date: "08 Apr 2026",
        note: "Requested 1-week extension due to salary delay.",
        outcome: "Promise to pay",
      },
      {
        date: "02 Apr 2026",
        note: "Call disconnected during repayment explanation.",
        outcome: "Needs follow-up",
      },
    ],
  },
  {
    id: "CUST-1002",
    name: "Meena Iyer",
    loanType: "Two-Wheeler Loan",
    loanAmount: 86000,
    dueAmount: 9200,
    daysPastDue: 31,
    phone: "+91 98101 27890",
    address: "Anna Nagar, Chennai",
    languagePreference: "Hindi",
    riskLevel: "high",
    riskFlags: ["Repeated refusal", "Escalation in last 14 days"],
    interactions: [
      {
        date: "09 Apr 2026",
        note: "Raised voice; requested supervisor contact.",
        outcome: "Escalated",
      },
      {
        date: "31 Mar 2026",
        note: "Accepted dues summary but no commitment date.",
        outcome: "Undecided",
      },
    ],
  },
  {
    id: "CUST-1003",
    name: "Rakesh Patel",
    loanType: "Micro Business Loan",
    loanAmount: 305000,
    dueAmount: 12700,
    daysPastDue: 8,
    phone: "+91 98765 11223",
    address: "Navrangpura, Ahmedabad",
    languagePreference: "English",
    riskLevel: "low",
    riskFlags: ["First delay instance"],
    interactions: [
      {
        date: "10 Apr 2026",
        note: "Requested UPI link for immediate partial payment.",
        outcome: "Cooperative",
      },
    ],
  },
];
