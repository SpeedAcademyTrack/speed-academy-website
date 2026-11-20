(() => {
  const menuButton = document.querySelector('.menu-button');
  const navigation = document.querySelector('#main-navigation');
  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation menu');
      navigation.classList.remove('is-open');
    };
    menuButton.addEventListener('click', () => {
      const opening = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(opening));
      menuButton.setAttribute('aria-label', opening ? 'Close navigation menu' : 'Open navigation menu');
      navigation.classList.toggle('is-open', opening);
    });
    navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
    document.addEventListener('click', event => { if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu(); });
  }
  const heroAction = document.querySelector('#hero-action');
  const walkingAthlete = heroAction?.querySelector('.hero-actor');
  if (heroAction && walkingAthlete) {
    // Finish in the pointing pose after the walking animation completes.
    walkingAthlete.addEventListener('animationend', (event) => {
      if (event.animationName === 'sa-walk-across') heroAction.classList.add('is-arrived');
    });
    // For browsers or system settings that disable animation, keep CTA available.
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    if (reducedMotion?.matches) heroAction.classList.add('is-arrived');
    reducedMotion?.addEventListener?.('change', (event) => {
      if (event.matches) heroAction.classList.add('is-arrived');
    });
  }
  const year = document.querySelector('#current-year');
  if (year) year.textContent = new Date().getFullYear();
})();


// Registration inquiry and responsive gallery on the restored visual foundation.
(() => {
  const dialog = document.querySelector('#sa-lightbox');
  const media = document.querySelector('#sa-lightbox-media');
  const close = document.querySelector('#sa-lightbox-close');
  if(dialog && media) {
    document.querySelectorAll('.sa-gallery__tile').forEach(tile => tile.addEventListener('click', () => {
      media.replaceChildren();
      if(tile.dataset.video){
        const vid=document.createElement('video'); vid.controls=true; vid.playsInline=true; vid.preload='metadata'; vid.src=tile.dataset.video; media.append(vid); vid.play().catch(()=>{});
      } else if(tile.dataset.full){
        const img=document.createElement('img'); img.src=tile.dataset.full; img.alt=tile.dataset.caption||'Speed Academy athlete photo'; media.append(img);
      }
      dialog.showModal();
    }));
    const shut=()=>{const v=media.querySelector('video');if(v)v.pause();dialog.close();media.replaceChildren();};
    close?.addEventListener('click',shut);
    dialog.addEventListener('cancel',e=>{e.preventDefault();shut();});
    dialog.addEventListener('click',e=>{if(e.target===dialog)shut();});
  }
  document.querySelectorAll('[data-choice]').forEach(link=>link.addEventListener('click',()=>{
    const select=document.querySelector('#sa-inquiry-form select[name="program"]');
    if(select)select.value=link.dataset.choice;
  }));
  const form=document.querySelector('#sa-inquiry-form');
  const status=document.querySelector('#sa-inquiry-status');
  form?.addEventListener('submit',e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    const lines=['Speed Academy Athlete Inquiry','',`Parent/guardian: ${data.get('parent')}`,`Athlete first name: ${data.get('athlete')}`,`Athlete age: ${data.get('age')}`,`Program: ${data.get('program')}`,`Questions: ${data.get('notes')||'None provided'}`];
    const url=`mailto:speedacademytf@gmail.com?subject=${encodeURIComponent('Speed Academy Athlete Inquiry')}&body=${encodeURIComponent(lines.join('\n'))}`;
    status.textContent='Your email app will open with a prepared inquiry. Review it and press Send.';
    window.location.href=url;
  });
})();


// Speed Academy athlete registration -> hosted Stripe Checkout for Track Team.
// The website is static: no athlete/guardian data is sent or stored in a backend.
(() => {
 const reg=document.getElementById('sa-registration-form');
 if(!reg)return;
 const team=reg.querySelector('[name="team"]');
 const status=document.getElementById('sa-reg-status');
 const submit=document.getElementById('sa-reg-submit');
 const fallback=document.getElementById('sa-reg-fallback');
 const stripeUrl='https://buy.stripe.com/dRm9ATgvD3EWcBbfPHes001';

 const updateAction=()=>{
   submit.textContent=team.value==='Track Team'
     ? 'CONTINUE TO SECURE STRIPE CHECKOUT ↗'
     : team.value==='Competitive Team'
       ? 'PREPARE COMPETITIVE TEAM APPLICATION EMAIL ↗'
       : 'SELECT TEAM TO CONTINUE ↗';
   // Hide any old payment fallback when changing team to prevent an invite-only
   // family from accidentally following a Track Team payment link.
   fallback.hidden=true;
   status.textContent='';
 };

 const setTeam=(value)=>{
   team.value=value;
   if(value)team.dispatchEvent(new Event('change',{bubbles:true}));
 };
 document.querySelectorAll('[data-registration-team]').forEach(a=>{
   a.addEventListener('click',()=>setTeam(a.dataset.registrationTeam));
 });
 team.addEventListener('change',updateAction);
 updateAction();

 document.getElementById('sa-reg-print')?.addEventListener('click',()=>{
   status.textContent='The print dialog is opening. Choose Save as PDF to keep a completed copy for Speed Academy.';
   window.print();
 });

 reg.addEventListener('submit',e=>{
   e.preventDefault();
   fallback.hidden=true;
   if(!reg.reportValidity())return;
   if(!document.getElementById('sa-reg-ack').checked){
     status.textContent='Please confirm the parent / guardian acknowledgment.';
     return;
   }

   const d=new FormData(reg);
   const requestedTeam=String(d.get('team')||'');
   if(requestedTeam==='Track Team'){
     // Must be called directly in the submit event to avoid mobile pop-up blockers.
     // The original form tab stays open, so parents can save/print their details.
     const popup=window.open(stripeUrl,'_blank');
     if(popup){try{popup.opener=null;}catch(_){}}
     status.textContent='Secure Stripe Checkout '+(popup?'opened in a new tab.':'may have been blocked by your browser.')+
       ' Your registration details have NOT been sent. Return here and use PRINT COMPLETED FORM to save a copy for Speed Academy.';
     fallback.hidden=false;
     return;
   }

   if(requestedTeam==='Competitive Team'){
     const safe=(name)=>String(d.get(name)||'').trim().replace(/[\\r\\n]+/g,' ');
     // Only the limited inquiry is drafted; sensitive health, DOB and
     // emergency contact information never enters the mailto URL.
     const lines=[
       'Speed Academy Competitive Team — Application Inquiry','',
       'Requested team: Competitive Team (invitation only)',
       'Athlete: '+safe('first_name')+' '+safe('last_name'),
       'Guardian: '+safe('guardian'),
       'Guardian phone: '+safe('guardian_phone'),
       'Guardian email: '+safe('guardian_email'),
       'Events of interest: '+(safe('events')||'Not provided'),
       '',
       'Please review eligibility and advise on invitation/selection steps.',
       'This email is an inquiry, not a completed registration.'
     ];
     const mailto='mailto:speedacademytf@gmail.com?subject='+
       encodeURIComponent('Speed Academy Competitive Team Application Inquiry')+
       '&body='+encodeURIComponent(lines.join('\\n'));
     status.textContent='Opening an email draft. Review it and press Send. No application has been submitted automatically; no payment is required here.';
     window.location.href=mailto;
   }
 });
})();

