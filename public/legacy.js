(function(){var d=document,w=window,da=d.addEventListener.bind(d),wa=w.addEventListener.bind(w);d.addEventListener=function(t,f,o){if(t==="DOMContentLoaded"&&d.readyState!=="loading"){setTimeout(f,0);return}da(t,f,o)};w.addEventListener=function(t,f,o){if(t==="load"&&d.readyState==="complete"){setTimeout(f,0);return}wa(t,f,o)}})();
const root = document.documentElement;
function setLang(lang){
root.dataset.lang = lang;
document.querySelectorAll('.lang-toggle button').forEach(b=>{
b.classList.toggle('active', b.dataset.setlang === lang);
});
document.querySelectorAll('[data-placeholder-en][data-placeholder-id]').forEach(field=>{
  field.placeholder = lang === 'id'
    ? field.dataset.placeholderId
    : field.dataset.placeholderEn;
});
updateContactServiceOptions(lang);
if(typeof updateServiceOptions === 'function') updateServiceOptions(lang);

document.querySelectorAll('[data-lang-en][data-lang-id]').forEach(el=>{
  el.textContent = lang === 'id' ? el.dataset.langId : el.dataset.langEn;
});

localStorage.setItem('ma_lang', lang);
}
document.querySelectorAll('.lang-toggle button').forEach(b=>{
b.addEventListener('click', ()=> setLang(b.dataset.setlang));
});
setLang(localStorage.getItem('ma_lang') || 'en');




const menuToggle = document.querySelector('.navmenu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
function closeMobileMenu(){
  menuToggle.classList.remove('is-open');
  mobileMenu.classList.remove('is-open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
menuToggle.addEventListener('click', ()=>{
  const isOpen = mobileMenu.classList.toggle('is-open');
  menuToggle.classList.toggle('is-open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
document.querySelectorAll('.mobile-menu a').forEach(link=>{
  link.addEventListener('click', closeMobileMenu);
});

// Close the hamburger menu when the user taps/clicks anywhere outside it.
document.addEventListener('click', event=>{
  if(!mobileMenu.classList.contains('is-open')) return;
  if(mobileMenu.contains(event.target) || menuToggle.contains(event.target)) return;
  closeMobileMenu();
});

window.addEventListener('resize', ()=>{
  if(window.innerWidth > 860) closeMobileMenu();
});


/* Contact service selector language */
function updateContactServiceOptions(lang){
  const select = document.getElementById('contact-service');
  if(!select) return;

  const language = lang === 'id' ? 'id' : 'en';
  const placeholder = select.querySelector('option[value=""]');
  if(placeholder){
    placeholder.textContent = placeholder.dataset[language];
  }

  select.querySelectorAll('.contact-service-option').forEach(option=>{
    option.textContent = option.dataset[language];
  });
}

const contactForm = document.getElementById('contact-form');
const contactSubmit = document.getElementById('contact-submit');
const contactStatus = document.getElementById('contact-status');

if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const lang = root.dataset.lang || 'en';
    const apiKey = contactForm.querySelector('[name="apiKey"]').value.trim();

    if (!apiKey || apiKey === 'YOUR_STATIC_FORMS_API_KEY') {
      contactStatus.textContent = lang === 'id'
        ? 'Form belum dikonfigurasi. Masukkan Static Forms API Key terlebih dahulu.'
        : 'The form is not configured yet. Add your Static Forms API Key first.';
      contactStatus.style.color = 'var(--red)';
      contactStatus.style.display = 'block';
      return;
    }

    contactSubmit.disabled = true;
    contactSubmit.style.opacity = '.65';
    contactStatus.textContent = lang === 'id' ? 'Mengirim pesan...' : 'Sending message...';
    contactStatus.style.color = 'var(--muted)';
    contactStatus.style.display = 'block';

    try {
      const formData = new FormData(contactForm);
      const response = await fetch('https://api.staticforms.dev/submit', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success !== false) {
        contactForm.reset();
        contactStatus.textContent = lang === 'id'
          ? '✓ Pesan berhasil dikirim. Terima kasih!'
          : '✓ Message sent successfully. Thank you!';
        contactStatus.style.color = 'var(--teal)';
      } else {
        throw new Error(result.message || 'Request failed');
      }
    } catch (error) {
      contactStatus.textContent = lang === 'id'
        ? 'Gagal mengirim pesan. Silakan coba lagi.'
        : 'Could not send the message. Please try again.';
      contactStatus.style.color = 'var(--red)';
      console.error('Static Forms error:', error);
    } finally {
      contactSubmit.disabled = false;
      contactSubmit.style.opacity = '1';
    }
  });
}

/* Service message modal */
const serviceModal = document.getElementById('service-message-modal');
const serviceModalClose = document.getElementById('service-modal-close');
const serviceForm = document.getElementById('service-contact-form');
const serviceChoice = document.getElementById('service-choice');
const serviceSubject = document.getElementById('service-form-subject');
const serviceSubmit = document.getElementById('service-contact-submit');
const serviceStatus = document.getElementById('service-contact-status');

const serviceNames = {
  'ai-automation-project': { en: 'AI Automation Project', id: 'Proyek Membangun Otomatisasi AI' },
  'website-project': { en: 'Simple Website Development Project', id: 'Proyek Membangun Situs Website Sederhana' },
  'n8n-template': { en: 'n8n Workflow Template Purchase', id: 'Pembelian Template Workflow n8n' },
  'error-handling': { en: 'Error Handling Service', id: 'Jasa Penanganan Kesalahan' },
  'maintenance': { en: 'System Maintenance Service', id: 'Jasa Pemeliharaan Sistem' },
  'other': { en: 'Other', id: 'Lainnya' }
};

function updateServiceOptions(lang){
  const language = lang === 'id' ? 'id' : 'en';
  const choice = document.getElementById('service-choice');
  const placeholder = choice?.querySelector('option[value=""]');
  if(placeholder){
    placeholder.textContent = placeholder.dataset[language];
  }
  document.querySelectorAll('.service-option').forEach(option=>{
    option.textContent = option.dataset[language];
  });
}

function openServiceModal(service = ''){
  if(!serviceModal || !serviceChoice || !serviceSubject) return;

  // Service Message Modal and project-detail modal must never be open together.
  closeCvCaseModal();

  const lang = root?.dataset?.lang === 'id' ? 'id' : 'en';
  const selectedService = Object.prototype.hasOwnProperty.call(serviceNames, service)
    ? service
    : '';

  serviceChoice.value = selectedService;
  serviceChoice.dataset.userSelected = selectedService ? 'true' : 'false';
  updateServiceOptions(lang);

  const serviceName = selectedService && serviceNames[selectedService]
    ? serviceNames[selectedService][lang]
    : '';

  serviceSubject.value = (lang === 'id' ? 'Permintaan layanan' : 'Service inquiry')
    + (serviceName ? ': ' + serviceName : '');

  if(serviceStatus){
    serviceStatus.textContent = '';
    serviceStatus.style.display = 'none';
  }

  serviceModal.classList.add('is-open');
  serviceModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  setTimeout(()=>document.getElementById('service-name')?.focus(), 60);
}

function closeServiceModal(){
  if(!serviceModal) return;
  serviceModal.classList.remove('is-open');
  serviceModal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
}

// Delegated listener: catches every current/future "Kirim Pesan" CTA.
document.addEventListener('click', event=>{
  const button = event.target.closest('.service-open-btn');
  if(!button) return;
  event.preventDefault();
  event.stopPropagation();
  openServiceModal(button.dataset.service || '');
});

serviceModalClose?.addEventListener('click', closeServiceModal);
serviceModal?.addEventListener('click', event=>{
  if(event.target === serviceModal) closeServiceModal();
});
document.addEventListener('keydown', event=>{
  if(event.key === 'Escape' && serviceModal?.classList.contains('is-open')) closeServiceModal();
});

serviceChoice?.addEventListener('change', ()=>{
  const lang = root?.dataset?.lang === 'id' ? 'id' : 'en';
  const selected = serviceChoice.value;
  const name = serviceNames[selected]
    ? serviceNames[selected][lang]
    : '';

  serviceSubject.value = (lang === 'id' ? 'Permintaan layanan' : 'Service inquiry')
    + (name ? ': ' + name : '');
});

if(serviceForm){
  serviceForm.addEventListener('submit', async (event)=>{
    event.preventDefault();

    const lang = root.dataset.lang || 'en';
    const apiKey = serviceForm.querySelector('[name="apiKey"]').value.trim();

    if(!apiKey || apiKey === 'YOUR_STATIC_FORMS_API_KEY'){
      serviceStatus.textContent = lang === 'id'
        ? 'Form belum dikonfigurasi. Masukkan Static Forms API Key terlebih dahulu.'
        : 'The form is not configured yet. Add your Static Forms API Key first.';
      serviceStatus.style.color = 'var(--red)';
      serviceStatus.style.display = 'block';
      return;
    }

    serviceSubmit.disabled = true;
    serviceSubmit.style.opacity = '.65';
    serviceStatus.textContent = lang === 'id' ? 'Mengirim pesan...' : 'Sending message...';
    serviceStatus.style.color = 'var(--muted)';
    serviceStatus.style.display = 'block';

    try{
      const formData = new FormData(serviceForm);
      const response = await fetch('https://api.staticforms.dev/submit', {
        method:'POST',
        body:formData,
        headers:{'Accept':'application/json'}
      });
      const result = await response.json().catch(()=>({}));

      if(response.ok && result.success !== false){
        serviceForm.reset();
        serviceChoice.value = 'other';
        serviceStatus.textContent = lang === 'id'
          ? '✓ Pesan berhasil dikirim. Terima kasih!'
          : '✓ Message sent successfully. Thank you!';
        serviceStatus.style.color = 'var(--teal)';
      }else{
        throw new Error(result.message || 'Request failed');
      }
    }catch(error){
      serviceStatus.textContent = lang === 'id'
        ? 'Gagal mengirim pesan. Silakan coba lagi.'
        : 'Could not send the message. Please try again.';
      serviceStatus.style.color = 'var(--red)';
      console.error('Static Forms service error:', error);
    }finally{
      serviceSubmit.disabled = false;
      serviceSubmit.style.opacity = '1';
    }
  });
}

/* Keep the service selector translated when the language toggle changes. */
const originalSetLang = setLang;
setLang = function(lang){
  originalSetLang(lang);
  updateServiceOptions(lang);
  if(serviceModal?.classList.contains('is-open') && serviceChoice){
    const selected = serviceChoice.value || 'other';
    serviceSubject.value = (lang === 'id' ? 'Permintaan layanan' : 'Service inquiry')
      + ': ' + serviceNames[selected][lang === 'id' ? 'id' : 'en'];
  }
};

/* Active nav link: highlight the link matching the section currently in view */
const navLinks = Array.from(document.querySelectorAll('[data-navlink]'));
const sections = navLinks
.map(link => document.querySelector(link.getAttribute('href')))
.filter(Boolean);

function setActiveLink(id){
navLinks.forEach(link=>{
link.classList.toggle('active', link.getAttribute('href') === '#' + id);
});
}

const observer = new IntersectionObserver((entries)=>{
entries.forEach(entry=>{
if(entry.isIntersecting){
setActiveLink(entry.target.id);
}
});
}, {
root:null,
rootMargin: '-40% 0px -55% 0px',
threshold: 0
});

sections.forEach(sec => observer.observe(sec));

/* Set initial active state on load, including hash in URL */
window.addEventListener('DOMContentLoaded', ()=>{
const initialId = (location.hash || '#home').replace('#','');
setActiveLink(initialId);
});


/* CV Screening case study modal */
const cvCaseModal = document.getElementById('cv-case-modal');
const cvCaseClose = document.getElementById('cv-case-close');
const cvCaseCard = cvCaseModal?.querySelector('.cv-case-card');

function openCvCaseModal(){
  if(!cvCaseModal) return;

  // The CV detail view is independent from the service contact form.
  closeServiceModal();

  cvCaseModal.classList.add('is-open');
  cvCaseModal.setAttribute('aria-hidden','false');
  document.body.classList.add('modal-open');
  setTimeout(()=>cvCaseClose?.focus(),60);
}
function closeCvCaseModal(){
  if(!cvCaseModal) return;
  cvCaseModal.classList.remove('is-open');
  cvCaseModal.setAttribute('aria-hidden','true');
  document.body.classList.remove('modal-open');
}
const cvOpenButton = document.querySelector('.cv-card .project-open');
cvOpenButton?.addEventListener('click',(event)=>{
  event.stopPropagation();
  openCvCaseModal();
});
cvCaseClose?.addEventListener('click',closeCvCaseModal);
cvCaseModal?.addEventListener('click',event=>{
  if(event.target===cvCaseModal) closeCvCaseModal();
});
cvCaseCard?.addEventListener('click',event=>event.stopPropagation());
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && cvCaseModal?.classList.contains('is-open')) closeCvCaseModal();
});

/* Interactive Featured Projects */
const projectCards = Array.from(document.querySelectorAll('.featured-card:not(.cta-card)'));
const liveBar = document.getElementById('project-live-bar');
const liveTitle = document.getElementById('project-live-title');
const liveText = document.getElementById('project-live-text');
const liveProgress = document.getElementById('project-live-progress');
const projectData = [
  {color:'#39e58c',progress:'88%',enTitle:'AI CV Screening System',idTitle:'Sistem Screening CV Berbasis AI',enText:'Automation flow ready • 500+ CV capacity',idText:'Alur otomatisasi siap • Kapasitas 500+ CV'},
  {color:'#b45cff',progress:'76%',enTitle:'Document Sorting & Summarize',idTitle:'Pengurutan & Ringkasan Dokumen',enText:'AI classification pipeline • Smart document processing',idText:'Pipeline klasifikasi AI • Pemrosesan dokumen cerdas'},
  {color:'#37b8ff',progress:'94%',enTitle:'WhatsApp AI Chatbot',idTitle:'Chatbot AI WhatsApp',enText:'Real-time AI replies • Context-aware conversations',idText:'Balasan AI real-time • Percakapan memahami konteks'},
  {color:'#f5c56b',progress:'82%',enTitle:'Memori Sejarah',idTitle:'Memori Sejarah',enText:'Custom CMS • Next.js on Cloudflare Workers',idText:'CMS buatan sendiri • Next.js di Cloudflare Workers'}
];

function activateProject(index,scrollToDetail=false){
  const data=projectData[index];
  projectCards.forEach((card,i)=>card.classList.toggle('is-active',i===index));
  liveBar.style.setProperty('--live-color',data.color);
  liveTitle.textContent=root.dataset.lang==='id'?data.idTitle:data.enTitle;
  liveText.textContent=root.dataset.lang==='id'?data.idText:data.enText;
  liveProgress.style.width=data.progress;
  liveProgress.style.background=`linear-gradient(90deg,${data.color},#fff)`;
  if(scrollToDetail) document.querySelector('.project-detail')?.scrollIntoView({behavior:'smooth',block:'start'});
}
projectCards.forEach((card,index)=>{
  card.addEventListener('click',event=>activateProject(index,Boolean(event.target.closest('.project-open'))));
});
const projectRevealObserver=new IntersectionObserver(entries=>entries.forEach((entry,idx)=>{
  if(entry.isIntersecting){setTimeout(()=>entry.target.classList.add('show'),idx*80);projectRevealObserver.unobserve(entry.target);}
}),{threshold:.14});
document.querySelectorAll('.reveal-project').forEach(el=>projectRevealObserver.observe(el));
activateProject(0);
;
// Keep brand logos visible even if a remote asset temporarily fails.
document.querySelectorAll('.tag img').forEach(function(img){
  img.addEventListener('error', function(){
    const fallback=document.createElement('span');
    fallback.className='skill-logo-fallback';
    const alt=(img.alt||'').replace(/ logo/i,'');
    fallback.textContent=alt==='Fonnte'?'F':alt==='Canva'?'C':alt==='n8n'?'n8n':alt.slice(0,2).toUpperCase();
    img.replaceWith(fallback);
  }, {once:true});
});
;
document.addEventListener('DOMContentLoaded', function () {
  const workflowButton = document.getElementById('cv-example-workflow');
  const workflow = document.querySelector('.cv-case-flow');

  if (workflowButton && workflow) {
    workflowButton.addEventListener('click', function () {
      workflow.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }
});
;
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.project-workflow-btn').forEach(function (btn) {
    btn.addEventListener('click', function (event) {
      event.preventDefault();
      event.stopPropagation();
      const target = btn.getAttribute('data-workflow-target');

      if (target === 'cv') {
        const detailBtn = document.querySelector('.cv-case-modal .cv-case-flow');
        const modal = document.getElementById('cv-case-modal');

        if (modal && detailBtn) {
          modal.classList.add('is-open');
          modal.setAttribute('aria-hidden', 'false');
          document.body.classList.add('modal-open');
          setTimeout(function () {
            detailBtn.scrollIntoView({ behavior:'smooth', block:'center' });
          }, 120);
        }
      }
    });
  });
});