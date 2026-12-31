import { useEffect, useState } from "react";
import { onAuthStateChanged, signInWithEmailAndPassword, createUserWithEmailAndPassword, signInWithPopup, signOut, User } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db, firebaseConfigured, googleProvider } from "./firebase";
import { Home, Compass, MessageCircle, UserRound, Settings, Sparkles, Globe2, Bell, Plus, ShieldCheck, BadgeCheck, Menu, LogOut, Heart, MessageSquare, MoreHorizontal, Camera, LockKeyhole, Crown } from "lucide-react";

type Lang = "ar" | "en";
const copy = {
 ar: {home:"الرئيسية",explore:"استكشف",messages:"الرسائل",profile:"الملف الشخصي",settings:"الإعدادات",welcome:"مساحتك الاجتماعية الجديدة",subtitle:"تواصل، شارك لحظاتك، واكتشف مجتمعات جديدة.",email:"البريد الإلكتروني",password:"كلمة المرور",login:"تسجيل الدخول",signup:"إنشاء حساب",google:"المتابعة باستخدام Google",name:"الاسم الكامل",username:"اسم المستخدم",private:"حساب خاص",feed:"آخر المنشورات",stories:"القصص",discover:"اكتشف NOVA",membership:"العضويات",ads:"إزالة الإعلانات",verification:"التوثيق",blue:"توثيق الأشخاص",gold:"توثيق الشركات",fixed:"مدة القصص ثابتة حسب الباقة",demo:"واجهة أولية — بعض الوظائف تحتاج ربطاً خلفياً قبل الإطلاق",logout:"تسجيل الخروج",create:"إنشاء منشور",empty:"لا توجد منشورات بعد. ابدأ ببناء مجتمعك!",firebase:"Firebase غير مضبوط بعد. أضف بيانات المشروع في ملف .env."},
 en: {home:"Home",explore:"Explore",messages:"Messages",profile:"Profile",settings:"Settings",welcome:"Your new social space",subtitle:"Connect, share moments, and discover new communities.",email:"Email",password:"Password",login:"Sign in",signup:"Create account",google:"Continue with Google",name:"Full name",username:"Username",private:"Private account",feed:"Latest posts",stories:"Stories",discover:"Discover NOVA",membership:"Memberships",ads:"Ad-free add-on",verification:"Verification",blue:"People verification",gold:"Business verification",fixed:"Story duration is fixed by plan",demo:"Starter interface — some features need backend implementation before launch",logout:"Sign out",create:"Create post",empty:"No posts yet. Start building your community!",firebase:"Firebase is not configured. Add project values to .env."}
};
const demoPosts = [
 {name:"NOVA Community",handle:"nova.community",time:"2h",text:"أهلاً بك في NOVA ✨ مساحة جديدة للتواصل ومشاركة الأفكار واللحظات.",likes:128,comments:18},
 {name:"Design Space",handle:"design.space",time:"5h",text:"كل فكرة كبيرة تبدأ بخطوة صغيرة. شارك إبداعك اليوم.",likes:86,comments:9}
];
export default function App(){
 const [lang,setLang]=useState<Lang>("ar"), [user,setUser]=useState<User|null>(null), [section,setSection]=useState("home");
 const [email,setEmail]=useState(""),[password,setPassword]=useState(""),[fullName,setFullName]=useState(""),[username,setUsername]=useState("");
 const [privateAccount,setPrivateAccount]=useState(true),[busy,setBusy]=useState(false),[notice,setNotice]=useState("");
 const t=copy[lang], rtl=lang==="ar";
 useEffect(()=>{ if(auth) return onAuthStateChanged(auth,setUser); },[]);
 const runAuth=async(mode:"login"|"signup"|"google")=>{
   if(!auth){setNotice(t.firebase);return;} setBusy(true);setNotice("");
   try { if(mode==="login") await signInWithEmailAndPassword(auth,email,password); else if(mode==="signup") await createUserWithEmailAndPassword(auth,email,password); else await signInWithPopup(auth,googleProvider); }
   catch(e){setNotice(e instanceof Error?e.message:"حدث خطأ أثناء تسجيل الدخول");} finally{setBusy(false);}
 };
 const saveProfile=async()=>{
   if(!user||!db)return; if(!fullName.trim()||!username.trim()){setNotice("أكمل الاسم واسم المستخدم");return;}
   setBusy(true); try{await setDoc(doc(db,"users",user.uid),{fullName:fullName.trim(),username:username.trim().toLowerCase(),isPrivate:privateAccount,createdAt:serverTimestamp()},{merge:true});setNotice("تم حفظ الملف الشخصي");}
   catch(e){setNotice(e instanceof Error?e.message:"تعذر حفظ الملف");}finally{setBusy(false);}
 };
 const nav=[["home",Home,t.home],["explore",Compass,t.explore],["messages",MessageCircle,t.messages],["profile",UserRound,t.profile],["settings",Settings,t.settings]] as const;
 if(!user) return <main className="auth-shell" dir={rtl?"rtl":"ltr"}>
   <header className="topbar"><div className="brand"><span className="brand-mark">N</span>NOVA</div><button className="lang" onClick={()=>setLang(rtl?"en":"ar")}><Globe2 size={16}/>{rtl?"EN":"عربي"}</button></header>
   <section className="auth-grid"><div className="hero"><div className="eyebrow"><Sparkles size={15}/> SOCIAL, REIMAGINED</div><h1>{t.welcome}<br/><em>NOVA.</em></h1><p>{t.subtitle}</p><div className="orb orb-one"/><div className="orb orb-two"/><div className="hero-foot">CONNECT · CREATE · DISCOVER</div></div>
   <div className="auth-card"><div className="card-icon"><Sparkles/></div><h2>{t.signup} / {t.login}</h2><p className="muted">ابدأ رحلتك مع NOVA</p>
   <label>{t.email}</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@example.com"/>
   <label>{t.password}</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••"/>
   <button className="primary" disabled={busy} onClick={()=>runAuth("login")}>{t.login}</button>
   <button className="secondary" disabled={busy} onClick={()=>runAuth("signup")}>{t.signup}</button>
   <div className="or"><span>OR</span></div><button className="google" disabled={busy} onClick={()=>runAuth("google")}>{t.google}</button>
   {notice&&<p className="notice">{notice}</p>}<small>بإنشاء حساب، أنت توافق على شروط الاستخدام وسياسة الخصوصية عند نشرهما.</small></div></section>
   <footer>© 2026 NOVA. Built for connection.</footer></main>;
 return <div className="app" dir={rtl?"rtl":"ltr"}>
  <aside className="sidebar"><div className="brand"><span className="brand-mark">N</span>NOVA</div><div className="nav-list">{nav.map(([id,Icon,label])=><button key={id} className={section===id?"nav active":"nav"} onClick={()=>setSection(id)}><Icon size={19}/>{label}</button>)}</div><button className="new-post" onClick={()=>setNotice("إنشاء المنشورات يحتاج تفعيل خدمة المنشورات في المرحلة التالية")}><Plus size={18}/>{t.create}</button><div className="side-bottom"><div className="mini-avatar">{(user.email||"N")[0].toUpperCase()}</div><div className="user-meta"><b>{user.email?.split("@")[0]}</b><small>@nova_member</small></div><button className="icon-btn" title={t.logout} onClick={()=>auth&&signOut(auth)}><LogOut size={18}/></button></div></aside>
  <main className="main"><header className="main-top"><div><span className="eyebrow">YOUR SPACE / 2026</span><h1>{section==="home"?t.home:nav.find(n=>n[0]===section)?.[2]||t.home}</h1></div><div className="top-actions"><button className="lang" onClick={()=>setLang(rtl?"en":"ar")}><Globe2 size={16}/>{rtl?"EN":"عربي"}</button><button className="icon-btn"><Bell/></button><div className="mini-avatar">{(user.email||"N")[0].toUpperCase()}</div></div></header>
  {section==="home"&&<><section className="welcome-banner"><div><div className="eyebrow"><Sparkles size={14}/> NOVA COMMUNITY</div><h2>{t.discover}</h2><p>{t.subtitle}</p></div><div className="banner-symbol">N</div></section>
  <section className="stories"><div className="section-head"><h3>{t.stories}</h3><span className="muted">{t.fixed}</span></div><div className="story-row">{["Your story","Maya","Omar","Design","NOVA"].map((s,i)=><div className="story" key={s}><div className={"story-ring r"+i}>{i===0?<Plus/>:s[0]}</div><span>{s}</span></div>)}</div></section>
  <section className="feed"><div className="section-head"><h3>{t.feed}</h3><button className="icon-btn"><MoreHorizontal/></button></div>{demoPosts.map((p,i)=><article className="post" key={p.handle}><div className="post-head"><div className={"post-avatar a"+i}>{p.name[0]}</div><div className="post-author"><b>{p.name}</b><small>@{p.handle} · {p.time}</small></div><button className="icon-btn"><MoreHorizontal/></button></div><p>{p.text}</p><div className="post-actions"><span><Heart size={17}/>{p.likes}</span><span><MessageSquare size={17}/>{p.comments}</span><span>↗ مشاركة</span></div></article>)}</section></>}
  {section==="profile"&&<section className="panel"><h2>{t.profile}</h2><div className="profile-avatar"><Camera/></div><label>{t.name}</label><input value={fullName} onChange={e=>setFullName(e.target.value)} placeholder={t.name}/><label>{t.username}</label><input value={username} onChange={e=>setUsername(e.target.value)} placeholder="@username"/><label className="check"><input type="checkbox" checked={privateAccount} onChange={e=>setPrivateAccount(e.target.checked)}/>{t.private}</label><button className="primary" onClick={saveProfile} disabled={busy}>حفظ الملف الشخصي</button>{notice&&<p className="notice">{notice}</p>}</section>}
  {section==="explore"&&<section className="panel"><h2>{t.explore}</h2><p>{t.demo}</p><div className="feature-grid"><div><Compass/><b>Explore</b><small>بحث واكتشاف الحسابات والمواضيع</small></div><div><Sparkles/><b>Communities</b><small>مساحات واهتمامات مشتركة</small></div></div></section>}
  {section==="messages"&&<section className="panel"><h2>{t.messages}</h2><p>{t.demo}</p><div className="empty"><MessageCircle size={36}/><b>Messaging module</b><span>سيتم ربط المحادثات الآمنة وقواعد الوصول في مرحلة backend.</span></div></section>}
  {section==="settings"&&<section className="panel"><h2>{t.settings}</h2><div className="settings-item"><LockKeyhole/><div><b>Privacy & Safety</b><small>الحظر والإبلاغ وإعدادات الخصوصية — يلزم تنفيذ قواعد الخادم.</small></div></div><div className="settings-item"><Crown/><div><b>{t.membership}</b><small>Plus وGold مع إضافات اختيارية.</small></div></div><div className="settings-item"><Bell/><div><b>Notifications</b><small>إعدادات التنبيهات قيد التجهيز.</small></div></div><div className="settings-item"><ShieldCheck/><div><b>{t.verification}</b><small><BadgeCheck size={14}/> {t.blue} · <BadgeCheck size={14}/> {t.gold}</small></div></div><div className="settings-item"><Sparkles/><div><b>{t.ads}</b><small>اشتراك مستقل لإزالة الإعلانات، لا يتضمنه Plus أو Gold تلقائياً.</small></div></div></section>}
  <p className="disclaimer">{t.demo}</p></main></div>
}
