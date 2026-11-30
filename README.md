# Mahesh — MBA Portfolio

A responsive, single-page portfolio built with HTML, CSS and vanilla JavaScript. Theme: white, soft grey and blue.

## Run locally
Open `index.html` in a browser, or use VS Code's Live Server extension.

## Before publishing
1. Replace the `KM` placeholder in the hero with your photo (see below).
2. Replace `YOUR_EMAIL@example.com` in `index.html` with your email.
3. Add your LinkedIn URL and resume link when ready.
4. Check the dates and descriptions against your latest resume.

## Add your photo
Put your image in this folder as `profile.jpg`. In `index.html`, replace:
`<div class="profile-placeholder"><span>KM</span><small>YOUR PHOTO<br>GOES HERE</small></div>`
with:
`<img class="profile-photo" src="profile.jpg" alt="Mahesh Singh">`
Then add this to `style.css`:
`.profile-photo{width:220px;height:270px;object-fit:cover;position:relative;z-index:2;box-shadow:18px 18px 0 #d9e6f2}`

## Interactive elements
- Scroll progress indicator and reveal-on-scroll animations
- Responsive mobile navigation
- Project category filters and project detail modals
- Radar chart (Chart.js) showing qualitative self-assessment, not formal scores
- Hover interactions and responsive layouts

The radar values are illustrative self-assessment placeholders. Adjust them to reflect your own confidence, or remove the chart if you prefer not to show ratings.

## Certifications gallery
The Certifications section appears immediately after Education and contains eight certificate photo cards with alternating cool blue, slate, silver and navy themes. Cards have subtle motion, image hover effects and category filters. Clicking **View certificate** opens the details plus a photo gallery of the moment you received that certificate (not just a scan of the certificate).

To add your own certificate photos, place them in the `certificates` folder with these names: `certificate-01.jpg` through `certificate-08.jpg`. Then edit the matching card in `index.html` to update its title, issuing organisation and completion date. If your images are PNG files, update both the card image `src` and the `data-cert-image` value to `.png`.

## Experience-to-certificate links
Each experience card includes a **View related certificate** link:
- JCRE Skills Solutions → `#cert-01`
- Thangjam Agro Industries Pvt. Ltd. → `#cert-02`
- The Times of India → `#cert-03`

These currently point to the first three certificate cards as placeholders. Once you add your real certificate photos and details, you can change the `href="#cert-0X"` in the relevant experience card in `index.html` to point to whichever certificate belongs to that experience. For example, `href="#cert-05"` links to certificate 5.

## Motion and interactions
The experience timeline now has smoother reveal, hover and link animations. Skill cards animate into view, their contents expand/collapse smoothly, and skill chips have subtle hover motion. Motion is automatically reduced for visitors who have reduced-motion enabled in their device settings.


## Add photos from when you received each certificate
Put the receiving-day photos in the `receiving-photos` folder. Use these filenames for the first photo of each certificate:
- `received-01-1.jpg` through `received-08-1.jpg`

The **View certificate** button opens a popup showing the receiving-day photo alongside the certificate details. If you have multiple photos for one certificate, open that certificate's button in `index.html` and add comma-separated paths to its `data-received-photos` value. Example:
`data-received-photos="receiving-photos/received-01-1.jpg,receiving-photos/received-01-2.jpg,receiving-photos/received-01-3.jpg"`
The popup will show Previous/Next controls automatically when there is more than one photo. JPG, PNG and WEBP are supported; if you use another extension, update the matching path in `index.html`.


### Resume button
The homepage includes a **View my resume** button. The button opens `resume1.pdf` in a new browser tab. Keep the PDF in the same folder as `index.html` when publishing the website. Replace `resume1.pdf` with a newer PDF using the same filename to update the resume without changing the button.


## New: fun & interactive layer
Soft cursor glow, typewriter hero line, scrollspy nav, back-to-top button, looping marquee, animated counters, 3D card tilt, hero parallax, magnetic buttons and sparkle bursts on chips/filters (click the "M." logo too). Respects reduced-motion and touch devices.

## New: Yuki jewellery spotlight (Selected Work)
Below the project cards: a draggable ordinary-vs-Yuki tarnish slider (illustrative), and tabs for Story, Approach, Numbers and Learnings. Edit the text in `index.html` inside `<div class="spotlight">`. The revenue figure is `data-target="12500"` on `#yukiRevenue`. Add real product names, photos, orders or customer numbers once you have them.
