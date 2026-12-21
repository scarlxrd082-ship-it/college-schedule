const defaultLessons = [
  {id:1,day:0,time:"09:00",title:"Основы менеджмента",type:"Лекция",room:"Ауд. 204",teacher:"Иванова М. А."},
  {id:2,day:0,time:"11:00",title:"Базы данных",type:"Практика",room:"Ауд. 312",teacher:"Петров И. С."},
  {id:3,day:0,time:"13:00",title:"Информационные системы",type:"Лекция",room:"Ауд. 118",teacher:"Смирнова Е. В."},
  {id:4,day:0,time:"15:00",title:"Проектный практикум",type:"Семинар",room:"Ауд. 405",teacher:"Кузнецов Д. П."},
  {id:5,day:1,time:"10:00",title:"Базы данных",type:"Лекция",room:"Ауд. 312",teacher:"Петров И. С."},
  {id:6,day:1,time:"12:00",title:"Экономика организации",type:"Практика",room:"Ауд. 206",teacher:"Орлова Н. В."},
  {id:7,day:2,time:"09:00",title:"Информационные системы",type:"Лабораторная",room:"Комп. класс 2",teacher:"Смирнова Е. В."},
  {id:8,day:2,time:"12:00",title:"Основы менеджмента",type:"Семинар",room:"Ауд. 204",teacher:"Иванова М. А."},
  {id:9,day:3,time:"10:00",title:"Экономика организации",type:"Лекция",room:"Ауд. 206",teacher:"Орлова Н. В."},
  {id:10,day:3,time:"13:00",title:"Базы данных",type:"Практика",room:"Ауд. 312",teacher:"Петров И. С."},
  {id:11,day:4,time:"09:00",title:"Проектный практикум",type:"Лекция",room:"Ауд. 405",teacher:"Кузнецов Д. П."},
  {id:12,day:4,time:"11:00",title:"Деловые коммуникации",type:"Семинар",room:"Ауд. 109",teacher:"Фёдорова О. И."},
  {id:13,day:5,time:"10:00",title:"Деловые коммуникации",type:"Практика",room:"Ауд. 109",teacher:"Фёдорова О. И."}
];
const courses = [
  {title:"Основы менеджмента",teacher:"Иванова М. А.",progress:86,grade:"4.8",symbol:"◈"},
  {title:"Базы данных",teacher:"Петров И. С.",progress:72,grade:"4.5",symbol:"▤"},
  {title:"Информационные системы",teacher:"Смирнова Е. В.",progress:91,grade:"4.7",symbol:"⌘"},
  {title:"Экономика организации",teacher:"Орлова Н. В.",progress:78,grade:"4.4",symbol:"◉"},
  {title:"Проектный практикум",teacher:"Кузнецов Д. П.",progress:65,grade:"4.6",symbol:"◇"},
  {title:"Деловые коммуникации",teacher:"Фёдорова О. И.",progress:88,grade:"4.8",symbol:"✉"}
];
const dayNames=["Понедельник","Вторник","Среда","Четверг","Пятница","Суббота"];
const dayShort=["ПН","ВТ","СР","ЧТ","ПТ","СБ"];
const dateFormatter=new Intl.DateTimeFormat("ru-RU",{day:"numeric",month:"long"});
let lessons=loadLessons();
let weekOffset=0;
let profile={name:localStorage.getItem("uniName")||"Алексей Котов",email:localStorage.getItem("uniEmail")||"a.kotov@university.example"};
const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);
function loadLessons(){try{return JSON.parse(localStorage.getItem("uniLessons"))||defaultLessons.slice()}catch{return defaultLessons.slice()}}
function saveLessons(){localStorage.setItem("uniLessons",JSON.stringify(lessons))}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function showToast(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>toast.classList.remove("show"),2600)}
function renderToday(){const items=lessons.filter(x=>x.day===0).sort((a,b)=>a.time.localeCompare(b.time));$("#todayLessons").innerHTML=items.map(x=>`<div class="lesson-item"><div class="lesson-time">${escapeHTML(x.time)}</div><div class="lesson-line"></div><div class="lesson-info"><strong>${escapeHTML(x.title)}</strong><small>${escapeHTML(x.type)} · ${escapeHTML(x.teacher||"Преподаватель не указан")}</small></div><span class="lesson-room">${escapeHTML(x.room||"Аудитория не указана")}</span></div>`).join("")||'<p class="muted">На этот день занятий нет.</p>'}
function renderCourses(){const html=courses.map(c=>`<article class="course-card"><div class="course-symbol">${c.symbol}</div><h3>${c.title}</h3><p>${c.teacher}</p><div class="course-meta"><span>Прогресс ${c.progress}%</span><b>Оценка ${c.grade}</b></div><div class="progress-track" style="margin-top:9px"><span style="width:${c.progress}%"></span></div></article>`).join("");$("#coursePreview").innerHTML=courses.slice(0,3).map(c=>`<article class="course-card"><div class="course-symbol">${c.symbol}</div><h3>${c.title}</h3><p>${c.teacher}</p><div class="course-meta"><span>Прогресс ${c.progress}%</span><b>${c.grade}</b></div></article>`).join("");$("#allCourses").innerHTML=html}
function mondayOfWeek(offset){const now=new Date();const day=(now.getDay()+6)%7;const monday=new Date(now);monday.setHours(0,0,0,0);monday.setDate(now.getDate()-day+offset*7);return monday}
function renderSchedule(){const monday=mondayOfWeek(weekOffset),saturday=new Date(monday);saturday.setDate(monday.getDate()+5);$("#weekLabel").textContent=`${dateFormatter.format(monday)} — ${dateFormatter.format(saturday)}`;$("#weekGrid").innerHTML=dayNames.map((name,i)=>{const date=new Date(monday);date.setDate(monday.getDate()+i);const items=lessons.filter(x=>x.day===i).sort((a,b)=>a.time.localeCompare(b.time));return `<div class="day-column"><div class="day-head"><strong>${dayShort[i]}</strong><span>${date.getDate()}.${String(date.getMonth()+1).padStart(2,"0")}</span></div><div class="day-lessons">${items.map(x=>`<article class="calendar-lesson ${x.type==="Практика"?"practice":x.type==="Семинар"?"seminar":x.type==="Лабораторная"?"lab":""}"><strong>${escapeHTML(x.title)}</strong><span>${escapeHTML(x.time)} · ${escapeHTML(x.type)}</span><small>${escapeHTML(x.room||"Аудитория не указана")}</small></article>`).join("")||'<span class="muted" style="font-size:9px;text-align:center;padding:18px 0">Нет занятий</span>'}</div></div>`}).join("")}
function navigate(view){$$(".view").forEach(v=>v.classList.remove("active-view"));$(`#${view}View`).classList.add("active-view");$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view));$("#crumb").textContent=({overview:"Обзор",schedule:"Расписание",courses:"Мои предметы",profile:"Личный кабинет"})[view];if(view==="schedule")renderSchedule();window.scrollTo({top:0,behavior:"smooth"})}
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.view)));
$$("[data-open]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.open)));
$("#goSchedule").addEventListener("click",()=>navigate("schedule"));
$("#prevWeek").addEventListener("click",()=>{weekOffset--;renderSchedule()});
$("#nextWeek").addEventListener("click",()=>{weekOffset++;renderSchedule()});
$("#thisWeek").addEventListener("click",()=>{weekOffset=0;renderSchedule()});
$("#addLessonBtn").addEventListener("click",()=>$("#lessonDialog").showModal());
$("#closeDialog").addEventListener("click",()=>$("#lessonDialog").close());
$("#lessonForm").addEventListener("submit",e=>{e.preventDefault();const data=new FormData(e.currentTarget);lessons.push({id:Date.now(),day:Number(data.get("day")),time:data.get("time"),title:data.get("title").trim(),type:data.get("type"),room:data.get("room").trim(),teacher:data.get("teacher").trim()});saveLessons();renderToday();renderSchedule();e.currentTarget.reset();$("#lessonDialog").close();showToast("Занятие добавлено в расписание")});
function refreshProfile(){const initials=profile.name.split(/\s+/).slice(0,2).map(x=>x[0]||"").join("").toUpperCase();$("#profileName").textContent=profile.name;$("#profileEmail").textContent=profile.email;$$(".avatar").forEach(x=>x.textContent=initials);$(".profile-mini strong").textContent=profile.name;$("#profileForm").elements.name.value=profile.name;$("#profileForm").elements.email.value=profile.email}
$("#editProfile").addEventListener("click",()=>$("#profileDialog").showModal());
$("#closeProfileDialog").addEventListener("click",()=>$("#profileDialog").close());
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();profile={name:e.currentTarget.elements.name.value.trim(),email:e.currentTarget.elements.email.value.trim()};localStorage.setItem("uniName",profile.name);localStorage.setItem("uniEmail",profile.email);refreshProfile();$("#profileDialog").close();showToast("Данные профиля сохранены")});
$("#todayLabel").textContent=new Intl.DateTimeFormat("ru-RU",{weekday:"long",day:"numeric",month:"long"}).format(new Date());
renderToday();renderCourses();renderSchedule();refreshProfile();
