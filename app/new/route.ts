// Serve the standalone scroll scene without inheriting the homepage layout or its CSS.
export const dynamic = "force-static";

export function GET() {
  return new Response(documentMarkup, {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}

const documentMarkup = String.raw`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Team Hair Pro — Signature</title>
<meta name="robots" content="noindex">
<link rel="stylesheet" href="/thp-preview/scene.css?v=3">
</head>
<body>
<main>
<video playsinline muted preload="auto" poster="/thp-preview/intro.jpg" data-src="/thp-preview/motion.mp4">
</video>
<canvas role="img" aria-label="Team Hair Pro logo transforms into scissors, a ring dryer and a flat iron">
</canvas>
<div class="snap" aria-hidden="true"></div>
<div class="snap" aria-hidden="true"></div>
<div class="snap" aria-hidden="true"></div>
<div class="snap" aria-hidden="true"></div>
</main>
<header>
<a href="tel:+12019271711" title="201-927-1711">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3h4l2 5-2.5 2.5q2 4 6 6L16 14l5 2v4q0 2-4 1C9 19 5 15 3 7Q2 3 4 3Z"/></svg>Call Us</a>
<a href="https://www.instagram.com/teamhairpro/" target="_blank" rel="noopener" title="@teamhairpro">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.5"/><circle cx="17.5" cy="6.5" r=".55"/></svg>Instagram</a>
<a id="reserve" href="https://www.vagaro.com/teamhairpro/services"><svg aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="24" height="23" rx="6"/><path d="M10 3v6M20 3v6M4 13h22M10 21l3.4 3.2L20 18"/><path fill="#fff1b6" stroke="none" d="M27 0q0 5 5 6-5 1-5 6-1-5-6-6 5-1 6-6"/></svg>Book Now
</a>
</header>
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
<section hidden>
<details name="services" open>
<summary>Styling & Finish</summary>
<div class="rows">
<details>
<summary>
<span>Blow Dry</span>
<small>30 min</small>
<b>$50</b>
</summary>
<p>A professional wash-and-blowout service using expert brushwork to deliver smooth body, movement, and a refined finish.</p>
</details>
<details>
<summary>
<span>Blow Dry</span>
<small>45 min</small>
<b>$75</b>
</summary>
<p>An extended blowout session for extra detailing, sleekness, and shine—ideal before events or when you want a long-lasting polished style.</p>
</details>
<details>
<summary>
<span>Blow Dry with Iron</span>
<small>45 min</small>
<b>$75</b>
</summary>
<p>A smooth blow-dry enhanced with precision iron finishing for a sleek, glossy result with elevated definition and hold.</p>
</details>
<details>
<summary>
<span>Updo</span>
<small>60 min</small>
<b>$150</b>
</summary>
<p>An elegant, occasion-focused updo designed for weddings, celebrations, and formal events with secure structure and refined detail.</p>
</details>
</div>
</details>
<details name="services" >
<summary>Haircuts</summary>
<div class="rows">
<details>
<summary>
<span>Men's Haircut</span>
<small>30 min</small>
<b>$45</b>
</summary>
<p>A tailored men's haircut crafted to suit your features, routine, and personal style with clean, intentional finishing.</p>
</details>
<details>
<summary>
<span>Women's Haircut</span>
<small>60 min</small>
<b>$120</b>
</summary>
<p>A personalized haircut and shape refinement designed to complement your face shape and support versatile at-home styling.</p>
</details>
<details>
<summary>
<span>Girl's Haircut (Ages 10–15)</span>
<small>45 min</small>
<b>$70</b>
</summary>
<p>A gentle, age-appropriate haircut for young guests with attention to comfort, natural movement, and easy maintenance.</p>
</details>
<details>
<summary>
<span>Clean-Up Cut</span>
<small>30 min</small>
<b>$70</b>
</summary>
<p>A quick refresh trim to maintain your current shape, remove split ends, and keep hair looking healthy and polished between major cuts.</p>
</details>
</div>
</details>
<details name="services" >
<summary>Color Services</summary>
<div class="rows">
<details>
<summary>
<span>L'Oréal INOA Color</span>
<small>75 min</small>
<b>$120</b>
</summary>
<p>A premium INOA color application for rich, even tone and luminous shine while helping preserve overall hair comfort.</p>
</details>
<details>
<summary>
<span>L'Oréal Majirel Color</span>
<small>75 min</small>
<b>$100</b>
</summary>
<p>Long-wear Majirel color service delivering vibrant depth, dependable coverage, and a smooth, radiant finish.</p>
</details>
<details>
<summary>
<span>Highlights</span>
<small>180 min</small>
<b>$225–$350</b>
</summary>
<p>A dimensional highlighting service to add brightness and movement with a customized placement strategy.<em>Consultation required</em>
</p>
</details>
<details>
<summary>
<span>Balayage</span>
<small>180 min</small>
<b>$225–$350</b>
</summary>
<p>A soft, blended balayage technique for natural-looking transitions, depth, and lived-in elegance.<em>Consultation required</em>
</p>
</details>
<details>
<summary>
<span>Partial Highlights</span>
<small>120 min</small>
<b>$225</b>
</summary>
<p>Targeted highlights focused on key zones for subtle brightness and dimension without a full-head color commitment.<em>Consultation required</em>
</p>
</details>
<details>
<summary>
<span>Partial Balayage</span>
<small>120 min</small>
<b>$225</b>
</summary>
<p>Selective balayage placement that softly lifts and contours specific areas for a naturally enhanced result.<em>Consultation required</em>
</p>
</details>
</div>
</details>
<details name="services" >
<summary>Treatments</summary>
<div class="rows">
<details>
<summary>
<span>Nourishing Treatment</span>
<small>15 min</small>
<b>$35</b>
</summary>
<p>A conditioning boost that improves softness, shine, and manageability while supporting healthier-looking hair.</p>
</details>
<details>
<summary>
<span>Keratin Complex</span>
<small>180 min</small>
<b>$350</b>
</summary>
<p>A smoothing treatment to reduce frizz, enhance shine, and improve daily styling control with lasting results.</p>
</details>
</div>
</details>
</section>
<section class="profile" hidden>
<img alt="Andy Celik" src="/thp-preview/andy.png">
<div>
<h2>Andy Celik</h2>
<p>Hair stylist</p>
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
<script src="/thp-preview/scene.js?v=3">
</script>
</body>
</html>`;
