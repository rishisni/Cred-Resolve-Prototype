"use client";

import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  CircleHelp,
  Clock3,
  Languages,
  PhoneCall,
  ShieldCheck,
  Siren,
  UserCheck,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { agentStats, customers, mandatoryChecks, type Customer } from "./mockData";

type Screen =
  | "dashboard"
  | "checklist"
  | "detail"
  | "visit"
  | "logging"
  | "success";

type RiskMap = Record<Customer["riskLevel"], string>;

const riskBadgeStyles: RiskMap = {
  high: "bg-red-100 text-red-700",
  medium: "bg-amber-100 text-amber-700",
  low: "bg-emerald-100 text-emerald-700",
};

const riskDotStyles: RiskMap = {
  high: "bg-red-500",
  medium: "bg-amber-500",
  low: "bg-emerald-500",
};

const scriptByLanguage = {
  English:
    "Hello, I am here to assist with your repayment options. We can discuss flexible timelines and avoid penalty escalation together.",
  Hindi:
    "Namaste, main aapko repayment options samjhane ke liye aaya hoon. Hum flexible timeline discuss karke escalation se bach sakte hain.",
};

function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
}

function ProgressBar({ value, max }: { value: number; max: number }) {
  const percentage = Math.min((value / max) * 100, 100);
  const fillColor =
    value > max
      ? "bg-red-500"
      : value > max * 0.8
        ? "bg-amber-500"
        : "bg-emerald-500";

  return (
    <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
      <div className={`h-full ${fillColor}`} style={{ width: `${percentage}%` }} />
    </div>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("dashboard");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [checks, setChecks] = useState<Record<string, boolean>>({});
  const [elapsed, setElapsed] = useState(0);
  const [showDeEscalation, setShowDeEscalation] = useState(false);
  const [multilingual, setMultilingual] = useState(false);
  const [outcome, setOutcome] = useState("Promise to pay");
  const [notes, setNotes] = useState("");

  const allChecked = useMemo(
    () => mandatoryChecks.every((check) => checks[check.id]),
    [checks],
  );

  useEffect(() => {
    if (screen !== "visit") {
      return;
    }
    const timer = window.setInterval(() => setElapsed((prev) => prev + 1), 1000);
    return () => window.clearInterval(timer);
  }, [screen]);

  const activeLanguage =
    multilingual && selectedCustomer?.languagePreference === "Hindi"
      ? "Hindi"
      : "English";

  const onCustomerSelect = (customer: Customer) => {
    setSelectedCustomer(customer);
    setChecks({});
    setElapsed(0);
    setShowDeEscalation(false);
    setMultilingual(false);
    setNotes("");
    setOutcome("Promise to pay");
    setScreen("checklist");
  };

  const onBack = () => {
    if (screen === "checklist") {
      setScreen("dashboard");
    } else if (screen === "detail") {
      setScreen("checklist");
    } else if (screen === "visit") {
      setScreen("detail");
    } else if (screen === "logging") {
      setScreen("visit");
    } else if (screen === "success") {
      setScreen("dashboard");
    }
  };

  return (
    <div className="dark-theme min-h-screen bg-slate-950 py-6 px-3">
      <main className="mx-auto max-w-[480px] min-h-[88vh] rounded-3xl bg-white shadow-lg border border-slate-200 overflow-hidden">
        <header className="bg-slate-900 text-white p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300">
            Smart Recovery Assistant
          </p>
          <div className="mt-2 flex items-center justify-between">
            <h1 className="text-lg font-semibold">Compliance-first field flow</h1>
            {screen !== "dashboard" && (
              <button
                type="button"
                onClick={onBack}
                className="rounded-lg border border-slate-600 px-2 py-1 text-xs"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
            )}
          </div>
        </header>

        <section className="p-4">
          {screen === "dashboard" && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="text-sm text-slate-500">Agent</p>
                <p className="text-base font-semibold">{agentStats.agentName}</p>
                <p className="text-xs text-slate-600 mt-1">
                  Visits today: {agentStats.visitsToday}
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center gap-2">
                  <Siren className="h-4 w-4 text-amber-600" />
                  <p className="font-semibold text-slate-800">
                    Real-Time Escalation Tracker
                  </p>
                </div>
                <p className="mt-2 text-sm text-slate-700">
                  30-day Escalation Rate:{" "}
                  <span className="font-semibold">{agentStats.escalationRate30d}%</span>
                </p>
                <p className="text-sm text-slate-700 mb-2">
                  RBI Limit: <span className="font-semibold">{agentStats.rbiLimit}%</span>
                </p>
                <ProgressBar
                  value={agentStats.escalationRate30d}
                  max={agentStats.rbiLimit}
                />
              </div>

              <div className="space-y-3">
                <h2 className="text-sm font-semibold text-slate-700">
                  Customer Queue
                </h2>
                {customers.map((customer) => (
                  <div
                    key={customer.id}
                    className="w-full rounded-2xl border border-slate-200 p-4 text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-2.5 w-2.5 rounded-full ${
                              riskDotStyles[customer.riskLevel]
                            }`}
                          />
                          <p className="font-semibold text-slate-900">{customer.name}</p>
                        </div>
                        <p className="text-xs text-slate-500 mt-1">
                          Due {formatINR(customer.dueAmount)} · {customer.daysPastDue} DPD
                        </p>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2 py-1 rounded-full ${
                          riskBadgeStyles[customer.riskLevel]
                        }`}
                      >
                        {customer.riskLevel.toUpperCase()}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCustomerSelect(customer)}
                      className="mt-3 w-full rounded-xl bg-slate-800 text-white py-2.5 text-sm font-medium"
                    >
                      Continue to Checklist
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {screen === "checklist" && selectedCustomer && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Mandatory Compliance Checklist</h2>
              <p className="text-sm text-slate-600">
                Complete all checks before visit can begin for {selectedCustomer.name}.
              </p>
              <div className="space-y-3">
                {mandatoryChecks.map((check) => (
                  <label
                    key={check.id}
                    className="flex items-center gap-3 rounded-xl border border-slate-200 p-3"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checks[check.id])}
                      onChange={() =>
                        setChecks((prev) => ({
                          ...prev,
                          [check.id]: !prev[check.id],
                        }))
                      }
                    />
                    <span className="text-sm">{check.label}</span>
                  </label>
                ))}
              </div>
              <button
                type="button"
                onClick={() =>
                  setChecks(
                    mandatoryChecks.reduce<Record<string, boolean>>((acc, item) => {
                      acc[item.id] = true;
                      return acc;
                    }, {}),
                  )
                }
                className="w-full rounded-xl border border-slate-300 py-2.5 text-sm font-medium"
              >
                Check all mandatory items
              </button>
              <button
                type="button"
                disabled={!allChecked}
                onClick={() => setScreen("detail")}
                className="w-full rounded-xl bg-slate-900 text-white py-3 font-medium disabled:bg-slate-300 disabled:cursor-not-allowed"
              >
                Start Visit
              </button>
              {!allChecked && (
                <p className="text-xs text-amber-300">
                  Complete all checkboxes to enable the next button.
                </p>
              )}
            </div>
          )}

          {screen === "detail" && selectedCustomer && (
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold">{selectedCustomer.name}</h2>
                  <p className="text-xs text-slate-500">{selectedCustomer.id}</p>
                </div>
                <span
                  className={`text-xs font-semibold px-2 py-1 rounded-full ${
                    riskBadgeStyles[selectedCustomer.riskLevel]
                  }`}
                >
                  {selectedCustomer.riskLevel.toUpperCase()} RISK
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-slate-500">Loan Type</p>
                  <p className="font-medium">{selectedCustomer.loanType}</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-slate-500">Loan Amount</p>
                  <p className="font-medium">{formatINR(selectedCustomer.loanAmount)}</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-slate-500">Total Due</p>
                  <p className="font-medium">{formatINR(selectedCustomer.dueAmount)}</p>
                </div>
                <div className="rounded-xl border border-slate-200 p-3">
                  <p className="text-slate-500">Language</p>
                  <p className="font-medium">{selectedCustomer.languagePreference}</p>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-3">
                <p className="text-sm font-semibold mb-2">Risk Flags</p>
                <div className="flex flex-wrap gap-2">
                  {selectedCustomer.riskFlags.map((flag) => (
                    <span
                      key={flag}
                      className="text-xs px-2 py-1 rounded-full bg-red-50 text-red-700"
                    >
                      {flag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 p-3">
                <p className="text-sm font-semibold mb-2">Interaction History</p>
                <div className="space-y-2">
                  {selectedCustomer.interactions.map((item) => (
                    <div key={`${item.date}-${item.outcome}`} className="text-xs">
                      <p className="font-medium text-slate-700">
                        {item.date} · {item.outcome}
                      </p>
                      <p className="text-slate-500">{item.note}</p>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setScreen("visit")}
                className="w-full rounded-xl bg-slate-900 text-white py-3 font-medium"
              >
                Enter Visit Mode
              </button>
            </div>
          )}

          {screen === "visit" && selectedCustomer && (
            <div className="space-y-4 relative">
              <div className="rounded-2xl border border-slate-200 p-4 bg-slate-50">
                <div className="flex items-center justify-between">
                  <p className="font-semibold flex items-center gap-2">
                    <Clock3 className="h-4 w-4 text-indigo-600" /> Live Visit Timer
                  </p>
                  <p className="font-mono text-sm">
                    {Math.floor(elapsed / 60)
                      .toString()
                      .padStart(2, "0")}
                    :{(elapsed % 60).toString().padStart(2, "0")}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4">
                <p className="font-semibold mb-2">AI Suggested Prompts</p>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-slate-500" />
                    Confirm identity and explain purpose of the visit.
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-slate-500" />
                    Offer repayment options before discussing penalties.
                  </li>
                  <li className="flex items-center gap-2">
                    <ChevronRight className="h-4 w-4 text-slate-500" />
                    Ask for preferred contact window for follow-up.
                  </li>
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 p-4">
                <div className="flex items-center justify-between">
                  <p className="font-semibold flex items-center gap-2">
                    <Languages className="h-4 w-4 text-indigo-600" />
                    Multilingual Script
                  </p>
                  <button
                    type="button"
                    onClick={() => setMultilingual((prev) => !prev)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      multilingual
                        ? "bg-indigo-600 text-white"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {multilingual ? "Regional ON" : "English"}
                  </button>
                </div>
                <p className="mt-3 text-sm text-slate-700 leading-relaxed">
                  {scriptByLanguage[activeLanguage]}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowDeEscalation((prev) => !prev)}
                className="w-full rounded-xl border border-amber-300 bg-amber-50 text-amber-800 py-3 font-medium flex items-center justify-center gap-2"
              >
                <AlertTriangle className="h-4 w-4" />
                Open De-escalation Panel
              </button>

              {showDeEscalation && (
                <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 space-y-3">
                  <p className="font-semibold text-amber-900">
                    De-escalation Guidance
                  </p>
                  <ol className="text-sm text-amber-900 space-y-2">
                    <li>1. Pause for 5 seconds and lower tone.</li>
                    <li>2. Reassure customer about fair treatment policy.</li>
                    <li>3. Offer callback option and alternate payment date.</li>
                    <li>4. If refusal continues, involve supervisor.</li>
                  </ol>
                  <button
                    type="button"
                    className="w-full rounded-xl bg-amber-600 text-white py-2 font-medium flex items-center justify-center gap-2"
                  >
                    <PhoneCall className="h-4 w-4" />
                    One-tap Supervisor Help
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={() => setScreen("logging")}
                className="w-full rounded-xl bg-slate-900 text-white py-3 font-medium"
              >
                Proceed to Logging
              </button>
            </div>
          )}

          {screen === "logging" && selectedCustomer && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Visit Logging</h2>
              <label className="text-sm block">
                <span className="text-slate-600">Visit Outcome</span>
                <select
                  className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm"
                  value={outcome}
                  onChange={(event) => setOutcome(event.target.value)}
                >
                  <option>Promise to pay</option>
                  <option>Part payment received</option>
                  <option>Dispute raised</option>
                  <option>Escalated to supervisor</option>
                </select>
              </label>

              <label className="text-sm block">
                <span className="text-slate-600">Field Notes</span>
                <textarea
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Add compliance-safe interaction notes"
                  className="mt-1 w-full rounded-xl border border-slate-300 p-3 text-sm min-h-28"
                />
              </label>

              <div className="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500">
                Mock Proof Capture (Photo/Audio placeholder)
              </div>

              <button
                type="button"
                onClick={() => setScreen("success")}
                className="w-full rounded-xl bg-slate-900 text-white py-3 font-medium"
              >
                Submit Visit Log
              </button>
            </div>
          )}

          {screen === "success" && selectedCustomer && (
            <div className="min-h-[420px] flex flex-col items-center justify-center text-center px-4">
              <CheckCircle2 className="h-16 w-16 text-emerald-600" />
              <h2 className="text-xl font-semibold mt-4">Visit Logged Successfully</h2>
              <p className="text-sm text-slate-600 mt-2">
                Compliance record for {selectedCustomer.name} has been captured.
              </p>
              <div className="mt-5 w-full rounded-2xl bg-slate-50 border border-slate-200 p-4 text-left text-sm space-y-2">
                <p className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  RBI workflow checks passed
                </p>
                <p className="flex items-center gap-2">
                  <UserCheck className="h-4 w-4 text-indigo-600" />
                  Outcome: {outcome}
                </p>
                <p className="flex items-center gap-2">
                  <CircleHelp className="h-4 w-4 text-amber-600" />
                  Escalation support available for next touchpoint
                </p>
              </div>
              <button
                type="button"
                onClick={() => setScreen("dashboard")}
                className="mt-6 w-full rounded-xl bg-slate-900 text-white py-3 font-medium"
              >
                Back to Dashboard
              </button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
