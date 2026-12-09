<!DOCTYPE html>
<html lang="ko">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover"/>
<title>DYNA team</title>
<meta name="apple-mobile-web-app-capable" content="yes"/>
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"/>
<meta name="apple-mobile-web-app-title" content="DYNA team"/>
<meta name="theme-color" content="#8b7355"/>
<link rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180'%3E%3Crect width='180' height='180' rx='40' fill='%23fdfaf5'/%3E%3Ctext x='90' y='82' font-family='Georgia,serif' font-size='42' font-weight='900' text-anchor='middle' fill='%233d3028'%3Eurvs%3C/text%3E%3Ctext x='90' y='130' font-family='Georgia,serif' font-size='42' font-weight='900' text-anchor='middle' fill='%233d3028'%3Eeveri%3C/text%3E%3C/svg%3E"/>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 180 180'%3E%3Crect width='180' height='180' rx='40' fill='%23fdfaf5'/%3E%3Ctext x='90' y='82' font-family='Georgia,serif' font-size='42' font-weight='900' text-anchor='middle' fill='%233d3028'%3Eurvs%3C/text%3E%3Ctext x='90' y='130' font-family='Georgia,serif' font-size='42' font-weight='900' text-anchor='middle' fill='%233d3028'%3Eeveri%3C/text%3E%3C/svg%3E"/>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.2/babel.min.js"></script>
<style>*{box-sizing:border-box;margin:0;padding:0;}body{font-family:system-ui,-apple-system,sans-serif;background:#f5f0e8;padding-top:env(safe-area-inset-top);padding-bottom:env(safe-area-inset-bottom);}</style>
</head>
<body>
<div id="root"></div>
<script type="text/babel">
const { useState, useEffect } = React;

const INITIAL_EMPLOYEES = [
  { id: 1, name: "허승희", joinDate: "2024-01-01", totalLeave: 29, role: "직원", password: "921218", team: "urvs", birthday: "921218" },
  { id: 2, name: "남윤이", joinDate: "2024-01-01", totalLeave: 28, role: "직원", password: "880429", team: "everi", birthday: "880429" },
  { id: 3, name: "김초은", joinDate: "2024-01-01", totalLeave: 27, role: "직원", password: "930227", team: "marketing", birthday: "930324" },
  { id: 4, name: "송새롬", joinDate: "2024-01-01", totalLeave: 26, role: "직원", password: "900911", team: "urvs", birthday: "900911" },
  { id: 5, name: "오은지", joinDate: "2024-01-01", totalLeave: 29, role: "직원", password: "920901", team: "everi", birthday: "920901" },
  { id: 10, name: "최윤정", joinDate: "2024-01-01", totalLeave: 9999, unlimited: true, role: "직원", password: "871031", team: "all", birthday: "871031" },
  { id: 11, name: "김보배", joinDate: "2024-01-01", totalLeave: 40, role: "직원", password: "901124", team: "everi", birthday: "901124" },
  { id: 12, name: "김나현", joinDate: "2026-10-14", totalLeave: 40, role: "직원", password: "951212", team: "urvs", birthday: "951212" },
  { id: 13, name: "이진희", joinDate: "2026-10-19", totalLeave: 40, role: "직원", password: "930816", team: "everi", birthday: "930816" },
];

const ADMIN = { id: 77, name: "최윤정", role: "admin", password: "871031" };
const EVENT_COLORS = ["#3b5bdb","#f76707","#2f9e44","#e03131","#7c3aed","#0ca678"];
const EVENT_TYPES = ["팝업", "워크샵", "할인행사", "회의", "기타"];

const todayStr = () => new Date().toISOString().slice(0, 10);

// 2026~2027년 한국 공휴일 (대체공휴일 포함)
const HOLIDAY_MAP = {
  // 2026년
  "2026-01-01":"신정",
  "2026-02-16":"설날연휴","2026-02-17":"설날","2026-02-18":"설날연휴","2026-02-19":"설날연휴","2026-02-20":"대체공휴일",
  "2026-03-01":"삼일절","2026-03-02":"대체공휴일",
  "2026-05-05":"어린이날",
  "2026-05-24":"부처님오신날","2026-05-25":"대체공휴일",
  "2026-06-06":"현충일",
  "2026-07-17":"제헌절",
  "2026-08-15":"광복절","2026-08-17":"대체공휴일",
  "2026-09-23":"추석연휴","2026-09-24":"추석","2026-09-25":"추석연휴","2026-09-26":"대체공휴일",
  "2026-10-03":"개천절","2026-10-05":"대체공휴일",
  "2026-10-09":"한글날",
  "2026-12-25":"크리스마스",
  // 2027년
  "2027-01-01":"신정",
  "2027-02-06":"설날연휴","2027-02-07":"설날","2027-02-08":"설날연휴","2027-02-09":"대체공휴일",
  "2027-03-01":"삼일절",
  "2027-05-01":"근로자의날",
  "2027-05-05":"어린이날",
  "2027-05-13":"부처님오신날",
  "2027-06-06":"현충일",
  "2027-07-17":"제헌절",
  "2027-08-15":"광복절","2027-08-16":"대체공휴일",
  "2027-09-14":"추석연휴","2027-09-15":"추석","2027-09-16":"추석연휴",
  "2027-10-03":"개천절",
  "2027-10-09":"한글날","2027-10-11":"대체공휴일",
  "2027-12-25":"크리스마스","2027-12-27":"대체공휴일",
};
const HOLIDAYS = new Set(Object.keys(HOLIDAY_MAP));

function isWeekendOrHoliday(dateStr) {
  const d = new Date(dateStr);
  const dow = d.getDay();
  return dow === 0 || dow === 6 || HOLIDAYS.has(dateStr);
}

function calcWorkingDays(start, end) {
  let count = 0;
  const cur = new Date(start);
  const endDate = new Date(end);
  while (cur <= endDate) {
    const ds = cur.toISOString().slice(0,10);
    if (!isWeekendOrHoliday(ds)) count++;
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}
const nowTime = () => new Date().toTimeString().slice(0, 5);
const fmt = (d) => d ? new Date(d).toLocaleDateString("ko-KR", { month: "short", day: "numeric" }) : "-";
const diffDays = (a, b) => Math.ceil((new Date(b) - new Date(a)) / 86400000) + 1;

function loadState(key, def) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : def; } catch { return def; }
}
function saveState(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

const SUPABASE_URL = "https://yuexnstgquuzutcvcpxp.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl1ZXhuc3RncXV1enV0Y3ZjcHhwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE0ODk2NTYsImV4cCI6MjA5NzA2NTY1Nn0.RtJWkMmQiv0MdrpoyPjOvSq3Gowf8IXALQUoa1W3c0s";
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const VAPID_PUBLIC = "BC0LsD532bC5dI_GrFgAsIfd16DnHRJ1251e1DO0iwptuMssM32p1-LgIHdERKH7OzW_PC4wD3KU_FTQdW1URN0";
const PUSH_FUNCTION_URL = `${SUPABASE_URL}/functions/v1/send-push`;

// 서비스워커 등록 + 푸시 구독
async function registerPush(user) {
  if (!("serviceWorker" in navigator) || !("PushManager" in window)) return;
  try {
    const reg = await navigator.serviceWorker.register("/sw.js");
    await navigator.serviceWorker.ready;
    const perm = await Notification.requestPermission();
    if (perm !== "granted") return;

    // 기존 구독 취소 후 새로 등록 (VAPID 키 불일치 방지)
    let sub = await reg.pushManager.getSubscription();
    if (sub) await sub.unsubscribe();
    sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(VAPID_PUBLIC)
    });
    // Supabase에 구독 저장
    await sb.from("push_subscriptions").upsert({
      emp_id: user.id,
      emp_name: user.name,
      role: user.role === "admin" ? "admin" : "employee",
      subscription: sub.toJSON()
    }, { onConflict: "emp_id" });
  } catch(e) { console.log("push setup:", e); }
}

// 푸시 발송 (Edge Function 호출)
async function sendPushNotification(target, title, body, tag) {
  try {
    await fetch(PUSH_FUNCTION_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${SUPABASE_KEY}` },
      body: JSON.stringify({ target, title, body, tag })
    });
  } catch(e) { console.log("push send:", e); }
}

async function checkBirthdayAndNotify() {
  const today = new Date();
  const mmdd = String(today.getMonth()+1).padStart(2,"0") + String(today.getDate()).padStart(2,"0");
  const dateKey = "birthdayNotified_" + today.toISOString().slice(0,10);
  if (localStorage.getItem(dateKey)) return; // 오늘 이미 보냈으면 스킵
  const birthdays = INITIAL_EMPLOYEES.filter(e => e.birthday && e.birthday.slice(2,6) === mmdd);
  if (birthdays.length === 0) return;
  for (const emp of birthdays) {
    await sendPushNotification("all", "🎂 생일 축하해요!", `오늘은 ${emp.name}님의 생일이에요 🎉`, "birthday");
  }
  localStorage.setItem(dateKey, "1");
}

function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = window.atob(base64);
  return new Uint8Array([...rawData].map(c => c.charCodeAt(0)));
}

async function dbLoad(table) {
  const { data, error } = await sb.from(table).select("*");
  if (error) { console.error(error); return []; }
  return data.map(r => {
    if (table === "attendance") return { id: r.id, empId: r.emp_id, date: r.date, clockIn: r.clock_in, clockOut: r.clock_out };
    if (table === "leaves") return { id: r.id, empId: r.emp_id, empName: r.emp_name, startDate: r.start_date, endDate: r.end_date, reason: r.reason, leaveType: r.leave_type, halfType: r.half_type, status: r.status, appliedAt: r.applied_at, startHalf: r.start_half||false, endHalf: r.end_half||false };
    if (table === "company_events") return { id: r.id, title: r.title, type: r.type, startDate: r.start_date, endDate: r.end_date, color: r.color };
    return r;
  });
}

async function dbUpsert(table, item) {
  let row;
  if (table === "attendance") row = { id: item.id, emp_id: item.empId, date: item.date, clock_in: item.clockIn, clock_out: item.clockOut };
  else if (table === "leaves") row = { id: item.id, emp_id: item.empId, emp_name: item.empName, start_date: item.startDate, end_date: item.endDate, reason: item.reason, leave_type: item.leaveType, half_type: item.halfType, status: item.status, applied_at: item.appliedAt, start_half: item.startHalf||false, end_half: item.endHalf||false };
  else if (table === "company_events") row = { id: item.id, title: item.title, type: item.type, start_date: item.startDate, end_date: item.endDate, color: item.color };
  const { error } = await sb.from(table).upsert(row, { onConflict: "id" });
  if (error) console.error("upsert error:", table, error);
}

async function dbUpdate(table, id, fields) {
  const { error } = await sb.from(table).update(fields).eq("id", id);
  if (error) console.error("update error:", table, error);
}

async function dbDelete(table, id) {
  const { error } = await sb.from(table).delete().eq("id", id);
  if (error) console.error(error);
}

function calcUsedLeave(leaves, empId) {
  return leaves.filter(l => l.empId === empId && l.status === "approved")
    .reduce((sum, l) => {
      if (l.leaveType === "반차") return sum + 0.5;
      let d = calcWorkingDays(l.startDate, l.endDate);
      if (l.startHalf) d -= 0.5;
      if (l.endHalf) d -= 0.5;
      return sum + Math.max(d, 0);
    }, 0);
}

const C = {
  bg:"#f5f0e8", card:"#fdfaf5", primary:"#8b7355", primaryLight:"#f0e8d8",
  accent:"#c4956a", green:"#6b8f71", greenLight:"#e8f0e9",
  red:"#b85c5c", redLight:"#fdf0f0", yellow:"#c4a45a", yellowLight:"#fdf6e3",
  text:"#3d3028", sub:"#9e8e7e", border:"#e8ddd0",
};

const btn = (bg, color="#fff", extra={}) => ({
  background:bg, color, border:"none", borderRadius:10,
  padding:"10px 20px", fontWeight:700, fontSize:14, cursor:"pointer", ...extra,
});

function Toast({ msg }) {
  if (!msg) return null;
  return <div style={{position:"fixed",top:20,left:"50%",transform:"translateX(-50%)",background:C.text,
    color:"#fff",padding:"12px 24px",borderRadius:50,fontSize:14,fontWeight:700,zIndex:999,whiteSpace:"nowrap"}}>{msg}</div>;
}

function LoginScreen({ employees, onLogin }) {
  const [mode, setMode] = useState("emp");
  const [nameInput, setNameInput] = useState("");
  const [pw, setPw] = useState("");
  const [adminPw, setAdminPw] = useState("");
  const [err, setErr] = useState("");

  const loginEmp = () => {
    const trimmed = nameInput.trim();
    const emp = employees.find(e => e.name === trimmed && e.name !== "최윤정");
    if (!emp) return setErr("이름을 확인해주세요!");
    if (pw !== emp.password) return setErr("생년월일이 맞지 않아요!");
    onLogin(emp);
  };
  const loginAdmin = () => { if (adminPw === ADMIN.password) onLogin(ADMIN); else setErr("비밀번호가 틀렸어요!"); };

  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{width:"100%",maxWidth:400}}>
        <div style={{textAlign:"center",marginBottom:32}}>
          <div style={{fontSize:40,marginBottom:8}}>🏢</div>
          <h1 style={{margin:0,fontSize:24,fontWeight:800,color:C.text}}>DYNA team</h1>
          <p style={{margin:"6px 0 0",color:C.sub,fontSize:14}}>출퇴근 · 휴가 관리</p>
        </div>
        <div style={{background:C.card,borderRadius:16,padding:24,boxShadow:"0 2px 16px #0001"}}>
          <div style={{display:"flex",marginBottom:20,background:C.bg,borderRadius:10,padding:4}}>
            {["직원 로그인","관리자 로그인"].map((t,i) => (
              <button key={i} onClick={() => { setMode(i===0?"emp":"admin"); setErr(""); setNameInput(""); setPw(""); }}
                style={{flex:1,padding:"8px 0",border:"none",borderRadius:8,fontWeight:700,fontSize:13,cursor:"pointer",
                  background:(i===0?mode==="emp":mode==="admin")?C.primary:"transparent",
                  color:(i===0?mode==="emp":mode==="admin")?"#fff":C.sub}}>{t}</button>
            ))}
          </div>
          {mode === "emp" ? (
            <div>
              <p style={{margin:"0 0 6px",fontSize:13,color:C.sub}}>이름</p>
              <input value={nameInput} onChange={e => { setNameInput(e.target.value); setErr(""); }}
                onKeyDown={e => e.key==="Enter" && document.getElementById("pwInput").focus()}
                placeholder="이름 입력"
                style={{width:"100%",padding:"12px 14px",borderRadius:10,border:`1px solid ${C.border}`,
                  fontSize:15,boxSizing:"border-box",outline:"none",marginBottom:12}} />
              <p style={{margin:"0 0 6px",fontSize:13,color:C.sub}}>생년월일 6자리</p>
              <input id="pwInput" type="password" value={pw} onChange={e => { setPw(e.target.value); setErr(""); }}
                onKeyDown={e => e.key==="Enter" && loginEmp()} placeholder="예: 901215"
                style={{width:"100%",padding:"12px 14px",borderRadius:10,border:`1px solid ${C.border}`,
                  fontSize:15,boxSizing:"border-box",outline:"none",marginBottom:8}} />
              {err && <p style={{color:C.red,fontSize:13,margin:"0 0 8px"}}>{err}</p>}
              <button onClick={loginEmp} style={{...btn(C.primary),width:"100%",padding:"13px"}}>로그인</button>
            </div>
          ) : (
            <div>
              <p style={{margin:"0 0 12px",fontSize:13,color:C.sub}}>관리자 비밀번호</p>
              <input type="password" value={adminPw} onChange={e => { setAdminPw(e.target.value); setErr(""); }}
                onKeyDown={e => e.key==="Enter" && loginAdmin()} placeholder="비밀번호 입력"
                style={{width:"100%",padding:"12px 14px",borderRadius:10,border:`1px solid ${C.border}`,
                  fontSize:15,boxSizing:"border-box",outline:"none",marginBottom:8}} />
              {err && <p style={{color:C.red,fontSize:13,margin:"0 0 8px"}}>{err}</p>}
              <button onClick={loginAdmin} style={{...btn(C.primary),width:"100%"}}>로그인</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function CalendarView({ leaves, companyEvents, personalEvents, employees }) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());
  const [selectedDay, setSelectedDay] = useState(null);
  const approvedLeaves = leaves.filter(l => l.status === "approved");
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const tStr = new Date().toISOString().slice(0, 10);
  const pad = (n) => String(n).padStart(2, "0");
  const ds = (d) => `${year}-${pad(month+1)}-${pad(d)}`;
  const DAYS = ["일","월","화","수","목","금","토"];
  const MN = ["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"];
  const mStart = `${year}-${pad(month+1)}-01`;
  const mEnd = `${year}-${pad(month+1)}-${pad(daysInMonth)}`;
  const mLeaves = approvedLeaves.filter(l => l.startDate <= mEnd && l.endDate >= mStart).sort((a,b)=>a.startDate.localeCompare(b.startDate));
  const mEvents = (companyEvents||[]).filter(e => e.startDate <= mEnd && e.endDate >= mStart);
  const mPersonal = (personalEvents||[]).filter(e => e.date <= mEnd && (e.endDate||e.date) >= mStart).sort((a,b)=>a.date.localeCompare(b.date));

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
        <button onClick={() => { if(month===0){setMonth(11);setYear(y=>y-1);}else setMonth(m=>m-1); }}
          style={{...btn(C.card,C.text),border:`1px solid ${C.border}`,padding:"8px 14px"}}>←</button>
        <div style={{fontWeight:800,fontSize:17}}>{year}년 {MN[month]}</div>
        <button onClick={() => { if(month===11){setMonth(0);setYear(y=>y+1);}else setMonth(m=>m+1); }}
          style={{...btn(C.card,C.text),border:`1px solid ${C.border}`,padding:"8px 14px"}}>→</button>
      </div>
      <div style={{background:C.card,borderRadius:16,overflow:"hidden",boxShadow:"0 1px 8px #0001",marginBottom:16}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)",background:C.primary}}>
          {DAYS.map((d,i) => <div key={d} style={{textAlign:"center",padding:"8px 0",fontSize:12,fontWeight:700,
            color:i===0?"#ffa8a8":i===6?"#a8c8ff":"#fff"}}>{d}</div>)}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(7,1fr)"}}>
          {Array(firstDay).fill(null).map((_,i) => <div key={"e"+i} style={{minHeight:60,borderRight:`1px solid ${C.border}`,borderBottom:`1px solid ${C.border}`}} />)}
          {Array(daysInMonth).fill(null).map((_,i) => {
            const d = i+1; const s = ds(d);
            const lp = approvedLeaves.filter(l => l.startDate <= s && l.endDate >= s);
            const ev = (companyEvents||[]).filter(e => e.startDate <= s && e.endDate >= s);
            const pev = (personalEvents||[]).filter(pe => pe.date <= s && (pe.endDate||pe.date) >= s);
            const isToday = s === tStr;
            const col = (firstDay+i)%7;
            const holidayName = HOLIDAY_MAP[s];
            const isRed = col===0 || !!holidayName;
            const bdayEmps = (employees||[]).filter(emp => {
              const pw = emp.password||""; if(pw.length<6) return false;
              const mm = pw.slice(2,4); const dd = pw.slice(4,6);
              return mm === pad(month+1) && dd === pad(d);
            });
            const hasContent = holidayName || lp.length>0 || ev.length>0 || pev.length>0 || bdayEmps.length>0;
            return (
              <div key={d} onClick={()=>hasContent&&setSelectedDay(s)}
                style={{minHeight:60,borderRight:`1px solid ${C.border}`,borderBottom:`1px solid ${C.border}`,
                padding:"4px",background:isToday?"#eef2ff":holidayName?"#fff8f8":"white",
                cursor:hasContent?"pointer":"default"}}>
                <div style={{fontSize:12,width:isToday?20:"auto",height:isToday?20:"auto",
                  background:isToday?C.primary:"none",color:isToday?"#fff":isRed?C.red:col===6?"#4dabf7":C.text,
                  borderRadius:isToday?"50%":0,display:"flex",alignItems:"center",justifyContent:"center",
                  fontWeight:isToday?800:400,marginBottom:1}}>{d}</div>
                {holidayName && <div style={{fontSize:8,color:C.red,fontWeight:600,marginBottom:1,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>{holidayName}</div>}
                {lp.map((l,idx) => <div key={idx} style={{fontSize:9,background:l.leaveType==="반차"?"#fff3cd":"#e7edff",color:l.leaveType==="반차"?"#b45309":C.primary,
                  borderRadius:3,padding:"1px 3px",marginBottom:1,fontWeight:600,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>{l.empName}{l.leaveType==="반차"?(l.halfType==="오후"?"오후":"오전"):""}</div>)}
                {ev.map((e,idx) => <div key={idx} style={{fontSize:9,background:e.color+"33",color:e.color,
                  borderRadius:3,padding:"1px 3px",marginBottom:1,fontWeight:700,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>{e.title}</div>)}
                {pev.map((pe,idx) => <div key={"pe"+idx} style={{fontSize:9,background:"#f0fff4",color:"#2d8a4e",
                  borderRadius:3,padding:"1px 3px",marginBottom:1,fontWeight:600,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>📌{pe.title}</div>)}
                {bdayEmps.map((emp,idx) => <div key={"bd"+idx} style={{fontSize:9,background:"#fff0f8",color:"#c2185b",
                  borderRadius:3,padding:"1px 3px",marginBottom:1,fontWeight:600,overflow:"hidden",whiteSpace:"nowrap",textOverflow:"ellipsis"}}>🎂{emp.name}</div>)}
              </div>
            );
          })}
        </div>
      </div>
      {selectedDay && (() => {
        const sHoliday = HOLIDAY_MAP[selectedDay];
        const sLeaves = approvedLeaves.filter(l => l.startDate <= selectedDay && l.endDate >= selectedDay);
        const sEvents = (companyEvents||[]).filter(e => e.startDate <= selectedDay && e.endDate >= selectedDay);
        const sPersonal = (personalEvents||[]).filter(pe => pe.date <= selectedDay && (pe.endDate||pe.date) >= selectedDay);
        const [,sMM,sDD] = selectedDay.split("-");
        const sBdays = (employees||[]).filter(emp => { const pw=emp.password||""; return pw.length>=6 && pw.slice(2,4)===sMM && pw.slice(4,6)===sDD; });
        return (
          <div style={{position:"fixed",inset:0,background:"#0005",zIndex:999,display:"flex",alignItems:"flex-end",justifyContent:"center"}}
            onClick={()=>setSelectedDay(null)}>
            <div onClick={e=>e.stopPropagation()} style={{background:C.bg,borderRadius:"20px 20px 0 0",width:"100%",maxWidth:480,padding:20,paddingBottom:32,maxHeight:"70vh",overflowY:"auto"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
                <div style={{fontWeight:800,fontSize:16}}>{fmt(selectedDay)}</div>
                <button onClick={()=>setSelectedDay(null)} style={{...btn(C.card,C.sub),borderRadius:"50%",width:28,height:28,padding:0,fontSize:16}}>×</button>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:8}}>
                {sHoliday && <div style={{background:"#fff0f0",borderRadius:12,padding:"12px 16px",borderLeft:`4px solid ${C.red}`}}>
                  <div style={{fontWeight:700,fontSize:14,color:C.red}}>🗓 {sHoliday}</div>
                  <div style={{fontSize:12,color:C.sub}}>공휴일</div>
                </div>}
                {sEvents.map(e => <div key={e.id} style={{background:C.card,borderRadius:12,padding:"12px 16px",borderLeft:`4px solid ${e.color}`}}>
                  <div style={{fontWeight:700,fontSize:14,color:e.color}}>{e.title}</div>
                  <div style={{fontSize:12,color:C.sub}}>{e.type}</div>
                </div>)}
                {sLeaves.map(l => <div key={l.id} style={{background:C.card,borderRadius:12,padding:"12px 16px",borderLeft:`4px solid ${C.primary}`}}>
                  <div style={{fontWeight:700,fontSize:14}}>{l.empName} {l.leaveType==="반차"?`${l.halfType||"오전"}반차`:"휴가"}</div>
                  <div style={{fontSize:12,color:C.sub}}>{l.leaveType==="반차"?"0.5일":diffDays(l.startDate,l.endDate)+"일"}</div>
                </div>)}
                {sPersonal.map(pe => <div key={pe.id} style={{background:"#f0fff4",borderRadius:12,padding:"12px 16px",borderLeft:"4px solid #2d8a4e"}}>
                  <div style={{fontWeight:700,fontSize:14,color:"#2d8a4e"}}>📌 {pe.title}{pe.empName?` (${pe.empName})`:""}</div>
                  <div style={{fontSize:12,color:C.sub}}>개인일정</div>
                </div>)}
                {sBdays.map((emp,idx) => <div key={"sbd"+idx} style={{background:"#fff0f8",borderRadius:12,padding:"12px 16px",borderLeft:"4px solid #c2185b"}}>
                  <div style={{fontWeight:700,fontSize:14,color:"#c2185b"}}>🎂 {emp.name} 생일</div>
                  <div style={{fontSize:12,color:C.sub}}>생일 축하해요 🎉</div>
                </div>)}
                {!sHoliday && sLeaves.length===0 && sEvents.length===0 && sPersonal.length===0 && sBdays.length===0 &&
                  <div style={{textAlign:"center",color:C.sub,fontSize:13,padding:16}}>일정이 없어요</div>}
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

function CompanyEventManager({ companyEvents, setCompanyEvents, showToast }) {
  const [form, setForm] = useState({ title:"", type:"팝업", startDate:todayStr(), endDate:todayStr(), color:EVENT_COLORS[0] });
  const addEvent = async () => {
    if (!form.title.trim()) { showToast("일정 이름을 입력해주세요!"); return; }
    const ev = { id:Date.now(), ...form };
    await dbUpsert("company_events", ev);
    setCompanyEvents(prev => [...prev, ev]);
    setForm({ title:"", type:"팝업", startDate:todayStr(), endDate:todayStr(), color:EVENT_COLORS[0] });
    showToast("📌 일정이 추가됐어요!");
  };
  const deleteEvent = async (id) => {
    await dbDelete("company_events", id);
    setCompanyEvents(prev => prev.filter(e => e.id !== id));
    showToast("🗑 일정이 삭제됐어요.");
  };
  const inp = (extra={}) => ({display:"block",width:"100%",padding:"11px 14px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,boxSizing:"border-box",outline:"none",...extra});
  return (
    <div>
      <div style={{background:C.card,borderRadius:16,padding:20,marginBottom:16,boxShadow:"0 1px 8px #0001"}}>
        <div style={{fontSize:15,fontWeight:800,marginBottom:16}}>📌 일정 추가</div>
        <label style={{fontSize:13,color:C.sub,fontWeight:700}}>일정 이름</label>
        <input value={form.title} onChange={e => setForm(f=>({...f,title:e.target.value}))} placeholder="예: 봄 할인행사"
          style={{...inp(),marginTop:6,marginBottom:14}} />
        <label style={{fontSize:13,color:C.sub,fontWeight:700}}>종류</label>
        <div style={{display:"flex",gap:6,flexWrap:"wrap",marginTop:6,marginBottom:14}}>
          {EVENT_TYPES.map(t => <button key={t} onClick={() => setForm(f=>({...f,type:t}))}
            style={{padding:"6px 14px",borderRadius:20,border:"none",cursor:"pointer",fontSize:13,
              background:form.type===t?C.primary:C.bg,color:form.type===t?"#fff":C.sub,fontWeight:form.type===t?700:400}}>{t}</button>)}
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
          <div><label style={{fontSize:13,color:C.sub,fontWeight:700}}>시작일</label>
            <input type="date" value={form.startDate} onChange={e => setForm(f=>({...f,startDate:e.target.value}))} style={{...inp(),marginTop:6,padding:"10px 12px",fontSize:13}} /></div>
          <div><label style={{fontSize:13,color:C.sub,fontWeight:700}}>종료일</label>
            <input type="date" value={form.endDate} onChange={e => setForm(f=>({...f,endDate:e.target.value}))} style={{...inp(),marginTop:6,padding:"10px 12px",fontSize:13}} /></div>
        </div>
        <label style={{fontSize:13,color:C.sub,fontWeight:700}}>색상</label>
        <div style={{display:"flex",gap:8,marginTop:6,marginBottom:16}}>
          {EVENT_COLORS.map(c => <div key={c} onClick={() => setForm(f=>({...f,color:c}))}
            style={{width:28,height:28,borderRadius:"50%",background:c,cursor:"pointer",
              border:form.color===c?`3px solid ${C.text}`:"3px solid transparent"}} />)}
        </div>
        <button onClick={addEvent} style={{...btn(C.primary),width:"100%",padding:"13px"}}>일정 추가하기 +</button>
      </div>
      <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>등록된 일정</div>
      {companyEvents.length === 0
        ? <div style={{background:C.card,borderRadius:14,padding:32,textAlign:"center",color:C.sub}}>등록된 일정이 없어요</div>
        : <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {[...companyEvents].sort((a,b)=>a.startDate.localeCompare(b.startDate)).map(e => (
              <div key={e.id} style={{background:C.card,borderRadius:12,padding:"14px 16px",borderLeft:`4px solid ${e.color}`,
                display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:"0 1px 6px #0001"}}>
                <div>
                  <div style={{fontWeight:700,fontSize:14}}>{e.title}</div>
                  <div style={{fontSize:12,color:C.sub,marginTop:2}}>{e.type} · {fmt(e.startDate)}{e.startDate!==e.endDate?` ~ ${fmt(e.endDate)}`:""}</div>
                </div>
                <button onClick={() => deleteEvent(e.id)} style={{...btn(C.redLight,C.red),fontSize:12,padding:"6px 12px"}}>삭제</button>
              </div>
            ))}
          </div>}
    </div>
  );
}

function EmployeeScreen({ user, employees, attendance, setAttendance, leaves, setLeaves, companyEvents, personalEvents, setPersonalEvents, notices, supplies, setSupplies, onLogout }) {
  const [tab, setTab] = useState("home");
  const [leaveForm, setLeaveForm] = useState({ startDate:todayStr(), endDate:todayStr(), reason:"", leaveType:"연차", halfType:"오전", startHalf:false, startHalfType:"오전", endHalf:false, endHalfType:"오후" });
  const [toast, setToast] = useState("");
  const showToast = (msg) => { setToast(msg); setTimeout(()=>setToast(""),2500); };
  const todayRec = attendance.find(a => a.empId===user.id && a.date===todayStr());
  const usedLeave = calcUsedLeave(leaves, user.id);
  const remainLeave = user.totalLeave - usedLeave;
  const myLeaves = leaves.filter(l => l.empId===user.id).sort((a,b)=>b.id-a.id);
  const approvedLeaves = leaves.filter(l => l.status==="approved");
  const thisMonth = new Date().toISOString().slice(0,7);
  const monthRecs = attendance.filter(a => a.empId===user.id && a.date.startsWith(thisMonth));

  const calcHours = (ci, co) => {
    if (!ci||!co) return "-";
    const [h1,m1]=ci.split(":").map(Number); const [h2,m2]=co.split(":").map(Number);
    const mins=(h2*60+m2)-(h1*60+m1);
    return `${Math.floor(mins/60)}시간 ${mins%60}분`;
  };

  const clockIn = async () => {
    if (todayRec?.clockIn) return;
    const rec = { id:Date.now(), empId:user.id, date:todayStr(), clockIn:nowTime(), clockOut:null };
    await dbUpsert("attendance", rec);
    setAttendance(prev => [...prev, rec]);
    showToast("✅ 출근 완료!");
  };
  const cancelClockIn = async () => {
    if (!todayRec || todayRec.clockOut) return;
    await dbDelete("attendance", todayRec.id);
    setAttendance(prev => prev.filter(a => a.id !== todayRec.id));
    showToast("↩️ 출근 취소됐어요.");
  };
  const clockOut = async () => {
    if (!todayRec?.clockIn||todayRec?.clockOut) return;
    const t = nowTime();
    await dbUpdate("attendance", todayRec.id, { clock_out: t });
    setAttendance(prev => prev.map(a => a.id===todayRec.id ? {...a, clockOut:t} : a));
    showToast("👋 퇴근 완료!");
  };
  const cancelClockOut = async () => {
    if (!todayRec?.clockOut) return;
    await dbUpdate("attendance", todayRec.id, { clock_out: null });
    setAttendance(prev => prev.map(a => a.id===todayRec.id ? {...a, clockOut:null} : a));
    showToast("↩️ 퇴근 취소됐어요.");
  };
  const applyLeave = async () => {
    let days;
    if (leaveForm.leaveType === "반차") {
      days = 0.5;
    } else {
      days = calcWorkingDays(leaveForm.startDate, leaveForm.endDate);
      if (leaveForm.startHalf) days -= 0.5;
      if (leaveForm.endHalf) days -= 0.5;
    }
    if (days <= 0) { showToast("❌ 선택한 기간에 영업일이 없어요!"); return; }
    if (!user.unlimited && days > remainLeave) { showToast("❌ 남은 휴가가 부족해요!"); return; }
    const rec = { id:Date.now(), empId:user.id, empName:user.name, ...leaveForm, status:"pending", appliedAt:todayStr() };
    await dbUpsert("leaves", rec);
    setLeaves(prev => [...prev, rec]);
    setLeaveForm({ startDate:todayStr(), endDate:todayStr(), reason:"", leaveType:"연차", halfType:"오전", startHalf:false, startHalfType:"오전", endHalf:false, endHalfType:"오후" });
    showToast("📋 휴가 신청 완료! 승인 대기 중이에요."); setTab("leave");
    sendPushNotification("admin", "📋 휴가 신청 들어왔어요!", `${user.name}님이 ${leaveForm.leaveType} 신청했어요.`, "leave-apply");
  };
  const cancelLeave = async (id) => {
    await dbDelete("leaves", id);
    setLeaves(prev => prev.filter(l => l.id!==id));
    showToast("🗑 신청이 취소됐어요.");
  };
  const requestCancelLeave = async (id) => {
    await dbUpdate("leaves", id, { status: "cancel_requested" });
    setLeaves(prev => prev.map(l => l.id===id ? {...l, status:"cancel_requested"} : l));
    showToast("↩️ 취소 신청했어요. 관리자 승인 후 처리돼요.");
    sendPushNotification("admin", "↩️ 휴가 취소 신청 들어왔어요!", `${user.name}님이 휴가 취소를 요청했어요.`, "leave-cancel-req");
  };

  const statusBadge = (s) => {
    const map = { pending:["대기중",C.yellow,C.yellowLight], approved:["승인됨",C.green,C.greenLight], rejected:["반려됨",C.red,C.redLight], cancel_requested:["취소신청중","#e03131","#fff0f0"] };
    const [label,color,bg] = map[s]||["?",C.sub,C.bg];
    return <span style={{fontSize:12,fontWeight:700,color,background:bg,padding:"3px 10px",borderRadius:20}}>{label}</span>;
  };

  const unreadNotices = notices.filter(n => n.target==="all" || String(n.target)===String(user.id));
  const mySupplies = supplies.filter(s => s.empId===user.id).sort((a,b)=>b.id-a.id);
  const TABS = [{k:"home",label:"🏠 홈"},{k:"apply",label:"✉️ 휴가신청"},{k:"leave",label:"📋 내 휴가"},{k:"calendar",label:"📅 팀 캘린더"},{k:"notice",label:"📢 공지"},{k:"supply",label:"📦 물품요청"}];

  return (
    <div style={{minHeight:"100vh",background:C.bg}}>
      <Toast msg={toast} />
      <div style={{background:C.primary,padding:"20px 20px 16px",color:"#fff"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div>
            <div style={{fontSize:12,opacity:0.8}}>안녕하세요 👋</div>
            <div style={{fontSize:20,fontWeight:800}}>{user.name}님</div>
          </div>
          <button onClick={onLogout} style={{...btn("rgba(255,255,255,0.2)","#fff"),fontSize:12,padding:"6px 14px"}}>로그아웃</button>
        </div>
      </div>
      <div style={{background:C.card,borderBottom:`1px solid ${C.border}`,display:"flex",overflowX:"auto"}}>
        {TABS.map(t => <button key={t.k} onClick={()=>setTab(t.k)}
          style={{flex:1,padding:"12px 8px",border:"none",background:"none",cursor:"pointer",fontSize:12,fontWeight:700,whiteSpace:"nowrap",
            color:tab===t.k?C.primary:C.sub,borderBottom:tab===t.k?`2px solid ${C.primary}`:"2px solid transparent"}}>{t.label}</button>)}
      </div>
      <div style={{padding:16,maxWidth:500,margin:"0 auto"}}>
        {tab==="home" && (
          <div>
            <div style={{background:C.card,borderRadius:16,padding:20,marginBottom:16,boxShadow:"0 1px 8px #0001"}}>
              <div style={{fontSize:13,color:C.sub,marginBottom:4}}>오늘 출퇴근</div>
              <div style={{fontSize:12,color:C.sub,marginBottom:16}}>{new Date().toLocaleDateString("ko-KR",{year:"numeric",month:"long",day:"numeric",weekday:"short"})}</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
                <div style={{background:C.greenLight,borderRadius:12,padding:"14px 16px"}}>
                  <div style={{fontSize:11,color:C.green,fontWeight:700}}>출근</div>
                  <div style={{fontSize:22,fontWeight:800,color:C.text}}>{todayRec?.clockIn||"--:--"}</div>
                </div>
                <div style={{background:C.primaryLight,borderRadius:12,padding:"14px 16px"}}>
                  <div style={{fontSize:11,color:C.primary,fontWeight:700}}>퇴근</div>
                  <div style={{fontSize:22,fontWeight:800,color:C.text}}>{todayRec?.clockOut||"--:--"}</div>
                </div>
              </div>
              {todayRec?.clockIn && todayRec?.clockOut && <div style={{textAlign:"center",fontSize:13,color:C.sub,marginBottom:12}}>근무시간 {calcHours(todayRec.clockIn,todayRec.clockOut)}</div>}
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
                <div style={{display:"flex",flexDirection:"column",gap:6}}>
                  <button onClick={clockIn} disabled={!!todayRec?.clockIn}
                    style={{...btn(todayRec?.clockIn?"#e9ecef":C.green,todayRec?.clockIn?C.sub:"#fff"),padding:"13px"}}>
                    {todayRec?.clockIn?"출근 완료 ✅":"출근하기 ✅"}</button>
                  {todayRec?.clockIn && !todayRec?.clockOut && (
                    <button onClick={cancelClockIn}
                      style={{...btn(C.redLight,C.red),padding:"7px",fontSize:12}}>출근 취소 ↩️</button>
                  )}
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:6}}>
                  <button onClick={clockOut} disabled={!todayRec?.clockIn||!!todayRec?.clockOut}
                    style={{...btn((!todayRec?.clockIn||todayRec?.clockOut)?"#e9ecef":C.accent,(!todayRec?.clockIn||todayRec?.clockOut)?C.sub:"#fff"),padding:"13px"}}>
                    {todayRec?.clockOut?"퇴근 완료 👋":"퇴근하기 👋"}</button>
                  {todayRec?.clockOut && (
                    <button onClick={cancelClockOut}
                      style={{...btn(C.redLight,C.red),padding:"7px",fontSize:12}}>퇴근 취소 ↩️</button>
                  )}
                </div>
              </div>
            </div>
            <div style={{background:C.card,borderRadius:16,padding:20,marginBottom:16,boxShadow:"0 1px 8px #0001"}}>
              <div style={{fontSize:13,color:C.sub,marginBottom:12}}>휴가 현황</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10}}>
                {[["총 휴가",user.unlimited?"무제한":user.totalLeave+"일",C.primary],["사용",usedLeave+"일",C.accent],["잔여",user.unlimited?"∞":remainLeave+"일",C.green]].map(([l,v,c]) => (
                  <div key={l} style={{background:C.bg,borderRadius:12,padding:"12px 10px",textAlign:"center"}}>
                    <div style={{fontSize:11,color:C.sub}}>{l}</div>
                    <div style={{fontSize:20,fontWeight:800,color:c}}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={{background:C.card,borderRadius:16,padding:20,marginBottom:16,boxShadow:"0 1px 8px #0001"}}>
              <div style={{fontSize:13,color:C.sub,marginBottom:12}}>이번달 출근일수</div>
              {(() => {
                const now = new Date();
                const ym = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,"0")}`;
                const daysInMonth = new Date(now.getFullYear(), now.getMonth()+1, 0).getDate();
                let workDaysUpTo = 0;
                for (let d=1; d<=now.getDate(); d++) {
                  const ds = `${ym}-${String(d).padStart(2,"0")}`;
                  if (!isWeekendOrHoliday(ds)) workDaysUpTo++;
                }
                const myCount = new Set(monthRecs.filter(r=>r.clockIn).map(r=>r.date)).size;
                return (
                  <div style={{display:"flex",alignItems:"center",gap:16}}>
                    <div style={{fontSize:42,fontWeight:800,color:C.primary,lineHeight:1}}>{myCount}</div>
                    <div>
                      <div style={{fontSize:13,color:C.text,fontWeight:600}}>일 출근</div>
                      <div style={{fontSize:12,color:C.sub}}>영업일 기준 {workDaysUpTo}일 중</div>
                    </div>
                  </div>
                );
              })()}
            </div>
            <div style={{background:C.card,borderRadius:16,padding:20,boxShadow:"0 1px 8px #0001"}}>
              <div style={{fontSize:13,color:C.sub,marginBottom:12}}>이번달 근무 기록</div>
              {monthRecs.length===0
                ? <div style={{textAlign:"center",color:C.sub,fontSize:13,padding:"20px 0"}}>기록이 없어요</div>
                : <div style={{display:"flex",flexDirection:"column",gap:8}}>
                    {monthRecs.slice(-5).reverse().map(r => (
                      <div key={r.id} style={{display:"flex",justifyContent:"space-between",alignItems:"center",background:C.bg,borderRadius:10,padding:"10px 14px"}}>
                        <div style={{fontSize:13,fontWeight:600}}>{fmt(r.date)}</div>
                        <div style={{fontSize:13,color:C.sub}}>{r.clockIn} → {r.clockOut||"근무중"}</div>
                        <div style={{fontSize:12,color:C.primary}}>{calcHours(r.clockIn,r.clockOut)}</div>
                      </div>
                    ))}
                  </div>}
            </div>
          </div>
        )}
        {tab==="apply" && (
          <div style={{background:C.card,borderRadius:16,padding:20,boxShadow:"0 1px 8px #0001"}}>
            <div style={{fontSize:16,fontWeight:800,marginBottom:4}}>휴가 신청</div>
            <div style={{fontSize:13,color:C.sub,marginBottom:16}}>잔여 휴가: <strong style={{color:C.green}}>{user.unlimited?"무제한 ∞":remainLeave+"일"}</strong></div>

            <label style={{fontSize:13,color:C.sub,fontWeight:700}}>휴가 종류</label>
            <div style={{display:"flex",gap:8,marginTop:6,marginBottom:16}}>
              {["연차","반차"].map(t => (
                <button key={t} onClick={() => setLeaveForm(f=>({...f,leaveType:t,startHalf:false,endHalf:false}))}
                  style={{flex:1,padding:"12px",border:"none",borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:14,
                    background:leaveForm.leaveType===t?C.primary:C.bg,
                    color:leaveForm.leaveType===t?"#fff":C.sub}}>
                  {t==="연차"?"📅 연차":"🌗 반차"}
                </button>
              ))}
            </div>

            {leaveForm.leaveType==="반차" ? (
              <div>
                <label style={{fontSize:13,color:C.sub,fontWeight:700}}>반차 구분</label>
                <div style={{display:"flex",gap:8,marginTop:6,marginBottom:14}}>
                  {["오전","오후"].map(t => (
                    <button key={t} onClick={() => setLeaveForm(f=>({...f,halfType:t}))}
                      style={{flex:1,padding:"11px",border:`2px solid ${leaveForm.halfType===t?C.primary:C.border}`,borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:14,
                        background:leaveForm.halfType===t?C.primaryLight:C.card,
                        color:leaveForm.halfType===t?C.primary:C.sub}}>
                      {t==="오전"?"🌅 오전반차":"🌇 오후반차"}
                    </button>
                  ))}
                </div>
                <label style={{fontSize:13,color:C.sub,fontWeight:700}}>날짜</label>
                <input type="date" value={leaveForm.startDate}
                  onChange={e => setLeaveForm(f=>({...f,startDate:e.target.value,endDate:e.target.value}))}
                  style={{display:"block",width:"100%",marginTop:6,marginBottom:14,padding:"12px 14px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:15,boxSizing:"border-box"}} />
              </div>
            ) : (
              <div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:8}}>
                  <div>
                    <label style={{fontSize:13,color:C.sub,fontWeight:700}}>시작일</label>
                    <input type="date" value={leaveForm.startDate}
                      onChange={e => setLeaveForm(f=>({...f,startDate:e.target.value}))}
                      style={{display:"block",width:"100%",marginTop:6,padding:"11px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,boxSizing:"border-box"}} />
                  </div>
                  <div>
                    <label style={{fontSize:13,color:C.sub,fontWeight:700}}>종료일</label>
                    <input type="date" value={leaveForm.endDate}
                      onChange={e => setLeaveForm(f=>({...f,endDate:e.target.value}))}
                      style={{display:"block",width:"100%",marginTop:6,padding:"11px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,boxSizing:"border-box"}} />
                  </div>
                </div>
                <div style={{background:C.bg,borderRadius:10,padding:"10px 14px",marginBottom:12,fontSize:13}}>
                  <div style={{fontWeight:700,color:C.text,marginBottom:6}}>🌗 시작/종료일 반차 옵션</div>
                  <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:6}}>
                    <input type="checkbox" id="startHalf" checked={leaveForm.startHalf}
                      onChange={e => setLeaveForm(f=>({...f,startHalf:e.target.checked}))}
                      style={{width:16,height:16,cursor:"pointer"}} />
                    <label htmlFor="startHalf" style={{cursor:"pointer",color:C.text}}>시작일 오후반차부터 (오전 근무)</label>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:8}}>
                    <input type="checkbox" id="endHalf" checked={leaveForm.endHalf}
                      onChange={e => setLeaveForm(f=>({...f,endHalf:e.target.checked}))}
                      style={{width:16,height:16,cursor:"pointer"}} />
                    <label htmlFor="endHalf" style={{cursor:"pointer",color:C.text}}>종료일 오전반차까지 (오후 출근)</label>
                  </div>
                </div>
              </div>
            )}

            <label style={{fontSize:13,color:C.sub,fontWeight:700}}>사유 (선택)</label>
            <textarea value={leaveForm.reason} onChange={e => setLeaveForm(f=>({...f,reason:e.target.value}))} placeholder="사유를 입력하세요"
              style={{display:"block",width:"100%",marginTop:6,marginBottom:14,padding:"12px 14px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,boxSizing:"border-box",resize:"none",height:60,fontFamily:"inherit"}} />

            <div style={{background:C.primaryLight,borderRadius:10,padding:"12px 16px",marginBottom:16,fontSize:14}}>
              차감 일수: <strong style={{color:C.primary}}>
                {leaveForm.leaveType==="반차" ? "0.5일" : (() => {
                  let d = calcWorkingDays(leaveForm.startDate, leaveForm.endDate);
                  if (leaveForm.startHalf) d -= 0.5;
                  if (leaveForm.endHalf) d -= 0.5;
                  return Math.max(d,0) + "일";
                })()}
              </strong>
              <span style={{fontSize:12,color:C.sub,marginLeft:6}}>(주말·공휴일 제외)</span>
            </div>
            <button onClick={applyLeave} style={{...btn(C.primary),width:"100%",padding:"14px"}}>신청하기 →</button>
          </div>
        )}
        {tab==="leave" && (
          <div>
            <div style={{fontSize:16,fontWeight:800,marginBottom:16}}>내 휴가 내역</div>
            {myLeaves.length===0
              ? <div style={{background:C.card,borderRadius:16,padding:40,textAlign:"center",color:C.sub}}>신청한 휴가가 없어요</div>
              : <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {myLeaves.map(l => (
                    <div key={l.id} style={{background:C.card,borderRadius:16,padding:18,boxShadow:"0 1px 8px #0001"}}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8}}>
                        <div style={{fontWeight:700,fontSize:15}}>
                          {l.leaveType==="반차" ? fmt(l.startDate) : `${fmt(l.startDate)} ~ ${fmt(l.endDate)}`}
                          {l.leaveType==="반차" && <span style={{marginLeft:8,fontSize:12,background:C.yellowLight,color:C.yellow,padding:"2px 8px",borderRadius:20,fontWeight:700}}>{l.halfType||"오전"}반차</span>}
                        </div>
                        {statusBadge(l.status)}
                      </div>
                      <div style={{fontSize:13,color:C.sub,marginBottom:4}}>
                        {l.leaveType==="반차" ? `반차 (${l.halfType||"오전"}) · 0.5일` : `${calcWorkingDays(l.startDate,l.endDate)}일 (영업일)`} · 신청일 {fmt(l.appliedAt)}
                      </div>
                      {l.reason && <div style={{fontSize:13,color:C.sub}}>{l.reason}</div>}
                      {l.status==="pending" && <button onClick={()=>cancelLeave(l.id)}
                        style={{...btn(C.redLight,C.red),marginTop:10,fontSize:12,padding:"6px 14px"}}>취소하기</button>}
                      {l.status==="approved" && <button onClick={()=>requestCancelLeave(l.id)}
                        style={{...btn("#fff0f0","#e03131"),marginTop:10,fontSize:12,padding:"6px 14px",border:"1px solid #e03131"}}>취소 신청</button>}
                      {l.status==="cancel_requested" && <span style={{fontSize:12,color:"#e03131",marginTop:10,display:"block"}}>⏳ 취소 승인 대기중</span>}
                    </div>
                  ))}
                </div>}
          </div>
        )}
        {tab==="calendar" && (
          <div>
            <PersonalEventForm user={user} personalEvents={personalEvents} setPersonalEvents={setPersonalEvents} />
            <CalendarView leaves={leaves} companyEvents={companyEvents} personalEvents={personalEvents.filter(e=>e.empId===user.id)} employees={employees} />
          </div>
        )}
        {tab==="notice" && (
          <div>
            {unreadNotices.length === 0
              ? <div style={{textAlign:"center",color:C.sub,padding:"40px 0"}}>공지가 없어요 📢</div>
              : <div style={{display:"flex",flexDirection:"column",gap:12}}>
                  {[...unreadNotices].sort((a,b)=>b.id-a.id).map(n=>(
                    <div key={n.id} style={{background:C.card,borderRadius:14,padding:"18px 20px",boxShadow:"0 1px 8px #0001",borderLeft:`4px solid ${C.primary}`}}>
                      <div style={{fontWeight:800,fontSize:16,marginBottom:6}}>📢 {n.title}</div>
                      {n.body && <div style={{fontSize:14,color:C.text,lineHeight:1.6,marginBottom:8}}>{n.body}</div>}
                      <div style={{fontSize:11,color:C.sub}}>{n.createdAt} · {n.author}</div>
                    </div>
                  ))}
                </div>}
          </div>
        )}
        {tab==="supply" && (
          <div>
            <EmpSupplyForm user={user} supplies={mySupplies} setSupplies={setSupplies} showToast={showToast} />
          </div>
        )}
      </div>
    </div>
  );
}

function EmpSupplyForm({ user, supplies, setSupplies, showToast }) {
  const [form, setForm] = useState({ item:"", qty:"", note:"" });
  const [showForm, setShowForm] = useState(false);

  const submit = async () => {
    if (!form.item.trim()) { showToast("❌ 물품명을 입력해주세요"); return; }
    const rec = { id:Date.now(), empId:user.id, empName:user.name, item:form.item.trim(), qty:form.qty.trim(), note:form.note.trim(), status:"pending", createdAt:todayStr() };
    await dbUpsert("supply_requests", rec);
    setSupplies(prev=>[rec,...prev]);
    sendPushNotification("admin", "📦 물품 요청이 들어왔어요!", `${user.name}님: ${rec.item}${rec.qty?" ("+rec.qty+")":""}`, "supply-req");
    showToast("✅ 요청이 전송됐어요!");
    setForm({ item:"", qty:"", note:"" }); setShowForm(false);
  };

  return (
    <div>
      <button onClick={()=>setShowForm(v=>!v)} style={{...btn(C.primary),width:"100%",marginBottom:16,padding:"13px",fontSize:15}}>
        {showForm ? "✕ 닫기" : "➕ 물품 요청하기"}
      </button>
      {showForm && (
        <div style={{background:C.card,borderRadius:16,padding:20,boxShadow:"0 1px 8px #0001",marginBottom:16}}>
          <div style={{fontSize:15,fontWeight:800,marginBottom:14}}>📦 물품 요청</div>
          <label style={{fontSize:13,color:C.sub,fontWeight:700}}>물품명 *</label>
          <input value={form.item} onChange={e=>setForm(f=>({...f,item:e.target.value}))} placeholder="예: A4용지, 택배박스, 볼펜..."
            style={{width:"100%",padding:"10px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,marginTop:6,marginBottom:12}} />
          <label style={{fontSize:13,color:C.sub,fontWeight:700}}>수량 (선택)</label>
          <input value={form.qty} onChange={e=>setForm(f=>({...f,qty:e.target.value}))} placeholder="예: 2박스, 10개..."
            style={{width:"100%",padding:"10px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,marginTop:6,marginBottom:12}} />
          <label style={{fontSize:13,color:C.sub,fontWeight:700}}>메모 (선택)</label>
          <input value={form.note} onChange={e=>setForm(f=>({...f,note:e.target.value}))} placeholder="추가 설명..."
            style={{width:"100%",padding:"10px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,marginTop:6,marginBottom:14}} />
          <button onClick={submit} style={{...btn(C.primary),width:"100%",padding:"13px",fontSize:15}}>📨 요청 보내기</button>
        </div>
      )}
      <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>내 요청 내역</div>
      {supplies.length===0
        ? <div style={{textAlign:"center",color:C.sub,padding:"30px 0"}}>요청 내역이 없어요</div>
        : <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {supplies.map(s=>{
              const done = s.status==="done";
              return (
                <div key={s.id} style={{background:C.card,borderRadius:12,padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:"0 1px 6px #0001",opacity:done?0.65:1}}>
                  <div>
                    <div style={{fontWeight:700,fontSize:14}}>📦 {s.item} {s.qty&&<span style={{fontWeight:400,fontSize:13,color:C.sub}}>({s.qty})</span>}</div>
                    <div style={{fontSize:11,color:C.sub,marginTop:2}}>{s.createdAt}</div>
                  </div>
                  <span style={{fontSize:12,fontWeight:700,color:done?C.green:C.accent,background:done?C.greenLight:C.yellowLight,padding:"4px 10px",borderRadius:20}}>{done?"✅ 완료":"⏳ 대기"}</span>
                </div>
              );
            })}
          </div>}
    </div>
  );
}

function PersonalEventForm({ user, personalEvents, setPersonalEvents }) {
  const [form, setForm] = useState({ title:"", date:todayStr(), endDate:todayStr() });
  const [open, setOpen] = useState(false);
  const myEvents = personalEvents.filter(e=>e.empId===user.id).sort((a,b)=>b.date.localeCompare(a.date));
  const add = async () => {
    if (!form.title.trim()) return;
    const ev = { id:Date.now(), empId:user.id, empName:user.name, title:form.title, date:form.date, endDate:form.endDate||form.date };
    await dbUpsert("personal_events", ev);
    setPersonalEvents(prev=>[...prev, ev]);
    setForm({ title:"", date:todayStr(), endDate:todayStr() });
    setOpen(false);
  };
  const del = async (id) => {
    await dbDelete("personal_events", id);
    setPersonalEvents(prev=>prev.filter(e=>e.id!==id));
  };
  const inp = (extra={}) => ({display:"block",width:"100%",padding:"10px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,boxSizing:"border-box",outline:"none",...extra});
  return (
    <div style={{marginBottom:16}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
        <div style={{fontSize:14,fontWeight:700}}>📝 내 일정</div>
        <button onClick={()=>setOpen(v=>!v)} style={{...btn(C.primary),fontSize:12,padding:"6px 14px"}}>{open?"닫기":"+ 일정 추가"}</button>
      </div>
      {open && (
        <div style={{background:C.card,borderRadius:14,padding:16,marginBottom:12,boxShadow:"0 1px 8px #0001"}}>
          <input style={inp({marginBottom:8})} placeholder="일정 이름 (예: 반반차, 외부미팅, 행사)" value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} />
          <div style={{display:"flex",gap:8,marginBottom:12}}>
            <div style={{flex:1}}>
              <div style={{fontSize:12,color:C.sub,marginBottom:4}}>시작일</div>
              <input type="date" style={inp()} value={form.date} onChange={e=>setForm(f=>({...f,date:e.target.value,endDate:e.target.value}))} />
            </div>
            <div style={{flex:1}}>
              <div style={{fontSize:12,color:C.sub,marginBottom:4}}>종료일</div>
              <input type="date" style={inp()} value={form.endDate} onChange={e=>setForm(f=>({...f,endDate:e.target.value}))} />
            </div>
          </div>
          <button onClick={add} style={{...btn(C.primary),width:"100%"}}>추가하기</button>
        </div>
      )}
      {myEvents.length>0 && (
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {myEvents.map(e=>(
            <div key={e.id} style={{background:C.card,borderRadius:10,padding:"10px 14px",display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:"0 1px 4px #0001"}}>
              <div>
                <div style={{fontWeight:600,fontSize:13}}>{e.title}</div>
                <div style={{fontSize:11,color:C.sub}}>{fmt(e.date)}{e.date!==e.endDate?` ~ ${fmt(e.endDate)}`:""}</div>
              </div>
              <button onClick={()=>del(e.id)} style={{...btn(C.redLight,C.red),fontSize:11,padding:"4px 10px"}}>삭제</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function AdminMyLeaveTab({ leaves, setLeaves, showToast }) {
  const admin = ADMIN;
  const myLeaves = leaves.filter(l => l.empId === admin.id).sort((a,b)=>b.id-a.id);
  const [leaveForm, setLeaveForm] = useState({ startDate:todayStr(), endDate:todayStr(), reason:"", leaveType:"연차", halfType:"오전", startHalf:false, endHalf:false });
  const [showForm, setShowForm] = useState(false);

  const applyLeave = async () => {
    let days;
    if (leaveForm.leaveType === "반차") {
      days = 0.5;
    } else {
      days = calcWorkingDays(leaveForm.startDate, leaveForm.endDate);
      if (leaveForm.startHalf) days -= 0.5;
      if (leaveForm.endHalf) days -= 0.5;
    }
    if (days <= 0) { showToast("❌ 선택한 기간에 영업일이 없어요!"); return; }
    const rec = { id:Date.now(), empId:admin.id, empName:admin.name, ...leaveForm, status:"approved", appliedAt:todayStr() };
    await dbUpsert("leaves", rec);
    setLeaves(prev => [...prev, rec]);
    setLeaveForm({ startDate:todayStr(), endDate:todayStr(), reason:"", leaveType:"연차", halfType:"오전", startHalf:false, endHalf:false });
    showToast("✅ 휴무 등록됐어요!"); setShowForm(false);
  };
  const deleteLeave = async (id) => {
    await dbDelete("leaves", id);
    setLeaves(prev => prev.filter(l => l.id !== id));
    showToast("🗑️ 삭제됐어요.");
  };

  return (
    <div>
      <button onClick={()=>setShowForm(v=>!v)} style={{...btn(C.primary),width:"100%",marginBottom:16,padding:"13px",fontSize:15}}>
        {showForm ? "✕ 닫기" : "➕ 휴무 등록"}
      </button>
      {showForm && (
        <div style={{background:C.card,borderRadius:16,padding:20,boxShadow:"0 1px 8px #0001",marginBottom:16}}>
          <div style={{fontSize:15,fontWeight:800,marginBottom:14}}>🌿 내 휴무 등록</div>
          <label style={{fontSize:13,color:C.sub,fontWeight:700}}>휴가 종류</label>
          <div style={{display:"flex",gap:8,marginTop:6,marginBottom:14}}>
            {["연차","반차"].map(t => (
              <button key={t} onClick={() => setLeaveForm(f=>({...f,leaveType:t,startHalf:false,endHalf:false}))}
                style={{flex:1,padding:"11px",border:"none",borderRadius:10,cursor:"pointer",fontWeight:700,fontSize:14,
                  background:leaveForm.leaveType===t?C.primary:C.bg,color:leaveForm.leaveType===t?"#fff":C.sub}}>
                {t==="연차"?"📅 연차":"🌗 반차"}
              </button>
            ))}
          </div>
          {leaveForm.leaveType==="반차" ? (
            <div>
              <label style={{fontSize:13,color:C.sub,fontWeight:700}}>반차 구분</label>
              <div style={{display:"flex",gap:8,marginTop:6,marginBottom:14}}>
                {["오전","오후"].map(t => (
                  <button key={t} onClick={() => setLeaveForm(f=>({...f,halfType:t}))}
                    style={{flex:1,padding:"11px",border:`2px solid ${leaveForm.halfType===t?C.primary:C.border}`,borderRadius:10,cursor:"pointer",fontWeight:700,
                      background:leaveForm.halfType===t?C.primaryLight:C.card,color:leaveForm.halfType===t?C.primary:C.sub}}>
                    {t==="오전"?"🌅 오전반차":"🌇 오후반차"}
                  </button>
                ))}
              </div>
              <input type="date" value={leaveForm.startDate}
                onChange={e => setLeaveForm(f=>({...f,startDate:e.target.value,endDate:e.target.value}))}
                style={{display:"block",width:"100%",marginBottom:14,padding:"12px 14px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:15,boxSizing:"border-box"}} />
            </div>
          ) : (
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
              <div>
                <label style={{fontSize:13,color:C.sub,fontWeight:700}}>시작일</label>
                <input type="date" value={leaveForm.startDate}
                  onChange={e => setLeaveForm(f=>({...f,startDate:e.target.value}))}
                  style={{display:"block",width:"100%",marginTop:6,padding:"11px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,boxSizing:"border-box"}} />
              </div>
              <div>
                <label style={{fontSize:13,color:C.sub,fontWeight:700}}>종료일</label>
                <input type="date" value={leaveForm.endDate}
                  onChange={e => setLeaveForm(f=>({...f,endDate:e.target.value}))}
                  style={{display:"block",width:"100%",marginTop:6,padding:"11px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,boxSizing:"border-box"}} />
              </div>
            </div>
          )}
          <label style={{fontSize:13,color:C.sub,fontWeight:700}}>사유 (선택)</label>
          <textarea value={leaveForm.reason} onChange={e => setLeaveForm(f=>({...f,reason:e.target.value}))} placeholder="사유를 입력하세요"
            style={{display:"block",width:"100%",marginTop:6,marginBottom:14,padding:"12px 14px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,boxSizing:"border-box",resize:"none",height:60,fontFamily:"inherit"}} />
          <button onClick={applyLeave} style={{...btn(C.primary),width:"100%",padding:"13px",fontSize:15}}>✅ 등록하기</button>
        </div>
      )}
      <div style={{display:"flex",flexDirection:"column",gap:10}}>
        {myLeaves.length===0 && <div style={{textAlign:"center",color:C.sub,padding:40}}>등록된 휴무가 없어요</div>}
        {myLeaves.map(l => (
          <div key={l.id} style={{background:C.card,borderRadius:14,padding:16,boxShadow:"0 1px 6px #0001",borderLeft:`4px solid ${C.green}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div>
                <div style={{fontWeight:700,fontSize:14,marginBottom:3}}>
                  {l.leaveType==="반차" ? `${fmt(l.startDate)} (${l.halfType||"오전"}반차)` : `${fmt(l.startDate)} ~ ${fmt(l.endDate)}`}
                </div>
                {l.reason && <div style={{fontSize:12,color:C.sub}}>{l.reason}</div>}
              </div>
              <button onClick={()=>deleteLeave(l.id)} style={{...btn("#fff0f0","#e03131"),fontSize:12,padding:"6px 12px",border:`1px solid #fcc`}}>삭제</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminAttendTab({ employees, attendance, tStr }) {
  const now = new Date();
  const [viewMonth, setViewMonth] = useState(now.getMonth());
  const [viewYear, setViewYear] = useState(now.getFullYear());
  const isThisMonth = viewYear===now.getFullYear() && viewMonth===now.getMonth();
  const monthStr = `${viewYear}-${String(viewMonth+1).padStart(2,"0")}`;
  const monthAttend = attendance.filter(a => a.date && a.date.startsWith(monthStr));

  const daysInMonth = new Date(viewYear, viewMonth+1, 0).getDate();
  let totalWorkDays = 0;
  for (let d=1; d<=daysInMonth; d++) {
    if (!isWeekendOrHoliday(`${monthStr}-${String(d).padStart(2,"0")}`)) totalWorkDays++;
  }
  const upToDay = isThisMonth ? now.getDate() : daysInMonth;
  let workDaysUpTo = 0;
  for (let d=1; d<=upToDay; d++) {
    if (!isWeekendOrHoliday(`${monthStr}-${String(d).padStart(2,"0")}`)) workDaysUpTo++;
  }
  const prevMonth = () => { if(viewMonth===0){setViewMonth(11);setViewYear(y=>y-1);}else setViewMonth(m=>m-1); };
  const nextMonth = () => { if(viewMonth===11){setViewMonth(0);setViewYear(y=>y+1);}else setViewMonth(m=>m+1); };

  return (
    <div>
      {isThisMonth && (
        <div style={{marginBottom:20}}>
          <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>오늘 출퇴근 현황</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {employees.map(emp => {
              const rec = attendance.find(a => a.empId===emp.id && a.date===tStr);
              return (
                <div key={emp.id} style={{background:C.card,borderRadius:12,padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:"0 1px 6px #0001"}}>
                  <div style={{fontWeight:600,fontSize:14}}>{emp.name}</div>
                  <div style={{textAlign:"right"}}>
                    {rec ? (
                      <div>
                        <div style={{fontSize:13}}><span style={{color:C.green}}>▶ {rec.clockIn}</span>{rec.clockOut && <span style={{color:C.sub}}> → {rec.clockOut}</span>}</div>
                        <div style={{fontSize:11,color:C.sub}}>{rec.clockOut?"퇴근 완료":"근무 중 🟢"}</div>
                      </div>
                    ) : <span style={{fontSize:12,color:C.sub}}>미출근</span>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12}}>
        <div style={{fontSize:14,fontWeight:700}}>📊 월별 출근일수</div>
        <div style={{display:"flex",alignItems:"center",gap:8}}>
          <button onClick={prevMonth} style={{...btn(C.card,C.text),padding:"4px 10px",border:`1px solid ${C.border}`,fontSize:13}}>‹</button>
          <span style={{fontSize:13,fontWeight:700,minWidth:70,textAlign:"center"}}>{viewYear}년 {viewMonth+1}월</span>
          <button onClick={nextMonth} style={{...btn(C.card,C.text),padding:"4px 10px",border:`1px solid ${C.border}`,fontSize:13}}>›</button>
        </div>
      </div>
      <div style={{background:C.card,borderRadius:16,overflow:"hidden",boxShadow:"0 1px 8px #0001"}}>
        <div style={{display:"grid",gridTemplateColumns:"1fr auto auto",background:"#5c4a35",color:"#fff",padding:"10px 16px",fontSize:12,fontWeight:700,gap:8}}>
          <span>이름</span>
          <span style={{textAlign:"center",minWidth:60}}>출근일</span>
          <span style={{textAlign:"center",minWidth:60}}>/ 영업일</span>
        </div>
        {employees.map((emp,i) => {
          const empDays = new Set(monthAttend.filter(a=>a.empId===emp.id && a.clockIn).map(a=>a.date)).size;
          return (
            <div key={emp.id} style={{display:"grid",gridTemplateColumns:"1fr auto auto",padding:"12px 16px",gap:8,alignItems:"center",borderTop:i>0?`1px solid ${C.border}`:"none",background:i%2===0?"transparent":"#faf7f2"}}>
              <span style={{fontWeight:600,fontSize:14}}>{emp.name}</span>
              <span style={{textAlign:"center",fontSize:16,fontWeight:800,color:C.primary,minWidth:60}}>{empDays}일</span>
              <span style={{textAlign:"center",fontSize:13,color:C.sub,minWidth:60}}>/ {workDaysUpTo}일</span>
            </div>
          );
        })}
        <div style={{padding:"10px 16px",borderTop:`1px solid ${C.border}`,fontSize:11,color:C.sub}}>
          {isThisMonth ? `※ ${now.getMonth()+1}/${now.getDate()}까지 기준 / 전체 영업일 ${totalWorkDays}일` : `※ 영업일 기준 ${totalWorkDays}일`}
        </div>
      </div>
    </div>
  );
}

function AdminNoticeTab({ notices, setNotices, employees, showToast }) {
  const [form, setForm] = useState({ title:"", body:"", target:"all" });
  const [showForm, setShowForm] = useState(false);

  const send = async () => {
    if (!form.title.trim()) { showToast("❌ 제목을 입력해주세요"); return; }
    const rec = { id: Date.now(), title: form.title.trim(), body: form.body.trim(), target: form.target, createdAt: todayStr(), author: "최윤정" };
    await dbUpsert("notices", rec);
    setNotices(prev => [rec, ...prev]);
    const targetName = form.target === "all" ? "전체" : (employees.find(e=>String(e.id)===form.target)?.name || form.target);
    const pushTarget = form.target === "all" ? "all" : `emp:${form.target}`;
    await sendPushNotification(pushTarget, "📢 " + rec.title, rec.body || "새 공지가 등록됐어요. 확인해주세요!", "notice");
    showToast(`✅ 공지 전송 완료 (${targetName})`);
    setForm({ title:"", body:"", target:"all" }); setShowForm(false);
  };

  const del = async (id) => {
    await dbDelete("notices", id);
    setNotices(prev => prev.filter(n => n.id !== id));
    showToast("🗑 삭제됐어요.");
  };

  const targetOptions = [
    { value:"all", label:"전체 직원" },
    ...employees.map(e => ({ value: String(e.id), label: e.name }))
  ];

  return (
    <div>
      <button onClick={()=>setShowForm(v=>!v)} style={{...btn(C.primary),width:"100%",marginBottom:16,padding:"13px",fontSize:15}}>
        {showForm ? "✕ 닫기" : "➕ 공지 작성"}
      </button>
      {showForm && (
        <div style={{background:C.card,borderRadius:16,padding:20,boxShadow:"0 1px 8px #0001",marginBottom:16}}>
          <div style={{fontSize:15,fontWeight:800,marginBottom:14}}>📢 공지 작성</div>
          <label style={{fontSize:13,color:C.sub,fontWeight:700}}>받는 사람</label>
          <select value={form.target} onChange={e=>setForm(f=>({...f,target:e.target.value}))}
            style={{width:"100%",padding:"10px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,marginTop:6,marginBottom:12,background:C.bg}}>
            {targetOptions.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
          <label style={{fontSize:13,color:C.sub,fontWeight:700}}>제목</label>
          <input value={form.title} onChange={e=>setForm(f=>({...f,title:e.target.value}))} placeholder="공지 제목"
            style={{width:"100%",padding:"10px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,marginTop:6,marginBottom:12}} />
          <label style={{fontSize:13,color:C.sub,fontWeight:700}}>내용 (선택)</label>
          <textarea value={form.body} onChange={e=>setForm(f=>({...f,body:e.target.value}))} placeholder="공지 내용을 입력하세요" rows={4}
            style={{width:"100%",padding:"10px 12px",borderRadius:10,border:`1px solid ${C.border}`,fontSize:14,marginTop:6,marginBottom:14,resize:"vertical"}} />
          <button onClick={send} style={{...btn(C.primary),width:"100%",padding:"13px",fontSize:15}}>📢 발송하기</button>
        </div>
      )}
      <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>공지 내역</div>
      {notices.length === 0
        ? <div style={{textAlign:"center",color:C.sub,padding:"30px 0"}}>공지가 없어요</div>
        : <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {notices.map(n => (
              <div key={n.id} style={{background:C.card,borderRadius:14,padding:"16px 18px",boxShadow:"0 1px 6px #0001"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4}}>
                  <div style={{fontWeight:800,fontSize:15}}>{n.title}</div>
                  <button onClick={()=>del(n.id)} style={{...btn("#f8f4ee",C.sub),fontSize:11,padding:"3px 8px",border:`1px solid ${C.border}`}}>삭제</button>
                </div>
                {n.body && <div style={{fontSize:13,color:C.text,marginBottom:6,lineHeight:1.5}}>{n.body}</div>}
                <div style={{fontSize:11,color:C.sub}}>{n.createdAt} · {n.target==="all"?"전체":(employees.find(e=>String(e.id)===n.target)?.name||n.target)}</div>
              </div>
            ))}
          </div>}
    </div>
  );
}

function AdminSupplyTab({ supplies, setSupplies, showToast }) {
  const pending = supplies.filter(s=>s.status==="pending").sort((a,b)=>b.id-a.id);
  const done = supplies.filter(s=>s.status==="done").sort((a,b)=>b.id-a.id);

  const markDone = async (id) => {
    await dbUpdate("supply_requests", id, { status:"done", doneAt: todayStr() });
    setSupplies(prev => prev.map(s => s.id===id ? {...s,status:"done",doneAt:todayStr()} : s));
    const req = supplies.find(s=>s.id===id);
    if (req) sendPushNotification(`emp:${req.empId}`, "✅ 물품 요청 처리됐어요!", `${req.item} 처리 완료됐어요 📦`, "supply-done");
    showToast("✅ 처리 완료!");
  };

  const del = async (id) => {
    await dbDelete("supply_requests", id);
    setSupplies(prev => prev.filter(s => s.id !== id));
    showToast("🗑 삭제됐어요.");
  };

  return (
    <div>
      {pending.length > 0 && (
        <div style={{marginBottom:20}}>
          <div style={{fontSize:14,fontWeight:700,marginBottom:10,color:C.accent}}>⏳ 처리 대기 ({pending.length}건)</div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {pending.map(s => (
              <div key={s.id} style={{background:C.card,borderRadius:14,padding:"16px 18px",boxShadow:"0 1px 8px #0001",borderLeft:`4px solid ${C.yellow}`}}>
                <div style={{fontWeight:700,fontSize:15,marginBottom:2}}>{s.empName}</div>
                <div style={{fontSize:16,fontWeight:800,color:C.text,marginBottom:4}}>📦 {s.item}</div>
                {s.qty && <div style={{fontSize:13,color:C.sub,marginBottom:4}}>수량: {s.qty}</div>}
                {s.note && <div style={{fontSize:13,color:C.sub,marginBottom:8}}>메모: {s.note}</div>}
                <div style={{fontSize:11,color:C.sub,marginBottom:10}}>{s.createdAt}</div>
                <div style={{display:"flex",gap:8}}>
                  <button onClick={()=>markDone(s.id)} style={{...btn(C.green),flex:1}}>✅ 처리완료</button>
                  <button onClick={()=>del(s.id)} style={{...btn(C.card,C.sub),flex:1,border:`1px solid ${C.border}`}}>🗑 삭제</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {done.length > 0 && (
        <div>
          <div style={{fontSize:14,fontWeight:700,marginBottom:10,color:C.sub}}>✅ 처리 완료</div>
          <div style={{display:"flex",flexDirection:"column",gap:8}}>
            {done.slice(0,10).map(s => (
              <div key={s.id} style={{background:C.card,borderRadius:12,padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",opacity:0.7,boxShadow:"0 1px 4px #0001"}}>
                <div>
                  <div style={{fontWeight:600,fontSize:14}}>{s.empName} · {s.item} {s.qty&&`(${s.qty})`}</div>
                  <div style={{fontSize:11,color:C.sub}}>{s.doneAt||s.createdAt}</div>
                </div>
                <button onClick={()=>del(s.id)} style={{...btn("#f8f4ee",C.sub),fontSize:11,padding:"3px 8px",border:`1px solid ${C.border}`}}>삭제</button>
              </div>
            ))}
          </div>
        </div>
      )}
      {pending.length===0 && done.length===0 && (
        <div style={{textAlign:"center",color:C.sub,padding:"30px 0"}}>물품 요청이 없어요 📦</div>
      )}
    </div>
  );
}

function AdminScreen({ employees, attendance, setAttendance, leaves, setLeaves, companyEvents, setCompanyEvents, personalEvents, onLogout }) {
  const [tab, setTab] = useState("leave");
  const [toast, setToast] = useState("");
  const showToast = (msg) => { setToast(msg); setTimeout(()=>setToast(""),2500); };
  const pendingLeaves = leaves.filter(l => l.status==="pending").sort((a,b)=>b.id-a.id);
  const cancelRequestLeaves = leaves.filter(l => l.status==="cancel_requested").sort((a,b)=>b.id-a.id);
  const confirmCancel = async (id) => {
    const leaf = leaves.find(l => l.id===id);
    await dbDelete("leaves", id);
    setLeaves(prev => prev.filter(l => l.id!==id));
    showToast("✅ 취소 처리됐어요.");
    if (leaf) sendPushNotification(`emp:${leaf.empId}`, "✅ 휴가 취소가 완료됐어요.", `${leaf.leaveType} 취소가 승인됐어요.`, "leave-cancel-done");
  };
  const rejectCancel = async (id) => {
    const leaf = leaves.find(l => l.id===id);
    await dbUpdate("leaves", id, { status: "approved" });
    setLeaves(prev => prev.map(l => l.id===id ? {...l, status:"approved"} : l));
    showToast("↩️ 취소 신청을 반려했어요.");
    if (leaf) sendPushNotification(`emp:${leaf.empId}`, "↩️ 휴가 취소가 반려됐어요.", `${leaf.leaveType} 취소 신청이 반려됐어요. 휴가는 유지돼요.`, "leave-cancel-reject");
  };
  const approvedLeaves = leaves.filter(l => l.status==="approved");
  const tStr = todayStr();
  const onLeaveToday = approvedLeaves.filter(l => l.startDate<=tStr && l.endDate>=tStr);
  const decide = async (id, status) => {
    const leaf = leaves.find(l => l.id===id);
    await dbUpdate("leaves", id, { status });
    setLeaves(prev => prev.map(l => l.id===id ? {...l, status} : l));
    showToast(status==="approved"?"✅ 승인했어요!":"❌ 반려했어요.");
    if (leaf) sendPushNotification(
      `emp:${leaf.empId}`,
      status==="approved" ? "✅ 휴가가 승인됐어요!" : "❌ 휴가가 반려됐어요.",
      status==="approved" ? `${leaf.leaveType} 승인됐어요. 잘 쉬어요! 🌿` : `${leaf.leaveType} 신청이 반려됐어요. 앱에서 확인해주세요.`,
      "leave-decide"
    );
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const [notices, setNotices] = useState([]);
  const [supplies, setSupplies] = useState([]);
  useEffect(() => {
    dbLoad("notices").then(setNotices);
    dbLoad("supply_requests").then(setSupplies);
  }, []);
  const TABS = [{k:"leave",label:"✉️ 휴가 승인"},{k:"myleave",label:"🌿 내 휴가"},{k:"status",label:"👥 직원 현황"},{k:"calendar",label:"📅 캘린더"},{k:"attend",label:"🕐 출퇴근"},{k:"events",label:"📌 회사 일정"},{k:"notice",label:"📢 공지"},{k:"supply",label:"📦 물품 요청"}];
  const currentTab = TABS.find(t=>t.k===tab);

  return (
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",flexDirection:"column"}}>
      <Toast msg={toast} />
      <div style={{background:"#5c4a35",padding:"16px 20px",color:"#fff"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>setMenuOpen(v=>!v)}
              style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:8,color:"#fff",cursor:"pointer",padding:"6px 10px",fontSize:18,lineHeight:1}}>☰</button>
            <div>
              <div style={{fontSize:12,opacity:0.7}}>관리자 모드 👑</div>
              <div style={{fontSize:20,fontWeight:800}}>최윤정 사장님</div>
            </div>
          </div>
          <button onClick={onLogout} style={{...btn("rgba(255,255,255,0.15)","#fff"),fontSize:12,padding:"6px 14px"}}>로그아웃</button>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginTop:14}}>
          {[["전체 직원",employees.length+"명","👥"],["오늘 휴가",onLeaveToday.length+"명","🏖️"],["대기 승인",pendingLeaves.length+"건","⏳"]].map(([l,v,ic]) => (
            <div key={l} style={{background:"rgba(255,255,255,0.12)",borderRadius:12,padding:"12px 10px",textAlign:"center"}}>
              <div style={{fontSize:18}}>{ic}</div>
              <div style={{fontSize:18,fontWeight:800}}>{v}</div>
              <div style={{fontSize:11,opacity:0.7}}>{l}</div>
            </div>
          ))}
        </div>
      </div>
      {/* 드로어 오버레이 */}
      {menuOpen && <div onClick={()=>setMenuOpen(false)} style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.35)",zIndex:100}} />}
      {/* 슬라이드 메뉴 */}
      <div style={{position:"fixed",top:0,left:menuOpen?0:-200,width:200,height:"100vh",background:C.card,
        boxShadow:"2px 0 16px #0002",zIndex:101,transition:"left 0.25s ease",display:"flex",flexDirection:"column"}}>
        <div style={{background:"#5c4a35",padding:"20px 16px",color:"#fff"}}>
          <div style={{fontSize:13,opacity:0.8}}>관리자 메뉴 👑</div>
          <div style={{fontSize:17,fontWeight:800,marginTop:2}}>최윤정 사장님</div>
        </div>
        <div style={{flex:1,paddingTop:8}}>
          {TABS.map(t => (
            <button key={t.k} onClick={()=>{setTab(t.k);setMenuOpen(false);}}
              style={{display:"block",width:"100%",border:"none",background:tab===t.k?"#f0ebff":"none",cursor:"pointer",
                padding:"14px 20px",fontSize:13,fontWeight:700,color:tab===t.k?C.primary:C.text,textAlign:"left",
                borderLeft:tab===t.k?`4px solid ${C.primary}`:"4px solid transparent"}}>
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div style={{flex:1,padding:16}}>
      {currentTab && <div style={{fontSize:13,color:C.sub,marginBottom:12,fontWeight:600}}>{currentTab.label}</div>}
      <div style={{maxWidth:600,margin:"0 auto"}}>
        {tab==="leave" && (
          <div>
            {cancelRequestLeaves.length>0 && (
              <div style={{marginBottom:20}}>
                <div style={{fontSize:14,fontWeight:700,marginBottom:10,color:"#e03131"}}>↩️ 취소 신청 대기 ({cancelRequestLeaves.length}건)</div>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {cancelRequestLeaves.map(l => (
                    <div key={l.id} style={{background:C.card,borderRadius:16,padding:18,boxShadow:"0 1px 8px #0001",borderLeft:"4px solid #e03131"}}>
                      <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>{l.empName} <span style={{fontSize:12,color:"#e03131",fontWeight:400}}>취소 요청</span></div>
                      <div style={{fontSize:14,color:C.sub,marginBottom:10}}>{l.leaveType==="반차"?`${fmt(l.startDate)} (${l.halfType||"오전"}반차)`:`${fmt(l.startDate)} ~ ${fmt(l.endDate)}`}</div>
                      <div style={{display:"flex",gap:8}}>
                        <button onClick={()=>confirmCancel(l.id)} style={{...btn(C.red),flex:1}}>취소 승인 ✅</button>
                        <button onClick={()=>rejectCancel(l.id)} style={{...btn(C.card,C.sub),flex:1,border:`1px solid ${C.border}`}}>반려 ❌</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {pendingLeaves.length>0 && (
              <div style={{marginBottom:20}}>
                <div style={{fontSize:14,fontWeight:700,marginBottom:10,color:C.accent}}>⏳ 승인 대기 ({pendingLeaves.length}건)</div>
                <div style={{display:"flex",flexDirection:"column",gap:10}}>
                  {pendingLeaves.map(l => (
                    <div key={l.id} style={{background:C.card,borderRadius:16,padding:18,boxShadow:"0 1px 8px #0001",borderLeft:`4px solid ${C.yellow}`}}>
                      <div style={{fontWeight:700,fontSize:15,marginBottom:4}}>{l.empName}</div>
                      <div style={{fontSize:14,color:C.sub,marginBottom:4}}>{fmt(l.startDate)} ~ {fmt(l.endDate)} ({diffDays(l.startDate,l.endDate)}일)</div>
                      {l.reason && <div style={{fontSize:13,color:C.sub,marginBottom:10}}>사유: {l.reason}</div>}
                      <div style={{display:"flex",gap:8}}>
                        <button onClick={()=>decide(l.id,"approved")} style={{...btn(C.green),flex:1}}>승인 ✅</button>
                        <button onClick={()=>decide(l.id,"rejected")} style={{...btn(C.red),flex:1}}>반려 ❌</button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div>
              <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>전체 휴가 내역</div>
              {leaves.length===0
                ? <div style={{textAlign:"center",color:C.sub,padding:"30px 0"}}>신청 내역이 없어요</div>
                : <div style={{display:"flex",flexDirection:"column",gap:8}}>
                    {[...leaves].sort((a,b)=>b.id-a.id).map(l => {
                      const color={approved:C.green,rejected:C.red,pending:C.yellow,cancel_requested:"#e03131"}[l.status]||C.sub;
                      const label={approved:"승인",rejected:"반려",pending:"대기",cancel_requested:"취소신청"}[l.status]||"?";
                      return (
                        <div key={l.id} style={{background:C.card,borderRadius:12,padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:"0 1px 6px #0001"}}>
                          <div>
                            <div style={{fontWeight:700,fontSize:14}}>{l.empName}</div>
                            <div style={{fontSize:12,color:C.sub}}>{l.leaveType==="반차"?`${fmt(l.startDate)} (${l.halfType||"오전"}반차)`:`${fmt(l.startDate)} ~ ${fmt(l.endDate)}`}</div>
                          </div>
                          <span style={{fontSize:12,fontWeight:700,color,background:color+"22",padding:"4px 12px",borderRadius:20}}>{label}</span>
                        </div>
                      );
                    })}
                  </div>}
            </div>
          </div>
        )}
        {tab==="status" && (
          <div>
            <div style={{fontSize:14,fontWeight:700,marginBottom:12}}>직원별 휴가 현황</div>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {employees.map(emp => {
                const used = calcUsedLeave(leaves, emp.id);
                const remain = emp.totalLeave - used;
                const pct = Math.round((used/emp.totalLeave)*100);
                const onLeave = approvedLeaves.some(l => l.empId===emp.id && l.startDate<=tStr && l.endDate>=tStr);
                return (
                  <div key={emp.id} style={{background:C.card,borderRadius:14,padding:"16px 18px",boxShadow:"0 1px 8px #0001"}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
                      <div>
                        <span style={{fontWeight:700,fontSize:15}}>{emp.name}</span>
                        {onLeave && <span style={{marginLeft:8,fontSize:11,background:C.greenLight,color:C.green,padding:"2px 8px",borderRadius:20,fontWeight:700}}>휴가중</span>}
                      </div>
                      <div style={{fontSize:12,color:C.sub}}>잔여 <strong style={{color:C.primary}}>{emp.unlimited?"∞":remain+"일"}</strong> / {emp.unlimited?"무제한":emp.totalLeave+"일"}</div>
                    </div>
                    <div style={{background:C.bg,borderRadius:20,height:8,overflow:"hidden"}}>
                      <div style={{width:emp.unlimited?"100%":pct+"%",height:"100%",background:emp.unlimited?C.primary:pct>70?C.red:pct>40?C.yellow:C.green,borderRadius:20,transition:"width 0.5s"}} />
                    </div>
                    <div style={{fontSize:11,color:C.sub,marginTop:4}}>사용 {used}일{emp.unlimited?"":` (${pct}%)`}</div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        {tab==="attend" && <AdminAttendTab employees={employees} attendance={attendance} tStr={tStr} />}
        {tab==="myleave" && <AdminMyLeaveTab leaves={leaves} setLeaves={setLeaves} showToast={showToast} />}
        {tab==="calendar" && (
          <div>
            <CalendarView leaves={leaves} companyEvents={companyEvents} personalEvents={personalEvents} employees={employees} />
            {personalEvents.length>0 && (
              <div style={{marginTop:20}}>
                <div style={{fontSize:14,fontWeight:700,marginBottom:10}}>📌 직원 개인일정</div>
                <div style={{display:"flex",flexDirection:"column",gap:8}}>
                  {[...personalEvents].sort((a,b)=>a.date.localeCompare(b.date)).map(pe=>(
                    <div key={pe.id} style={{background:C.card,borderRadius:12,padding:"12px 16px",display:"flex",justifyContent:"space-between",alignItems:"center",boxShadow:"0 1px 6px #0001"}}>
                      <div>
                        <span style={{fontWeight:700,fontSize:14}}>{pe.empName}</span>
                        <span style={{fontSize:13,color:C.sub,marginLeft:8}}>{pe.title}</span>
                      </div>
                      <div style={{fontSize:12,color:C.sub,whiteSpace:"nowrap"}}>{pe.date}{pe.endDate&&pe.endDate!==pe.date?" ~ "+pe.endDate:""}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        {tab==="events" && <CompanyEventManager companyEvents={companyEvents} setCompanyEvents={setCompanyEvents} showToast={showToast} />}
        {tab==="notice" && <AdminNoticeTab notices={notices} setNotices={setNotices} employees={employees} showToast={showToast} />}
        {tab==="supply" && <AdminSupplyTab supplies={supplies} setSupplies={setSupplies} showToast={showToast} />}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [user, setUser] = useState(() => loadState("currentUser", null));
  const [employees] = useState(INITIAL_EMPLOYEES);
  const [attendance, setAttendance] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [companyEvents, setCompanyEvents] = useState([]);
  const [personalEvents, setPersonalEvents] = useState([]);
  const [notices, setNotices] = useState([]);
  const [supplies, setSupplies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user) checkBirthdayAndNotify();
  }, [user]);

  useEffect(() => {
    async function fetchAll() {
      const [att, lev, evt, pevt, ntc, sup] = await Promise.all([
        dbLoad("attendance"), dbLoad("leaves"), dbLoad("company_events"), dbLoad("personal_events"),
        dbLoad("notices"), dbLoad("supply_requests"),
      ]);
      setAttendance(att); setLeaves(lev); setCompanyEvents(evt); setPersonalEvents(pevt);
      setNotices(ntc); setSupplies(sup);
      setLoading(false);
    }
    fetchAll();
    // 10초마다 자동 새로고침 (실시간 동기화)
    const timer = setInterval(async () => {
      const [att, lev, evt, pevt, ntc, sup] = await Promise.all([
        dbLoad("attendance"), dbLoad("leaves"), dbLoad("company_events"), dbLoad("personal_events"),
        dbLoad("notices"), dbLoad("supply_requests"),
      ]);
      setAttendance(att); setLeaves(lev); setCompanyEvents(evt); setPersonalEvents(pevt);
      setNotices(ntc); setSupplies(sup);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  const login = (u) => { setUser(u); saveState("currentUser", u); registerPush(u); checkBirthdayAndNotify(); };
  const logout = () => { setUser(null); saveState("currentUser", null); };

  if (loading) return (
    <div style={{minHeight:"100vh",background:"#f5f0e8",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:12}}>
      <div style={{fontSize:36}}>🏢</div>
      <div style={{fontSize:16,fontWeight:700,color:"#8b7355"}}>DYNA team</div>
      <div style={{fontSize:13,color:"#9e8e7e"}}>데이터 불러오는 중...</div>
    </div>
  );

  if (!user) return <LoginScreen employees={employees} onLogin={login} />;
  if (user.role==="admin") return <AdminScreen employees={employees} attendance={attendance} setAttendance={setAttendance} leaves={leaves} setLeaves={setLeaves} companyEvents={companyEvents} setCompanyEvents={setCompanyEvents} personalEvents={personalEvents} onLogout={logout} />;
  return <EmployeeScreen user={user} employees={employees} attendance={attendance} setAttendance={setAttendance} leaves={leaves} setLeaves={setLeaves} companyEvents={companyEvents} personalEvents={personalEvents} setPersonalEvents={setPersonalEvents} notices={notices} supplies={supplies.filter(s=>s.empId===user.id)} setSupplies={setSupplies} onLogout={logout} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
</script>
</body>
</html>
