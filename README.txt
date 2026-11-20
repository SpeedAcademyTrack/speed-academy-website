SPEED ACADEMY — RESTORED CLASSIC WORKING VERSION

Based directly on Speed_Academy_One_Line_Updated.zip, the earlier website with
its aqua stadium hero, original athlete animation and one-line banner.

Preserved from older design:
- Header-free athlete/stadium hero and baked-in GET STARTED graphic
- Original aqua/graphite colors, typography, Why Families Choose and Training cards
- Original action links and single-page site structure

Maintenance and previously requested features carried forward:
- Removed green star from mission banner; widened one-line statement
- Original six-frame GIF now plays ONCE, then holds its last frame.
  (GIF source pixels unchanged; source GIF is 553×462, not native HD.)
- Track Team ($300) and Competitive Team program details
- Stripe-hosted Track Team payment: https://buy.stripe.com/dRm9ATgvD3EWcBbfPHes001
- Featured Track Registration ad, six team photos, and one video
- Program highlights and recognition logos
- Current public email speedacademytf@gmail.com, Coach Tevin phone (407) 431-0339
- Parent inquiry form launches the user's email client; it does not submit automatically

IMPORTANT BEFORE ANNOUNCING A NEW SEASON:
- Your supplied January 11, 2026 first practice date is in the past.
  Please confirm the intended date and update both program cards before promoting.
- Your previously supplied '1 hr' highlight differs from these teams' 90-minute practice durations.
  We preserve the original highlight with an explanatory note on phones.
- Confirm Stripe displays the intended $300 charge, and whether the program is currently accepting payment.
- GitHub Pages publishing requires uploading site files to the repository root.

Files in this folder (index.html, styles.css, script.js, assets/) should all be
uploaded together to the repository root. The browser-visible page is index.html.


Nov 20 update: The actual GET STARTED link is now positioned in the aqua mission banner on the right, where requested. The baked-in CTA on the classic hero GIF has been covered using matching stadium track texture while keeping the classic athlete animation, with no looping.


ATHLETE REGISTRATION FORM (new)
- Added a complete online-printable athlete intake form at index.html#registration.
- Athlete details, school/experience, team choice, two parent contacts, emergency contact, and clothing sizes.
- Parents may print a completed form, download a blank two-page PDF, or prepare a limited registration inquiry email.
- Email preparation does not transmit medical, date-of-birth, or emergency information.
- No backend / automatic submissions / online enrollment processing is connected.
- The existing $300 Track Team Stripe link is separate; Competitive Team remains apply/invite only.
- The first-practice date was previously listed as January 11, 2026 (historical); verify the current season before publishing new dates.


FORM-TO-STRIPE CHECKOUT (latest update)
- Track Team program card now sends parents to #registration first.
- Completing required fields and submitting the Track Team registration form
  opens https://buy.stripe.com/dRm9ATgvD3EWcBbfPHes001 in a new browser tab.
- If a pop-up is blocked, the page reveals a fallback Stripe checkout link.
- The form stays in the original tab so parents can print/save their copy.
- No registration details are transmitted to Stripe or Speed Academy by this
  static form. Payment does NOT mean successful registration. To automatically
  save enrollment data or tie it to a Stripe payment, integrate a secure backend
  and Stripe webhook with a verified enrollment record; do not collect private
  athlete details in client-only browser storage.
- Competitive Team selection changes the submit button to prepare an inquiry
  email and NEVER opens a payment link.
- Verify that the linked Stripe checkout displays the intended $300 before
  accepting actual payments.

Updated: aqua banner FIND YOUR NEXT LEVEL headline auto-fits to the space left of the GET STARTED button; rest of site unchanged.

2026-11-20: Repaired mobile aqua banner overlap. The headline and GET STARTED button use separate grid rows for screens under 920px, no JS autosizing.
 
Mobile-banner update:
- At widths of 700px or less, the supplied banner artwork replaces the prior
  mobile stacked layout: FIND YOUR NEXT LEVEL left; GET STARTED right.
- The visible graphic is an image; an accessible interactive HTML link overlays
  the button and links to the athlete registration form.
- At 701px and wider the existing desktop/tablet design is unchanged.
- Stripe checkout and the existing registration form remain unchanged.

Desktop full-width fix: the stadium hero now uses a wide no-loop MP4 made from the original athlete/SA animation; no empty blue margins. Mobile still uses original animated GIF and supplied mobile banner.
