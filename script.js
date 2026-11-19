(() => {
  const menuButton = document.querySelector('.sa-menu-toggle');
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
  const year = document.querySelector('#current-year');
  if (year) year.textContent = new Date().getFullYear();
})();


// Photo gallery: open full-size pictures or the supplied team video.
(() => {
  const dialog = document.getElementById('gallery-lightbox');
  const mediaContainer = document.getElementById('gallery-lightbox-media');
  if (!dialog || !mediaContainer) return;
  const closeButton = dialog.querySelector('.gallery-lightbox__close');
  let lastTrigger;
  function closeGallery() {
    if (dialog.open) dialog.close();
  }
  document.querySelectorAll('.gallery-tile[data-gallery-type]').forEach(tile => {
    tile.addEventListener('click', () => {
      lastTrigger=tile;
      mediaContainer.replaceChildren();
      const source=tile.dataset.full;
      if (tile.dataset.galleryType === 'video') {
        const video=document.createElement('video');
        video.src=source;
        video.controls=true;
        video.autoplay=true;
        video.playsInline=true;
        video.preload='metadata';
        video.setAttribute('aria-label','Speed Academy athlete video');
        mediaContainer.appendChild(video);
        dialog.showModal();
        video.play().catch(() => {});
      } else {
        const img=document.createElement('img');
        img.src=source;
        img.alt=tile.dataset.alt || 'Speed Academy gallery photo';
        mediaContainer.appendChild(img);
        dialog.showModal();
      }
    });
  });
  closeButton.addEventListener('click', closeGallery);
  dialog.addEventListener('click', event => {if(event.target === dialog) closeGallery();});
  dialog.addEventListener('close', () => {
    const video=mediaContainer.querySelector('video');
    if(video){ video.pause();video.removeAttribute('src');video.load(); }
    mediaContainer.replaceChildren();
    lastTrigger?.focus();
  });
})();



// Parent inquiry: create a message on the visitor's own device; no data is stored or submitted by this site.
(() => {
  const form = document.getElementById('inquiry-form');
  if (!form) return;
  const feedback = document.getElementById('form-feedback');
  const copy = document.getElementById('copy-inquiry');
  const textButton = document.getElementById('prepare-text');
  const parent = document.getElementById('parent-name');
  const athlete = document.getElementById('athlete-name');
  const age = document.getElementById('athlete-age');
  const interest = document.getElementById('training-interest');
  const notes = document.getElementById('inquiry-notes');
  const consent = document.getElementById('inquiry-consent');
  const phone = '+14074310339';
  const academyEmail = 'speedacademytf@gmail.com';
  function message() {
    const values = [
      'Hi Coach Tevin, I would like information about Speed Academy.',
      `Parent/guardian: ${parent.value.trim()}`,
      `Athlete first name: ${athlete.value.trim()}`,
      `Age: ${age.value.trim()}`,
      `Training interest: ${interest.value}`,
      `Questions/goals: ${notes.value.trim() || 'Please share current schedule, location, fees, and availability.'}`
    ];
    return values.join('\n');
  }
  function validate() {
    feedback.textContent = '';
    if (!form.checkValidity()) {
      const firstBad = [...form.elements].find(el => el.willValidate && !el.validity.valid);
      firstBad?.focus();
      if (!consent.checked && firstBad === consent) feedback.textContent='Please confirm that you understand this is an inquiry, not enrollment.';
      else feedback.textContent='Please complete the required fields before preparing your inquiry.';
      return false;
    }
    return true;
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!validate()) return;
    const subject = `Speed Academy athlete inquiry — ${athlete.value.trim()}`;
    const url = 'mailto:' + academyEmail + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(message());
    feedback.textContent='Opening your email app with a draft to ' + academyEmail + '. Review and press Send. If it does not open, use COPY MESSAGE and email us directly.';
    window.location.href = url;
  });
  textButton.addEventListener('click', () => {
    if (!validate()) return;
    const url = 'sms:' + phone + '?body=' + encodeURIComponent(message());
    feedback.textContent='Opening your messaging app. Review your prepared text and press Send. If it does not open, use COPY MESSAGE and text (407) 431-0339.';
    window.location.href = url;
  });
  copy.addEventListener('click', async () => {
    if (!validate()) return;
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(message());
      else {
        const textarea=document.createElement('textarea');
        textarea.value=message();document.body.appendChild(textarea);textarea.select();
        if (!document.execCommand('copy')) throw new Error('copy unavailable');
        textarea.remove();
      }
      feedback.textContent='Inquiry copied. Paste it into a text to (407) 431-0339 or an email to ' + academyEmail + ', then press Send.';
    } catch (error) {
      feedback.textContent='Copy is unavailable in this browser. Use PREPARE EMAIL or PREPARE TEXT, or call Coach Tevin at (407) 431-0339.';
    }
  });
})();

// Hero video runs only once. Hold last frame; never loop.
(() => { const hero=document.querySelector('.hero-logo__video'); if(!hero)return; hero.loop=false; if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){ hero.pause(); return; } hero.addEventListener('ended',()=>{hero.pause();}); })();


// Preselect the corresponding team when a parent clicks a team-specific inquiry link.
(() => {
  const interest = document.getElementById('training-interest');
  if (!interest) return;
  document.querySelectorAll('[data-program-choice]').forEach(link => {
    link.addEventListener('click', () => {
      const value = link.getAttribute('data-program-choice');
      if ([...interest.options].some(option => option.value === value)) interest.value = value;
    });
  });
})();
