import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

// ── DATA ─────────────────────────────────────────────────────────────────────

const DEPARTMENTS = ["All", "Operations", "Marketing", "Sales", "Consultants"];

const EMPLOYEES = [
  { id: 1,  name: "Ryan",           role: "Operations Manager",            dept: "Operations", sub: "Leadership",         pay: 13100, payType: "monthly",          status: "active", startDate: "2023-01-01" },
  { id: 2,  name: "LaRita",         role: "Senior Mentor",                 dept: "Operations", sub: "Student Success",    pay: 60,    payType: "hourly", estHours: 80, status: "active", startDate: "2023-03-01" },
  { id: 3,  name: "Karn",           role: "Mentor",                        dept: "Operations", sub: "Student Success",    pay: 30,    payType: "hourly", estHours: 80, status: "active", startDate: "2023-06-01" },
  { id: 4,  name: "Dahoon",         role: "Lead Mentor",                   dept: "Operations", sub: "Student Success",    pay: 70,    payType: "hourly", estHours: 80, status: "active", startDate: "2023-04-01" },
  { id: 5,  name: "Michael",        role: "Tutor",                         dept: "Operations", sub: "Student Success",    pay: 500,   payType: "monthly",          status: "active", startDate: "2024-01-01" },
  { id: 6,  name: "Rose",           role: "RevOps Manager",                dept: "Operations", sub: "Technology",         pay: 3750,  payType: "monthly",          status: "active", startDate: "2023-05-01" },
  { id: 7,  name: "Reina",          role: "GHL Administrator",             dept: "Operations", sub: "Technology",         pay: 1800,  payType: "monthly",          status: "active", startDate: "2023-08-01" },
  { id: 8,  name: "Amine",          role: "Tech Support",                  dept: "Operations", sub: "Technology",         pay: 2000,  payType: "monthly",          status: "active", startDate: "2023-09-01" },
  { id: 9,  name: "Nelda",          role: "Chief of Staff",                dept: "Operations", sub: "Administration",     pay: 2000,  payType: "monthly",          status: "active", startDate: "2023-02-01" },
  { id: 10, name: "Casey",          role: "Student Success Admin Coord.",  dept: "Operations", sub: "Administration",     pay: 1900,  payType: "monthly",          status: "active", startDate: "2023-07-01" },
  { id: 11, name: "Elyza",          role: "Sales Admin Coordinator",       dept: "Operations", sub: "Administration",     pay: 1650,  payType: "monthly",          status: "active", startDate: "2023-10-01" },
  { id: 12, name: "Patrick",        role: "Operations Admin Coordinator",  dept: "Operations", sub: "Administration",     pay: 1600,  payType: "monthly",          status: "active", startDate: "2024-01-01" },
  { id: 13, name: "Dave",           role: "Marketing Admin",               dept: "Operations", sub: "Administration",     pay: 1300,  payType: "monthly",          status: "active", startDate: "2024-02-01" },
  { id: 14, name: "Mhmd",           role: "Video Editor & Designer",       dept: "Marketing",  sub: "Content Production", pay: 3500,  payType: "monthly",          status: "active", startDate: "2023-04-01", keepAfterCuts: true  },
  { id: 15, name: "Maciek",         role: "Thumbnail Designer",            dept: "Marketing",  sub: "Content Production", pay: 4700,  payType: "monthly",          status: "active", startDate: "2023-03-01", keepAfterCuts: true  },
  { id: 16, name: "Wilson",         role: "Video Editor",                  dept: "Marketing",  sub: "Content Production", pay: 2000,  payType: "monthly",          status: "active", startDate: "2023-09-01", keepAfterCuts: false },
  { id: 17, name: "Chris",          role: "YouTube Strategist",            dept: "Marketing",  sub: "Strategy",           pay: 5000,  payType: "monthly",          status: "active", startDate: "2023-05-01", keepAfterCuts: false },
  { id: 18, name: "Paid Media Pros",role: "Paid Advertising",              dept: "Marketing",  sub: "Paid Media",         pay: 4000,  payType: "monthly",          status: "active", startDate: "2023-06-01", keepAfterCuts: false },
  { id: 19, name: "Alex",           role: "Video Editor",                  dept: "Marketing",  sub: "Content Production", pay: 1800,  payType: "monthly",          status: "active", startDate: "2024-01-01", keepAfterCuts: false },
  { id: 20, name: "Patricia",       role: "Webinar Manager",               dept: "Marketing",  sub: "Events",             pay: 1500,  payType: "monthly",          status: "active", startDate: "2023-11-01", keepAfterCuts: true  },
  { id: 21, name: "Juarez",         role: "Production Manager",            dept: "Marketing",  sub: "Content Production", pay: 1800,  payType: "monthly",          status: "active", startDate: "2023-12-01", keepAfterCuts: false },
  { id: 22, name: "Tayyab",         role: "Video Editor",                  dept: "Marketing",  sub: "Content Production", pay: 3000,  payType: "monthly",          status: "active", startDate: "2023-07-01", keepAfterCuts: true  },
  { id: 23, name: "Jeff",           role: "Copywriter",                    dept: "Marketing",  sub: "Content Strategy",   pay: 5000,  payType: "monthly",          status: "active", startDate: "2023-08-01", keepAfterCuts: false },
  { id: 24, name: "JJ",             role: "Sales Director",                dept: "Sales",      sub: "Leadership",         pay: 0,     payType: "commission", commissionPct: 6,    status: "active", startDate: "2023-01-01" },
  { id: 25, name: "Matt Eagle",     role: "Lead Enrollment Advisor",       dept: "Sales",      sub: "Closers",            pay: 0,     payType: "commission", commissionPct: 15,   status: "active", startDate: "2023-03-01" },
  { id: 26, name: "Noel",           role: "Enrollment Advisor",            dept: "Sales",      sub: "Closers",            pay: 0,     payType: "commission", commissionPct: 12.5, status: "active", startDate: "2023-06-01" },
  { id: 27, name: "Matt Anderson",  role: "Enrollment Advisor",            dept: "Sales",      sub: "Closers",            pay: 0,     payType: "commission", commissionPct: 12.5, status: "active", startDate: "2023-08-01" },
  { id: 28, name: "Gino",           role: "Phone Setter",                  dept: "Sales",      sub: "Setters",            pay: 1500,  payType: "monthly+commission", commissionPct: 5, status: "pip",    startDate: "2023-09-01", note: "On PIP" },
  { id: 29, name: "Donte Hutch",    role: "Phone Setter",                  dept: "Sales",      sub: "Setters",            pay: 1500,  payType: "monthly+commission", commissionPct: 5, status: "active", startDate: "2023-10-01" },
  { id: 30, name: "Krystof",        role: "DM Setter",                     dept: "Sales",      sub: "Setters",            pay: 1500,  payType: "monthly+commission", commissionPct: 5, status: "active", startDate: "2023-11-01" },
  { id: 31, name: "Ryan (Coach)",   role: "Executive Coach",               dept: "Consultants",sub: "Coaching",           pay: 1900,  payType: "monthly",          status: "active", startDate: "2023-01-01" },
  { id: 32, name: "Shawn",          role: "CPA / Bookkeeper",              dept: "Consultants",sub: "Finance",            pay: 400,   payType: "monthly",          status: "active", startDate: "2023-01-01" },
];

const INVESTMENTS = [
  { id: 1, name: "FITXFEARLESS Shorts Agency",                          type: "Agency",            cost: 3600,  status: "yellow", statusLabel: "Outgrown", endDate: "2026-03-26", note: "Contract ends 3/26 — evaluate renewal" },
  { id: 2, name: "Jeremy Haynes – Inner Circle + Digital Mktg Courses", type: "Mastermind/Courses", cost: 10000, status: "green",  statusLabel: "Worth It", endDate: null,         note: "Happy with investment — recommend renewing" },
];

const SCHEDULE_TEMPLATES = [
  { id: 1, name: "Ops Morning Sync",       days: ["Mon","Wed","Fri"],           startTime: "08:00", endTime: "09:00", assignedRoles: ["Operations Manager","Chief of Staff","RevOps Manager"] },
  { id: 2, name: "Student Mentoring",      days: ["Mon","Tue","Wed","Thu","Fri"],startTime: "14:00", endTime: "18:00", assignedRoles: ["Senior Mentor","Lead Mentor","Mentor","Tutor"] },
  { id: 3, name: "Sales Call Block",       days: ["Mon","Tue","Wed","Thu"],      startTime: "10:00", endTime: "14:00", assignedRoles: ["Lead Enrollment Advisor","Enrollment Advisors","Phone Setters","DM Setter"] },
  { id: 4, name: "Content Production",     days: ["Mon","Tue","Wed","Thu","Fri"],startTime: "09:00", endTime: "17:00", assignedRoles: ["Video Editors","Thumbnail Designer","Copywriter","Production Manager"] },
  { id: 5, name: "Webinar Prep & Run",     days: ["Tue","Thu"],                  startTime: "18:00", endTime: "21:00", assignedRoles: ["Webinar Manager","Video Editor & Designer"] },
  { id: 6, name: "Strategy & Planning",    days: ["Mon","Fri"],                  startTime: "09:00", endTime: "11:00", assignedRoles: ["YouTube Strategist","Operations Manager","Chief of Staff"] },
  { id: 7, name: "Tech / GHL Admin",       days: ["Mon","Tue","Wed","Thu","Fri"],startTime: "09:00", endTime: "17:00", assignedRoles: ["GHL Administrator","Tech Support","RevOps Manager"] },
];

const YOUTUBE_PIPELINE = [
  { id: 1,  title: "How to Build a 7-Figure Coaching Business",  status: "In Editing",   assignedTo: "Mhmd",  dueDate: "2026-02-28", type: "Long-form", thumbnail: "Maciek", priority: "high" },
  { id: 2,  title: "The #1 Mistake New Coaches Make",            status: "Scripting",    assignedTo: "Jeff",  dueDate: "2026-03-05", type: "Long-form", thumbnail: "Maciek", priority: "high" },
  { id: 3,  title: "GHL Setup Tutorial (Full Walkthrough)",      status: "Filming Done", assignedTo: "Tayyab",dueDate: "2026-02-25", type: "Long-form", thumbnail: "Maciek", priority: "medium" },
  { id: 4,  title: "Sales Call Framework Short",                 status: "Published",    assignedTo: "Mhmd",  dueDate: "2026-02-20", type: "Short",     thumbnail: "Maciek", priority: "medium" },
  { id: 5,  title: "DM Setting Strategy 2026",                   status: "Idea",         assignedTo: "TBD",   dueDate: "2026-03-15", type: "Long-form", thumbnail: "TBD",    priority: "low" },
  { id: 6,  title: "Inner Circle Member Results",                status: "Scripting",    assignedTo: "Jeff",  dueDate: "2026-03-01", type: "Long-form", thumbnail: "Maciek", priority: "high" },
  { id: 7,  title: "How to Scale to $50k/mo with YouTube",       status: "Idea",         assignedTo: "TBD",   dueDate: "2026-03-20", type: "Long-form", thumbnail: "TBD",    priority: "medium" },
  { id: 8,  title: "Phone Setting Scripts That Convert",         status: "Scripting",    assignedTo: "Jeff",  dueDate: "2026-03-10", type: "Short",     thumbnail: "Maciek", priority: "high" },
  { id: 9,  title: "Behind the Scenes: Our Content Process",     status: "Filming Done", assignedTo: "Mhmd",  dueDate: "2026-03-05", type: "Long-form", thumbnail: "Maciek", priority: "medium" },
  { id: 10, title: "Paid Ads vs Organic Growth 2026",            status: "Idea",         assignedTo: "TBD",   dueDate: "2026-03-25", type: "Long-form", thumbnail: "TBD",    priority: "low" },
];

// ── HELPERS ──────────────────────────────────────────────────────────────────

function getMonthlyPay(emp) {
  if (emp.payType === "hourly") return emp.pay * (emp.estHours || 80);
  if (emp.payType === "monthly") return emp.pay;
  if (emp.payType === "monthly+commission") return emp.pay;
  return 0;
}

function formatMoney(n) {
  if (n >= 1000) return "$" + (n / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return "$" + n.toLocaleString();
}
function formatMoneyFull(n) {
  return "$" + n.toLocaleString();
}

const STATUS_COLORS = {
  active:  { bg: "rgba(16,185,129,0.15)",  text: "#10b981", dot: "#10b981",  label: "Active"   },
  pip:     { bg: "rgba(245,158,11,0.15)",  text: "#f59e0b", dot: "#f59e0b",  label: "PIP"      },
  inactive:{ bg: "rgba(100,116,139,0.15)", text: "#94a3b8", dot: "#94a3b8",  label: "Inactive" },
  green:   { bg: "rgba(16,185,129,0.15)",  text: "#10b981", label: "Worth It"   },
  yellow:  { bg: "rgba(245,158,11,0.15)",  text: "#f59e0b", label: "Outgrown"   },
  red:     { bg: "rgba(244,63,94,0.15)",   text: "#f43f5e", label: "Not Worth It"},
};

const DEPT_COLORS = {
  Operations: "#6366f1", Marketing: "#f59e0b",
  Sales: "#10b981",      Consultants: "#8b5cf6",
};

const PIPELINE_STATUS_COLORS = {
  "Idea":         "rgba(100,116,139,0.3)",
  "Scripting":    "rgba(59,130,246,0.3)",
  "Filming Done": "rgba(139,92,246,0.3)",
  "In Editing":   "rgba(245,158,11,0.3)",
  "Review":       "rgba(249,115,22,0.3)",
  "Published":    "rgba(16,185,129,0.3)",
};

const PIPELINE_TEXT_COLORS = {
  "Idea": "#94a3b8","Scripting":"#93c5fd","Filming Done":"#c4b5fd",
  "In Editing":"#fcd34d","Review":"#fdba74","Published":"#6ee7b7",
};

// ── COMPONENTS ───────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, accent }) {
  return (
    <div style={{ background:"#111827", border:"1px solid #1f2937", borderRadius:16, padding:"20px", display:"flex", flexDirection:"column", gap:4 }}>
      <p style={{ fontSize:10, color:"#64748b", textTransform:"uppercase", letterSpacing:"0.1em", fontWeight:700, margin:0 }}>{label}</p>
      <p style={{ fontSize:24, fontWeight:800, color: accent||"#fff", margin:0 }}>{value}</p>
      {sub && <p style={{ fontSize:11, color:"#64748b", margin:0 }}>{sub}</p>}
    </div>
  );
}

// ── DASHBOARD ────────────────────────────────────────────────────────────────
function Dashboard({ employees, investments }) {
  const totalFixed = employees.reduce((s,e)=>s+getMonthlyPay(e),0);
  const investTotal = investments.reduce((s,i)=>s+i.cost,0);
  const totalBurn = totalFixed + investTotal;
  const afterCuts = employees.filter(e=>e.dept!=="Marketing"||e.keepAfterCuts!==false)
    .reduce((s,e)=>s+getMonthlyPay(e),0)+investTotal;
  const savings = totalFixed-(afterCuts-investTotal);

  const byDept = ["Operations","Marketing","Sales","Consultants"].map(d=>({
    name:d, monthly:employees.filter(e=>e.dept===d).reduce((s,e)=>s+getMonthlyPay(e),0),
    count:employees.filter(e=>e.dept===d).length,
  }));
  const pieData = byDept.map(d=>({name:d.name,value:d.monthly}));
  const COLORS = ["#6366f1","#f59e0b","#10b981","#8b5cf6"];
  const activeCount = employees.filter(e=>e.status==="active").length;
  const pipCount = employees.filter(e=>e.status==="pip").length;

  return (
    <div style={{display:"flex",flexDirection:"column",gap:24}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16}}>
        <StatCard label="Total Team Members"  value={employees.length}          sub={`${activeCount} active · ${pipCount} on PIP`} accent="#818cf8"/>
        <StatCard label="Monthly Fixed Payroll" value={formatMoney(totalFixed)} sub="excl. commission"       accent="#f59e0b"/>
        <StatCard label="Total Monthly Burn"  value={formatMoney(totalBurn)}    sub="payroll + investments"  accent="#f43f5e"/>
        <StatCard label="After Projected Cuts" value={formatMoney(afterCuts)}   sub={`Save ${formatMoney(savings)}/mo`} accent="#10b981"/>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
        <div style={{background:"#111827",border:"1px solid #1f2937",borderRadius:16,padding:20}}>
          <p style={{fontSize:10,color:"#818cf8",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:700,margin:"0 0 16px"}}>Monthly Payroll by Department</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={byDept} barCategoryGap="30%">
              <XAxis dataKey="name" tick={{fill:"#94a3b8",fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:"#94a3b8",fontSize:11}} axisLine={false} tickLine={false} tickFormatter={v=>formatMoney(v)}/>
              <Tooltip formatter={v=>formatMoneyFull(v)} contentStyle={{background:"#1f2937",border:"1px solid #374151",borderRadius:8,color:"#f1f5f9"}}/>
              <Bar dataKey="monthly" radius={[6,6,0,0]}>
                {byDept.map((_,i)=><Cell key={i} fill={COLORS[i]}/>)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{background:"#111827",border:"1px solid #1f2937",borderRadius:16,padding:20}}>
          <p style={{fontSize:10,color:"#818cf8",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:700,margin:"0 0 16px"}}>Payroll Share by Department</p>
          <div style={{display:"flex",alignItems:"center",gap:16}}>
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={pieData} cx="50%" cy="50%" innerRadius={45} outerRadius={75} dataKey="value" strokeWidth={0}>
                  {pieData.map((_,i)=><Cell key={i} fill={COLORS[i]}/>)}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div style={{flex:1,display:"flex",flexDirection:"column",gap:8}}>
              {byDept.map((d,i)=>(
                <div key={d.name} style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <span style={{width:10,height:10,borderRadius:"50%",background:COLORS[i],display:"inline-block"}}/>
                    <span style={{fontSize:13,color:"#cbd5e1"}}>{d.name}</span>
                  </div>
                  <span style={{fontSize:13,fontWeight:700,color:"#fff"}}>{formatMoney(d.monthly)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:24}}>
        <div style={{background:"#111827",border:"1px solid #1f2937",borderRadius:16,padding:20}}>
          <p style={{fontSize:10,color:"#818cf8",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:700,margin:"0 0 16px"}}>Marketing: Current vs. After Cuts</p>
          {[
            {label:"Current Marketing Payroll", val:employees.filter(e=>e.dept==="Marketing").reduce((s,e)=>s+getMonthlyPay(e),0), color:"#f59e0b"},
            {label:"After Projected Cuts", val:12700, color:"#10b981"},
          ].map(r=>(
            <div key={r.label} style={{marginBottom:16}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                <span style={{fontSize:13,color:"#94a3b8"}}>{r.label}</span>
                <span style={{fontSize:13,fontWeight:700,color:"#fff"}}>{formatMoneyFull(r.val)}</span>
              </div>
              <div style={{width:"100%",background:"#1f2937",borderRadius:99,height:8}}>
                <div style={{background:r.color,height:8,borderRadius:99,width:`${(r.val/40000)*100}%`}}/>
              </div>
            </div>
          ))}
        </div>

        <div style={{background:"#111827",border:"1px solid #1f2937",borderRadius:16,padding:20}}>
          <p style={{fontSize:10,color:"#818cf8",textTransform:"uppercase",letterSpacing:"0.1em",fontWeight:700,margin:"0 0 16px"}}>Investments Snapshot</p>
          {investments.map(inv=>{
            const sc=STATUS_COLORS[inv.status];
            return (
              <div key={inv.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
                <div>
                  <p style={{fontSize:13,color:"#fff",fontWeight:600,margin:"0 0 2px"}}>{inv.name.split("–")[0].trim()}</p>
                  <p style={{fontSize:11,color:"#64748b",margin:0}}>{inv.note}</p>
                </div>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <span style={{background:sc.bg,color:sc.text,padding:"2px 10px",borderRadius:99,fontSize:11,fontWeight:700}}>{sc.label}</span>
                  <span style={{fontSize:14,fontWeight:800,color:"#fff"}}>{formatMoney(inv.cost)}</span>
                </div>
              </div>
            );
          })}
          <div style={{borderTop:"1px solid #1f2937",paddingTop:12,display:"flex",justifyContent:"space-between"}}>
            <span style={{color:"#94a3b8",fontSize:13}}>Total Investment</span>
            <span style={{color:"#ec4899",fontWeight:800,fontSize:14}}>{formatMoneyFull(investTotal)}/mo</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── TEAM DIRECTORY ────────────────────────────────────────────────────────────
function TeamDirectory({ employees }) {
  const [dept, setDept] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");

  const filtered = useMemo(()=>{
    let list = employees;
    if(dept!=="All") list=list.filter(e=>e.dept===dept);
    if(search) list=list.filter(e=>e.name.toLowerCase().includes(search.toLowerCase())||e.role.toLowerCase().includes(search.toLowerCase()));
    return [...list].sort((a,b)=>{
      if(sort==="pay") return getMonthlyPay(b)-getMonthlyPay(a);
      if(sort==="dept") return a.dept.localeCompare(b.dept);
      return a.name.localeCompare(b.name);
    });
  },[employees,dept,search,sort]);

  const inputStyle = {background:"#111827",border:"1px solid #1f2937",color:"#fff",fontSize:13,padding:"8px 16px",borderRadius:12,outline:"none",width:220};
  const btnStyle = (active)=>({padding:"6px 14px",borderRadius:12,fontSize:11,fontWeight:700,border:"1px solid",cursor:"pointer",
    background:active?"#4f46e5":"#111827",borderColor:active?"#4f46e5":"#1f2937",color:active?"#fff":"#94a3b8"});

  return (
    <div style={{display:"flex",flexDirection:"column",gap:16}}>
      <div style={{display:"flex",flexWrap:"wrap",gap:12,alignItems:"center"}}>
        <input style={inputStyle} placeholder="Search name or role…" value={search} onChange={e=>setSearch(e.target.value)}/>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {DEPARTMENTS.map(d=><button key={d} onClick={()=>setDept(d)} style={btnStyle(dept===d)}>{d}</button>)}
        </div>
        <select style={{...inputStyle,width:"auto",marginLeft:"auto"}} value={sort} onChange={e=>setSort(e.target.value)}>
          <option value="name">Sort: Name</option>
          <option value="pay">Sort: Pay</option>
          <option value="dept">Sort: Dept</option>
        </select>
      </div>

      <div style={{overflowX:"auto"}}>
        <table style={{width:"100%",borderCollapse:"collapse",fontSize:13}}>
          <thead>
            <tr style={{borderBottom:"1px solid #1f2937"}}>
              {["Name","Role","Department","Team","Compensation","Est. Monthly","Status"].map(h=>(
                <th key={h} style={{padding:"0 16px 12px",textAlign:"left",fontSize:10,color:"#64748b",textTransform:"uppercase",letterSpacing:"0.08em",fontWeight:700,whiteSpace:"nowrap"}}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(emp=>{
              const sc=STATUS_COLORS[emp.status]||STATUS_COLORS.active;
              const monthly=getMonthlyPay(emp);
              const dc=DEPT_COLORS[emp.dept];
              return (
                <tr key={emp.id} style={{borderBottom:"1px solid #0f172a"}}
                  onMouseEnter={e=>e.currentTarget.style.background="#0f172a"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"12px 16px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:8}}>
                      <div style={{width:28,height:28,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:800,background:dc+"33",color:dc}}>
                        {emp.name[0]}
                      </div>
                      <span style={{fontWeight:600,color:"#fff"}}>{emp.name}</span>
                    </div>
                  </td>
                  <td style={{padding:"12px 16px",color:"#94a3b8"}}>{emp.role}</td>
                  <td style={{padding:"12px 16px"}}>
                    <span style={{background:dc+"22",color:dc,padding:"2px 10px",borderRadius:8,fontSize:11,fontWeight:700}}>{emp.dept}</span>
                  </td>
                  <td style={{padding:"12px 16px",color:"#64748b",fontSize:11}}>{emp.sub}</td>
                  <td style={{padding:"12px 16px",color:"#cbd5e1"}}>
                    {emp.payType==="commission"&&<span style={{color:"#c084fc"}}>{emp.commissionPct}% commission</span>}
                    {emp.payType==="hourly"&&<span>${emp.pay}/hr</span>}
                    {emp.payType==="monthly"&&<span>${emp.pay.toLocaleString()}/mo</span>}
                    {emp.payType==="monthly+commission"&&<span>${emp.pay.toLocaleString()}/mo + {emp.commissionPct}%</span>}
                  </td>
                  <td style={{padding:"12px 16px",fontWeight:700,color:"#fff"}}>{monthly>0?formatMoneyFull(monthly):"—"}</td>
                  <td style={{padding:"12px 16px"}}>
                    <span style={{background:sc.bg,color:sc.text,padding:"3px 10px",borderRadius:99,fontSize:11,fontWeight:700,display:"inline-flex",alignItems:"center",gap:4}}>
                      <span style={{width:6,height:6,borderRadius:"50%",background:sc.dot,display:"inline-block"}}/>
                      {sc.label}
                    </span>
                    {emp.note&&<p style={{fontSize:10,color:"#475569",margin:"2px 0 0"}}>{emp.note}</p>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p style={{fontSize:11,color:"#475569"}}>{filtered.length} team members shown</p>
    </div>
  );
}

// ── PAYROLL ────────────────────────────────────────────────────────────────
function Payroll({ employees, investments }) {
  const [view, setView] = useState("current");
  const list = view==="cuts" ? employees.filter(e=>e.dept!=="Marketing"||e.keepAfterCuts!==false) : employees;
  const deptTotals = ["Operations","Marketing","Sales","Consultants"].map(d=>({
    dept:d, employees:list.filter(e=>e.dept===d),
    total:list.filter(e=>e.dept===d).reduce((s,e)=>s+getMonthlyPay(e),0),
  }));
  const fixedTotal = list.reduce((s,e)=>s+getMonthlyPay(e),0);
  const investTotal = investments.reduce((s,i)=>s+i.cost,0);
  const btnStyle=(active)=>({padding:"8px 18px",borderRadius:12,fontSize:12,fontWeight:700,border:"1px solid",cursor:"pointer",
    background:active?"#4f46e5":"#111827",borderColor:active?"#4f46e5":"#1f2937",color:active?"#fff":"#94a3b8"});

  return (
    <div style={{display:"flex",flexDirection:"column",gap:24}}>
      <div style={{display:"flex",gap:8}}>
        <button onClick={()=>setView("current")} style={btnStyle(view==="current")}>Current Payroll</button>
        <button onClick={()=>setView("cuts")} style={btnStyle(view==="cuts")}>After Projected Cuts</button>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16}}>
        <StatCard label="Fixed Payroll"   value={formatMoneyFull(fixedTotal)}               sub="/month"                accent="#f59e0b"/>
        <StatCard label="Investments"     value={formatMoneyFull(investTotal)}              sub="/month"                accent="#ec4899"/>
        <StatCard label="Total Burn"      value={formatMoneyFull(fixedTotal+investTotal)}   sub="/month"                accent="#f43f5e"/>
        <StatCard label="Annual Projection" value={formatMoney((fixedTotal+investTotal)*12)} sub="incl. investments"   accent="#818cf8"/>
      </div>

      {deptTotals.map(({dept,employees:emps,total})=>(
        <div key={dept} style={{background:"#111827",border:"1px solid #1f2937",borderRadius:16,overflow:"hidden"}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 20px",borderBottom:"1px solid #1f2937"}}>
            <div style={{display:"flex",alignItems:"center",gap:10}}>
              <span style={{width:12,height:12,borderRadius:"50%",background:DEPT_COLORS[dept],display:"inline-block"}}/>
              <span style={{fontWeight:800,color:"#fff",fontSize:15}}>{dept}</span>
              <span style={{fontSize:11,color:"#64748b"}}>{emps.length} members</span>
            </div>
            <span style={{fontWeight:800,fontSize:18,color:DEPT_COLORS[dept]}}>{formatMoneyFull(total)}/mo</span>
          </div>
          {emps.map(emp=>{
            const m=getMonthlyPay(emp);
            return (
              <div key={emp.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 20px",borderBottom:"1px solid #0f172a"}}>
                <div>
                  <p style={{margin:"0 0 2px",fontSize:13,fontWeight:600,color:"#fff"}}>{emp.name}</p>
                  <p style={{margin:0,fontSize:11,color:"#64748b"}}>{emp.role} · {emp.sub}</p>
                </div>
                <div style={{textAlign:"right"}}>
                  <p style={{margin:"0 0 2px",fontSize:13,fontWeight:700,color:"#fff"}}>{m>0?formatMoneyFull(m)+"/mo":"—"}</p>
                  <p style={{margin:0,fontSize:11,color:"#475569"}}>
                    {emp.payType==="hourly"&&`$${emp.pay}/hr · ~${emp.estHours}hrs`}
                    {emp.payType==="commission"&&`${emp.commissionPct}% commission`}
                    {emp.payType==="monthly+commission"&&`+${emp.commissionPct}% commission`}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <div style={{background:"#111827",border:"1px solid rgba(236,72,153,0.3)",borderRadius:16,overflow:"hidden"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"16px 20px",borderBottom:"1px solid #1f2937"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{width:12,height:12,borderRadius:"50%",background:"#ec4899",display:"inline-block"}}/>
            <span style={{fontWeight:800,color:"#fff",fontSize:15}}>Masterminds / Investments</span>
          </div>
          <span style={{fontWeight:800,fontSize:18,color:"#ec4899"}}>{formatMoneyFull(investTotal)}/mo</span>
        </div>
        {investments.map(inv=>{
          const sc=STATUS_COLORS[inv.status];
          return (
            <div key={inv.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"14px 20px",borderBottom:"1px solid #0f172a"}}>
              <div>
                <p style={{margin:"0 0 2px",fontSize:13,fontWeight:600,color:"#fff"}}>{inv.name}</p>
                <p style={{margin:0,fontSize:11,color:"#64748b"}}>{inv.type}{inv.endDate?` · Ends ${inv.endDate}`:""}</p>
              </div>
              <div style={{display:"flex",alignItems:"center",gap:12}}>
                <span style={{background:sc.bg,color:sc.text,padding:"2px 10px",borderRadius:99,fontSize:11,fontWeight:700}}>{sc.label}</span>
                <span style={{fontSize:14,fontWeight:800,color:"#fff"}}>{formatMoneyFull(inv.cost)}/mo</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── SCHEDULE ────────────────────────────────────────────────────────────────
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

function Schedule() {
  const [selected, setSelected] = useState(null);

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",gap:8}}>
        {DAYS.map(day=>{
          const shifts=SCHEDULE_TEMPLATES.filter(s=>s.days.includes(day));
          return (
            <div key={day} style={{background:"#111827",border:"1px solid #1f2937",borderRadius:16,padding:12,minHeight:200}}>
              <p style={{fontSize:10,fontWeight:800,color:"#94a3b8",textTransform:"uppercase",letterSpacing:"0.08em",margin:"0 0 10px"}}>{day}</p>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {shifts.length===0&&<p style={{fontSize:10,color:"#374151",margin:0}}>No shifts</p>}
                {shifts.map(s=>(
                  <button key={s.id} onClick={()=>setSelected(s.id===selected?null:s.id)}
                    style={{textAlign:"left",padding:8,borderRadius:10,border:`1px solid ${selected===s.id?"#4f46e5":"#1f2937"}`,
                      background:selected===s.id?"rgba(79,70,229,0.1)":"transparent",cursor:"pointer",width:"100%"}}>
                    <p style={{fontSize:10,fontWeight:700,color:"#fff",margin:"0 0 2px",lineHeight:1.3}}>{s.name}</p>
                    <p style={{fontSize:9,color:"#64748b",margin:0}}>{s.startTime}–{s.endTime}</p>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {selected&&(()=>{
        const s=SCHEDULE_TEMPLATES.find(t=>t.id===selected);
        return (
          <div style={{background:"#111827",border:"1px solid rgba(79,70,229,0.4)",borderRadius:16,padding:20}}>
            <h3 style={{color:"#fff",fontWeight:800,fontSize:17,margin:"0 0 4px"}}>{s.name}</h3>
            <p style={{color:"#94a3b8",fontSize:13,margin:"0 0 16px"}}>{s.days.join(", ")} · {s.startTime} – {s.endTime}</p>
            <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
              {s.assignedRoles.map(r=>(
                <span key={r} style={{background:"rgba(79,70,229,0.2)",color:"#a5b4fc",padding:"4px 14px",borderRadius:99,fontSize:12,fontWeight:700}}>{r}</span>
              ))}
            </div>
          </div>
        );
      })()}
    </div>
  );
}

// ── YOUTUBE PIPELINE ────────────────────────────────────────────────────────
function YouTubePipeline() {
  const [filter, setFilter] = useState("All");
  const statuses = ["All","Idea","Scripting","Filming Done","In Editing","Review","Published"];
  const filtered = filter==="All" ? YOUTUBE_PIPELINE : YOUTUBE_PIPELINE.filter(v=>v.status===filter);
  const counts = statuses.slice(1).map(s=>({status:s,count:YOUTUBE_PIPELINE.filter(v=>v.status===s).length}));
  const btnStyle=(active)=>({padding:"6px 14px",borderRadius:12,fontSize:11,fontWeight:700,border:"1px solid",cursor:"pointer",
    background:active?"#9f1239":"#111827",borderColor:active?"#9f1239":"#1f2937",color:active?"#fff":"#94a3b8"});
  const prioColors={"high":"rgba(244,63,94,0.2)","medium":"rgba(245,158,11,0.2)","low":"rgba(16,185,129,0.2)"};
  const prioText={"high":"#fb7185","medium":"#fcd34d","low":"#6ee7b7"};

  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:12}}>
        {counts.map(c=>(
          <button key={c.status} onClick={()=>setFilter(c.status===filter?"All":c.status)}
            style={{background:"#111827",border:`1px solid ${filter===c.status?"#f43f5e":"#1f2937"}`,borderRadius:14,padding:12,textAlign:"center",cursor:"pointer"}}>
            <p style={{fontSize:22,fontWeight:800,color:"#fff",margin:"0 0 2px"}}>{c.count}</p>
            <p style={{fontSize:10,color:"#64748b",margin:0}}>{c.status}</p>
          </button>
        ))}
      </div>

      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        {statuses.map(s=><button key={s} onClick={()=>setFilter(s)} style={btnStyle(filter===s)}>{s}</button>)}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16}}>
        {filtered.map(video=>(
          <div key={video.id} style={{background:"#111827",border:"1px solid #1f2937",borderRadius:16,padding:16}}>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:8,marginBottom:12}}>
              <p style={{fontWeight:700,color:"#fff",fontSize:14,lineHeight:1.4,margin:0}}>{video.title}</p>
              <span style={{background:PIPELINE_STATUS_COLORS[video.status],color:PIPELINE_TEXT_COLORS[video.status],
                padding:"2px 10px",borderRadius:99,fontSize:10,fontWeight:700,whiteSpace:"nowrap"}}>
                {video.status}
              </span>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:6,fontSize:12,color:"#64748b",marginBottom:10}}>
              <span>🎬 <span style={{color:"#cbd5e1"}}>{video.assignedTo}</span></span>
              <span>🖼 <span style={{color:"#cbd5e1"}}>{video.thumbnail}</span></span>
              <span>📅 <span style={{color:"#cbd5e1"}}>{video.dueDate}</span></span>
              <span>📁 <span style={{color:"#cbd5e1"}}>{video.type}</span></span>
            </div>
            <span style={{background:prioColors[video.priority],color:prioText[video.priority],
              padding:"2px 10px",borderRadius:99,fontSize:10,fontWeight:700}}>
              {video.priority} priority
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── INVESTMENTS ─────────────────────────────────────────────────────────────
function Investments({ investments }) {
  const total = investments.reduce((s,i)=>s+i.cost,0);
  return (
    <div style={{display:"flex",flexDirection:"column",gap:20}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:16}}>
        <StatCard label="Active Investments" value={investments.length}          accent="#ec4899"/>
        <StatCard label="Monthly Cost"       value={formatMoneyFull(total)}      accent="#f59e0b"/>
        <StatCard label="Annual Cost"        value={formatMoney(total*12)}        accent="#f43f5e"/>
      </div>

      <div style={{background:"#111827",border:"1px solid #1f2937",borderRadius:14,padding:"14px 20px",display:"flex",gap:32,flexWrap:"wrap"}}>
        {[["#10b981","Worth the investment and happy"],["#f59e0b","Worth the investment, but outgrown"],["#f43f5e","Not worth it — will NOT renew"]].map(([c,l])=>(
          <div key={l} style={{display:"flex",alignItems:"center",gap:8}}>
            <span style={{width:12,height:12,borderRadius:"50%",background:c,display:"inline-block"}}/>
            <span style={{fontSize:12,color:"#94a3b8"}}>{l}</span>
          </div>
        ))}
      </div>

      {investments.map(inv=>{
        const sc=STATUS_COLORS[inv.status];
        const borderColor=inv.status==="green"?"rgba(16,185,129,0.4)":inv.status==="yellow"?"rgba(245,158,11,0.4)":"rgba(244,63,94,0.4)";
        return (
          <div key={inv.id} style={{background:"#111827",border:`1px solid ${borderColor}`,borderRadius:16,padding:20}}>
            <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:16}}>
              <div>
                <h3 style={{fontWeight:800,color:"#fff",fontSize:17,margin:"0 0 4px"}}>{inv.name}</h3>
                <p style={{fontSize:12,color:"#64748b",margin:"0 0 8px"}}>{inv.type}</p>
                {inv.endDate&&<p style={{color:"#fcd34d",fontSize:13,fontWeight:700,margin:"0 0 6px"}}>⚠ Contract ends {inv.endDate}</p>}
                <p style={{fontSize:13,color:"#94a3b8",margin:0}}>{inv.note}</p>
              </div>
              <div style={{textAlign:"right",flexShrink:0}}>
                <p style={{fontSize:26,fontWeight:800,color:"#fff",margin:"0 0 2px"}}>{formatMoneyFull(inv.cost)}<span style={{fontSize:13,color:"#64748b"}}>/mo</span></p>
                <p style={{fontSize:12,color:"#64748b",margin:"0 0 8px"}}>{formatMoneyFull(inv.cost*12)}/yr</p>
                <span style={{background:sc.bg,color:sc.text,padding:"3px 12px",borderRadius:99,fontSize:12,fontWeight:700}}>{sc.label}</span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// ── APP ───────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "dashboard",   label: "Dashboard",        icon: "◈" },
  { id: "team",        label: "Team Directory",    icon: "◉" },
  { id: "payroll",     label: "Payroll",           icon: "◎" },
  { id: "schedule",    label: "Schedule",          icon: "▦" },
  { id: "youtube",     label: "YouTube Pipeline",  icon: "▶" },
  { id: "investments", label: "Investments",       icon: "◇" },
];

export default function App() {
  const [tab, setTab] = useState("dashboard");
  const totalBurn = EMPLOYEES.reduce((s,e)=>s+getMonthlyPay(e),0) + INVESTMENTS.reduce((s,i)=>s+i.cost,0);

  const sidebarStyle = {
    width:220, flexShrink:0, background:"#0d1321",
    borderRight:"1px solid #1a2235", display:"flex", flexDirection:"column", height:"100vh"
  };
  const navBtnStyle = (active) => ({
    width:"100%", display:"flex", alignItems:"center", gap:10, padding:"10px 12px",
    borderRadius:12, fontSize:13, fontWeight:700, border:"none", cursor:"pointer", textAlign:"left",
    background:active?"rgba(79,70,229,0.2)":"transparent",
    color:active?"#a5b4fc":"#64748b",
    outline:active?"1px solid rgba(79,70,229,0.4)":"none",
    marginBottom:2,
  });

  return (
    <div style={{display:"flex", height:"100vh", background:"#0a0f1a", color:"#fff", overflow:"hidden"}}>
      {/* Sidebar */}
      <aside style={sidebarStyle}>
        <div style={{padding:"24px 20px 16px",borderBottom:"1px solid #1a2235"}}>
          <p style={{fontSize:9,fontWeight:800,color:"#818cf8",textTransform:"uppercase",letterSpacing:"0.15em",margin:"0 0 4px"}}>Data in Motion</p>
          <h1 style={{fontSize:17,fontWeight:800,color:"#fff",margin:0}}>Workforce HQ</h1>
        </div>
        <nav style={{flex:1,padding:"12px 10px",overflowY:"auto"}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)} style={navBtnStyle(tab===t.id)}>
              <span style={{fontSize:15}}>{t.icon}</span>
              {t.label}
            </button>
          ))}
        </nav>
        <div style={{padding:16,borderTop:"1px solid #1a2235"}}>
          <div style={{background:"#111827",borderRadius:12,padding:12}}>
            <p style={{fontSize:10,color:"#64748b",margin:"0 0 4px"}}>Total Monthly Burn</p>
            <p style={{fontSize:17,fontWeight:800,color:"#f43f5e",margin:0}}>{formatMoneyFull(totalBurn)}</p>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main style={{flex:1,overflowY:"auto",padding:"32px 40px"}}>
        <div style={{maxWidth:1100,margin:"0 auto"}}>
          <div style={{marginBottom:24}}>
            <h2 style={{fontSize:22,fontWeight:800,color:"#fff",margin:"0 0 4px"}}>{TABS.find(t=>t.id===tab)?.label}</h2>
            <p style={{fontSize:13,color:"#64748b",margin:0}}>
              {tab==="dashboard"&&"Company-wide overview and financial summary"}
              {tab==="team"&&`${EMPLOYEES.length} team members across all departments`}
              {tab==="payroll"&&"Fixed + commission compensation breakdown"}
              {tab==="schedule"&&"Weekly shift templates and role assignments"}
              {tab==="youtube"&&"Content production pipeline and video status tracking"}
              {tab==="investments"&&"Masterminds, courses, and external investments"}
            </p>
          </div>

          {tab==="dashboard"   && <Dashboard   employees={EMPLOYEES} investments={INVESTMENTS}/>}
          {tab==="team"        && <TeamDirectory employees={EMPLOYEES}/>}
          {tab==="payroll"     && <Payroll      employees={EMPLOYEES} investments={INVESTMENTS}/>}
          {tab==="schedule"    && <Schedule/>}
          {tab==="youtube"     && <YouTubePipeline/>}
          {tab==="investments" && <Investments  investments={INVESTMENTS}/>}
        </div>
      </main>
    </div>
  );
}
