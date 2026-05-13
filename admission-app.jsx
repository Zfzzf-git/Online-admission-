import { useState, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════
   GLOBAL STYLES
═══════════════════════════════════════════════════════════ */
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,300&family=Playfair+Display:wght@700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --navy:#0a0f2e; --royal:#1a237e; --blue:#283593;
      --sky:#42a5f5; --cyan:#00e5ff; --indigo:#5c6bc0;
      --gold:#ffd54f; --gold2:#ffab00; --amber:#ff8f00;
      --white:#f8faff; --glass:rgba(255,255,255,0.07);
      --border:rgba(255,255,255,0.13); --text:#e8eaf6;
      --muted:rgba(232,234,246,0.55); --success:#00e676;
      --error:#ff5252; --warn:#ffca28;
      --radius:18px; --radius-sm:10px;
      --shadow:0 8px 40px rgba(0,0,0,0.4);
      --glow:0 0 40px rgba(66,165,245,0.18);
    }
    body { font-family:'DM Sans',sans-serif; background:var(--navy); color:var(--text); min-height:100vh; overflow-x:hidden; }
    input,select,textarea { font-family:'DM Sans',sans-serif; }
    ::-webkit-scrollbar{width:5px} ::-webkit-scrollbar-track{background:var(--navy)} ::-webkit-scrollbar-thumb{background:var(--royal);border-radius:3px}
    select option{background:#1a237e;color:#e8eaf6}
    @keyframes fadeUp   { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
    @keyframes fadeIn   { from{opacity:0} to{opacity:1} }
    @keyframes slideIn  { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }
    @keyframes pulse    { 0%,100%{box-shadow:0 0 0 0 rgba(0,229,255,0.4)} 50%{box-shadow:0 0 0 16px rgba(0,229,255,0)} }
    @keyframes float    { 0%,100%{transform:translateY(0) rotate(0deg)} 33%{transform:translateY(-10px) rotate(1.2deg)} 66%{transform:translateY(-5px) rotate(-0.8deg)} }
    @keyframes spin     { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
    @keyframes checkmark{ 0%{stroke-dashoffset:100;opacity:0} 60%{opacity:1} 100%{stroke-dashoffset:0;opacity:1} }
    @keyframes confetti { 0%{transform:translateY(-10px) rotate(0deg);opacity:1} 100%{transform:translateY(130px) rotate(720deg);opacity:0} }
    @keyframes bgOrbs   { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(25px,-18px) scale(1.07)} 66%{transform:translate(-18px,12px) scale(0.94)} }
    @keyframes gradShift{ 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
    @keyframes popIn    { 0%{transform:scale(0.85);opacity:0} 70%{transform:scale(1.04)} 100%{transform:scale(1);opacity:1} }
    @keyframes draftSave{ 0%{opacity:0;transform:translateY(8px)} 20%{opacity:1;transform:translateY(0)} 80%{opacity:1} 100%{opacity:0;transform:translateY(-8px)} }
    .step-anim { animation: slideIn 0.35s ease forwards; }
  `}</style>
);

/* ═══════════════════════════════════════════════════════════
   BACKGROUND
═══════════════════════════════════════════════════════════ */
const BgOrbs = () => (
  <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:0,overflow:"hidden"}}>
    {[
      {w:560,h:560,top:"-14%",left:"-10%",bg:"radial-gradient(circle,rgba(26,35,126,0.6) 0%,transparent 70%)",d:"0s",dur:"9s"},
      {w:440,h:440,top:"58%",right:"-7%",bg:"radial-gradient(circle,rgba(0,229,255,0.11) 0%,transparent 70%)",d:"3s",dur:"11s"},
      {w:360,h:360,top:"28%",left:"40%",bg:"radial-gradient(circle,rgba(255,213,79,0.08) 0%,transparent 70%)",d:"1.5s",dur:"13s"},
      {w:260,h:260,top:"75%",left:"20%",bg:"radial-gradient(circle,rgba(92,107,192,0.15) 0%,transparent 70%)",d:"2s",dur:"10s"},
    ].map((o,i)=>(
      <div key={i} style={{position:"absolute",width:o.w,height:o.h,top:o.top,left:o.left,right:o.right,background:o.bg,borderRadius:"50%",animation:`bgOrbs ${o.dur} ${o.d} ease-in-out infinite`,filter:"blur(3px)"}}/>
    ))}
    <div style={{position:"fixed",inset:0,backgroundImage:"linear-gradient(rgba(255,255,255,0.022) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.022) 1px,transparent 1px)",backgroundSize:"64px 64px"}}/>
  </div>
);

/* ═══════════════════════════════════════════════════════════
   GLASS CARD
═══════════════════════════════════════════════════════════ */
const GC = ({children,style={}}) => (
  <div style={{background:"rgba(255,255,255,0.055)",backdropFilter:"blur(28px) saturate(1.5)",WebkitBackdropFilter:"blur(28px) saturate(1.5)",border:"1px solid rgba(255,255,255,0.12)",borderRadius:"var(--radius)",boxShadow:"var(--shadow),var(--glow),inset 0 1px 0 rgba(255,255,255,0.09)",...style}}>
    {children}
  </div>
);

/* ═══════════════════════════════════════════════════════════
   BUTTON
═══════════════════════════════════════════════════════════ */
const Btn = ({children,onClick,variant="primary",disabled,style={},small}) => {
  const [h,setH]=useState(false);
  const V={
    primary:{background:h?"linear-gradient(135deg,#00bcd4,#00e5ff)":"linear-gradient(135deg,#42a5f5,#00e5ff)",color:"#0a0f2e",boxShadow:h?"0 8px 24px rgba(0,229,255,0.45)":"0 4px 14px rgba(0,229,255,0.25)"},
    gold:{background:h?"linear-gradient(135deg,#ffca28,#ff6f00)":"linear-gradient(135deg,#ffd54f,#ffab00)",color:"#0a0f2e",boxShadow:h?"0 8px 24px rgba(255,171,0,0.45)":"0 4px 14px rgba(255,171,0,0.25)"},
    ghost:{background:h?"rgba(255,255,255,0.11)":"rgba(255,255,255,0.05)",color:"var(--text)",border:"1px solid rgba(255,255,255,0.15)"},
    google:{background:h?"#fff":"#f8f9fa",color:"#3c4043",boxShadow:h?"0 8px 24px rgba(0,0,0,0.25)":"0 4px 14px rgba(0,0,0,0.15)"},
  };
  return (
    <button onClick={onClick} disabled={disabled} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
      style={{...V[variant],border:V[variant].border||"none",borderRadius:small?9:12,padding:small?"7px 14px":"13px 26px",fontFamily:"'Sora',sans-serif",fontWeight:600,fontSize:small?12:14,cursor:disabled?"not-allowed":"pointer",opacity:disabled?0.5:1,transition:"all 0.22s",transform:h&&!disabled?"translateY(-2px)":"none",display:"inline-flex",alignItems:"center",gap:7,justifyContent:"center",...style}}>
      {children}
    </button>
  );
};

/* ═══════════════════════════════════════════════════════════
   ✅ DOB PICKER — Bug Fixed (Day/Month/Year dropdowns)
═══════════════════════════════════════════════════════════ */
const DOBPicker = ({value,onChange,error}) => {
  const parts = value ? value.split("-") : ["","",""];
  const [yr,mo,dy] = [parts[0]||"", parts[1]||"", parts[2]||""];

  const days   = Array.from({length:31},(_,i)=>String(i+1).padStart(2,"0"));
  const months = [
    {v:"01",l:"January"},{v:"02",l:"February"},{v:"03",l:"March"},
    {v:"04",l:"April"},{v:"05",l:"May"},{v:"06",l:"June"},
    {v:"07",l:"July"},{v:"08",l:"August"},{v:"09",l:"September"},
    {v:"10",l:"October"},{v:"11",l:"November"},{v:"12",l:"December"},
  ];
  const curY = new Date().getFullYear();
  const years = Array.from({length:22},(_,i)=>String(curY-4-i));

  const update = (newY,newM,newD) => {
    onChange(newY&&newM&&newD ? `${newY}-${newM}-${newD}` : "");
  };

  let age = null;
  if(yr&&mo&&dy){
    const d=new Date(`${yr}-${mo}-${dy}`);
    if(!isNaN(d)) age=Math.floor((Date.now()-d.getTime())/(1000*60*60*24*365.25));
  }

  const ss = (hasErr) => ({
    background:"rgba(255,255,255,0.06)",
    border:`1.5px solid ${hasErr?"rgba(255,82,82,0.6)":"rgba(255,255,255,0.13)"}`,
    borderRadius:10,color:"var(--white)",padding:"11px 10px 11px 12px",fontSize:13,
    fontFamily:"'DM Sans',sans-serif",outline:"none",cursor:"pointer",width:"100%",
    appearance:"none",WebkitAppearance:"none",
  });

  return (
    <div style={{marginBottom:20}}>
      <label style={{display:"block",fontSize:12,color:"var(--sky)",fontWeight:500,marginBottom:8,letterSpacing:0.3}}>
        📅 Date of Birth <span style={{color:"var(--gold)"}}>*</span>
      </label>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1.7fr 1.1fr",gap:8}}>
        {/* Day */}
        <div style={{position:"relative"}}>
          <select value={dy} onChange={e=>update(yr,mo,e.target.value)} style={ss(!!error)}>
            <option value="">Day</option>
            {days.map(d=><option key={d} value={d}>{d}</option>)}
          </select>
          <span style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",pointerEvents:"none",fontSize:9,color:"var(--muted)"}}>▼</span>
        </div>
        {/* Month */}
        <div style={{position:"relative"}}>
          <select value={mo} onChange={e=>update(yr,e.target.value,dy)} style={ss(!!error)}>
            <option value="">Month</option>
            {months.map(m=><option key={m.v} value={m.v}>{m.l}</option>)}
          </select>
          <span style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",pointerEvents:"none",fontSize:9,color:"var(--muted)"}}>▼</span>
        </div>
        {/* Year */}
        <div style={{position:"relative"}}>
          <select value={yr} onChange={e=>update(e.target.value,mo,dy)} style={ss(!!error)}>
            <option value="">Year</option>
            {years.map(y=><option key={y} value={y}>{y}</option>)}
          </select>
          <span style={{position:"absolute",right:8,top:"50%",transform:"translateY(-50%)",pointerEvents:"none",fontSize:9,color:"var(--muted)"}}>▼</span>
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",marginTop:5,paddingLeft:2}}>
        <span style={{fontSize:11,color:error?"var(--error)":"transparent"}}>{error||"."}</span>
        {age!==null&&age>=10&&age<=30&&(
          <span style={{fontSize:11,color:"var(--success)",fontWeight:600}}>🎂 Age: {age} years</span>
        )}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   FLOAT INPUT
═══════════════════════════════════════════════════════════ */
const FI = ({label,type="text",value,onChange,required,icon,options,accept,note,readOnly,maxLen,placeholder}) => {
  const [focused,setF]=useState(false);
  const isActive = focused||(value&&value.toString().length>0);
  const hasErr = note&&note.startsWith("⚠");
  const base={width:"100%",background:"rgba(255,255,255,0.05)",border:`1.5px solid ${focused?"rgba(0,229,255,0.65)":hasErr?"rgba(255,82,82,0.5)":"rgba(255,255,255,0.12)"}`,borderRadius:12,color:"var(--white)",outline:"none",fontFamily:"'DM Sans',sans-serif",fontSize:14,transition:"all 0.2s",boxShadow:focused?"0 0 0 3px rgba(0,229,255,0.11)":"none"};
  return (
    <div style={{position:"relative",marginBottom:20}}>
      <label style={{position:"absolute",left:14,top:isActive?-10:16,fontSize:isActive?11:14,color:isActive?(focused?"var(--cyan)":"var(--sky)"):"var(--muted)",background:isActive?"linear-gradient(180deg,rgba(10,15,46,0.97),rgba(26,35,126,0.5))":"transparent",padding:isActive?"0 6px":"0",borderRadius:4,pointerEvents:"none",transition:"all 0.2s",fontWeight:isActive?500:400,zIndex:2}}>
        {icon&&<span style={{marginRight:4}}>{icon}</span>}{label}{required&&<span style={{color:"var(--gold)",marginLeft:2}}>*</span>}
      </label>
      {type==="select"?(
        <div style={{position:"relative"}}>
          <select value={value} onChange={onChange} onFocus={()=>setF(true)} onBlur={()=>setF(false)} style={{...base,padding:"17px 36px 10px 14px",appearance:"none",cursor:"pointer"}}>
            <option value="">Select...</option>
            {options?.map(o=><option key={o.value||o} value={o.value||o}>{o.label||o}</option>)}
          </select>
          <span style={{position:"absolute",right:12,top:"50%",transform:"translateY(-50%)",pointerEvents:"none",fontSize:9,color:"var(--muted)"}}>▼</span>
        </div>
      ):type==="textarea"?(
        <textarea value={value} onChange={onChange} onFocus={()=>setF(true)} onBlur={()=>setF(false)} rows={3} maxLength={maxLen} style={{...base,padding:"18px 14px 10px",resize:"vertical",minHeight:80}} placeholder={focused?placeholder:""}/>
      ):type==="file"?(
        <div style={{...base,padding:"13px 14px",cursor:"pointer",display:"flex",alignItems:"center",gap:8}}>
          <input type="file" accept={accept} onChange={onChange} style={{display:"none"}} id={"fi_"+label.replace(/\s/g,"")}/>
          <label htmlFor={"fi_"+label.replace(/\s/g,"")} style={{cursor:"pointer",color:"var(--sky)",fontSize:13,flex:1}}>
            {value?(typeof value==="string"?value:value.name):"Choose file…"}
          </label>
          {value&&<span style={{fontSize:11,color:"var(--success)"}}>✓</span>}
          <span style={{fontSize:16}}>📎</span>
        </div>
      ):(
        <input type={type} value={value} onChange={onChange} onFocus={()=>setF(true)} onBlur={()=>setF(false)} readOnly={readOnly} maxLength={maxLen} placeholder={focused?placeholder:""} style={{...base,padding:"18px 14px 10px"}}/>
      )}
      <div style={{display:"flex",justifyContent:"space-between",marginTop:3,paddingLeft:4}}>
        <span style={{fontSize:11,color:hasErr?"var(--error)":"var(--muted)"}}>{note||""}</span>
        {maxLen&&type!=="file"&&<span style={{fontSize:10,color:"var(--muted)"}}>{(value||"").length}/{maxLen}</span>}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   🆕 PROFILE STRENGTH METER
═══════════════════════════════════════════════════════════ */
const StrengthMeter = ({formData}) => {
  const fields=[formData.fullName,formData.dob,formData.gender,formData.mobile,formData.email,formData.address,formData.standard,formData.stream,formData.subjects?.length>0?1:null,formData.prevSchool,formData.tenthPercent,formData.photo||formData.marksheet];
  const filled=fields.filter(Boolean).length;
  const pct=Math.round((filled/fields.length)*100);
  const color=pct<40?"var(--error)":pct<70?"var(--warn)":"var(--success)";
  const label=pct<40?"Incomplete":pct<70?"In Progress":pct<100?"Almost Done!":"Complete 🎉";
  return (
    <div style={{marginBottom:20}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
        <span style={{fontSize:12,color:"var(--muted)"}}>📊 Profile Completion</span>
        <span style={{fontSize:12,fontWeight:700,color}}>{pct}% — {label}</span>
      </div>
      <div style={{height:7,background:"rgba(255,255,255,0.08)",borderRadius:4,overflow:"hidden"}}>
        <div style={{height:"100%",width:`${pct}%`,background:color,borderRadius:4,transition:"width 0.7s ease",boxShadow:`0 0 8px ${color}`}}/>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   🆕 TOAST NOTIFICATION
═══════════════════════════════════════════════════════════ */
const Toast = ({msg,type,onDone}) => {
  useEffect(()=>{const t=setTimeout(onDone,2800);return()=>clearTimeout(t);},[]);
  const c={success:"rgba(0,230,118,0.15)",error:"rgba(255,82,82,0.15)",info:"rgba(66,165,245,0.15)"};
  const bc={success:"rgba(0,230,118,0.4)",error:"rgba(255,82,82,0.4)",info:"rgba(66,165,245,0.4)"};
  const ic={success:"✅",error:"❌",info:"ℹ️"};
  return (
    <div style={{position:"fixed",top:76,right:20,zIndex:999,animation:"popIn 0.3s ease",background:c[type]||c.info,border:`1px solid ${bc[type]||bc.info}`,borderRadius:12,padding:"12px 18px",backdropFilter:"blur(16px)",fontSize:13,display:"flex",alignItems:"center",gap:10,maxWidth:300,boxShadow:"0 8px 32px rgba(0,0,0,0.3)"}}>
      <span style={{fontSize:18}}>{ic[type]||"ℹ️"}</span>
      <span>{msg}</span>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   🆕 PRINT PREVIEW MODAL
═══════════════════════════════════════════════════════════ */
const PrintPreview = ({formData,appNo,onClose}) => (
  <div style={{position:"fixed",inset:0,zIndex:500,background:"rgba(0,0,0,0.75)",backdropFilter:"blur(8px)",display:"flex",alignItems:"center",justifyContent:"center",padding:20}} onClick={onClose}>
    <GC style={{maxWidth:520,width:"100%",padding:32,animation:"popIn 0.3s ease",maxHeight:"85vh",overflowY:"auto"}} onClick={e=>e.stopPropagation()}>
      <div style={{textAlign:"center",marginBottom:22}}>
        <span style={{fontSize:30}}>🎓</span>
        <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:18,fontWeight:900,color:"var(--gold)",marginTop:6}}>Fajandar High School & Junior College</h2>
        <p style={{color:"var(--muted)",fontSize:10,letterSpacing:1.3,textTransform:"uppercase",marginTop:2}}>Arts · Commerce · Science · Vahoor</p>
        <div style={{height:2,background:"linear-gradient(90deg,transparent,var(--gold),transparent)",margin:"12px 0"}}/>
        <p style={{fontSize:13,color:"var(--cyan)",fontWeight:600}}>Admission Receipt — {appNo}</p>
      </div>
      <div style={{display:"grid",gap:9}}>
        {[["Full Name",formData.fullName],["Date of Birth",formData.dob],["Gender",formData.gender],["Mobile",formData.mobile],["Email",formData.email],["Address",formData.address],["Standard",formData.standard?"Std. "+formData.standard:"—"],["Stream",formData.stream||"—"],["Subjects",(formData.subjects||[]).join(", ")||"—"],["Previous School",formData.prevSchool],["Board",formData.prevBoard],["10th %",formData.tenthPercent],["Year of Passing",formData.tenthYear]].map(([k,v])=>(
          <div key={k} style={{display:"flex",justifyContent:"space-between",borderBottom:"1px solid rgba(255,255,255,0.06)",paddingBottom:7}}>
            <span style={{color:"var(--muted)",fontSize:12,flex:"0 0 42%"}}>{k}</span>
            <span style={{fontSize:12,fontWeight:600,textAlign:"right",flex:1}}>{v||"—"}</span>
          </div>
        ))}
      </div>
      <div style={{display:"flex",gap:10,marginTop:22}}>
        <Btn variant="ghost" onClick={onClose} style={{flex:1}}>✕ Close</Btn>
        <Btn variant="gold" onClick={()=>window.print()} style={{flex:1}}>🖨️ Print</Btn>
      </div>
    </GC>
  </div>
);

/* ═══════════════════════════════════════════════════════════
   🆕 SUBJECT SELECTOR
═══════════════════════════════════════════════════════════ */
const SubjectSelector = ({stream,value,onChange,error}) => {
  const opts={
    Arts:["History","Geography","Political Science","Economics","Sociology","Psychology","Hindi","Marathi","English","Drawing","Civics"],
    Commerce:["Accountancy","Business Studies","Economics","Mathematics","Statistics","English","Hindi","Marathi","Computer Science","Secretarial Practice","OCM"],
    Science:["Physics","Chemistry","Biology","Mathematics","Computer Science","English","Electronics","Information Technology","Environmental Science","Statistics","Biotechnology"],
  };
  const available=opts[stream]||[];
  const curr=value||[];
  const toggle=(s)=>{
    if(curr.includes(s)) onChange(curr.filter(x=>x!==s));
    else if(curr.length<6) onChange([...curr,s]);
  };
  return (
    <div style={{marginBottom:20}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
        <label style={{fontSize:12,color:"var(--sky)",fontWeight:500}}>📖 Select Subjects <span style={{color:"var(--gold)"}}>*</span></label>
        <span style={{fontSize:11,color:curr.length>=3?"var(--success)":"var(--muted)"}}>{curr.length}/6 selected {curr.length>=3?"✓":""}</span>
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:7}}>
        {available.map(s=>{
          const sel=curr.includes(s);
          const full=!sel&&curr.length>=6;
          return (
            <div key={s} onClick={()=>!full&&toggle(s)} style={{padding:"7px 13px",borderRadius:20,fontSize:12,cursor:full?"not-allowed":"pointer",fontWeight:sel?600:400,background:sel?"linear-gradient(135deg,rgba(66,165,245,0.28),rgba(0,229,255,0.22))":"rgba(255,255,255,0.05)",border:sel?"1.5px solid var(--cyan)":"1.5px solid rgba(255,255,255,0.1)",color:sel?"var(--cyan)":full?"rgba(255,255,255,0.25)":"var(--muted)",transition:"all 0.18s",transform:sel?"scale(1.04)":"scale(1)"}}>
              {sel&&"✓ "}{s}
            </div>
          );
        })}
      </div>
      <p style={{fontSize:11,color:error?"var(--error)":"var(--muted)",marginTop:6}}>{error||"Select 3–6 subjects for your chosen stream"}</p>
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   🆕 FEE PREVIEW
═══════════════════════════════════════════════════════════ */
const FeePreview = ({standard,stream}) => {
  if(!standard||!stream) return null;
  const base={Arts:3200,Commerce:3500,Science:4200};
  const fee=base[stream]||3000;
  const items=[
    {l:"Tuition Fee",a:fee},
    {l:"Examination Fee",a:800},
    {l:"Library Fee",a:300},
    {l:"Sports & Activity",a:250},
    {l:"Computer Lab",a:stream==="Science"?600:200},
  ];
  const total=items.reduce((s,i)=>s+i.a,0);
  return (
    <GC style={{padding:16,marginBottom:20,background:"rgba(255,213,79,0.06)",border:"1px solid rgba(255,213,79,0.18)"}}>
      <p style={{fontSize:12,color:"var(--gold)",fontWeight:700,marginBottom:12}}>💰 Estimated Fee — Std. {standard} {stream}</p>
      {items.map(i=>(
        <div key={i.l} style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
          <span style={{fontSize:12,color:"var(--muted)"}}>{i.l}</span>
          <span style={{fontSize:12}}>₹ {i.a.toLocaleString()}</span>
        </div>
      ))}
      <div style={{height:1,background:"rgba(255,213,79,0.25)",margin:"10px 0"}}/>
      <div style={{display:"flex",justifyContent:"space-between"}}>
        <span style={{fontSize:13,fontWeight:700,color:"var(--gold)"}}>Total (Annual)</span>
        <span style={{fontSize:13,fontWeight:700,color:"var(--gold)"}}>₹ {total.toLocaleString()}</span>
      </div>
      <p style={{fontSize:10,color:"var(--muted)",marginTop:5}}>* Fees may vary. Subject to change by management.</p>
    </GC>
  );
};

/* ═══════════════════════════════════════════════════════════
   STEP INDICATOR
═══════════════════════════════════════════════════════════ */
const StepBar = ({current,total,labels}) => (
  <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:0,marginBottom:32}}>
    {Array.from({length:total}).map((_,i)=>(
      <div key={i} style={{display:"flex",alignItems:"center"}}>
        <div style={{position:"relative"}}>
          <div style={{width:38,height:38,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Sora',sans-serif",fontWeight:700,fontSize:13,background:i<current?"linear-gradient(135deg,#42a5f5,#00e5ff)":i===current?"linear-gradient(135deg,#ffd54f,#ffab00)":"rgba(255,255,255,0.07)",border:i===current?"2px solid #ffd54f":"2px solid transparent",color:i<=current?"#0a0f2e":"rgba(255,255,255,0.35)",boxShadow:i===current?"0 0 18px rgba(255,213,79,0.55)":i<current?"0 0 12px rgba(66,165,245,0.35)":"none",transition:"all 0.3s",flexShrink:0}}>
            {i<current?"✓":i+1}
          </div>
          <div style={{position:"absolute",bottom:-18,left:"50%",transform:"translateX(-50%)",whiteSpace:"nowrap",fontSize:9,color:i===current?"var(--gold)":i<current?"var(--sky)":"var(--muted)",fontWeight:i===current?600:400}}>
            {labels[i]}
          </div>
        </div>
        {i<total-1&&<div style={{width:44,height:2,background:i<current?"linear-gradient(90deg,#42a5f5,#00e5ff)":"rgba(255,255,255,0.09)",transition:"background 0.4s",margin:"0 2px"}}/>}
      </div>
    ))}
  </div>
);

/* ═══════════════════════════════════════════════════════════
   CONFETTI
═══════════════════════════════════════════════════════════ */
const Confetti = () => {
  const colors=["#ffd54f","#00e5ff","#42a5f5","#ff5252","#00e676","#ce93d8","#ffab40"];
  return (
    <div style={{position:"fixed",inset:0,pointerEvents:"none",zIndex:999}}>
      {Array.from({length:60}).map((_,i)=>(
        <div key={i} style={{position:"absolute",left:`${Math.random()*100}%`,top:"-12px",width:`${5+Math.random()*9}px`,height:`${5+Math.random()*9}px`,background:colors[Math.floor(Math.random()*colors.length)],borderRadius:Math.random()>.5?"50%":"2px",animation:`confetti ${1.4+Math.random()*2.8}s ${Math.random()*1.8}s ease-in forwards`}}/>
      ))}
    </div>
  );
};

/* ═══════════════════════════════════════════════════════════
   SUCCESS SCREEN
═══════════════════════════════════════════════════════════ */
const SuccessScreen = ({formData,appNo,onReset}) => {
  const [showPrint,setShowPrint]=useState(false);
  const [confetti,setConfetti]=useState(true);
  useEffect(()=>{setTimeout(()=>setConfetti(false),4200);},[]);
  return (
    <>
      {confetti&&<Confetti/>}
      {showPrint&&<PrintPreview formData={formData} appNo={appNo} onClose={()=>setShowPrint(false)}/>}
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:24,animation:"fadeIn 0.5s ease"}}>
        <GC style={{maxWidth:540,width:"100%",padding:"44px 34px",textAlign:"center"}}>
          <div style={{width:88,height:88,borderRadius:"50%",margin:"0 auto 22px",background:"linear-gradient(135deg,rgba(0,230,118,0.18),rgba(0,229,255,0.15))",border:"3px solid var(--success)",display:"flex",alignItems:"center",justifyContent:"center",boxShadow:"0 0 40px rgba(0,230,118,0.3)",animation:"pulse 2s infinite"}}>
            <svg width="40" height="40" viewBox="0 0 50 50">
              <polyline points="10,27 21,37 41,15" fill="none" stroke="#00e676" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="100" strokeDashoffset="100" style={{animation:"checkmark 0.8s 0.3s forwards"}}/>
            </svg>
          </div>
          <h2 style={{fontFamily:"'Playfair Display',serif",fontSize:30,fontWeight:900,background:"linear-gradient(135deg,#00e676,#00e5ff)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:6}}>Application Submitted!</h2>
          <p style={{color:"var(--muted)",fontSize:14,marginBottom:26}}>Your admission application has been received successfully.</p>

          <GC style={{padding:20,marginBottom:14,textAlign:"left",background:"rgba(0,229,255,0.05)",border:"1px solid rgba(0,229,255,0.15)"}}>
            <p style={{fontSize:11,color:"var(--cyan)",fontWeight:700,letterSpacing:0.8,marginBottom:12,textTransform:"uppercase"}}>Application Details</p>
            <div style={{display:"grid",gap:8}}>
              {[["📋 App. No",appNo],["👤 Name",formData.fullName],["📅 DOB",formData.dob],["📚 Stream",formData.stream],["🎓 Std.","Std. "+formData.standard],["📱 Mobile",formData.mobile],["📖 Subjects",(formData.subjects||[]).slice(0,3).join(", ")+(formData.subjects?.length>3?"…":"")]].map(([k,v])=>(
                <div key={k} style={{display:"flex",justifyContent:"space-between"}}>
                  <span style={{color:"var(--muted)",fontSize:12}}>{k}</span>
                  <span style={{fontWeight:600,fontSize:12,color:"var(--cyan)"}}>{v||"—"}</span>
                </div>
              ))}
            </div>
          </GC>

          <GC style={{padding:14,marginBottom:22,background:"rgba(0,230,118,0.07)",border:"1px solid rgba(0,230,118,0.2)"}}>
            <p style={{fontSize:13,color:"var(--success)",display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
              <span>📲</span> SMS confirmation sent to <strong>{formData.mobile}</strong> via MSG91
            </p>
          </GC>

          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
            <Btn variant="ghost" onClick={()=>setShowPrint(true)} style={{width:"100%"}}>🖨️ Print Receipt</Btn>
            <Btn variant="primary" onClick={onReset} style={{width:"100%"}}>+ New Application</Btn>
          </div>
          <p style={{fontSize:10,color:"rgba(255,255,255,0.2)",marginTop:20}}>
            © {new Date().getFullYear()} Mukadam Zakariya Zubair Ahmed. All rights reserved.
          </p>
        </GC>
      </div>
    </>
  );
};

/* ═══════════════════════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════════════════════ */
const EMPTY={fullName:"",dob:"",gender:"",religion:"",category:"",mobile:"",email:"",address:"",parentName:"",parentMobile:"",standard:"",stream:"",subjects:[],prevSchool:"",prevBoard:"",tenthPercent:"",tenthYear:"",notes:"",photo:null,marksheet:null,idProof:null};

export default function App() {
  const [page,setPage]=useState("login");
  const [step,setStep]=useState(0);
  const [loginData,setLoginData]=useState({email:"",password:""});
  const [loginLoading,setLoginLoading]=useState(false);
  const [loginError,setLoginError]=useState("");
  const [submitLoading,setSubmitLoading]=useState(false);
  const [errors,setErrors]=useState({});
  const [toast,setToast]=useState(null);
  const [draftMsg,setDraftMsg]=useState(false);
  const [appNo]=useState("FHSJC-"+Date.now().toString().slice(-6));
  const [formData,setFormData]=useState(EMPTY);

  const STEPS=["Personal","Academic","School","Documents"];

  useEffect(()=>{
    if(page!=="form") return;
    const t=setInterval(()=>{
      if(formData.fullName){setDraftMsg(true);setTimeout(()=>setDraftMsg(false),2500);}
    },30000);
    return ()=>clearInterval(t);
  },[page,formData.fullName]);

  const showToast=(msg,type="info")=>setToast({msg,type});

  const handleGoogleLogin=()=>{
    setLoginLoading(true);setLoginError("");
    setTimeout(()=>{setLoginLoading(false);setFormData(f=>({...f,email:"student@gmail.com"}));setPage("form");showToast("Signed in with Google ✓","success");},1600);
  };
  const handleEmailLogin=()=>{
    if(!loginData.email||!loginData.password){setLoginError("Please enter email and password.");return;}
    if(!loginData.email.includes("@")){setLoginError("Enter a valid email address.");return;}
    setLoginLoading(true);setLoginError("");
    setTimeout(()=>{setLoginLoading(false);setFormData(f=>({...f,email:loginData.email}));setPage("form");showToast("Login successful!","success");},1800);
  };

  const setField=(k)=>(e)=>{
    const v=e.target.type==="file"?e.target.files[0]:e.target.value;
    setFormData(f=>({...f,[k]:v}));
    if(errors[k])setErrors(er=>{const n={...er};delete n[k];return n;});
  };

  const validate=()=>{
    const e={};
    if(step===0){
      if(!formData.fullName)e.fullName="⚠ Full name is required";
      if(!formData.dob)e.dob="⚠ Date of birth is required";
      if(!formData.gender)e.gender="⚠ Please select gender";
      if(!formData.mobile||!/^\d{10}$/.test(formData.mobile))e.mobile="⚠ Valid 10-digit mobile required";
      if(!formData.email)e.email="⚠ Email is required";
      if(!formData.address)e.address="⚠ Address is required";
    }
    if(step===1){
      if(!formData.standard)e.standard="⚠ Please select standard";
      if(!formData.stream)e.stream="⚠ Please select stream";
      if(!formData.subjects||formData.subjects.length<3)e.subjects="⚠ Select at least 3 subjects";
    }
    if(step===2){
      if(!formData.prevSchool)e.prevSchool="⚠ School name required";
      if(!formData.tenthPercent)e.tenthPercent="⚠ Please enter percentage";
    }
    setErrors(e);
    if(Object.keys(e).length>0)showToast("Please fill all required fields","error");
    return Object.keys(e).length===0;
  };

  const nextStep=()=>{if(validate())setStep(s=>s+1);};
  const prevStep=()=>setStep(s=>s-1);
  const handleSubmit=()=>{
    if(!validate())return;
    setSubmitLoading(true);
    setTimeout(()=>{setSubmitLoading(false);setPage("success");},2600);
  };
  const saveDraft=()=>{setDraftMsg(true);showToast("Draft saved!","success");setTimeout(()=>setDraftMsg(false),2200);};
  const resetAll=()=>{setPage("login");setStep(0);setFormData(EMPTY);setLoginData({email:"",password:""});};

  const streamColors={Arts:"linear-gradient(135deg,#ce93d8,#7b1fa2)",Commerce:"linear-gradient(135deg,#80deea,#00695c)",Science:"linear-gradient(135deg,#90caf9,#1565c0)"};
  const streamIcons={Arts:"🎨",Commerce:"💼",Science:"🔬"};

  /* ── LOGIN ── */
  if(page==="login") return (
    <>
      <GlobalStyle/><BgOrbs/>
      {toast&&<Toast msg={toast.msg} type={toast.type} onDone={()=>setToast(null)}/>}
      <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:24,position:"relative",zIndex:1}}>
        <div style={{width:"100%",maxWidth:460,animation:"fadeUp 0.6s ease"}}>
          <div style={{textAlign:"center",marginBottom:28}}>
            <div style={{width:76,height:76,borderRadius:"50%",margin:"0 auto 16px",background:"linear-gradient(135deg,#1a237e,#283593)",border:"3px solid rgba(66,165,245,0.45)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,boxShadow:"0 0 35px rgba(66,165,245,0.32)",animation:"float 5s ease-in-out infinite"}}>🎓</div>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:22,fontWeight:900,background:"linear-gradient(135deg,#ffd54f,#ff8f00)",backgroundSize:"200% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1.3,marginBottom:5}}>
              Fajandar High School &<br/>Junior College
            </h1>
            <p style={{fontSize:11,color:"var(--muted)",letterSpacing:1.6,textTransform:"uppercase",fontWeight:500}}>Arts · Commerce · Science · Vahoor</p>
          </div>

          <GC style={{padding:"32px 28px"}}>
            <h2 style={{fontFamily:"'Sora',sans-serif",fontSize:20,fontWeight:700,marginBottom:5,textAlign:"center"}}>Online Admission Portal</h2>
            <p style={{color:"var(--muted)",fontSize:12,textAlign:"center",marginBottom:24}}>
              AY {new Date().getFullYear()}–{(new Date().getFullYear()+1).toString().slice(-2)} | Std. 11th & 12th
            </p>

            {loginError&&(
              <div style={{background:"rgba(255,82,82,0.11)",border:"1px solid rgba(255,82,82,0.3)",borderRadius:10,padding:"10px 14px",marginBottom:16,fontSize:13,color:"#ff8a80",display:"flex",alignItems:"center",gap:8}}>⚠️ {loginError}</div>
            )}

            <Btn variant="google" onClick={handleGoogleLogin} disabled={loginLoading} style={{width:"100%",marginBottom:18,border:"1px solid #dadce0"}}>
              <svg width="18" height="18" viewBox="0 0 48 48"><path fill="#4285F4" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.1 29.3 35 24 35c-6.1 0-11-4.9-11-11s4.9-11 11-11c2.8 0 5.3 1 7.2 2.7l5.7-5.7C33.4 7.2 28.9 5 24 5 12.9 5 4 13.9 4 25s8.9 20 20 20 20-8.9 20-20c0-1.5-.2-3-.4-4.5z"/><path fill="#34A853" d="M6.3 15.2l6.6 4.8C14.6 16.8 19 14 24 14c2.8 0 5.3 1 7.2 2.7l5.7-5.7C33.4 7.2 28.9 5 24 5c-7.4 0-13.8 4.2-17.7 10.2z"/><path fill="#FBBC05" d="M24 45c4.9 0 9.3-1.9 12.6-5l-6.2-5.2c-1.7 1.2-3.9 2-6.4 2-5.3 0-9.7-2.9-11.3-7l-6.6 5.1C9.9 40.7 16.4 45 24 45z"/><path fill="#EA4335" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.2-4.3 5.5l6.2 5.2C40.8 36.1 44 31 44 25c0-1.5-.2-3-.4-4.5z"/></svg>
              {loginLoading?"Signing in…":"Continue with Google"}
            </Btn>

            <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:18}}>
              <div style={{flex:1,height:1,background:"rgba(255,255,255,0.1)"}}/>
              <span style={{fontSize:11,color:"var(--muted)",whiteSpace:"nowrap"}}>or use email</span>
              <div style={{flex:1,height:1,background:"rgba(255,255,255,0.1)"}}/>
            </div>

            <FI label="Email Address" type="email" icon="📧" value={loginData.email} onChange={e=>setLoginData(d=>({...d,email:e.target.value}))} required/>
            <FI label="Password" type="password" icon="🔒" value={loginData.password} onChange={e=>setLoginData(d=>({...d,password:e.target.value}))} required/>

            <Btn variant="gold" onClick={handleEmailLogin} disabled={loginLoading} style={{width:"100%",marginTop:2}}>
              {loginLoading?(
                <span style={{display:"flex",alignItems:"center",gap:8}}>
                  <span style={{width:15,height:15,border:"2px solid #0a0f2e",borderTopColor:"transparent",borderRadius:"50%",animation:"spin 0.7s linear infinite",display:"inline-block"}}/>
                  Signing In…
                </span>
              ):"Sign In & Continue →"}
            </Btn>
            <p style={{textAlign:"center",fontSize:11,color:"var(--muted)",marginTop:12}}>New student? Sign in to start your application.</p>
          </GC>
          <p style={{textAlign:"center",fontSize:10,color:"rgba(255,255,255,0.2)",marginTop:16}}>
            © {new Date().getFullYear()} Mukadam Zakariya Zubair Ahmed. All rights reserved.
          </p>
        </div>
      </div>
    </>
  );

  /* ── SUCCESS ── */
  if(page==="success") return (
    <>
      <GlobalStyle/><BgOrbs/>
      <div style={{position:"relative",zIndex:1}}>
        <SuccessScreen formData={formData} appNo={appNo} onReset={resetAll}/>
      </div>
    </>
  );

  /* ── FORM ── */
  return (
    <>
      <GlobalStyle/><BgOrbs/>
      {toast&&<Toast msg={toast.msg} type={toast.type} onDone={()=>setToast(null)}/>}
      {draftMsg&&(
        <div style={{position:"fixed",bottom:56,right:18,zIndex:400,animation:"draftSave 2.5s ease forwards",background:"rgba(0,230,118,0.13)",border:"1px solid rgba(0,230,118,0.35)",borderRadius:10,padding:"9px 14px",fontSize:12,color:"var(--success)",display:"flex",alignItems:"center",gap:7,backdropFilter:"blur(12px)"}}>
          💾 Draft auto-saved
        </div>
      )}

      <div style={{minHeight:"100vh",position:"relative",zIndex:1}}>
        {/* HEADER */}
        <div style={{background:"rgba(10,15,46,0.9)",backdropFilter:"blur(22px)",borderBottom:"1px solid var(--border)",padding:"11px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",position:"sticky",top:0,zIndex:100}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <span style={{fontSize:20}}>🎓</span>
            <div>
              <div style={{fontFamily:"'Sora',sans-serif",fontWeight:700,fontSize:12,color:"var(--gold)",lineHeight:1.2}}>Fajandar High School & Junior College</div>
              <div style={{fontSize:10,color:"var(--muted)"}}>Online Admission · Vahoor · AY {new Date().getFullYear()}-{(new Date().getFullYear()+1).toString().slice(-2)}</div>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:8}}>
            <Btn variant="ghost" small onClick={saveDraft}>💾 Save Draft</Btn>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <span style={{width:7,height:7,borderRadius:"50%",background:"var(--success)",display:"inline-block",boxShadow:"0 0 7px var(--success)"}}/>
              <span style={{fontSize:11,color:"var(--muted)"}}>Online</span>
            </div>
          </div>
        </div>

        <div style={{maxWidth:660,margin:"0 auto",padding:"30px 18px 80px"}}>
          {/* Title */}
          <div style={{textAlign:"center",marginBottom:28,animation:"fadeUp 0.5s ease"}}>
            <h1 style={{fontFamily:"'Playfair Display',serif",fontSize:25,fontWeight:900,background:"linear-gradient(135deg,#ffd54f,#ffab00,#ff6f00)",backgroundSize:"200% auto",animation:"gradShift 3s linear infinite",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",marginBottom:6}}>
              Admission Application {new Date().getFullYear()}–{(new Date().getFullYear()+1).toString().slice(-2)}
            </h1>
            <p style={{color:"var(--muted)",fontSize:13}}>Std. 11th & 12th · Arts · Commerce · Science</p>
          </div>

          <StrengthMeter formData={formData}/>

          <div style={{marginBottom:42}}>
            <StepBar current={step} total={4} labels={STEPS}/>
          </div>

          <div style={{textAlign:"center",marginBottom:18}}>
            <span style={{fontFamily:"'Sora',sans-serif",fontWeight:600,fontSize:13,color:"var(--gold)",background:"rgba(255,213,79,0.09)",border:"1px solid rgba(255,213,79,0.2)",borderRadius:20,padding:"5px 16px"}}>
              Step {step+1} of 4 — {STEPS[step]}
            </span>
          </div>

          <GC style={{padding:"28px 24px"}} className="step-anim">

            {/* ─── STEP 0: Personal ─── */}
            {step===0&&(
              <div>
                <FI label="Full Name (as per school record)" icon="👤" value={formData.fullName} onChange={setField("fullName")} required maxLen={80} note={errors.fullName}/>

                {/* ✅ FIXED DOB */}
                <DOBPicker value={formData.dob} onChange={v=>{setFormData(f=>({...f,dob:v}));if(errors.dob)setErrors(e=>{const n={...e};delete n.dob;return n;});}} error={errors.dob}/>

                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
                  <FI label="Gender" type="select" icon="⚧" value={formData.gender} onChange={setField("gender")} required options={["Male","Female","Transgender","Prefer not to say"]} note={errors.gender}/>
                  <FI label="Religion" type="select" icon="🕌" value={formData.religion} onChange={setField("religion")} options={["Hindu","Muslim","Christian","Buddhist","Jain","Sikh","Other"]}/>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
                  <FI label="Category" type="select" icon="📄" value={formData.category} onChange={setField("category")} options={["General","OBC","SC","ST","NT-A","NT-B","NT-C","EWS","Other"]}/>
                  <FI label="Mobile Number" type="tel" icon="📱" value={formData.mobile} onChange={setField("mobile")} required maxLen={10} note={errors.mobile||"SMS confirmation sent here"}/>
                </div>
                <FI label="Email Address" type="email" icon="📧" value={formData.email} onChange={setField("email")} required note={errors.email} readOnly={!!loginData.email}/>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
                  <FI label="Parent/Guardian Name" icon="👨‍👩‍👦" value={formData.parentName} onChange={setField("parentName")} note="Father / Mother / Guardian"/>
                  <FI label="Parent Mobile" type="tel" icon="📞" value={formData.parentMobile} onChange={setField("parentMobile")} maxLen={10}/>
                </div>
                <FI label="Residential Address" type="textarea" icon="🏠" value={formData.address} onChange={setField("address")} required maxLen={200} note={errors.address} placeholder="House no., Street, City, District, State, PIN"/>
              </div>
            )}

            {/* ─── STEP 1: Academic ─── */}
            {step===1&&(
              <div>
                <p style={{color:"var(--muted)",fontSize:13,marginBottom:16}}>Select the standard and stream you are applying for.</p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:18}}>
                  {["11th","12th"].map(s=>(
                    <div key={s} onClick={()=>{setFormData(f=>({...f,standard:s,subjects:[]}));if(errors.standard)setErrors(e=>{const n={...e};delete n.standard;return n;})}}
                      style={{padding:"18px 12px",borderRadius:14,cursor:"pointer",textAlign:"center",background:formData.standard===s?"linear-gradient(135deg,rgba(66,165,245,0.22),rgba(0,229,255,0.16))":"rgba(255,255,255,0.04)",border:formData.standard===s?"2px solid var(--cyan)":"2px solid rgba(255,255,255,0.09)",boxShadow:formData.standard===s?"0 0 20px rgba(0,229,255,0.2)":"none",transition:"all 0.2s"}}>
                      <div style={{fontSize:28,marginBottom:5}}>{s==="11th"?"📘":"📗"}</div>
                      <div style={{fontFamily:"'Sora',sans-serif",fontWeight:700,fontSize:15}}>Std. {s}</div>
                      <div style={{fontSize:10,color:"var(--muted)",marginTop:2}}>{s==="11th"?"Junior College Year 1":"Junior College Year 2"}</div>
                    </div>
                  ))}
                </div>
                {errors.standard&&<p style={{color:"var(--error)",fontSize:12,marginBottom:10}}>{errors.standard}</p>}

                <p style={{color:"var(--muted)",fontSize:13,marginBottom:10}}>Select Your Stream:</p>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:10,marginBottom:14}}>
                  {["Arts","Commerce","Science"].map(s=>(
                    <div key={s} onClick={()=>{setFormData(f=>({...f,stream:s,subjects:[]}));if(errors.stream)setErrors(e=>{const n={...e};delete n.stream;return n;})}}
                      style={{padding:"16px 8px",borderRadius:14,cursor:"pointer",textAlign:"center",background:formData.stream===s?streamColors[s]:"rgba(255,255,255,0.04)",border:formData.stream===s?"2px solid rgba(255,255,255,0.45)":"2px solid rgba(255,255,255,0.09)",boxShadow:formData.stream===s?"0 0 22px rgba(255,255,255,0.13)":"none",transition:"all 0.2s",opacity:formData.stream&&formData.stream!==s?0.5:1}}>
                      <div style={{fontSize:26,marginBottom:4}}>{streamIcons[s]}</div>
                      <div style={{fontFamily:"'Sora',sans-serif",fontWeight:700,fontSize:13}}>{s}</div>
                    </div>
                  ))}
                </div>
                {errors.stream&&<p style={{color:"var(--error)",fontSize:12,marginBottom:10}}>{errors.stream}</p>}

                {formData.stream&&(
                  <SubjectSelector stream={formData.stream} value={formData.subjects} error={errors.subjects}
                    onChange={v=>{setFormData(f=>({...f,subjects:v}));if(errors.subjects)setErrors(e=>{const n={...e};delete n.subjects;return n;});}}/>
                )}

                <FeePreview standard={formData.standard} stream={formData.stream}/>
              </div>
            )}

            {/* ─── STEP 2: Previous School ─── */}
            {step===2&&(
              <div>
                <FI label="Previous School Name" icon="🏫" value={formData.prevSchool} onChange={setField("prevSchool")} required note={errors.prevSchool}/>
                <FI label="Board" type="select" icon="📋" value={formData.prevBoard} onChange={setField("prevBoard")} options={["SSC (Maharashtra)","CBSE","ICSE","IGCSE","State Board (Other)","IB","Open Board","Other"]}/>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0 14px"}}>
                  <FI label="10th Percentage / CGPA" icon="📊" value={formData.tenthPercent} onChange={setField("tenthPercent")} required note={errors.tenthPercent} placeholder="e.g. 82.40"/>
                  <FI label="Year of Passing" type="select" icon="📅" value={formData.tenthYear} onChange={setField("tenthYear")} options={["2026","2025","2024","2023","2022","2021"]}/>
                </div>

                {/* 🆕 Marks visual bar */}
                {formData.tenthPercent&&!isNaN(parseFloat(formData.tenthPercent))&&(()=>{
                  const p=Math.min(100,parseFloat(formData.tenthPercent));
                  const col=p>=75?"var(--success)":p>=50?"var(--warn)":"var(--error)";
                  const grade=p>=75?"Distinction 🏆":p>=60?"First Class ⭐":p>=50?"Second Class":"Pass";
                  return (
                    <div style={{marginBottom:20}}>
                      <div style={{display:"flex",justifyContent:"space-between",marginBottom:5}}>
                        <span style={{fontSize:11,color:"var(--muted)"}}>10th Performance</span>
                        <span style={{fontSize:11,fontWeight:700,color:col}}>{grade}</span>
                      </div>
                      <div style={{height:8,background:"rgba(255,255,255,0.08)",borderRadius:4,overflow:"hidden"}}>
                        <div style={{height:"100%",width:`${p}%`,background:col,borderRadius:4,transition:"width 0.8s ease",boxShadow:`0 0 8px ${col}`}}/>
                      </div>
                    </div>
                  );
                })()}

                <FI label="Additional Notes / Special Requirements" type="textarea" icon="📝" value={formData.notes} onChange={setField("notes")} maxLen={300} placeholder="Medical conditions, special needs, or any other info…"/>
              </div>
            )}

            {/* ─── STEP 3: Documents ─── */}
            {step===3&&(
              <div>
                <GC style={{padding:"11px 15px",marginBottom:16,background:"rgba(255,213,79,0.07)",border:"1px solid rgba(255,213,79,0.2)"}}>
                  <p style={{fontSize:12,color:"var(--gold)"}}>📎 Upload clear scans/photos. Accepted: JPG, PNG, PDF. Max 5MB each.</p>
                </GC>
                <FI label="Passport Size Photo (JPG/PNG)" type="file" accept="image/*" value={formData.photo?formData.photo.name:""} onChange={setField("photo")} note="Recent passport-size photo, white background"/>
                <FI label="10th Marksheet / Passing Certificate" type="file" accept=".pdf,image/*" value={formData.marksheet?formData.marksheet.name:""} onChange={setField("marksheet")} note="SSC/CBSE/ICSE marksheet or certificate"/>
                <FI label="ID Proof (Aadhar / Birth Certificate)" type="file" accept=".pdf,image/*" value={formData.idProof?formData.idProof.name:""} onChange={setField("idProof")} note="Govt. issued photo ID or birth certificate"/>

                {/* Final Summary */}
                <GC style={{padding:16,marginTop:6,background:"rgba(0,229,255,0.05)",border:"1px solid rgba(0,229,255,0.15)"}}>
                  <p style={{fontSize:11,color:"var(--cyan)",fontWeight:700,marginBottom:12,letterSpacing:0.5,textTransform:"uppercase"}}>📋 Application Summary</p>
                  <div style={{display:"grid",gap:8}}>
                    {[["Name",formData.fullName],["DOB",formData.dob],["Standard","Std. "+(formData.standard||"—")],["Stream",formData.stream||"—"],["Subjects",(formData.subjects||[]).join(", ")||"—"],["Mobile",formData.mobile],["10th %",formData.tenthPercent||"—"]].map(([k,v])=>(
                      <div key={k} style={{display:"flex",justifyContent:"space-between",borderBottom:"1px solid rgba(255,255,255,0.05)",paddingBottom:6}}>
                        <span style={{color:"var(--muted)",fontSize:12}}>{k}</span>
                        <span style={{fontSize:12,fontWeight:600,maxWidth:"58%",textAlign:"right"}}>{v}</span>
                      </div>
                    ))}
                  </div>
                </GC>
              </div>
            )}

            {/* Nav Buttons */}
            <div style={{display:"flex",justifyContent:"space-between",marginTop:26,gap:12}}>
              {step>0?<Btn variant="ghost" onClick={prevStep} style={{flex:1}}>← Back</Btn>:<div style={{flex:1}}/>}
              {step<3?(
                <Btn variant="primary" onClick={nextStep} style={{flex:1}}>Next →</Btn>
              ):(
                <Btn variant="gold" onClick={handleSubmit} disabled={submitLoading} style={{flex:1}}>
                  {submitLoading?(
                    <span style={{display:"flex",alignItems:"center",gap:8,justifyContent:"center"}}>
                      <span style={{width:15,height:15,border:"2px solid #0a0f2e",borderTopColor:"transparent",borderRadius:"50%",animation:"spin 0.7s linear infinite",display:"inline-block"}}/>
                      Submitting & Sending SMS…
                    </span>
                  ):"🚀 Submit Application"}
                </Btn>
              )}
            </div>
          </GC>

          {/* Progress dots */}
          <div style={{display:"flex",justifyContent:"center",gap:7,marginTop:18}}>
            {STEPS.map((_,i)=>(
              <div key={i} style={{width:i===step?26:8,height:8,borderRadius:4,background:i<step?"var(--sky)":i===step?"var(--gold)":"rgba(255,255,255,0.13)",transition:"all 0.3s"}}/>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{textAlign:"center",padding:"16px 24px",borderTop:"1px solid var(--border)",background:"rgba(10,15,46,0.65)",backdropFilter:"blur(12px)"}}>
          <p style={{fontSize:10,color:"rgba(255,255,255,0.22)"}}>
            © {new Date().getFullYear()} Mukadam Zakariya Zubair Ahmed. All rights reserved. &nbsp;|&nbsp;
            Fajandar High School & Junior College, Vahoor &nbsp;|&nbsp; Powered by MSG91 SMS
          </p>
        </div>
      </div>
    </>
  );
}
