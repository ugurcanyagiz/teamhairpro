// Shared by the production homepage and its non-indexed preview.
export function salonDocument(preview = false) {
  const metadata = preview
    ? '<meta name="robots" content="noindex">'
    : '<link rel="canonical" href="https://www.teamhairpro.com/">';
  return String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#fee9df">
<title>TeamHairPro | Luxury Hair Salon</title>
<meta name="description" content="Premium cuts, color, and styling with a calm, modern salon experience.">
${metadata}
<link rel="preload" as="image" href="/thp-preview/tools-alpha.webp" media="(max-width: 740px), (any-pointer: coarse)">
<link rel="stylesheet" href="/thp-preview/scene.css?v=14">
</head>
<body>
<main>
<video playsinline muted preload="auto" poster="/thp-preview/intro.jpg" data-src="/thp-preview/motion.mp4">
</video>
<canvas role="img" aria-label="Team Hair Pro logo transforms into scissors, a ring dryer and a flat iron">
</canvas>
</main>
<header>
<nav class="contact" aria-label="Contact Team Hair Pro">
<a class="social call" href="tel:+12019271711" title="201-927-1711" aria-label="Call Us">
<svg aria-hidden="true" viewBox="0 0 28 28">
<path d="M5.3 4.5c1.3-1.1 3.2-1.4 4.1.2l2.2 4.6c.4.9.2 1.7-.6 2.4l-1.4 1.2a16 16 0 0 0 5.5 5.5l1.2-1.4c.7-.8 1.5-1 2.4-.6l4.6 2.2c1.6.9 1.3 2.8.2 4.1-1.3 1.5-3.2 2-5.4 1.4A21.6 21.6 0 0 1 3.9 9.9c-.6-2.2-.1-4.1 1.4-5.4Z"/>
<path class="signal" d="M17.7 4.2a7.8 7.8 0 0 1 6.1 6.1"/>
<circle class="pivot" cx="18.2" cy="9.8" r="1.65"/>
</svg>
</a>
<a class="social instagram" href="https://www.instagram.com/teamhairpro/" target="_blank" rel="noopener" title="@teamhairpro" aria-label="Instagram">
<svg aria-hidden="true" viewBox="0 0 28 28">
<rect x="3.6" y="3.6" width="20.8" height="20.8" rx="6.4"/>
<circle cx="14" cy="14" r="4.95"/>
<circle class="pivot" cx="20.15" cy="7.95" r="1.65"/>
</svg>
</a>
</nav>
<a id="reserve" href="https://www.vagaro.com/teamhairpro/services"><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="24" height="23" rx="6"/><path d="M10 3v6M20 3v6M4 13h22M10 21l3.4 3.2L20 18"/><path fill="#fff1b6" stroke="none" d="M27 0q0 5 5 6-5 1-5 6-1-5-6-6 5-1 6-6"/></svg>Book Now
</a>
</header>
<button id="gallery" aria-haspopup="dialog" aria-controls="gallerySheet" aria-expanded="false">
<svg viewBox="0 0 36 32" aria-hidden="true">
 <rect x="4" y="6" width="18" height="21" rx="3" fill="#bd816d" stroke="#fff7ed" transform="rotate(-17 13 17)"/>
 <rect x="9" y="4" width="18" height="22" rx="3" fill="#fc855d" stroke="#fff7ed" transform="rotate(-6 18 15)"/>
 <g transform="rotate(8 23 16)">
  <rect x="14" y="5" width="18" height="22" rx="3" fill="#eb5966" stroke="#fffaf4"/>
  <circle cx="26.6" cy="10.4" r="1.9" fill="#fff7ef"/>
  <path d="m16 22 4-6 3.5 4 2-2.5L30 23H16Z" fill="#fff5ea"/>
 </g>
</svg>
<span>Gallery</span>
<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m3 10 5-5 5 5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
</button>
<dialog id="gallerySheet" aria-labelledby="galleryName">
 <div class="gallery-head">
  <button id="grip" aria-label="Expand gallery" aria-expanded="false"><span></span></button>
  <div class="gallery-bar">
   <h2 id="galleryName">Gallery</h2>
   <a href="https://www.instagram.com/teamhairpro/" rel="noopener noreferrer" target="_blank">@teamhairpro ↗</a>
   <button id="closeGallery" aria-label="Close gallery">×</button>
  </div>
 </div>
 <div class="gallery-scroll">
  <div id="igStatus" role="status">
   <p>Loading Instagram…</p>
   <button hidden id="retryGallery">Try again</button>
  </div>
  <div id="igMount"></div>
  <a id="igMore" href="https://www.instagram.com/teamhairpro/" target="_blank" rel="noopener noreferrer" aria-label="Click For More on Instagram, @teamhairpro">
   <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.6" cy="6.5" r="1.25" fill="currentColor" stroke="none"/>
   </svg>
   <span>Click For More</span>
   <svg width="30" height="30" viewBox="0 0 30 30" fill="none" aria-hidden="true">
    <circle cx="15" cy="15" r="15" fill="#fff" fill-opacity=".18"/>
    <path d="M10 20 20 10M10 10h10v10" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
   </svg>
  </a>
 </div>
</dialog>
<button id="next" aria-label="Next scene">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9L12 16L19 9"/></svg>
</button>
<footer>
<div class="track">
<div class="set">
<img alt="Wella" src="/thp-preview/partner-4.svg">
<img alt="L’Oréal" src="/thp-preview/partner-5.svg">
<img alt="Redken" src="/thp-preview/partner-6.svg">
<img alt="Kérastase" src="/thp-preview/partner-7.svg">
<img alt="Olaplex" src="/thp-preview/partner-8.svg">
<img alt="Majirel" src="/thp-preview/partner-9.svg">
</div>
<div class="set" aria-hidden="true">
<img alt="Wella" src="/thp-preview/partner-4.svg">
<img alt="L’Oréal" src="/thp-preview/partner-5.svg">
<img alt="Redken" src="/thp-preview/partner-6.svg">
<img alt="Kérastase" src="/thp-preview/partner-7.svg">
<img alt="Olaplex" src="/thp-preview/partner-8.svg">
<img alt="Majirel" src="/thp-preview/partner-9.svg">
</div>
</div>
</footer>
<button id="hit" disabled aria-controls="panel">
</button>
<button id="back" aria-label="Close">×</button>
<aside id="panel" aria-label="Category details" aria-hidden="true" inert>
<section class="catalog" hidden>
<details name="services">
<summary><span>Styling &amp; Care</span><small>5</small></summary>
<div class="rows">
<details>
<summary><span>Blow-Dry <small>30 min</small></span><b>$50</b></summary>
<p>A brush blowout for a smooth finish. The salon currently has no stylist specializing in Afro-textured hair.</p>
</details>
<details>
<summary><span>Blow-Dry <small>45 min</small></span><b>$75</b></summary>
<p>A longer appointment for a polished blowout. The salon currently has no stylist specializing in Afro-textured hair.</p>
</details>
<details>
<summary><span>Blow-Dry with Iron</span><b>$75</b></summary>
<p>A blowout finished with an iron for extra definition and shine.</p>
</details>
<details>
<summary><span>Updo</span><b>$150</b></summary>
<p>An upstyle for weddings, proms and formal occasions.</p>
</details>
<details>
<summary><span>Vitamino Color Treatment</span><b>$35</b></summary>
<p>L’Oréal Professionnel Vitamino Color Spectrum softens color-treated hair with controlled heat. Available on its own or with a cut, color or blowout.</p>
</details>
</div>
</details>
<details name="services">
<summary><span>Color</span><small>3</small></summary>
<div class="rows">
<details>
<summary><span>L’Oréal INOA</span><b>$120</b></summary>
<p>Change your shade or cover gray hair.</p>
</details>
<details>
<summary><span>L’Oréal Majirel</span><b>$100</b></summary>
<p>Long-lasting color with rich coverage and shine.</p>
</details>
<details>
<summary><span>Double Process Color</span><b>$250</b></summary>
<p>Hair is lightened first, then a new shade is applied.</p>
</details>
</div>
</details>
<details name="services">
<summary><span>Haircuts</span><small>3</small></summary>
<div class="rows">
<details>
<summary><span>Women’s Haircut</span><b>$120</b></summary>
<p>A personalized cut shaped around your features, style and daily routine.</p>
</details>
<details>
<summary><span>Men’s Haircut</span><b>Ask for price</b></summary>
<p>A cut tailored to your preferences. Call the salon for pricing. <a href="tel:+12019271711">201-927-1711</a></p>
</details>
<details>
<summary><span>Girls’ Haircut</span><b>$70</b></summary>
<p>A gentle, age-appropriate cut for younger clients.</p>
</details>
</div>
</details>
<details name="services">
<summary><span>Highlights &amp; Balayage</span><small>4</small></summary>
<div class="rows">
<details>
<summary><span>Highlights</span><b>$350</b></summary>
<p>Highlights add brightness and contrast throughout the hair.</p>
</details>
<details>
<summary><span>Partial Highlights</span><b>$225</b></summary>
<p>Lighten selected sections for subtle contrast.</p>
</details>
<details>
<summary><span>Balayage</span><b>$350</b></summary>
<p>Hand-painted color creates a soft blend that grows out naturally.</p>
</details>
<details>
<summary><span>Partial Balayage</span><b>$225</b></summary>
<p>Hand-painted accents brighten selected areas.</p>
</details>
</div>
</details>
<details name="services">
<summary><span>Thermal Straightening</span><small>1</small></summary>
<div class="rows">
<details>
<summary><span>Keratin Complex</span><b>$350</b></summary>
<p>A keratin smoothing treatment for frizz control and shine.</p>
</details>
</div>
</details>
<details name="services">
<summary><span>Extensions</span><small>1</small></summary>
<div class="rows">
<details>
<summary><span>Extension Removal</span><b>$200</b></summary>
<p>Removal of existing hair extensions.</p>
</details>
</div>
</details>
</section>
<section class="profile" hidden>
<img alt="Andy Celik" src="/thp-preview/andy.png">
<div>
<h2>Andy Celik</h2>
<p>Hair stylist</p>
<a class="stylist-ig" href="https://www.instagram.com/andyhairpro/" target="_blank" rel="noopener noreferrer" aria-label="Andy Celik on Instagram, @andyhairpro">
<svg aria-hidden="true" viewBox="0 0 28 28">
<rect x="3.6" y="3.6" width="20.8" height="20.8" rx="6.4"/>
<circle cx="14" cy="14" r="4.95"/>
<circle class="pivot" cx="20.15" cy="7.95" r="1.65"/>
</svg>
<span>@andyhairpro</span>
</a>
<a href="tel:+12019271711">Call the salon ↗</a>
</div>
</section>
<section hidden>
<h2>Team Hair Pro</h2>
<p>Our salon in Tenafly brings hair styling, skincare and self-care together in one place. Tell us how you wear your hair day to day, and we’ll help you choose a cut, color or treatment that fits your routine.</p>
<p class="location">9 W Railroad Ave<br>Tenafly, NJ 07670</p>
<a href="tel:+12019271711">201-927-1711 ↗</a>
</section>
</aside>
<script src="/thp-preview/scene.js?v=13">
</script>
</body>
</html>`;

}

