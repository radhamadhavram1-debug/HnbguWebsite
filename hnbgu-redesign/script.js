const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const sampleNotices = [
    { cat: 'Admission', type: 'UG', date: '18 JUN 2026', title: 'UG admission registration information for academic session 2026–27' },
    { cat: 'Admission', type: 'PG', date: '16 JUN 2026', title: 'Postgraduate programme admission guidelines and schedule' },
    { cat: 'Admission', type: 'B.Tech', date: '12 JUN 2026', title: 'B.Tech admission process and eligibility information' },
    { cat: 'Admission', type: 'PhD', date: '09 JUN 2026', title: 'Research programme / PhD admission notification' },
    { cat: 'Admission', type: 'UG', date: '04 JUN 2026', title: 'Documents required for undergraduate admission' },
    { cat: 'Examination', type: 'Semester I', date: '20 MAY 2026', title: 'Proposed semester examination date sheet' },
    { cat: 'Examination', type: 'Semester II', date: '18 MAY 2026', title: 'Admit card availability and examination instructions' },
    { cat: 'Examination', type: 'Semester III', date: '14 MAY 2026', title: 'Result notification for selected semester courses' },
    { cat: 'Examination', type: 'Semester IV', date: '10 MAY 2026', title: 'Practical examination schedule announcement' },
    { cat: 'Examination', type: 'Semester VI', date: '06 MAY 2026', title: 'Examination form submission reminder' },
    { cat: 'Recruitment', type: 'Jobs', date: '22 APR 2026', title: 'Teaching positions: illustrative recruitment update' },
    { cat: 'Recruitment', type: 'Jobs', date: '19 APR 2026', title: 'Non-teaching recruitment information notice' },
    { cat: 'Recruitment', type: 'Jobs', date: '12 APR 2026', title: 'Recruitment application document checklist' },
    { cat: 'Recruitment', type: 'Jobs', date: '08 APR 2026', title: 'Interview schedule update for shortlisted candidates' },
    { cat: 'Recruitment', type: 'Jobs', date: '02 APR 2026', title: 'Recruitment-related general instructions' },
    { cat: 'Tender', type: 'Tender', date: '15 MAR 2026', title: 'Notice inviting tender for campus facilities' },
    { cat: 'Tender', type: 'Tender', date: '10 MAR 2026', title: 'Tender document and submission instructions' },
    { cat: 'Tender', type: 'Tender', date: '05 MAR 2026', title: 'Corrigendum to previous tender notice' },
    { cat: 'Tender', type: 'Tender', date: '01 MAR 2026', title: 'Purchase and supply quotation invitation' },
    { cat: 'Tender', type: 'Tender', date: '24 FEB 2026', title: 'Tender opening schedule announcement' }
];

function noticeMarkup(n) {
    return `<article class="notice-row"><div class="date-box">${n.date}</div><div><h3>${n.title}</h3><p>${n.cat} · ${n.type} · Sample notice</p></div><button class="download demo-download">Download PDF ↓</button></article>`;
}

function renderNotices(target, items) {
    const el = $(target);
    if (!el) return;
    el.innerHTML = items.length ? items.map(noticeMarkup).join('') : '<div class="empty-state" style="display:block">No matching notices found.</div>';
    $$('.demo-download', el).forEach(b => b.addEventListener('click', () => alert('Sample download: replace this with the official PDF file.')));
}

const menu = $('.menu-toggle'), nav = $('.nav');
if (menu) menu.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '✕' : '☰';
});

// Homepage update tabs
const homeTabs = $('[data-tab-group="home-updates"]');
if (homeTabs) {
    const paint = cat => {
        $$('.tab', homeTabs).forEach(b => b.classList.toggle('active', b.dataset.tab === cat));
        renderNotices('#home-notices', sampleNotices.filter(n => n.cat === cat).slice(0, 5));
    };
    $$('.tab', homeTabs).forEach(b => b.addEventListener('click', () => paint(b.dataset.tab)));
    paint('Admission');
}

// Admission category filters and search
const admissionFilter = $('[data-filter-group="admission"]');
if (admissionFilter) {
    let category = 'All';
    const paint = () => renderNotices('#admission-notices', sampleNotices.filter(n => n.cat === 'Admission' && (category === 'All' || n.type === category)));
    $$('.filter-btn', admissionFilter).forEach(b => b.addEventListener('click', () => {
        category = b.dataset.filter;
        $$('.filter-btn', admissionFilter).forEach(x => x.classList.toggle('active', x === b));
        paint();
    }));
    paint();
    const search = $('#admission-search');
    search.addEventListener('input', () => {
        $$('.admission-card').forEach(c => c.style.display = c.innerText.toLowerCase().includes(search.value.toLowerCase()) ? '' : 'none');
    });
}

// Examination search
if($('#exam-notices')){const exams=sampleNotices.filter(n=>n.cat==='Examination');renderNotices('#exam-notices',exams);$('#exam-search').addEventListener('input',e=>renderNotices('#exam-notices',exams.filter(n=>(n.title+' '+n.type+' '+n.date).toLowerCase().includes(e.target.value.toLowerCase()))))}
// All notices filter
const noticeFilter=$('[data-filter-group="notices"]');if(noticeFilter){let category='All';const paint=()=>renderNotices('#all-notices',sampleNotices.filter(n=>category==='All'||n.cat===category));$$('.filter-btn',noticeFilter).forEach(b=>b.addEventListener('click',()=>{category=b.dataset.filter;$$('.filter-btn',noticeFilter).forEach(x=>x.classList.toggle('active',x===b));paint()}));paint()}
// Department tabs
const deptTabs=$('[data-tab-group="department"]');if(deptTabs){const content=$('#department-content');const faculty=[['Aarav Sharma','Assistant Professor','aarav.sharma@hnbgu.ac.in'],['Meera Joshi','Associate Professor','meera.joshi@hnbgu.ac.in'],['Rohan Bisht','Assistant Professor','rohan.bisht@hnbgu.ac.in']];const views={About:`<div class="card"><div class="eyebrow">Department overview</div><h2>About the Department</h2><p>The Department of Information Technology supports learning and research in computing, software development, networks and emerging technologies. This sample profile is designed to demonstrate how department information can be presented clearly.</p></div>`,Faculty:`<div class="grid grid-3">${faculty.map((f,i)=>`<article class="card faculty-card"><img src="https://i.pravatar.cc/160?img=${i+12}" alt="Faculty placeholder portrait"><h3>${f[0]}</h3><p>${f[1]}</p><div class="email">${f[2]}</div></article>`).join('')}</div>`,Courses:`<div class="card"><h2>Courses Offered</h2><table class="data-table"><thead><tr><th>Course</th><th>Duration</th><th>Seats</th></tr></thead><tbody><tr><td>B.Tech (IT) – illustrative</td><td>4 Years</td><td>60</td></tr><tr><td>M.Sc. / PG Computing – illustrative</td><td>2 Years</td><td>30</td></tr><tr><td>PhD – illustrative</td><td>As per regulations</td><td>As notified</td></tr></tbody></table></div>`,Syllabus:`<div class="card"><h2>Semester Syllabus</h2>${['Semester I','Semester II','Semester III','Semester IV','Semester V','Semester VI','Semester VII','Semester VIII'].map(s=>`<div class="syllabus-row"><strong>${s}</strong><button class="download demo-download">Download ↓</button></div>`).join('')}</div>`,Notice:`<div class="notice-list">${sampleNotices.filter(n=>n.cat==='Examination').slice(0,3).map(noticeMarkup).join('')}</div>`};const show=t=>{content.innerHTML=views[t];$$('.demo-download',content).forEach(b=>b.addEventListener('click',()=>alert('Sample document: add the official file before publishing.')));$$('.tab',deptTabs).forEach(b=>b.classList.toggle('active',b.dataset.tab===t))};$$('.tab',deptTabs).forEach(b=>b.addEventListener('click',()=>show(b.dataset.tab)));show('About')}
// School cards and sample department lists
const schoolData={'Agriculture':['Agronomy','Horticulture','Plant Protection'],'Sciences':['Physics','Chemistry','Mathematics','Computer Science'],'Earth Sciences':['Geology','Geography','Environmental Science'],'Education':['Education','Teacher Education'],'Engineering & Technology':['Information Technology','Computer Science','Engineering Studies'],'Arts & Languages':['English','Hindi','Sanskrit','Modern Languages'],'Humanities':['History','Political Science','Philosophy','Sociology'],'Life Sciences':['Botany','Zoology','Biotechnology'],'Commerce':['Commerce','Accounting','Business Studies'],'Management':['Management Studies','Tourism Management'],'Law':['Law','Legal Studies']};$$('.school-card').forEach(b=>b.addEventListener('click',()=>{$$('.school-card').forEach(x=>x.classList.toggle('selected',x===b));const name=b.dataset.school;$('#school-details').innerHTML=`<div class="eyebrow">Selected school</div><h2 style="margin:5px 0 15px">School of ${name}</h2><div class="department-chips">${schoolData[name].map(d=>`<span>${d}</span>`).join('')}</div><p class="small-note">Example department listing for demonstration. Refer to the official university directory for confirmed structure.</p>`}));
$$('[data-demo-link]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();alert('Portal link placeholder. Add the verified official service URL before publishing.') }));
