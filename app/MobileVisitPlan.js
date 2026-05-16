git add vercel.json
git commit -m "Fix Vercel config"
git push origin main

import { useState } from "react";

const SWINGS = [
{
id: 1, name: "NE + NYC", fullName: "New England + NYC",
dates: "Jul 14–18", color: "#E84D35", accounts: 25,
days: [
{
date: "Mon Jul 14", city: "Boston, MA",
stops: [
{ account: "Boston Children’s", health: "green", ae: "M. Kelly", psd: "M. Pritts",
contacts: ["Executive stakeholder TBD"],
agenda: "Strategic QBR · Nursing expansion scope · Peds specialty note co-design pitch",
priority: "Expansion", arr: "$61K pipeline" },
{ account: "Boston Medical Center", health: "yellow", ae: "M. Kelly", psd: "S. Dean",
contacts: ["Internal champion TBD"],
agenda: "ROI measurement setup · Clarity queries · Penetration gap (27% → grow)",
priority: "Adoption", arr: "Unlimited" },
{ account: "Mass General Brigham", health: "red", ae: "M. Kelly", psd: "D. Grauer",
contacts: ["Android/non-English physician segment"],
agenda: "DEFENSIVE — MGB selected DAX. Protect Android + non-English users. Build grassroots champion base.",
priority: "🚨 Retention", arr: "$0 at risk" },
],
},
{
date: "Tue Jul 15", city: "Boston / New Hampshire",
stops: [
{ account: "Dartmouth Health", health: "green", ae: "M. Kelly", psd: "S. Dean",
contacts: ["Executive sponsor TBD"],
agenda: "EBR · Expansion 1,167→1,500 subs · PT/OT module intro · $326K pipeline discussion",
priority: "Expansion", arr: "$326K pipeline" },
{ account: "MaineHealth", health: "green", ae: "M. Kelly", psd: "M. Pritts",
contacts: ["Executive sponsor TBD"],
agenda: "Adoption review · Inpatient roadmap · Nursing expansion interest",
priority: "Expansion", arr: "$444K pipeline" },
{ account: "UVM Health Network", health: "green", ae: "M. Kelly", psd: "M. Pritts",
contacts: ["Executive sponsor TBD"],
agenda: "PT/OT progress (reference site) · Expansion to full unlimited footprint",
priority: "Expansion", arr: "Unlimited" },
],
},
{
date: "Wed Jul 16", city: "Hartford / New Haven, CT",
stops: [
{ account: "Hartford HealthCare", health: "green", ae: "M. Kelly", psd: "P. Weiss",
contacts: ["Executive sponsor — EBR pending"],
agenda: "Executive onsite EBR · Nursing expansion · $1.86M pipeline · Roadmap co-design",
priority: "Expansion", arr: "$1.86M pipeline" },
{ account: "Yale New Haven Health", health: "green", ae: "M. Kelly", psd: "P. Weiss",
contacts: ["Exec sponsor — prior auth interest"],
agenda: "Prior auth roadmap update · Expansion to broader footprint · $750K pipeline",
priority: "Expansion", arr: "$750K pipeline" },
{ account: "Middlesex Health", health: "green", ae: "D. MacKinnon", psd: "H. Stover",
contacts: ["Leadership team TBD"],
agenda: "Adoption check-in · Inpatient expansion conversation",
priority: "Adoption", arr: "In contract" },
],
},
{
date: "Thu Jul 17", city: "New York City, NY",
stops: [
{ account: "NYU Langone Health", health: "green", ae: "J. Wright", psd: "H. Chamarthy",
contacts: ["Nader Mherabi — main decision maker (Brian to own)"],
agenda: "Executive meeting with Nader Mherabi · $840K expansion pipeline · Nursing expansion pitch",
priority: "Expansion", arr: "$840K pipeline" },
{ account: "Memorial Sloan Kettering", health: "yellow", ae: "J. Wright", psd: "H. Stover",
contacts: ["Abby Medsker (NYC — relationship building)", "Innovation team (rebuilt post-layoffs)"],
agenda: "Relationship rebuild post-leadership changes · Town Hall momentum · Oncology specialty notes",
priority: "Adoption", arr: "Unlimited" },
{ account: "Hospital for Special Surgery", health: "green", ae: "J. Wright", psd: "T. Babur",
contacts: ["Executive sponsor TBD"],
agenda: "MRU growth plan · PA workflow expansion · Ortho specialty note feedback",
priority: "Expansion", arr: "In contract" },
],
},
{
date: "Fri Jul 18", city: "Northwell + Upstate NY",
stops: [
{ account: "Northwell Health", health: "yellow", ae: "J. Wright", psd: "S. Whitman",
contacts: ["CMIO / executive sponsor TBD"],
agenda: "Adoption gap (26% → 64%+ goal) · $1.68M expansion pipeline · Inpatient module",
priority: "Expansion", arr: "$1.68M pipeline" },
{ account: "Rochester Regional Health", health: "green", ae: "J. Wright", psd: "M. Pritts",
contacts: ["Dr. Weiss — clarity queries interest"],
agenda: "Inpatient expansion (300→1,400 users) · Android transition · PT/OT module · Clarity queries for Dr. Weiss",
priority: "Expansion", arr: "$1.8M ARR" },
{ account: "Catholic Health (Buffalo)", health: "yellow", ae: "J. Sonis", psd: "T. Babur",
contacts: ["Exec sponsor TBD — EBR to schedule"],
agenda: "🚨 RENEWAL Sep 2026 · High PUPM concern · Enterprise proposal at no uplift · $775K renewal",
priority: "🚨 Renewal Sep ‘26", arr: "$775K renewal" },
],
},
],
},
{
id: 2, name: "Mid-Atlantic", fullName: "Mid-Atlantic",
dates: "Aug 4–8", color: "#C94030", accounts: 10,
days: [
{
date: "Tue Aug 4", city: "Philadelphia, PA",
stops: [
{ account: "Jefferson Health", health: "yellow", ae: "D. Hambleton", psd: "H. Chamarthy",
contacts: ["Tom (CIO — building relationship)", "MSFT Nursing pilot stakeholders"],
agenda: "DEFENSIVE — MSFT Nursing pilot active. Counter with Abridge Nursing differentiation. EBR with CIO Tom.",
priority: "🚨 Competitive Defense", arr: "$1.3M CARR" },
{ account: "CHOP", health: "green", ae: "D. Hambleton", psd: "H. Chamarthy",
contacts: ["Bimal (CDIO — Already engaged)", "CHOP exec team"],
agenda: "Expansion roadmap · $1.28M pipeline · Peds notes · Leverage CHOP Philly network for Jefferson",
priority: "Expansion", arr: "$1.28M pipeline" },
],
},
],
},
];

const HEALTH = {
green:  { bg: "#D1FAE5", text: "#065F46", dot: "#10B981", label: "Healthy" },
yellow: { bg: "#FEF3C7", text: "#92400E", dot: "#F59E0B", label: "Monitor" },
red:    { bg: "#FEE2E2", text: "#991B1B", dot: "#EF4444", label: "At Risk"  },
};

function Dot({ health }) {
    return <span style={{
        display: "inline-block", width: 8, height: 8, borderRadius: "50%",
        background: HEALTH[health].dot, flexShrink: 0
    }} />;
}

const FILTERS = [
{ id: "urgent",    label: "At-Risk", emoji: "🚨", match: (s) => s.priority.includes("🚨") },
{ id: "h2h",       label: "H2H Comp.", emoji: "⚡", match: (s) => s.priority.toLowerCase().includes("competitive") || s.priority.toLowerCase().includes("defense") || s.priority.toLowerCase().includes("h2h") },
{ id: "expansion", label: "Expansion", emoji: "📈", match: (s) => s.priority === "Expansion" },
{ id: "green",     label: "Healthy",   emoji: null, health: "green",  match: (s) => s.health === "green" },
{ id: "yellow",    label: "Monitor",   emoji: null, health: "yellow", match: (s) => s.health === "yellow" },
{ id: "red",       label: "At Risk",   emoji: null, health: "red",    match: (s) => s.health === "red" },
];

export default function MobileVisitPlan() {
    const [activeSwing, setActiveSwing] = useState(0);
    const [expandedStop, setExpandedStop] = useState(null);
    const [expandedDay, setExpandedDay] = useState(0);
    const [activeFilter, setActiveFilter] = useState(null);

    const sw = SWINGS[activeSwing];
    const isUrgent = (stop) => stop.priority.includes("🚨");
    
    const filterDef = FILTERS.find(f => f.id === activeFilter);
    const matchesFilter = (stop) => !filterDef || filterDef.match(stop);

    const toggleFilter = (id) => {
        setActiveFilter(prev => prev === id ? null : id);
        setExpandedStop(null);
        setExpandedDay(null);
    };
    
    return (
    <>
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:wght@400;500;600&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    body { background: #F2F2F0; }

    .swing-tab {
        flex-shrink: 0;
        padding: 8px 14px;
        border-radius: 20px;
        font-size: 13px;
        font-weight: 700;
        border: none;
        cursor: pointer;
        white-space: nowrap;
        transition: all .18s;
        font-family: 'DM Sans', sans-serif;
    }
    .day-btn {
        width: 100%;
        background: #fff;
        border: none;
        cursor: pointer;
        text-align: left;
        padding: 13px 16px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        transition: background .15s;
    }
    .day-btn:active { background: #F8F8F8; }
    .stop-card {
        background: #fff;
        border-radius: 12px;
        overflow: hidden;
        border: 1.5px solid #EBEBEB;
        transition: border-color .15s;
        cursor: pointer;
        -webkit-tap-highlight-color: transparent;
    }
    .stop-card.urgent { border-color: #FECACA; background: #FFFAFA; }
    .stop-card.open { border-color: #E84D35; }
    .stop-btn { width: 100%; text-align: left; background: none; border: none; cursor: pointer; padding: 0; }
    .tag {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        border-radius: 99px;
        padding: 3px 9px;
        font-size: 11px;
        font-weight: 600;
        font-family: 'DM Sans', sans-serif;
    }
    .info-row {
        display: flex;
        gap: 6px;
        align-items: flex-start;
        padding: 5px 0;
        border-bottom: 1px solid #F5F5F5;
    }
    .info-row:last-child { border-bottom: none; }
    .chevron { transition: transform .2s; font-size: 14px; color: #bbb; }
    .chevron.open { transform: rotate(180deg); }
    .tab-scroll { display: flex; gap: 6px; overflow-x: auto; padding: 0 16px 10px; scrollbar-width: none; }
    .tab-scroll::-webkit-scrollbar { display: none; }
  `}</style>

  <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#F2F2F0", minHeight: "100vh", maxWidth: 480, margin: "0 auto" }}>

    {/* ── TOP HEADER ── */}
    <div style={{ background: "#111", borderBottom: "3px solid #E84D35", padding: "16px 16px 0" }}>
      {/* Stats row — clickable filters */}
      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {[
          { id: "urgent",    val: "🚨 8",  label: "At-Risk"   },
          { id: "h2h",       val: "⚡ 6",  label: "H2H Comp." },
          { id: "expansion", val: "📈 19", label: "Expansion" },
        ].map(({ id, val, label }) => {
          const on = activeFilter === id;
          return (
            <button
              key={id}
              onClick={() => toggleFilter(id)}
              style={{
                flex: 1, border: `2px solid ${on ? "#E84D35" : "transparent"}`,
                background: on ? "#2a1210" : "#1e1e1e",
                borderRadius: 8, padding: "7px 8px", textAlign: "center", cursor: "pointer",
                transition: "all .15s", fontFamily: "'DM Sans', sans-serif",
              }}>
              <div style={{ color: on ? "#FF7A64" : "#E84D35", fontFamily: "'Syne', sans-serif", fontSize: 16, fontWeight: 800 }}>{val}</div>
              <div>{label}</div> </button>)})};</div>
    
   );
}