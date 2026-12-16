// Dibuat otomatis oleh scripts/extract-content.mjs. Jangan diedit manual.
import type { PageTemplate } from "../lib/site-types";

export const pages: Record<string, PageTemplate> = {
 "index": {
  "id": "index",
  "label": "Beranda",
  "out": "index.html",
  "htmlAttrs": " lang=\"en\" data-lang=\"en\"",
  "bodyAttrs": "",
  "head": "\r\n<meta charset=\"UTF-8\">\r\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\r\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\r\n<link href=\"https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap\" rel=\"stylesheet\">\r\n<link rel=\"stylesheet\" href=\"css/styles.css\">\r\n<link rel=\"stylesheet\" href=\"css/redesign.css\">\n{{seo}}\n",
  "body": "\r\n<header>\r\n<nav class=\"wrap\">\r\n<div class=\"brand\"><span class=\"mark\">MA</span> Muhammad Aslambik</div>\r\n<div class=\"navlinks\">{{menu:header}}</div>\r\n<div class=\"navright\">\r\n<span class=\"status-pill\"><span class=\"dot\"></span>{{t:index.header.t1}}</span>\r\n<div class=\"lang-toggle\">\r\n<button type=\"button\" data-setlang=\"en\">EN</button>\r\n<button type=\"button\" data-setlang=\"id\">ID</button>\r\n</div>\r\n<a href=\"{{a:index.header.a1}}\" class=\"btn\">{{t:index.header.t2}}</a>\r\n</div>\r\n<button class=\"navmenu-toggle\" type=\"button\" aria-label=\"Open navigation menu\" aria-expanded=\"false\" aria-controls=\"mobile-menu\">\r\n<span></span><span></span><span></span>\r\n</button>\r\n</nav>\r\n<div class=\"mobile-menu\" id=\"mobile-menu\">\r\n<div class=\"mobile-menu-inner\">\r\n<div class=\"navlinks-mobile\">\r\n<a href=\"{{a:index.header.a2}}\" data-navlink>{{t:index.header.t3}}</a>\r\n<a href=\"{{a:index.header.a3}}\" data-navlink>{{t:index.header.t4}}</a>\r\n<a href=\"{{a:index.header.a4}}\" data-navlink>{{t:index.header.t5}}</a>\r\n<a href=\"{{a:index.header.a5}}\" data-navlink>{{t:index.header.t6}}</a>\r\n<a href=\"{{a:index.header.a6}}\" data-navlink>{{t:index.header.t7}}</a>\r\n</div>\r\n<div class=\"mobile-controls\">\r\n<div class=\"lang-toggle\">\r\n<button type=\"button\" data-setlang=\"en\">EN</button>\r\n<button type=\"button\" data-setlang=\"id\">ID</button>\r\n</div>\r\n<a href=\"{{a:index.header.a7}}\" class=\"btn\">{{t:index.header.t8}}</a>\r\n</div>\r\n</div>\r\n</div>\r\n</header>\r\n\r\n<main>\r\n<!-- HERO -->\r\n<section class=\"hero\" id=\"home\">\r\n<div class=\"wrap\">\r\n<div class=\"hero-top\">\r\n<div class=\"hero-copy\">\r\n<h1 class=\"headline\">\r\n{{t:index.home.t1}}\r\n</h1>\r\n<p class=\"lede hero-description\">\r\n{{t:index.home.t2}}\r\n</p>\r\n<div class=\"hero-cta\">\r\n<a href=\"{{a:index.home.a1}}\" class=\"btn\">{{t:index.home.t3}}</a>\r\n<a href=\"{{a:index.home.a2}}\" class=\"btn btn-ghost\">{{t:index.home.t4}}</a>\r\n</div>\r\n</div>\r\n<div class=\"hero-photo\">\r\n<div class=\"hero-photo-glow\"></div>\r\n<img src=\"{{a:index.home.a3}}\" alt=\"Muhammad Aslambik\" loading=\"lazy\">\r\n<span class=\"hero-photo-badge\">Muhammad Aslambik</span>\r\n</div>\r\n</div>\r\n<div class=\"flow-card\">\r\n<div class=\"flow-topbar\">\r\n<span>{{t:index.home.t5}}</span>\r\n<span class=\"live flow-live-label\"><span class=\"dot\"></span>{{t:index.home.t6}}</span>\r\n</div>\r\n<div class=\"flow-canvas\">\r\n<svg viewBox=\"0 0 1120 210\" xmlns=\"http://www.w3.org/2000/svg\" aria-label=\"Live CV screening workflow\">\r\n<defs>\r\n  <filter id=\"workflowGlow\" x=\"-80%\" y=\"-80%\" width=\"260%\" height=\"260%\">\r\n    <feGaussianBlur stdDeviation=\"4\" result=\"blur\"/>\r\n    <feMerge><feMergeNode in=\"blur\"/><feMergeNode in=\"SourceGraphic\"/></feMerge>\r\n  </filter>\r\n  <filter id=\"nodeGlow\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\">\r\n    <feGaussianBlur stdDeviation=\"2\" result=\"blur\"/>\r\n    <feMerge><feMergeNode in=\"blur\"/><feMergeNode in=\"SourceGraphic\"/></feMerge>\r\n  </filter>\r\n  <filter id=\"packetGlow\" x=\"-300%\" y=\"-300%\" width=\"600%\" height=\"600%\">\r\n    <feGaussianBlur stdDeviation=\"3\" result=\"blur\"/>\r\n    <feMerge><feMergeNode in=\"blur\"/><feMergeNode in=\"SourceGraphic\"/></feMerge>\r\n  </filter>\r\n\r\n  <marker id=\"arrowMain\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\">\r\n    <path d=\"M0,0 L8,4 L0,8 Z\" fill=\"#5EEAD4\"/>\r\n  </marker>\r\n  <marker id=\"arrowPass\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\">\r\n    <path d=\"M0,0 L8,4 L0,8 Z\" fill=\"#FFB454\"/>\r\n  </marker>\r\n  <marker id=\"arrowReject\" markerWidth=\"8\" markerHeight=\"8\" refX=\"7\" refY=\"4\" orient=\"auto\">\r\n    <path d=\"M0,0 L8,4 L0,8 Z\" fill=\"#F0876B\"/>\r\n  </marker>\r\n</defs>\r\n\r\n<!-- Main workflow: Form → File Size Validation → Duplicate Check → Extract CV → AI Agent -->\r\n<path id=\"path-form-validation\" class=\"flow-path flow-path-main\" d=\"M110 80 H160\" marker-end=\"url(#arrowMain)\"/>\r\n<path id=\"path-validation-duplicate\" class=\"flow-path flow-path-main\" d=\"M310 80 H360\" marker-end=\"url(#arrowMain)\"/>\r\n<path id=\"path-duplicate-extract\" class=\"flow-path flow-path-main\" d=\"M510 80 H560\" marker-end=\"url(#arrowMain)\"/>\r\n<path id=\"path-extract-ai\" class=\"flow-path flow-path-main\" d=\"M710 80 H760\" marker-end=\"url(#arrowMain)\"/>\r\n\r\n<!-- Branches -->\r\n<path id=\"path-pass\" class=\"flow-path flow-path-pass\" d=\"M860 80 C900 80 900 55 940 55\" marker-end=\"url(#arrowPass)\"/>\r\n<path id=\"path-reject\" class=\"flow-path flow-path-reject\" d=\"M860 80 C900 80 900 125 940 125\" marker-end=\"url(#arrowReject)\"/>\r\n\r\n<!-- Soft glow behind every active route -->\r\n<path class=\"flow-path-glow\" stroke=\"#5EEAD4\" d=\"M110 80 H160\"/>\r\n<path class=\"flow-path-glow\" stroke=\"#5EEAD4\" d=\"M310 80 H360\"/>\r\n<path class=\"flow-path-glow\" stroke=\"#5EEAD4\" d=\"M510 80 H560\"/>\r\n<path class=\"flow-path-glow\" stroke=\"#5EEAD4\" d=\"M710 80 H760\"/>\r\n<path class=\"flow-path-glow\" stroke=\"#FFB454\" d=\"M860 80 C900 80 900 55 940 55\"/>\r\n<path class=\"flow-path-glow\" stroke=\"#F0876B\" d=\"M860 80 C900 80 900 125 940 125\"/>\r\n\r\n<!-- Animated trails make each workflow connection look active -->\r\n<path class=\"flow-packet-trail main\" d=\"M110 80 H160\"/>\r\n<path class=\"flow-packet-trail main\" d=\"M310 80 H360\"/>\r\n<path class=\"flow-packet-trail main\" d=\"M510 80 H560\"/>\r\n<path class=\"flow-packet-trail main\" d=\"M710 80 H760\"/>\r\n<path class=\"flow-packet-trail pass\" d=\"M860 80 C900 80 900 55 940 55\"/>\r\n<path class=\"flow-packet-trail reject\" d=\"M860 80 C900 80 900 125 940 125\"/>\r\n\r\n<!-- Moving data packets -->\r\n<circle class=\"flow-packet flow-packet-main\" r=\"4\">\r\n  <animateMotion dur=\"1.1s\" repeatCount=\"indefinite\"><mpath href=\"#path-form-validation\"/></animateMotion>\r\n</circle>\r\n<circle class=\"flow-packet flow-packet-main\" r=\"4\">\r\n  <animateMotion dur=\"1.1s\" repeatCount=\"indefinite\" begin=\"-.55s\"><mpath href=\"#path-form-validation\"/></animateMotion>\r\n</circle>\r\n\r\n<circle class=\"flow-packet flow-packet-main\" r=\"4\">\r\n  <animateMotion dur=\"1.1s\" repeatCount=\"indefinite\" begin=\"-.2s\"><mpath href=\"#path-validation-duplicate\"/></animateMotion>\r\n</circle>\r\n<circle class=\"flow-packet flow-packet-main\" r=\"4\">\r\n  <animateMotion dur=\"1.1s\" repeatCount=\"indefinite\" begin=\"-.75s\"><mpath href=\"#path-validation-duplicate\"/></animateMotion>\r\n</circle>\r\n\r\n<circle class=\"flow-packet flow-packet-main\" r=\"4\">\r\n  <animateMotion dur=\"1.1s\" repeatCount=\"indefinite\" begin=\"-.4s\"><mpath href=\"#path-duplicate-extract\"/></animateMotion>\r\n</circle>\r\n<circle class=\"flow-packet flow-packet-main\" r=\"4\">\r\n  <animateMotion dur=\"1.1s\" repeatCount=\"indefinite\" begin=\"-.95s\"><mpath href=\"#path-duplicate-extract\"/></animateMotion>\r\n</circle>\r\n\r\n<circle class=\"flow-packet flow-packet-main\" r=\"4\">\r\n  <animateMotion dur=\"1.1s\" repeatCount=\"indefinite\" begin=\"-.65s\"><mpath href=\"#path-extract-ai\"/></animateMotion>\r\n</circle>\r\n<circle class=\"flow-packet flow-packet-main\" r=\"4\">\r\n  <animateMotion dur=\"1.1s\" repeatCount=\"indefinite\" begin=\"-.1s\"><mpath href=\"#path-extract-ai\"/></animateMotion>\r\n</circle>\r\n\r\n<circle class=\"flow-packet flow-packet-pass\" r=\"4\">\r\n  <animateMotion dur=\"1.25s\" repeatCount=\"indefinite\" begin=\"-.35s\"><mpath href=\"#path-pass\"/></animateMotion>\r\n</circle>\r\n<circle class=\"flow-packet flow-packet-reject\" r=\"4\">\r\n  <animateMotion dur=\"1.25s\" repeatCount=\"indefinite\" begin=\"-.9s\"><mpath href=\"#path-reject\"/></animateMotion>\r\n</circle>\r\n\r\n<!-- Nodes -->\r\n<g class=\"flow-node running\">\r\n  <rect x=\"10\" y=\"50\" width=\"100\" height=\"60\" rx=\"8\" fill=\"#181C22\" stroke=\"#242931\"/>\r\n  <circle class=\"flow-check\" cx=\"60\" cy=\"50\" r=\"4\" fill=\"#5EEAD4\"/>\r\n  <text x=\"60\" y=\"75\" text-anchor=\"middle\" class=\"flow-node-title\" data-lang-en=\"Form\" data-lang-id=\"Form\">Form</text>\r\n  <text x=\"60\" y=\"95\" text-anchor=\"middle\" class=\"flow-node-label\" data-lang-en=\"submission\" data-lang-id=\"pengiriman\">submission</text>\r\n</g>\r\n\r\n<g class=\"flow-node running\">\r\n  <rect x=\"160\" y=\"50\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#181C22\" stroke=\"#242931\"/>\r\n  <circle class=\"flow-check\" cx=\"235\" cy=\"50\" r=\"4\" fill=\"#5EEAD4\"/>\r\n  <text x=\"235\" y=\"75\" text-anchor=\"middle\" class=\"flow-node-title\" data-lang-en=\"File Size Validation\" data-lang-id=\"Validasi Ukuran File\">File Size Validation</text>\r\n  <text x=\"235\" y=\"95\" text-anchor=\"middle\" class=\"flow-node-label\" data-lang-en=\"size check\" data-lang-id=\"cek ukuran\">size check</text>\r\n</g>\r\n\r\n<g class=\"flow-node running\">\r\n  <rect x=\"360\" y=\"50\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#181C22\" stroke=\"#242931\"/>\r\n  <circle class=\"flow-check\" cx=\"435\" cy=\"50\" r=\"4\" fill=\"#5EEAD4\"/>\r\n  <text x=\"435\" y=\"75\" text-anchor=\"middle\" class=\"flow-node-title\" data-lang-en=\"Duplicate Check\" data-lang-id=\"Cek Duplikat\">Duplicate Check</text>\r\n  <text x=\"435\" y=\"95\" text-anchor=\"middle\" class=\"flow-node-label\" data-lang-en=\"existing file?\" data-lang-id=\"file sudah ada?\">existing file?</text>\r\n</g>\r\n\r\n<g class=\"flow-node running\">\r\n  <rect x=\"560\" y=\"50\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#181C22\" stroke=\"#242931\"/>\r\n  <circle class=\"flow-check\" cx=\"635\" cy=\"50\" r=\"4\" fill=\"#5EEAD4\"/>\r\n  <text x=\"635\" y=\"75\" text-anchor=\"middle\" class=\"flow-node-title\" data-lang-en=\"Extract CV\" data-lang-id=\"Ekstrak CV\">Extract CV</text>\r\n  <text x=\"635\" y=\"95\" text-anchor=\"middle\" class=\"flow-node-label\" data-lang-en=\"drive → parse\" data-lang-id=\"drive → parse\">drive → parse</text>\r\n</g>\r\n\r\n<g class=\"flow-node running\">\r\n  <rect x=\"760\" y=\"50\" width=\"100\" height=\"60\" rx=\"8\" fill=\"#181C22\" stroke=\"#242931\"/>\r\n  <circle class=\"flow-check\" cx=\"810\" cy=\"50\" r=\"4\" fill=\"#5EEAD4\"/>\r\n  <text x=\"810\" y=\"75\" text-anchor=\"middle\" class=\"flow-node-title\" data-lang-en=\"AI Agent\" data-lang-id=\"AI Agent\">AI Agent</text>\r\n  <text x=\"810\" y=\"95\" text-anchor=\"middle\" class=\"flow-node-label\" data-lang-en=\"scoring + JSON\" data-lang-id=\"penilaian + JSON\">scoring + JSON</text>\r\n</g>\r\n\r\n<g class=\"flow-node output-pass running\">\r\n  <rect x=\"940\" y=\"25\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#181C22\" stroke=\"#FFB454\"/>\r\n  <circle class=\"flow-check\" cx=\"1015\" cy=\"25\" r=\"4\" fill=\"#FFB454\"/>\r\n  <text x=\"1015\" y=\"50\" text-anchor=\"middle\" class=\"flow-node-title\" fill=\"#FFB454\" data-lang-en=\"Passed\" data-lang-id=\"Lolos\">Passed</text>\r\n  <text x=\"1015\" y=\"70\" text-anchor=\"middle\" class=\"flow-node-label\" data-lang-en=\"email + sheet\" data-lang-id=\"email + sheet\">email + sheet</text>\r\n</g>\r\n\r\n<g class=\"flow-node output-reject running\">\r\n  <rect x=\"940\" y=\"95\" width=\"150\" height=\"60\" rx=\"8\" fill=\"#181C22\" stroke=\"#F0876B\"/>\r\n  <circle class=\"flow-check\" cx=\"1015\" cy=\"95\" r=\"4\" fill=\"#F0876B\"/>\r\n  <text x=\"1015\" y=\"120\" text-anchor=\"middle\" class=\"flow-node-title\" fill=\"#F0876B\" data-lang-en=\"Rejected\" data-lang-id=\"Tidak Lolos\">Rejected</text>\r\n  <text x=\"1015\" y=\"140\" text-anchor=\"middle\" class=\"flow-node-label\" data-lang-en=\"email + sheet\" data-lang-id=\"email + sheet\">email + sheet</text>\r\n</g>\r\n</svg>\r\n</div><div class=\"mobile-swipe-hint\" aria-hidden=\"true\">\r\n  <span class=\"swipe-side-icon\" aria-hidden=\"true\">←</span>\r\n  <span class=\"swipe-text\" data-i18n=\"en\">Swipe</span>\r\n  <span class=\"swipe-text\" data-i18n=\"id\">Geser</span>\r\n  <span class=\"swipe-side-icon\" aria-hidden=\"true\">→</span>\r\n</div>\r\n\r\n</div>\r\n</div>\r\n</section>\r\n\r\n<!-- SERVICES -->\r\n<section id=\"services\">\r\n<div class=\"wrap\">\r\n<h2 class=\"sec-title\">\r\n{{t:index.services.t1}}\r\n</h2>\r\n<p class=\"sec-sub\">\r\n{{t:index.services.t2}}\r\n</p>\r\n<div class=\"service-grid\">\r\n<div class=\"service-card\">\r\n<div class=\"icon-box ai-consulting-icon\">\r\n<svg viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\">\r\n<defs>\r\n<linearGradient id=\"aiGradient\" x1=\"6\" y1=\"4\" x2=\"42\" y2=\"44\" gradientUnits=\"userSpaceOnUse\">\r\n<stop stop-color=\"#8B5CF6\"/>\r\n<stop offset=\"0.5\" stop-color=\"#EC4899\"/>\r\n<stop offset=\"1\" stop-color=\"#F59E0B\"/>\r\n</linearGradient>\r\n</defs>\r\n<path d=\"M24 5.5c-3.6 0-6.5 2.9-6.5 6.5v2.1c-4.2.8-7.3 4.5-7.3 8.9v3c0 4.4 3.1 8.1 7.3 8.9v1.6c0 3.6 2.9 6.5 6.5 6.5s6.5-2.9 6.5-6.5v-1.6c4.2-.8 7.3-4.5 7.3-8.9v-3c0-4.4-3.1-8.1-7.3-8.9V12c0-3.6-2.9-6.5-6.5-6.5Z\" fill=\"url(#aiGradient)\" opacity=\".18\" stroke=\"url(#aiGradient)\" stroke-width=\"2.2\"/>\r\n<path d=\"M17 20.5h.01M31 20.5h.01M17 29h14M20 34c2.2 1.5 5.8 1.5 8 0\" stroke=\"url(#aiGradient)\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\r\n<path d=\"M24 2.5v4M24 41.5v4M6.5 24h4M37.5 24h4M11.6 11.6l2.8 2.8M33.6 33.6l2.8 2.8M36.4 11.6l-2.8 2.8M14.4 33.6l-2.8 2.8\" stroke=\"url(#aiGradient)\" stroke-width=\"2\" stroke-linecap=\"round\"/>\r\n</svg>\r\n</div>\r\n<h3>{{t:index.services.t3}}</h3>\r\n<p>{{t:index.services.t4}}</p>\r\n</div>\r\n<div class=\"service-card\">\r\n<div class=\"icon-box n8n-icon-box\">\r\n<img class=\"n8n-logo\" src=\"{{a:index.services.a1}}\" alt=\"n8n logo\">\r\n</div>\r\n<h3>{{t:index.services.t5}}</h3>\r\n<p>{{t:index.services.t6}}</p>\r\n</div>\r\n<div class=\"service-card\">\r\n<div class=\"icon-box mentoring-icon\">\r\n<svg viewBox=\"0 0 48 48\" fill=\"none\" aria-hidden=\"true\">\r\n<defs>\r\n<linearGradient id=\"mentorGradient\" x1=\"5\" y1=\"6\" x2=\"43\" y2=\"43\" gradientUnits=\"userSpaceOnUse\">\r\n<stop stop-color=\"#06B6D4\"/>\r\n<stop offset=\"0.52\" stop-color=\"#3B82F6\"/>\r\n<stop offset=\"1\" stop-color=\"#8B5CF6\"/>\r\n</linearGradient>\r\n</defs>\r\n<path d=\"M7 15.5 24 7l17 8.5-17 8.5L7 15.5Z\" fill=\"url(#mentorGradient)\" opacity=\".2\" stroke=\"url(#mentorGradient)\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/>\r\n<path d=\"M14 19v10.2c0 2.7 4.5 5.3 10 5.3s10-2.6 10-5.3V19\" stroke=\"url(#mentorGradient)\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\r\n<circle cx=\"24\" cy=\"17\" r=\"3.3\" fill=\"url(#mentorGradient)\"/>\r\n<path d=\"M18.5 40.5c.8-3.8 2.7-5.7 5.5-5.7s4.7 1.9 5.5 5.7\" stroke=\"url(#mentorGradient)\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\r\n<path d=\"M41 17v8\" stroke=\"url(#mentorGradient)\" stroke-width=\"2.4\" stroke-linecap=\"round\"/>\r\n<circle cx=\"41\" cy=\"28.5\" r=\"1.3\" fill=\"url(#mentorGradient)\"/>\r\n</svg>\r\n</div>\r\n<h3>{{t:index.services.t7}}</h3>\r\n<p>{{t:index.services.t8}}</p>\r\n</div>\r\n\r\n<!-- SERVICE MESSAGE CTA — same concept as the Projects message card -->\r\n<article class=\"featured-card cta-card service-message-card\">\r\n  <div class=\"cta-card-text\">\r\n    <div class=\"featured-tags cta-tags-row\"><span class=\"tag\">Custom</span><div class=\"cta-icon\"><span>✦</span></div></div>\r\n    <h3>{{t:index.services.t9}}</h3>\r\n    <p>{{t:index.services.t10}}</p>\r\n  </div>\r\n  <button type=\"button\" class=\"btn service-open-btn\" data-service=\"\">\r\n    {{t:index.services.t11}}\r\n  </button>\r\n</article>\r\n</div>\r\n</div>\r\n</section>\r\n\r\n<!-- SKILLS -->\r\n<section id=\"skill\">\r\n<div class=\"wrap\">\r\n<h2 class=\"sec-title\">\r\n{{t:index.skill.t1}}\r\n</h2>\r\n<p class=\"sec-sub\">\r\n{{t:index.skill.t2}}\r\n</p>\r\n\r\n<div class=\"skill-grid\">\r\n\r\n<!-- 01 — AUTOMATION & AI -->\r\n<div class=\"skill-card skill-card-automation\">\r\n  <div class=\"num\">01</div>\r\n  <h3>{{t:index.skill.t3}}</h3>\r\n  <p>\r\n    {{t:index.skill.t4}}\r\n  </p>\r\n\r\n  <!-- Featured row: n8n + Error Handling -->\r\n  <div class=\"skill-featured-logos\">\r\n    <span class=\"tag\">\r\n      <img src=\"{{a:index.skill.a1}}\" alt=\"n8n logo\" title=\"n8n\">\r\n      n8n\r\n    </span>\r\n    <span class=\"tag\">\r\n      <svg class=\"error-handling-logo\" viewBox=\"0 0 40 40\" role=\"img\" aria-label=\"Error Handling\" title=\"Error Handling\">\r\n        <defs>\r\n          <linearGradient id=\"errorGradientNew\" x1=\"4\" y1=\"36\" x2=\"36\" y2=\"4\" gradientUnits=\"userSpaceOnUse\">\r\n            <stop offset=\"0\" stop-color=\"#FF4D6D\"/>\r\n            <stop offset=\"0.5\" stop-color=\"#FF9F1C\"/>\r\n            <stop offset=\"1\" stop-color=\"#FFD166\"/>\r\n          </linearGradient>\r\n        </defs>\r\n        <rect x=\"2\" y=\"2\" width=\"36\" height=\"36\" rx=\"10\" fill=\"url(#errorGradientNew)\"/>\r\n        <path d=\"M20 10.5v11.5\" stroke=\"#fff\" stroke-width=\"3.5\" stroke-linecap=\"round\"/>\r\n        <circle cx=\"20\" cy=\"28.5\" r=\"2\" fill=\"#fff\"/>\r\n        <path d=\"M11 14.5a11 11 0 0 1 18 0M9 25.5a13 13 0 0 0 22 0\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2\" stroke-linecap=\"round\" opacity=\".85\"/>\r\n      </svg>\r\n      Error Handling\r\n    </span>\r\n  </div>\r\n\r\n  <!-- Moving row: requested core automation skills -->\r\n  <div class=\"skill-marquee skill-marquee-core\" aria-label=\"Automation and AI skills\">\r\n    <div class=\"skill-marquee-track\">\r\n      <div class=\"skill-marquee-set\">\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a2}}\" alt=\"n8n logo\">n8n</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a3}}\" alt=\"REST API logo\" title=\"REST API\">REST API</span>\r\n        <span class=\"tag\"><svg class=\"webhook-original-logo\" viewBox=\"0 0 40 40\" role=\"img\" aria-label=\"Webhook\" title=\"Webhook\"><line x1=\"20\" y1=\"12.5\" x2=\"14.3\" y2=\"24.5\" stroke=\"#2b2b2b\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"14\" y1=\"27\" x2=\"26\" y2=\"27\" stroke=\"#2b2b2b\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M20.5 11.5c4.2 1 6.3 5.2 5.2 9.6\" fill=\"none\" stroke=\"#EA4B71\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"10.5\" r=\"4\" fill=\"#fff\" stroke=\"#EA4B71\" stroke-width=\"2.6\"/><circle cx=\"13\" cy=\"27\" r=\"4\" fill=\"#fff\" stroke=\"#2b2b2b\" stroke-width=\"2.6\"/><circle cx=\"27\" cy=\"27\" r=\"4\" fill=\"#fff\" stroke=\"#2b2b2b\" stroke-width=\"2.6\"/></svg>Webhook</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a4}}\" alt=\"AI LLM logo\" title=\"AI/LLM\">AI/LLM</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a5}}\" alt=\"CRM logo\">CRM</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a6}}\" alt=\"Database logo\">SQL Database</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a7}}\" alt=\"Logging logo\">Logging</span>\r\n        <span class=\"tag skill-python-js\"><span class=\"skill-dual-logo\"><img src=\"{{a:index.skill.a8}}\" alt=\"Python logo\"><img src=\"{{a:index.skill.a9}}\" alt=\"JavaScript logo\"></span>Python/JavaScript</span>\r\n        <span class=\"tag\"><span class=\"skill-dual-logo\"><img src=\"{{a:index.skill.a10}}\" alt=\"Docker logo\"><img src=\"{{a:index.skill.a11}}\" alt=\"VPS logo\" title=\"VPS\"></span>Docker/VPS</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a12}}\" alt=\"Documentation logo\">Dokumentasi</span>\r\n      </div>\r\n      <div class=\"skill-marquee-set\" aria-hidden=\"true\">\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a13}}\" alt=\"n8n logo\">n8n</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a14}}\" alt=\"REST API logo\" title=\"REST API\">REST API</span>\r\n        <span class=\"tag\"><svg class=\"webhook-original-logo\" viewBox=\"0 0 40 40\" role=\"img\" aria-label=\"Webhook\" title=\"Webhook\"><line x1=\"20\" y1=\"12.5\" x2=\"14.3\" y2=\"24.5\" stroke=\"#2b2b2b\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><line x1=\"14\" y1=\"27\" x2=\"26\" y2=\"27\" stroke=\"#2b2b2b\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><path d=\"M20.5 11.5c4.2 1 6.3 5.2 5.2 9.6\" fill=\"none\" stroke=\"#EA4B71\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><circle cx=\"20\" cy=\"10.5\" r=\"4\" fill=\"#fff\" stroke=\"#EA4B71\" stroke-width=\"2.6\"/><circle cx=\"13\" cy=\"27\" r=\"4\" fill=\"#fff\" stroke=\"#2b2b2b\" stroke-width=\"2.6\"/><circle cx=\"27\" cy=\"27\" r=\"4\" fill=\"#fff\" stroke=\"#2b2b2b\" stroke-width=\"2.6\"/></svg>Webhook</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a15}}\" alt=\"AI LLM logo\" title=\"AI/LLM\">AI/LLM</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a16}}\" alt=\"CRM logo\">CRM</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a17}}\" alt=\"Database logo\">SQL Database</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a18}}\" alt=\"Logging logo\">Logging</span>\r\n        <span class=\"tag skill-python-js\"><span class=\"skill-dual-logo\"><img src=\"{{a:index.skill.a19}}\" alt=\"Python logo\"><img src=\"{{a:index.skill.a20}}\" alt=\"JavaScript logo\"></span>Python/JavaScript</span>\r\n        <span class=\"tag\"><span class=\"skill-dual-logo\"><img src=\"{{a:index.skill.a21}}\" alt=\"Docker logo\"><img src=\"{{a:index.skill.a22}}\" alt=\"VPS logo\" title=\"VPS\"></span>Docker/VPS</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a23}}\" alt=\"Documentation logo\">Dokumentasi</span>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<!-- 02 — DESIGN & CONTENT -->\r\n<div class=\"skill-card skill-card-design\">\r\n  <div class=\"num\">02</div>\r\n  <h3>{{t:index.skill.t5}}</h3>\r\n  <p>\r\n    {{t:index.skill.t6}}\r\n  </p>\r\n  <div class=\"skill-design-marquee\" aria-label=\"Design and content skills\">\r\n    <div class=\"skill-design-track\">\r\n      <div class=\"skill-design-set\">\r\n        <span class=\"tag\">\r\n          <svg class=\"canva-original-logo\" viewBox=\"0 0 64 64\" role=\"img\" aria-label=\"Canva logo\" title=\"Canva\">\r\n            <defs>\r\n              <linearGradient id=\"canvaGradientNew\" x1=\"8\" y1=\"54\" x2=\"56\" y2=\"10\" gradientUnits=\"userSpaceOnUse\">\r\n                <stop offset=\"0\" stop-color=\"#00C4CC\"/><stop offset=\"0.5\" stop-color=\"#7B2CFF\"/><stop offset=\"1\" stop-color=\"#8B3DFF\"/>\r\n              </linearGradient>\r\n            </defs>\r\n            <circle cx=\"32\" cy=\"32\" r=\"29\" fill=\"url(#canvaGradientNew)\"/>\r\n            <path d=\"M42.5 27.2c-2.1-3.5-5.8-5.5-10.2-5.5-7 0-12.6 4.6-12.6 10.7 0 6.2 5.5 10.7 12.6 10.7 4.4 0 8.1-2 10.2-5.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.2\" stroke-linecap=\"round\"/>\r\n          </svg>Canva\r\n        </span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a24}}\" alt=\"WordPress logo\">WordPress</span>\r\n        <span class=\"tag github-skill-tag\"><img src=\"{{a:index.skill.a25}}\" alt=\"GitHub logo\">GitHub</span>\r\n      </div>\r\n      <div class=\"skill-design-set\" aria-hidden=\"true\">\r\n        <span class=\"tag\">\r\n          <svg class=\"canva-original-logo\" viewBox=\"0 0 64 64\" aria-hidden=\"true\">\r\n            <defs>\r\n              <linearGradient id=\"canvaGradientClone\" x1=\"8\" y1=\"54\" x2=\"56\" y2=\"10\" gradientUnits=\"userSpaceOnUse\">\r\n                <stop offset=\"0\" stop-color=\"#00C4CC\"/><stop offset=\"0.5\" stop-color=\"#7B2CFF\"/><stop offset=\"1\" stop-color=\"#8B3DFF\"/>\r\n              </linearGradient>\r\n            </defs>\r\n            <circle cx=\"32\" cy=\"32\" r=\"29\" fill=\"url(#canvaGradientClone)\"/>\r\n            <path d=\"M42.5 27.2c-2.1-3.5-5.8-5.5-10.2-5.5-7 0-12.6 4.6-12.6 10.7 0 6.2 5.5 10.7 12.6 10.7 4.4 0 8.1-2 10.2-5.5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"4.2\" stroke-linecap=\"round\"/>\r\n          </svg>Canva\r\n        </span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a26}}\" alt=\"WordPress logo\">WordPress</span>\r\n        <span class=\"tag github-skill-tag\"><img src=\"{{a:index.skill.a27}}\" alt=\"GitHub logo\">GitHub</span>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n<!-- 03 — TOOLS & INTEGRATIONS: moved out of the Automation marquee -->\r\n<div class=\"skill-card skill-card-integrations\">\r\n  <div class=\"num\">03</div>\r\n  <h3>\r\n    {{t:index.skill.t7}}\r\n  </h3>\r\n  <p>\r\n    {{t:index.skill.t8}}\r\n  </p>\r\n  <div class=\"integration-marquee\" aria-label=\"Tools and integrations\">\r\n    <div class=\"integration-track\">\r\n      <div class=\"integration-set\">\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a28}}\" alt=\"Docker logo\">Docker</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a29}}\" alt=\"WhatsApp logo\">WhatsApp</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a30}}\" alt=\"Fonnte logo\" title=\"Fonnte\">Fonnte</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a31}}\" alt=\"Telegram logo\">Telegram</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a32}}\" alt=\"Tailscale logo\">Tailscale</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a33}}\" alt=\"YouTube logo\">YouTube API</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a34}}\" alt=\"Google Sheets logo\">Google Sheets API</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a35}}\" alt=\"Google Drive logo\">Google Drive API</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a36}}\" alt=\"Gmail logo\">Gmail API</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a37}}\" alt=\"Google logo\">Google Workspace</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a38}}\" alt=\"Google Gemini logo\">Google Gemini AI</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a39}}\" alt=\"Claude AI logo\">Claude AI</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a40}}\" alt=\"ChatGPT logo\">ChatGPT</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a41}}\" alt=\"DeepSeek logo\">DeepSeek AI</span>\r\n      </div>\r\n      <div class=\"integration-set\" aria-hidden=\"true\">\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a42}}\" alt=\"Docker logo\">Docker</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a43}}\" alt=\"WhatsApp logo\">WhatsApp</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a44}}\" alt=\"Fonnte logo\" title=\"Fonnte\">Fonnte</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a45}}\" alt=\"Telegram logo\">Telegram</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a46}}\" alt=\"Tailscale logo\">Tailscale</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a47}}\" alt=\"YouTube logo\">YouTube API</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a48}}\" alt=\"Google Sheets logo\">Google Sheets API</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a49}}\" alt=\"Google Drive logo\">Google Drive API</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a50}}\" alt=\"Gmail logo\">Gmail API</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a51}}\" alt=\"Google logo\">Google Workspace</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a52}}\" alt=\"Google Gemini logo\">Google Gemini AI</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a53}}\" alt=\"Claude AI logo\">Claude AI</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a54}}\" alt=\"ChatGPT logo\">ChatGPT</span>\r\n        <span class=\"tag\"><img src=\"{{a:index.skill.a55}}\" alt=\"DeepSeek logo\">DeepSeek AI</span>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n</div>\r\n</div>\r\n</section>\r\n\r\n<!-- PROJECT -->\r\n<section id=\"project\">\r\n<div class=\"wrap\">\r\n<div class=\"featured-projects\">\r\n<h2 class=\"featured-projects-title\">{{t:index.project.t1}}</h2>\r\n<div class=\"featured-grid\">\r\n\r\n<article class=\"featured-card cv-card reveal-project\">\r\n  <div class=\"featured-visual cv\" aria-hidden=\"true\">\r\n    <svg viewBox=\"0 0 420 220\" role=\"presentation\">\r\n      <defs>\r\n        <linearGradient id=\"cvPanel\" x1=\"0\" x2=\"1\"><stop stop-color=\"#121B20\"/><stop offset=\"1\" stop-color=\"#0C1115\"/></linearGradient>\r\n        <linearGradient id=\"cvBar\" x1=\"0\" y1=\"1\" x2=\"0\" y2=\"0\"><stop stop-color=\"#2F7D70\"/><stop offset=\"1\" stop-color=\"#5EEAD4\"/></linearGradient>\r\n      </defs>\r\n      <path class=\"gridline\" d=\"M0 180H420M0 140H420M0 100H420M0 60H420M60 0V220M120 0V220M180 0V220M240 0V220M300 0V220M360 0V220\"/>\r\n      <rect x=\"24\" y=\"26\" width=\"372\" height=\"166\" rx=\"10\" fill=\"url(#cvPanel)\" stroke=\"#2A333C\"/>\r\n      <rect x=\"24\" y=\"26\" width=\"372\" height=\"28\" rx=\"10\" fill=\"#151E24\"/>\r\n      <circle cx=\"42\" cy=\"40\" r=\"4\" fill=\"#5EEAD4\"/><circle cx=\"56\" cy=\"40\" r=\"4\" fill=\"#2F7D70\"/><circle cx=\"70\" cy=\"40\" r=\"4\" fill=\"#5B6169\"/>\r\n      <text x=\"88\" y=\"43\" class=\"tiny\" data-lang-en=\"AI RECRUITMENT DASHBOARD\" data-lang-id=\"DASBOR REKRUTMEN AI\">AI RECRUITMENT DASHBOARD</text>\r\n      <rect x=\"42\" y=\"70\" width=\"96\" height=\"104\" rx=\"7\" class=\"soft\"/>\r\n      <circle cx=\"90\" cy=\"96\" r=\"19\" fill=\"rgba(94,234,212,.12)\" stroke=\"#5EEAD4\"/>\r\n      <path d=\"M90 85v12l9 5\" stroke=\"#5EEAD4\" stroke-width=\"2\" fill=\"none\"/>\r\n      <text x=\"57\" y=\"132\" class=\"label\" data-lang-en=\"CVs PROCESSED\" data-lang-id=\"CV DIPROSES\">CVs PROCESSED</text><text x=\"57\" y=\"153\" class=\"title\">500+</text>\r\n      <text x=\"57\" y=\"168\" class=\"tiny\" data-lang-en=\"AUTO-SCORING ACTIVE\" data-lang-id=\"PENILAIAN OTOMATIS AKTIF\">AUTO-SCORING ACTIVE</text>\r\n      <rect x=\"156\" y=\"70\" width=\"220\" height=\"104\" rx=\"7\" fill=\"#10161B\" stroke=\"#2A333C\"/>\r\n      <text x=\"174\" y=\"90\" class=\"label\" data-lang-en=\"CANDIDATE SCORE\" data-lang-id=\"SKOR KANDIDAT\">CANDIDATE SCORE</text>\r\n      <path d=\"M174 152V111H190V152H204V94H220V152H234V121H250V152H264V82H280V152H294V104H310V152H324V74H340V152H354V116H370V152\" fill=\"none\" stroke=\"url(#cvBar)\" stroke-width=\"7\" stroke-linecap=\"round\" class=\"glow\"/>\r\n      <path d=\"M174 158H360\" class=\"mutedline\"/>\r\n      <circle cx=\"345\" cy=\"86\" r=\"17\" fill=\"#122522\" stroke=\"#5EEAD4\"/><path d=\"m337 86 6 6 11-13\" fill=\"none\" stroke=\"#5EEAD4\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\r\n      <text x=\"311\" y=\"120\" class=\"tiny\" data-lang-en=\"92% MATCH\" data-lang-id=\"92% COCOK\">92% MATCH</text>\r\n    </svg>\r\n  </div>\r\n  <div class=\"featured-tags\"><span class=\"tag\">n8n</span><span class=\"tag\">AI</span><span class=\"tag\">Google Sheets</span></div>\r\n  <h3>{{t:index.project.t2}}</h3>\r\n  <p>{{t:index.project.t3}}</p>\r\n  <button class=\"project-open\" type=\"button\"><span>{{t:index.project.t4}}</span><span class=\"arrow\">→</span></button>\r\n<button class=\"video-watch-btn\" type=\"button\" data-video-target=\"cv\"><svg class=\"youtube-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\r\n  <rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\"></rect>\r\n  <path d=\"M10 9 L16 12 L10 15 Z\"></path>\r\n</svg>{{t:index.project.t5}}</button>\r\n<button class=\"project-workflow-btn\" type=\"button\" data-workflow-target=\"cv\">\r\n  <img class=\"project-workflow-icon n8n-logo\" src=\"{{a:index.project.a1}}\" alt=\"n8n logo\">\r\n  {{t:index.project.t6}}\r\n</button>\r\n\r\n</article>\r\n\r\n<article class=\"featured-card docs-card reveal-project\">\r\n  <div class=\"featured-visual docs\" aria-hidden=\"true\">\r\n    <svg viewBox=\"0 0 420 220\" role=\"presentation\">\r\n      <path class=\"gridline\" d=\"M0 170H420M0 130H420M0 90H420M0 50H420M70 0V220M140 0V220M210 0V220M280 0V220M350 0V220\"/>\r\n      <path d=\"M86 82 210 38l124 44-124 44z\" fill=\"rgba(94,234,212,.05)\" stroke=\"rgba(94,234,212,.28)\"/>\r\n      <path d=\"M86 82v44l124 44v-44zm248 0v44l-124 44v-44z\" fill=\"rgba(94,234,212,.035)\" stroke=\"rgba(94,234,212,.22)\"/>\r\n      <g class=\"glow\">\r\n        <rect x=\"166\" y=\"62\" width=\"88\" height=\"112\" rx=\"7\" fill=\"#121A1E\" stroke=\"#5EEAD4\"/>\r\n        <path d=\"M184 86h52M184 102h52M184 118h38M184 142h52M184 158h30\" stroke=\"rgba(94,234,212,.58)\" stroke-width=\"4\" stroke-linecap=\"round\"/>\r\n        <circle cx=\"274\" cy=\"90\" r=\"12\" fill=\"#122522\" stroke=\"#5EEAD4\"/><path d=\"m268 90 4 4 7-8\" fill=\"none\" stroke=\"#5EEAD4\" stroke-width=\"2.4\"/>\r\n        <circle cx=\"146\" cy=\"126\" r=\"12\" fill=\"#122522\" stroke=\"#5EEAD4\"/><path d=\"m140 126 4 4 7-8\" fill=\"none\" stroke=\"#5EEAD4\" stroke-width=\"2.4\"/>\r\n      </g>\r\n      <path d=\"M118 126h18M254 90h8\" stroke=\"#5EEAD4\" stroke-dasharray=\"4 5\"/>\r\n      <rect x=\"48\" y=\"34\" width=\"104\" height=\"34\" rx=\"17\" fill=\"rgba(94,234,212,.08)\" stroke=\"rgba(94,234,212,.25)\"/>\r\n      <text x=\"69\" y=\"55\" class=\"label\" data-lang-en=\"SORT\" data-lang-id=\"URUTKAN\">SORT</text><text x=\"99\" y=\"55\" class=\"tiny\">→ AI</text>\r\n      <rect x=\"268\" y=\"150\" width=\"104\" height=\"34\" rx=\"17\" fill=\"rgba(94,234,212,.08)\" stroke=\"rgba(94,234,212,.25)\"/>\r\n      <text x=\"286\" y=\"171\" class=\"label\" data-lang-en=\"SUMMARY\" data-lang-id=\"RINGKASAN\">SUMMARY</text>\r\n      <text x=\"144\" y=\"199\" class=\"tiny\" data-lang-en=\"CLASSIFY • EXTRACT • SUMMARIZE\" data-lang-id=\"KLASIFIKASI • EKSTRAK • RINGKAS\">CLASSIFY • EXTRACT • SUMMARIZE</text>\r\n    </svg>\r\n  </div>\r\n  <div class=\"featured-tags\"><span class=\"tag\">n8n</span><span class=\"tag\">AI</span><span class=\"tag\">Google Drive</span></div>\r\n  <h3>{{t:index.project.t7}}</h3>\r\n  <p>{{t:index.project.t8}}</p>\r\n  <button class=\"project-open\" type=\"button\"><span>{{t:index.project.t9}}</span><span class=\"arrow\">→</span></button>\r\n<button class=\"video-watch-btn\" type=\"button\" data-video-target=\"document\"><svg class=\"youtube-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\r\n  <rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\"></rect>\r\n  <path d=\"M10 9 L16 12 L10 15 Z\"></path>\r\n</svg>{{t:index.project.t10}}</button>\r\n<button class=\"project-workflow-btn\" type=\"button\" data-workflow-target=\"document\">\r\n  <img class=\"project-workflow-icon n8n-logo\" src=\"{{a:index.project.a2}}\" alt=\"n8n logo\">\r\n  {{t:index.project.t11}}\r\n</button>\r\n\r\n</article>\r\n\r\n<article class=\"featured-card chat-card reveal-project\">\r\n  <div class=\"featured-visual chat\" aria-hidden=\"true\">\r\n    <svg viewBox=\"0 0 420 220\" role=\"presentation\">\r\n      <path class=\"gridline\" d=\"M0 180H420M0 140H420M0 100H420M0 60H420M60 0V220M120 0V220M180 0V220M240 0V220M300 0V220M360 0V220\"/>\r\n      <g transform=\"rotate(10 210 110)\">\r\n        <rect x=\"128\" y=\"22\" width=\"164\" height=\"184\" rx=\"20\" fill=\"#0A0F13\" stroke=\"#3A4850\" stroke-width=\"2\"/>\r\n        <rect x=\"141\" y=\"43\" width=\"138\" height=\"145\" rx=\"12\" fill=\"#11191E\"/>\r\n        <rect x=\"188\" y=\"30\" width=\"44\" height=\"5\" rx=\"2.5\" fill=\"#303A42\"/>\r\n        <circle cx=\"210\" cy=\"196\" r=\"4\" fill=\"#303A42\"/>\r\n        <rect x=\"154\" y=\"62\" width=\"72\" height=\"22\" rx=\"10\" fill=\"rgba(94,234,212,.12)\" stroke=\"rgba(94,234,212,.26)\"/>\r\n        <rect x=\"177\" y=\"92\" width=\"84\" height=\"24\" rx=\"10\" fill=\"rgba(94,234,212,.18)\" stroke=\"rgba(94,234,212,.38)\"/>\r\n        <rect x=\"153\" y=\"124\" width=\"98\" height=\"24\" rx=\"10\" fill=\"rgba(94,234,212,.09)\" stroke=\"rgba(94,234,212,.24)\"/>\r\n        <text x=\"163\" y=\"77\" class=\"tiny\" data-lang-en=\"Hello, how can I help?\" data-lang-id=\"Halo, ada yang bisa saya bantu?\">Hello, how can I help?</text>\r\n        <text x=\"188\" y=\"108\" class=\"tiny\" data-lang-en=\"AI response\" data-lang-id=\"Balasan AI\">AI response</text>\r\n        <text x=\"163\" y=\"140\" class=\"tiny\" data-lang-en=\"Smart &amp; contextual\" data-lang-id=\"Pintar &amp; kontekstual\">Smart &amp; contextual</text>\r\n      </g>\r\n      <g class=\"glow\">\r\n        <circle cx=\"85\" cy=\"74\" r=\"23\" fill=\"#122522\" stroke=\"#5EEAD4\"/>\r\n        <path d=\"M76 74h18M85 65v18\" stroke=\"#5EEAD4\" stroke-width=\"3\" stroke-linecap=\"round\"/>\r\n        <path d=\"M109 82c18 9 27 18 37 32\" fill=\"none\" stroke=\"#5EEAD4\" stroke-width=\"1.5\" stroke-dasharray=\"4 5\"/>\r\n        <circle cx=\"336\" cy=\"154\" r=\"23\" fill=\"#122522\" stroke=\"#5EEAD4\"/>\r\n        <path d=\"M326 154h20M336 144v20\" stroke=\"#5EEAD4\" stroke-width=\"3\" stroke-linecap=\"round\"/>\r\n      </g>\r\n      <text x=\"43\" y=\"121\" class=\"label\" data-lang-en=\"MESSAGE\" data-lang-id=\"PESAN\">MESSAGE</text>\r\n      <text x=\"305\" y=\"194\" class=\"label\" data-lang-en=\"AI AGENT\" data-lang-id=\"AGEN AI\">AI AGENT</text>\r\n    </svg>\r\n  </div>\r\n  <div class=\"featured-tags\"><span class=\"tag\">n8n</span><span class=\"tag\">AI</span><span class=\"tag\">Fonnte</span></div>\r\n  <h3>{{t:index.project.t12}}</h3>\r\n  <p>{{t:index.project.t13}}</p>\r\n  <button class=\"project-open\" type=\"button\"><span>{{t:index.project.t14}}</span><span class=\"arrow\">→</span></button>\r\n<button class=\"video-watch-btn\" type=\"button\" data-video-target=\"whatsapp\"><svg class=\"youtube-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\r\n  <rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\"></rect>\r\n  <path d=\"M10 9 L16 12 L10 15 Z\"></path>\r\n</svg>{{t:index.project.t15}}</button>\r\n<button class=\"project-workflow-btn\" type=\"button\" data-workflow-target=\"whatsapp\">\r\n  <img class=\"project-workflow-icon n8n-logo\" src=\"{{a:index.project.a3}}\" alt=\"n8n logo\">\r\n  {{t:index.project.t16}}\r\n</button>\r\n\r\n</article>\r\n\r\n<article class=\"featured-card reveal-project\">\r\n  <div class=\"featured-visual\" aria-hidden=\"true\">\r\n    <svg viewBox=\"0 0 420 220\" role=\"presentation\">\r\n      <defs>\r\n        <linearGradient id=\"msPanel\" x1=\"0\" x2=\"1\"><stop stop-color=\"#121B20\"/><stop offset=\"1\" stop-color=\"#0C1115\"/></linearGradient>\r\n      </defs>\r\n      <path class=\"gridline\" d=\"M0 180H420M0 140H420M0 100H420M0 60H420M60 0V220M120 0V220M180 0V220M240 0V220M300 0V220M360 0V220\"/>\r\n      <rect x=\"24\" y=\"26\" width=\"372\" height=\"166\" rx=\"10\" fill=\"url(#msPanel)\" stroke=\"#2A333C\"/>\r\n      <rect x=\"24\" y=\"26\" width=\"372\" height=\"28\" rx=\"10\" fill=\"#151E24\"/>\r\n      <circle cx=\"42\" cy=\"40\" r=\"4\" fill=\"#5EEAD4\"/><circle cx=\"56\" cy=\"40\" r=\"4\" fill=\"#2F7D70\"/><circle cx=\"70\" cy=\"40\" r=\"4\" fill=\"#5B6169\"/>\r\n      <text x=\"88\" y=\"43\" class=\"tiny\">memorisejarah.eu.org</text>\r\n      <rect x=\"42\" y=\"64\" width=\"336\" height=\"48\" rx=\"7\" fill=\"rgba(94,234,212,.06)\" stroke=\"#2A333C\"/>\r\n      <text x=\"56\" y=\"82\" class=\"label\" data-lang-en=\"FEATURED ARTICLE\" data-lang-id=\"ARTIKEL PILIHAN\">FEATURED ARTICLE</text>\r\n      <path d=\"M56 96h170\" stroke=\"rgba(94,234,212,.58)\" stroke-width=\"5\" stroke-linecap=\"round\"/>\r\n      <rect x=\"300\" y=\"78\" width=\"62\" height=\"20\" rx=\"10\" fill=\"rgba(94,234,212,.08)\" stroke=\"#5EEAD4\"/>\r\n      <text x=\"314\" y=\"92\" class=\"tiny\" data-lang-en=\"READ\" data-lang-id=\"BACA\">READ</text>\r\n      <rect x=\"42\" y=\"122\" width=\"104\" height=\"56\" rx=\"7\" class=\"soft\"/>\r\n      <rect x=\"158\" y=\"122\" width=\"104\" height=\"56\" rx=\"7\" class=\"soft\"/>\r\n      <rect x=\"274\" y=\"122\" width=\"104\" height=\"56\" rx=\"7\" class=\"soft\"/>\r\n      <path d=\"M54 138h60M54 150h80M54 162h46M170 138h60M170 150h80M170 162h46M286 138h60M286 150h80M286 162h46\" stroke=\"rgba(94,234,212,.4)\" stroke-width=\"4\" stroke-linecap=\"round\"/>\r\n      <text x=\"96\" y=\"206\" class=\"tiny\">NEXT.JS • POSTGRES • CLOUDFLARE</text>\r\n    </svg>\r\n  </div>\r\n  <div class=\"featured-tags\"><span class=\"tag\">Next.js</span><span class=\"tag\">Postgres</span><span class=\"tag\">Cloudflare</span></div>\r\n  <h3>{{t:index.project.t17}}</h3>\r\n  <p>{{t:index.project.t18}}</p>\r\n  <div class=\"ms-actions\">\r\n    <a class=\"primary\" href=\"{{a:index.project.a4}}\" target=\"_blank\" rel=\"noopener noreferrer\">{{t:index.project.t19}} →</a>\r\n    <a href=\"{{a:index.project.a5}}\" target=\"_blank\" rel=\"noopener noreferrer\">{{t:index.project.t20}} →</a>\r\n  </div>\r\n  </article>\r\n\r\n<article class=\"featured-card cta-card reveal-project project-message-card\">\r\n  <div class=\"cta-card-text\">\r\n    <div class=\"featured-tags cta-tags-row\"><span class=\"tag\">Custom</span><div class=\"cta-icon\"><span>✦</span></div></div>\r\n    <h3>{{t:index.project.t21}}</h3>\r\n    <p>{{t:index.project.t22}}</p>\r\n  </div>\r\n  <button type=\"button\" class=\"btn service-open-btn\" data-service=\"\">{{t:index.project.t23}}</button>\r\n</article>\r\n\r\n</div>\r\n</div>\r\n<div class=\"project-live-bar reveal-project\" id=\"project-live-bar\" style=\"--live-color:#39e58c\">\r\n  <div class=\"project-live-info\"><span class=\"project-live-dot\"></span><div><strong id=\"project-live-title\">AI CV Screening System</strong><span id=\"project-live-text\">Automation flow ready • 500+ CV capacity</span></div></div>\r\n  <div class=\"project-progress\" aria-hidden=\"true\"><i id=\"project-live-progress\"></i></div>\r\n</div>\r\n</div>\r\n</section>\r\n\r\n<!-- CONTACT -->\r\n{{apps}}\n<section id=\"contact\">\r\n<div class=\"wrap\">\r\n<div class=\"contact-layout\">\r\n<div class=\"contact-left\">\r\n<h2 class=\"sec-title\">\r\n{{t:index.contact.t1}}\r\n</h2>\r\n<p class=\"sec-sub\">\r\n{{t:index.contact.t2}}\r\n</p>\r\n<div class=\"contact-info\">\r\n<a href=\"{{a:index.contact.a1}}\" class=\"email\">\r\n<svg class=\"email-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path fill=\"currentColor\" d=\"M3 5.5A2.5 2.5 0 0 1 5.5 3h13A2.5 2.5 0 0 1 21 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5zm2 .2V6l7 5.2L19 6v-.3a.5.5 0 0 0-.5-.5h-13a.5.5 0 0 0-.5.5M19 8.5l-6.4 4.8a1 1 0 0 1-1.2 0L5 8.5v10a.5.5 0 0 0 .5.5h13a.5.5 0 0 0 .5-.5z\"/></svg>\r\n<span>job.muhammadaslambik@gmail.com</span>\r\n</a>\r\n<div class=\"social-list\">\r\n<a href=\"{{a:index.contact.a2}}\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"GitHub\" title=\"GitHub\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.24c-3.34.73-4.04-1.42-4.04-1.42-.55-1.4-1.34-1.77-1.34-1.77-1.09-.75.08-.74.08-.74 1.2.08 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.5 1 .11-.78.42-1.31.76-1.61-2.66-.3-5.46-1.33-5.46-5.92 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.53.12-3.19 0 0 1-.32 3.3 1.23A11.4 11.4 0 0 1 12 6.8c1.02 0 2.05.14 3.01.4 2.29-1.55 3.29-1.23 3.29-1.23.65 1.66.24 2.89.12 3.19.77.84 1.23 1.91 1.23 3.22 0 4.6-2.8 5.61-5.47 5.91.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5\"/></svg></a>\r\n<a href=\"{{a:index.contact.a3}}\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"LinkedIn\" title=\"LinkedIn\"><svg class=\"linkedin-icon\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><line x1=\"8\" y1=\"10\" x2=\"8\" y2=\"17\"/><circle cx=\"8\" cy=\"7\" r=\"1\"/><path d=\"M12 17v-4a3 3 0 0 1 6 0v4\"/><line x1=\"12\" y1=\"13\" x2=\"12\" y2=\"10\"/></svg></a>\r\n<a href=\"{{a:index.contact.a4}}\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram\" title=\"Instagram\"><svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2m0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zm9.75 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6\"/></svg></a>\r\n</div>\r\n</div>\r\n</div>\r\n<div class=\"contact-form-card\">\r\n<form id=\"contact-form\" action=\"https://api.staticforms.dev/submit\" method=\"POST\">\r\n<input type=\"hidden\" name=\"apiKey\" value=\"sf_6b4ccbd6e3f0d3b43ee471de\">\r\n<input type=\"text\" name=\"honeypot\" tabindex=\"-1\" autocomplete=\"off\" style=\"display:none\">\r\n<input type=\"hidden\" name=\"subject\" value=\"New message from muhammadaslambik.github.io\">\r\n<input type=\"hidden\" name=\"from_name\" value=\"Muhammad Aslambik Portfolio\">\r\n<input type=\"checkbox\" name=\"botcheck\" style=\"display:none\">\r\n<div class=\"field\">\r\n<label for=\"contact-service\">\r\n{{t:index.contact.t3}}\r\n</label>\r\n<select id=\"contact-service\" name=\"service\" class=\"service-select\" required>\r\n<option value=\"\" selected disabled data-en=\"Select Your Service Need\" data-id=\"Pilih Layanan Kebutuhan Anda\">Select Your Service Need</option>\r\n<option class=\"contact-service-option\" value=\"ai-automation-project\" data-en=\"AI Automation Project\" data-id=\"Proyek Membangun Otomatisasi AI\">AI Automation Project</option>\r\n<option class=\"contact-service-option\" value=\"website-project\" data-en=\"Simple Website Development Project\" data-id=\"Proyek Membangun Situs Website Sederhana\">Simple Website Development Project</option>\r\n<option class=\"contact-service-option\" value=\"n8n-template\" data-en=\"n8n Workflow Template Purchase\" data-id=\"Pembelian Template Workflow n8n\">n8n Workflow Template Purchase</option>\r\n<option class=\"contact-service-option\" value=\"error-handling\" data-en=\"Error Handling Service\" data-id=\"Jasa Penanganan Kesalahan\">Error Handling Service</option>\r\n<option class=\"contact-service-option\" value=\"maintenance\" data-en=\"System Maintenance Service\" data-id=\"Jasa Pemeliharaan Sistem\">System Maintenance Service</option>\r\n<option class=\"contact-service-option\" value=\"other\" data-en=\"Other\" data-id=\"Lainnya\">Other</option>\r\n</select>\r\n</div>\r\n<div class=\"field\">\r\n<label for=\"contact-name\">{{t:index.contact.t4}}</label>\r\n<input id=\"contact-name\" name=\"name\" type=\"text\" autocomplete=\"name\" placeholder=\"Your Name\" data-placeholder-en=\"Your Name\" data-placeholder-id=\"Nama Anda\" required>\r\n</div>\r\n<div class=\"field\">\r\n<label for=\"contact-phone\">\r\n{{t:index.contact.t5}}\r\n</label>\r\n<input id=\"contact-phone\" name=\"phone\" type=\"tel\" autocomplete=\"tel\"\r\nplaceholder=\"Your Phone Number\" data-placeholder-en=\"Your Phone Number\" data-placeholder-id=\"Nomor Telepon Anda\" required>\r\n</div>\r\n<div class=\"field\">\r\n<label for=\"contact-email\">Email</label>\r\n<input id=\"contact-email\" name=\"email\" type=\"email\" autocomplete=\"email\" placeholder=\"your@email.com\" data-placeholder-en=\"your@email.com\" data-placeholder-id=\"anda@email.com\" required>\r\n</div>\r\n<div class=\"field\">\r\n<label for=\"contact-message\">{{t:index.contact.t6}}</label>\r\n<textarea id=\"contact-message\" name=\"message\" placeholder=\"How can I help you?\" data-placeholder-en=\"How can I help you?\" data-placeholder-id=\"Bagaimana saya bisa membantu Anda?\" required></textarea>\r\n</div>\r\n<button type=\"submit\" class=\"btn\" id=\"contact-submit\">\r\n{{t:index.contact.t7}}\r\n</button>\r\n<p id=\"contact-status\" role=\"status\" aria-live=\"polite\" style=\"font-family:var(--mono);font-size:12px;color:var(--muted);margin-top:4px;\"></p>\r\n</form>\r\n</div>\r\n</div>\r\n</div>\r\n</section>\r\n\r\n<!-- CV SCREENING CASE STUDY MODAL -->\r\n<div class=\"cv-case-modal\" id=\"cv-case-modal\" aria-hidden=\"true\">\r\n  <div class=\"cv-case-card\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cv-case-title\">\r\n    <div class=\"cv-case-ambient\" aria-hidden=\"true\">\r\n      <span class=\"cv-case-orb one\"></span><span class=\"cv-case-orb two\"></span><span class=\"cv-case-orb three\"></span>\r\n    </div>\r\n    <button type=\"button\" class=\"cv-case-close\" id=\"cv-case-close\" aria-label=\"Close project details\">×</button>\r\n\r\n    <div class=\"cv-case-header\">\r\n      <span class=\"cv-case-kicker\"><i></i>{{t:index.contact.t8}}</span>\r\n      <h2 id=\"cv-case-title\">{{t:index.contact.t9}}</h2>\r\n      <p>{{t:index.contact.t10}}</p>\r\n    </div>\r\n\r\n    <div class=\"cv-case-flow cv-workflow-marquee\" aria-label=\"Automation flow\">\r\n  <div class=\"cv-workflow-track\">\r\n    <div class=\"cv-workflow-set\">\r\n      <span class=\"cv-flow-node\"><b>01</b>{{t:index.contact.t11}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>02</b>{{t:index.contact.t12}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>03</b>{{t:index.contact.t13}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>04</b>{{t:index.contact.t14}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>05</b>{{t:index.contact.t15}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>06</b>{{t:index.contact.t16}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>07</b>{{t:index.contact.t17}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>08</b>{{t:index.contact.t18}}</span>\r\n    </div>\r\n    <div class=\"cv-workflow-set\" aria-hidden=\"true\">\r\n      <span class=\"cv-flow-node\"><b>01</b>{{t:index.contact.t19}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>02</b>{{t:index.contact.t20}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>03</b>{{t:index.contact.t21}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>04</b>{{t:index.contact.t22}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>05</b>{{t:index.contact.t23}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>06</b>{{t:index.contact.t24}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>07</b>{{t:index.contact.t25}}</span><span class=\"cv-flow-arrow\">→</span>\r\n      <span class=\"cv-flow-node\"><b>08</b>{{t:index.contact.t26}}</span>\r\n    </div>\r\n  </div>\r\n</div>\r\n\r\n    <div class=\"cv-case-sections\">\r\n      <article class=\"cv-case-section problem\">\r\n        <div class=\"cv-case-section-heading\">\r\n        <div class=\"cv-case-icon\">⌛</div>\r\n        <h3>{{t:index.contact.t27}}</h3>\r\n        </div>\r\n        <ul class=\"cv-case-list\">\r\n          <li>{{t:index.contact.t28}}</li>\r\n          <li>{{t:index.contact.t29}}</li>\r\n          <li>{{t:index.contact.t30}}</li>\r\n          <li>{{t:index.contact.t31}}</li>\r\n        </ul>\r\n      </article>\r\n\r\n      <article class=\"cv-case-section solution\">\r\n        <div class=\"cv-case-section-heading\">\r\n        <div class=\"cv-case-icon\">💡</div>\r\n        <h3>{{t:index.contact.t32}}</h3>\r\n        </div>\r\n        <ul class=\"cv-case-list\">\r\n          <li>{{t:index.contact.t33}}</li>\r\n          <li>{{t:index.contact.t34}}</li>\r\n          <li>{{t:index.contact.t35}}</li>\r\n          <li>{{t:index.contact.t36}}</li>\r\n          <li>{{t:index.contact.t37}}</li>\r\n        </ul>\r\n      </article>\r\n\r\n      <article class=\"cv-case-section result\">\r\n        <div class=\"cv-case-section-heading\">\r\n        <div class=\"cv-case-icon\">🚀</div>\r\n        <h3>{{t:index.contact.t38}}</h3>\r\n        </div>\r\n        <ul class=\"cv-case-list\">\r\n          <li>{{t:index.contact.t39}}</li>\r\n          <li>{{t:index.contact.t40}}</li>\r\n          <li>{{t:index.contact.t41}}</li>\r\n          <li>{{t:index.contact.t42}}</li>\r\n          <li>{{t:index.contact.t43}}</li>\r\n        </ul>\r\n        <div class=\"cv-case-result-note\"><strong>{{t:index.contact.t44}}</strong> {{t:index.contact.t45}}</div>\r\n      </article>\r\n    </div>\r\n\r\n    <div class=\"cv-case-actions\" aria-label=\"Case study actions\">\r\n      <button type=\"button\" class=\"cv-case-action video\" data-video-target=\"cv\">\r\n        <svg class=\"cv-action-icon youtube\" viewBox=\"0 0 24 24\" aria-hidden=\"true\">\r\n          <rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"4\"></rect>\r\n          <path d=\"M10 9 L16 12 L10 15 Z\"></path>\r\n        </svg>\r\n        {{t:index.contact.t46}}\r\n      </button>\r\n\r\n      <button type=\"button\" class=\"cv-case-action workflow\" id=\"cv-example-workflow\">\r\n        <img class=\"cv-action-icon n8n-bright-logo\" src=\"{{a:index.contact.a5}}\" alt=\"n8n logo\">\r\n        {{t:index.contact.t47}}\r\n      </button>\r\n    </div>\r\n\r\n    <div class=\"cv-case-footer\">\r\n      <div class=\"cv-case-stack\"><span>n8n</span><span>Google Gemini</span><span>Google Drive</span><span>Google Sheets</span><span>Gmail</span></div>\r\n      <div class=\"cv-case-footer-note\">{{t:index.contact.t48}}</div>\r\n    </div>\r\n\r\n    \r\n  </div>\r\n</div>\r\n\r\n<!-- SERVICE MESSAGE MODAL -->\r\n<div class=\"service-modal\" id=\"service-message-modal\" aria-hidden=\"true\">\r\n  <div class=\"service-modal-card\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"service-modal-title\">\r\n    <div class=\"service-modal-head\">\r\n      <h2 class=\"service-modal-title\" id=\"service-modal-title\">\r\n        {{t:index.contact.t49}}\r\n      </h2>\r\n      <button type=\"button\" class=\"service-modal-close\" id=\"service-modal-close\" aria-label=\"Close\">×</button>\r\n    </div>\r\n\r\n    <form id=\"service-contact-form\" action=\"https://api.staticforms.dev/submit\" method=\"POST\">\r\n      <input type=\"hidden\" name=\"apiKey\" value=\"sf_6b4ccbd6e3f0d3b43ee471de\">\r\n      <input type=\"text\" name=\"honeypot\" tabindex=\"-1\" autocomplete=\"off\" style=\"display:none\">\r\n      <input type=\"hidden\" name=\"subject\" id=\"service-form-subject\" value=\"New service inquiry from muhammadaslambik.github.io\">\r\n      <input type=\"hidden\" name=\"from_name\" value=\"Muhammad Aslambik Portfolio\">\r\n      <input type=\"checkbox\" name=\"botcheck\" style=\"display:none\">\r\n\r\n      <div class=\"field\">\r\n        <label for=\"service-choice\">\r\n          {{t:index.contact.t50}}\r\n        </label>\r\n        <select id=\"service-choice\" name=\"service\" class=\"service-select\" required>\r\n          <option value=\"\" selected disabled data-en=\"Select Your Service Need\" data-id=\"Pilih Layanan Kebutuhan Anda\">Select Your Service Need</option>\r\n          <option class=\"service-option\" value=\"ai-automation-project\" data-en=\"AI Automation Project\" data-id=\"Proyek Membangun Otomatisasi AI\">AI Automation Project</option>\r\n          <option class=\"service-option\" value=\"website-project\" data-en=\"Simple Website Development Project\" data-id=\"Proyek Membangun Situs Website Sederhana\">Simple Website Development Project</option>\r\n          <option class=\"service-option\" value=\"n8n-template\" data-en=\"n8n Workflow Template Purchase\" data-id=\"Pembelian Template Workflow n8n\">n8n Workflow Template Purchase</option>\r\n          <option class=\"service-option\" value=\"error-handling\" data-en=\"Error Handling Service\" data-id=\"Jasa Penanganan Kesalahan\">Error Handling Service</option>\r\n          <option class=\"service-option\" value=\"maintenance\" data-en=\"System Maintenance Service\" data-id=\"Jasa Pemeliharaan Sistem\">System Maintenance Service</option>\r\n          <option class=\"service-option\" value=\"other\" data-en=\"Other\" data-id=\"Lainnya\">Other</option>\r\n        </select>\r\n      </div>\r\n\r\n      <div class=\"field\">\r\n        <label for=\"service-name\">\r\n          {{t:index.contact.t51}}\r\n        </label>\r\n        <input id=\"service-name\" name=\"name\" type=\"text\" autocomplete=\"name\"\r\n          placeholder=\"Your Name\" data-placeholder-en=\"Your Name\" data-placeholder-id=\"Nama Anda\" required>\r\n      </div>\r\n\r\n      <div class=\"field\">\r\n        <label for=\"service-phone\">\r\n          {{t:index.contact.t52}}\r\n        </label>\r\n        <input id=\"service-phone\" name=\"phone\" type=\"tel\" autocomplete=\"tel\"\r\n          placeholder=\"Your Phone Number\" data-placeholder-en=\"Your Phone Number\" data-placeholder-id=\"Nomor Telepon Anda\" required>\r\n      </div>\r\n\r\n      <div class=\"field\">\r\n        <label for=\"service-email\">Email</label>\r\n        <input id=\"service-email\" name=\"email\" type=\"email\" autocomplete=\"email\"\r\n          placeholder=\"your@email.com\" data-placeholder-en=\"your@email.com\" data-placeholder-id=\"anda@email.com\" required>\r\n      </div>\r\n\r\n      <div class=\"field\">\r\n        <label for=\"service-message\">\r\n          {{t:index.contact.t53}}\r\n        </label>\r\n        <textarea id=\"service-message\" name=\"message\"\r\n          placeholder=\"How can I help you?\" data-placeholder-en=\"How can I help you?\"\r\n          data-placeholder-id=\"Bagaimana saya bisa membantu Anda?\" required></textarea>\r\n      </div>\r\n\r\n      <button type=\"submit\" class=\"btn\" id=\"service-contact-submit\">\r\n        {{t:index.contact.t54}}\r\n      </button>\r\n      <p id=\"service-contact-status\" role=\"status\" aria-live=\"polite\"\r\n        style=\"font-family:var(--mono);font-size:12px;color:var(--muted);margin-top:4px;\"></p>\r\n    </form>\r\n  </div>\r\n</div>\r\n\r\n</main>\r\n\r\n<footer>\r\n<div class=\"wrap\">\r\n<p>muhammadaslambik.github.io</p>\r\n<p>{{t:index.footer.t1}}</p>\r\n</div>\r\n</footer>\r\n\r\n<script src=\"js/script-1.js\"></script>\r\n<script src=\"js/script-2.js\"></script>\r\n<script src=\"js/script-3.js\"></script>\r\n<script src=\"js/script-4.js\"></script>\r\n",
  "rootAssets": true,
  "sections": [
   {
    "id": "header",
    "label": "Header & Navigasi"
   },
   {
    "id": "home",
    "label": "Hero (Beranda)"
   },
   {
    "id": "services",
    "label": "Layanan"
   },
   {
    "id": "skill",
    "label": "Skill"
   },
   {
    "id": "project",
    "label": "Proyek"
   },
   {
    "id": "contact",
    "label": "Kontak"
   },
   {
    "id": "footer",
    "label": "Footer"
   }
  ],
  "slots": {
   "index.header.t1": {
    "section": "header",
    "kind": "t",
    "ord": 0,
    "en": "Open",
    "id": "Terbuka",
    "hint": ""
   },
   "index.header.t2": {
    "section": "header",
    "kind": "t",
    "ord": 2,
    "en": "Hire Me",
    "id": "Rekrut Saya",
    "hint": ""
   },
   "index.header.t3": {
    "section": "header",
    "kind": "t",
    "ord": 4,
    "en": "Home",
    "id": "Beranda",
    "hint": ""
   },
   "index.header.t4": {
    "section": "header",
    "kind": "t",
    "ord": 6,
    "en": "Services",
    "id": "Layanan",
    "hint": ""
   },
   "index.header.t5": {
    "section": "header",
    "kind": "t",
    "ord": 8,
    "en": "Skills",
    "id": "Keahlian",
    "hint": ""
   },
   "index.header.t6": {
    "section": "header",
    "kind": "t",
    "ord": 10,
    "en": "Projects",
    "id": "Proyek",
    "hint": ""
   },
   "index.header.t7": {
    "section": "header",
    "kind": "t",
    "ord": 12,
    "en": "Contact",
    "id": "Kontak",
    "hint": ""
   },
   "index.header.t8": {
    "section": "header",
    "kind": "t",
    "ord": 14,
    "en": "Hire Me",
    "id": "Rekrut Saya",
    "hint": ""
   },
   "index.home.t1": {
    "section": "home",
    "kind": "t",
    "ord": 15,
    "en": "AI Automation<br><span class=\"accent\">for Efficiency.</span>",
    "id": "Otomatisasi AI<br><span class=\"accent\">untuk Efisiensi.</span>",
    "hint": ""
   },
   "index.home.t2": {
    "section": "home",
    "kind": "t",
    "ord": 16,
    "en": "I'm Muhammad Aslambik. I'm ready to build AI-powered workflows that eliminate repetitive tasks and help your business work smarter.",
    "id": "Saya Muhammad Aslambik. Saya siap membangun alur kerja otomatis berbasis Kecerdasan Buatan (AI) yang menghilangkan pekerjaan berulang dan membantu bisnis Anda bekerja lebih cerdas.",
    "hint": ""
   },
   "index.home.t3": {
    "section": "home",
    "kind": "t",
    "ord": 18,
    "en": "See how it works ↓",
    "id": "Lihat cara kerjanya ↓",
    "hint": ""
   },
   "index.home.t4": {
    "section": "home",
    "kind": "t",
    "ord": 20,
    "en": "Get in touch",
    "id": "Hubungi saya",
    "hint": ""
   },
   "index.home.t5": {
    "section": "home",
    "kind": "t",
    "ord": 22,
    "en": "AI Automation Simulation Example",
    "id": "Contoh Simulasi Otomatisasi AI",
    "hint": ""
   },
   "index.home.t6": {
    "section": "home",
    "kind": "t",
    "ord": 23,
    "en": "WORKFLOW LIVE — 7 nodes · running",
    "id": "WORKFLOW AKTIF — 7 node · berjalan",
    "hint": ""
   },
   "index.services.t1": {
    "section": "services",
    "kind": "t",
    "ord": 24,
    "en": "Services",
    "id": "Layanan",
    "hint": ""
   },
   "index.services.t2": {
    "section": "services",
    "kind": "t",
    "ord": 25,
    "en": "Three ways I can help turn your manual process into an automated one.",
    "id": "Tiga cara saya bisa membantu mengubah proses manual anda jadi otomatis.",
    "hint": ""
   },
   "index.services.t3": {
    "section": "services",
    "kind": "t",
    "ord": 26,
    "en": "AI Automation Consulting",
    "id": "Konsultasi Otomatisasi AI",
    "hint": ""
   },
   "index.services.t4": {
    "section": "services",
    "kind": "t",
    "ord": 27,
    "en": "Analyze your business process and design an automation that saves time and cost.",
    "id": "Menganalisis proses bisnis anda dan merancang otomatisasi yang menghemat waktu dan biaya.",
    "hint": ""
   },
   "index.services.t5": {
    "section": "services",
    "kind": "t",
    "ord": 29,
    "en": "n8n Implementation",
    "id": "Implementasi n8n",
    "hint": ""
   },
   "index.services.t6": {
    "section": "services",
    "kind": "t",
    "ord": 30,
    "en": "Build end-to-end workflow automation using n8n, from setup to deployment.",
    "id": "Membangun automasi workflow end-to-end menggunakan n8n, dari setup sampai deployment.",
    "hint": ""
   },
   "index.services.t7": {
    "section": "services",
    "kind": "t",
    "ord": 31,
    "en": "Private Mentoring",
    "id": "Mentoring Privat",
    "hint": ""
   },
   "index.services.t8": {
    "section": "services",
    "kind": "t",
    "ord": 32,
    "en": "Learn AI automation hands-on using your own real business case.",
    "id": "Belajar automasi AI secara langsung menggunakan studi kasus bisnis anda sendiri.",
    "hint": ""
   },
   "index.services.t9": {
    "section": "services",
    "kind": "t",
    "ord": 33,
    "en": "Send a Message About Your Needs",
    "id": "Kirim Pesan Sesuai Kebutuhan Anda",
    "hint": ""
   },
   "index.services.t10": {
    "section": "services",
    "kind": "t",
    "ord": 34,
    "en": "Not sure which service fits your needs? Send me a message and let's discuss the right automation solution together.",
    "id": "Belum yakin layanan mana yang sesuai? Kirim pesan dan mari diskusikan solusi otomatisasi yang tepat untuk kebutuhan Anda.",
    "hint": ""
   },
   "index.services.t11": {
    "section": "services",
    "kind": "t",
    "ord": 35,
    "en": "Send Message",
    "id": "Kirim Pesan",
    "hint": ""
   },
   "index.skill.t1": {
    "section": "skill",
    "kind": "t",
    "ord": 36,
    "en": "Skills",
    "id": "Keahlian",
    "hint": ""
   },
   "index.skill.t2": {
    "section": "skill",
    "kind": "t",
    "ord": 37,
    "en": "I can help build the system and customize the way it looks to people.",
    "id": "Saya dapat membantu membangun sistemnya dan sekaligus menyesuaikan tampilan yang dilihat orang.",
    "hint": ""
   },
   "index.skill.t3": {
    "section": "skill",
    "kind": "t",
    "ord": 38,
    "en": "Automation",
    "id": "Otomatisasi",
    "hint": ""
   },
   "index.skill.t4": {
    "section": "skill",
    "kind": "t",
    "ord": 39,
    "en": "Designing and running end-to-end automated systems.",
    "id": "Merancang dan menjalankan sistem otomatis end-to-end.",
    "hint": ""
   },
   "index.skill.t5": {
    "section": "skill",
    "kind": "t",
    "ord": 63,
    "en": "Design &amp; Content",
    "id": "Desain &amp; Konten",
    "hint": ""
   },
   "index.skill.t6": {
    "section": "skill",
    "kind": "t",
    "ord": 64,
    "en": "Handling the side people directly see and use.",
    "id": "Menyiapkan sisi yang dilihat dan digunakan langsung oleh orang.",
    "hint": ""
   },
   "index.skill.t7": {
    "section": "skill",
    "kind": "t",
    "ord": 69,
    "en": "Tools &amp; Integrations",
    "id": "Alat &amp; Integrasi",
    "hint": ""
   },
   "index.skill.t8": {
    "section": "skill",
    "kind": "t",
    "ord": 70,
    "en": "Platforms and integrations used to connect, deploy, and operate automation systems.",
    "id": "Platform dan integrasi yang digunakan untuk menghubungkan, menjalankan, dan mengoperasikan sistem otomatisasi.",
    "hint": ""
   },
   "index.project.t1": {
    "section": "project",
    "kind": "t",
    "ord": 99,
    "en": "Projects",
    "id": "Proyek",
    "hint": ""
   },
   "index.project.t2": {
    "section": "project",
    "kind": "t",
    "ord": 100,
    "en": "AI CV Screening System",
    "id": "Sistem Screening CV Berbasis AI",
    "hint": ""
   },
   "index.project.t3": {
    "section": "project",
    "kind": "t",
    "ord": 101,
    "en": "Automated screening for 500+ CVs using AI. Saves 90% of recruitment processing time.",
    "id": "Screening 500+ CV secara otomatis menggunakan AI. Menghemat hingga 90% waktu proses rekrutmen.",
    "hint": ""
   },
   "index.project.t4": {
    "section": "project",
    "kind": "t",
    "ord": 102,
    "en": "View CV Screening Details",
    "id": "Lihat Detail CV Screening",
    "hint": ""
   },
   "index.project.t5": {
    "section": "project",
    "kind": "t",
    "ord": 103,
    "en": "Watch Video",
    "id": "Tonton Video",
    "hint": ""
   },
   "index.project.t6": {
    "section": "project",
    "kind": "t",
    "ord": 105,
    "en": "Workflow Example",
    "id": "Contoh Alur Kerja",
    "hint": ""
   },
   "index.project.t7": {
    "section": "project",
    "kind": "t",
    "ord": 106,
    "en": "Document Sorting &amp; Summarize",
    "id": "Pengurutan &amp; Ringkasan Dokumen",
    "hint": ""
   },
   "index.project.t8": {
    "section": "project",
    "kind": "t",
    "ord": 107,
    "en": "Automatically sort, classify, and summarize incoming documents using AI.",
    "id": "Mengurutkan, mengklasifikasikan, dan merangkum dokumen masuk secara otomatis menggunakan AI.",
    "hint": ""
   },
   "index.project.t9": {
    "section": "project",
    "kind": "t",
    "ord": 108,
    "en": "View Document Automation Details",
    "id": "Lihat Detail Otomatisasi Dokumen",
    "hint": ""
   },
   "index.project.t10": {
    "section": "project",
    "kind": "t",
    "ord": 109,
    "en": "Watch Video",
    "id": "Tonton Video",
    "hint": ""
   },
   "index.project.t11": {
    "section": "project",
    "kind": "t",
    "ord": 111,
    "en": "Workflow Example",
    "id": "Contoh Alur Kerja",
    "hint": ""
   },
   "index.project.t12": {
    "section": "project",
    "kind": "t",
    "ord": 112,
    "en": "WhatsApp AI Chatbot",
    "id": "Chatbot AI WhatsApp",
    "hint": ""
   },
   "index.project.t13": {
    "section": "project",
    "kind": "t",
    "ord": 113,
    "en": "Auto-reply WhatsApp chatbot integrated with AI for smart, contextual responses.",
    "id": "Chatbot WhatsApp auto-reply terintegrasi AI untuk memberikan respons cerdas dan kontekstual.",
    "hint": ""
   },
   "index.project.t14": {
    "section": "project",
    "kind": "t",
    "ord": 114,
    "en": "View WhatsApp Chatbot Details",
    "id": "Lihat Detail Chatbot WhatsApp",
    "hint": ""
   },
   "index.project.t15": {
    "section": "project",
    "kind": "t",
    "ord": 115,
    "en": "Watch Video",
    "id": "Tonton Video",
    "hint": ""
   },
   "index.project.t16": {
    "section": "project",
    "kind": "t",
    "ord": 117,
    "en": "Workflow Example",
    "id": "Contoh Alur Kerja",
    "hint": ""
   },
   "index.project.t17": {
    "section": "project",
    "kind": "t",
    "ord": 118,
    "en": "Memori Sejarah: History Website + CMS",
    "id": "Memori Sejarah: Situs Sejarah + CMS",
    "hint": ""
   },
   "index.project.t18": {
    "section": "project",
    "kind": "t",
    "ord": 119,
    "en": "An Indonesian history publishing site with a custom-built CMS: rich-text editor, categories, draft/publish status, and a featured-article hero. Runs entirely on free tiers.",
    "id": "Situs artikel sejarah berbahasa Indonesia dengan CMS buatan sendiri: editor teks, kategori, status draf/terbit, dan hero artikel pilihan. Berjalan sepenuhnya di layanan gratis.",
    "hint": ""
   },
   "index.project.t19": {
    "section": "project",
    "kind": "t",
    "ord": 121,
    "en": "Visit Website",
    "id": "Kunjungi Situs",
    "hint": ""
   },
   "index.project.t20": {
    "section": "project",
    "kind": "t",
    "ord": 123,
    "en": "View on GitHub",
    "id": "Lihat di GitHub",
    "hint": ""
   },
   "index.project.t21": {
    "section": "project",
    "kind": "t",
    "ord": 124,
    "en": "Submit Your Project According to Your Needs",
    "id": "Sampaikan Proyek Sesuai Kebutuhan Anda",
    "hint": ""
   },
   "index.project.t22": {
    "section": "project",
    "kind": "t",
    "ord": 125,
    "en": "Have a different project in mind? Let's discuss it and find the right automation solution together.",
    "id": "Punya proyek lain yang ingin dikerjakan? Mari diskusikan dan temukan solusi otomatisasi yang tepat.",
    "hint": ""
   },
   "index.project.t23": {
    "section": "project",
    "kind": "t",
    "ord": 126,
    "en": "Send Message",
    "id": "Kirim Pesan",
    "hint": ""
   },
   "index.contact.t1": {
    "section": "contact",
    "kind": "t",
    "ord": 127,
    "en": "Let's Work Together",
    "id": "Mari Bekerja Sama",
    "hint": ""
   },
   "index.contact.t2": {
    "section": "contact",
    "kind": "t",
    "ord": 128,
    "en": "Got a process you want to automate? Or want to learn how to do it yourself. Let's talk about your project.",
    "id": "Ada proses yang ingin diotomatisasi? Atau mau belajar cara buatnya sendiri. Mari bicarakan project anda.",
    "hint": ""
   },
   "index.contact.t3": {
    "section": "contact",
    "kind": "t",
    "ord": 133,
    "en": "Service",
    "id": "Layanan",
    "hint": ""
   },
   "index.contact.t4": {
    "section": "contact",
    "kind": "t",
    "ord": 134,
    "en": "Name",
    "id": "Nama",
    "hint": ""
   },
   "index.contact.t5": {
    "section": "contact",
    "kind": "t",
    "ord": 135,
    "en": "Phone Number",
    "id": "Nomor Telepon",
    "hint": ""
   },
   "index.contact.t6": {
    "section": "contact",
    "kind": "t",
    "ord": 136,
    "en": "Message",
    "id": "Pesan",
    "hint": ""
   },
   "index.contact.t7": {
    "section": "contact",
    "kind": "t",
    "ord": 137,
    "en": "Send Message",
    "id": "Kirim Pesan",
    "hint": ""
   },
   "index.contact.t8": {
    "section": "contact",
    "kind": "t",
    "ord": 138,
    "en": "AI AUTOMATION CASE STUDY",
    "id": "STUDI KASUS OTOMATISASI AI",
    "hint": ""
   },
   "index.contact.t9": {
    "section": "contact",
    "kind": "t",
    "ord": 139,
    "en": "AI CV Screening Automation",
    "id": "Otomatisasi Screening CV Berbasis AI",
    "hint": ""
   },
   "index.contact.t10": {
    "section": "contact",
    "kind": "t",
    "ord": 140,
    "en": "A complete recruitment screening workflow designed to replace repetitive administrative work with an automated, AI-powered process.",
    "id": "Alur kerja screening rekrutmen lengkap yang dirancang untuk menggantikan pekerjaan administratif berulang dengan proses otomatis berbasis AI.",
    "hint": ""
   },
   "index.contact.t11": {
    "section": "contact",
    "kind": "t",
    "ord": 141,
    "en": "CV Submission",
    "id": "Kirim CV",
    "hint": ""
   },
   "index.contact.t12": {
    "section": "contact",
    "kind": "t",
    "ord": 142,
    "en": "File Size Validation",
    "id": "Validasi Ukuran File",
    "hint": ""
   },
   "index.contact.t13": {
    "section": "contact",
    "kind": "t",
    "ord": 143,
    "en": "Duplicate Check",
    "id": "Cek Duplikat",
    "hint": ""
   },
   "index.contact.t14": {
    "section": "contact",
    "kind": "t",
    "ord": 144,
    "en": "Upload &amp; Download in Google Drive",
    "id": "Upload &amp; Download di Google Drive",
    "hint": ""
   },
   "index.contact.t15": {
    "section": "contact",
    "kind": "t",
    "ord": 145,
    "en": "AI Evaluation &amp; Decision",
    "id": "Evaluasi &amp; Keputusan AI",
    "hint": ""
   },
   "index.contact.t16": {
    "section": "contact",
    "kind": "t",
    "ord": 146,
    "en": "Data Logging in Sheet",
    "id": "Pendataan di Sheet",
    "hint": ""
   },
   "index.contact.t17": {
    "section": "contact",
    "kind": "t",
    "ord": 147,
    "en": "Send Results to Applicant Email",
    "id": "Kirim Hasilnya ke Email Pendaftar",
    "hint": ""
   },
   "index.contact.t18": {
    "section": "contact",
    "kind": "t",
    "ord": 148,
    "en": "Everything Runs Automatically",
    "id": "Semuanya Berjalan Otomatis",
    "hint": ""
   },
   "index.contact.t19": {
    "section": "contact",
    "kind": "t",
    "ord": 149,
    "en": "CV Submission",
    "id": "Kirim CV",
    "hint": ""
   },
   "index.contact.t20": {
    "section": "contact",
    "kind": "t",
    "ord": 150,
    "en": "File Size Validation",
    "id": "Validasi Ukuran File",
    "hint": ""
   },
   "index.contact.t21": {
    "section": "contact",
    "kind": "t",
    "ord": 151,
    "en": "Duplicate Check",
    "id": "Cek Duplikat",
    "hint": ""
   },
   "index.contact.t22": {
    "section": "contact",
    "kind": "t",
    "ord": 152,
    "en": "Upload &amp; Download in Google Drive",
    "id": "Upload &amp; Download di Google Drive",
    "hint": ""
   },
   "index.contact.t23": {
    "section": "contact",
    "kind": "t",
    "ord": 153,
    "en": "AI Evaluation &amp; Decision",
    "id": "Evaluasi &amp; Keputusan AI",
    "hint": ""
   },
   "index.contact.t24": {
    "section": "contact",
    "kind": "t",
    "ord": 154,
    "en": "Data Logging in Sheet",
    "id": "Pendataan di Sheet",
    "hint": ""
   },
   "index.contact.t25": {
    "section": "contact",
    "kind": "t",
    "ord": 155,
    "en": "Send Results to Applicant Email",
    "id": "Kirim Hasilnya ke Email Pendaftar",
    "hint": ""
   },
   "index.contact.t26": {
    "section": "contact",
    "kind": "t",
    "ord": 156,
    "en": "Everything Runs Automatically",
    "id": "Semuanya Berjalan Otomatis",
    "hint": ""
   },
   "index.contact.t27": {
    "section": "contact",
    "kind": "t",
    "ord": 157,
    "en": "The Problem",
    "id": "Masalahnya",
    "hint": ""
   },
   "index.contact.t28": {
    "section": "contact",
    "kind": "t",
    "ord": 158,
    "en": "Recruiters spend valuable time downloading CVs one by one.",
    "id": "Perekrut menghabiskan waktu untuk mengunduh CV satu per satu.",
    "hint": ""
   },
   "index.contact.t29": {
    "section": "contact",
    "kind": "t",
    "ord": 159,
    "en": "CVs must be reviewed manually, results recorded in Google Sheets, and emails sent individually to candidates.",
    "id": "CV harus dibaca manual, hasilnya dicatat di Google Sheets, lalu email dikirim satu per satu kepada kandidat.",
    "hint": ""
   },
   "index.contact.t30": {
    "section": "contact",
    "kind": "t",
    "ord": 160,
    "en": "Repetitive administrative work may require multiple people to handle the process.",
    "id": "Pekerjaan administratif yang berulang dapat membutuhkan beberapa tenaga manusia.",
    "hint": ""
   },
   "index.contact.t31": {
    "section": "contact",
    "kind": "t",
    "ord": 161,
    "en": "The repeated process slows recruitment and makes consistent evaluation harder to maintain.",
    "id": "Proses berulang memperlambat perekrutan dan menyulitkan menjaga konsistensi evaluasi.",
    "hint": ""
   },
   "index.contact.t32": {
    "section": "contact",
    "kind": "t",
    "ord": 162,
    "en": "The Solution",
    "id": "Solusinya",
    "hint": ""
   },
   "index.contact.t33": {
    "section": "contact",
    "kind": "t",
    "ord": 163,
    "en": "Collects CV submissions through an online form.",
    "id": "Mengumpulkan kiriman CV melalui formulir online.",
    "hint": ""
   },
   "index.contact.t34": {
    "section": "contact",
    "kind": "t",
    "ord": 164,
    "en": "Validates file size and detects duplicate applications automatically.",
    "id": "Memvalidasi ukuran file dan mengecek duplikat secara otomatis.",
    "hint": ""
   },
   "index.contact.t35": {
    "section": "contact",
    "kind": "t",
    "ord": 165,
    "en": "Stores PDF CVs in Google Drive and extracts their text automatically.",
    "id": "Menyimpan CV PDF di Google Drive dan menarik teksnya secara otomatis.",
    "hint": ""
   },
   "index.contact.t36": {
    "section": "contact",
    "kind": "t",
    "ord": 166,
    "en": "Uses Google Gemini AI to evaluate each CV against predefined job requirements.",
    "id": "Menggunakan Google Gemini AI untuk menilai CV berdasarkan kriteria posisi yang telah ditetapkan.",
    "hint": ""
   },
   "index.contact.t37": {
    "section": "contact",
    "kind": "t",
    "ord": 167,
    "en": "Records screening results in Google Sheets and sends acceptance or rejection emails automatically.",
    "id": "Mencatat hasil screening di Google Sheets dan mengirim email penerimaan atau penolakan secara otomatis.",
    "hint": ""
   },
   "index.contact.t38": {
    "section": "contact",
    "kind": "t",
    "ord": 168,
    "en": "The Result",
    "id": "Hasilnya",
    "hint": ""
   },
   "index.contact.t39": {
    "section": "contact",
    "kind": "t",
    "ord": 169,
    "en": "Significantly reduces repetitive manual screening work.",
    "id": "Memangkas pekerjaan penyaringan manual yang berulang secara drastis.",
    "hint": ""
   },
   "index.contact.t40": {
    "section": "contact",
    "kind": "t",
    "ord": 170,
    "en": "Provides more consistent candidate evaluations with AI assistance.",
    "id": "Memberikan penilaian kandidat yang lebih konsisten dengan dukungan AI.",
    "hint": ""
   },
   "index.contact.t41": {
    "section": "contact",
    "kind": "t",
    "ord": 171,
    "en": "Automatically responds to candidates by email.",
    "id": "Memberikan respons email otomatis kepada setiap pelamar.",
    "hint": ""
   },
   "index.contact.t42": {
    "section": "contact",
    "kind": "t",
    "ord": 172,
    "en": "Keeps recruitment data organized in Google Sheets.",
    "id": "Membuat seluruh data rekrutmen lebih terorganisir di Google Sheets.",
    "hint": ""
   },
   "index.contact.t43": {
    "section": "contact",
    "kind": "t",
    "ord": 173,
    "en": "The system runs automatically, allowing recruiters to focus on interviews and decision-making instead of manual administrative tasks.",
    "id": "Sistem berjalan otomatis, sehingga perekrut dapat fokus pada tahap wawancara dan pengambilan keputusan daripada urusan administrasi manual.",
    "hint": ""
   },
   "index.contact.t44": {
    "section": "contact",
    "kind": "t",
    "ord": 174,
    "en": "Efficiency note:",
    "id": "Catatan efisiensi:",
    "hint": ""
   },
   "index.contact.t45": {
    "section": "contact",
    "kind": "t",
    "ord": 175,
    "en": "No unverified percentage is claimed here. Actual efficiency can be measured after a manual-vs-automated benchmark.",
    "id": "Tidak ada persentase yang belum terverifikasi yang diklaim di sini. Efisiensi aktual dapat diukur melalui benchmark proses manual dibandingkan otomatis.",
    "hint": ""
   },
   "index.contact.t46": {
    "section": "contact",
    "kind": "t",
    "ord": 176,
    "en": "Watch Video",
    "id": "Tonton Video",
    "hint": ""
   },
   "index.contact.t47": {
    "section": "contact",
    "kind": "t",
    "ord": 178,
    "en": "Workflow Example",
    "id": "Contoh Alur Kerja",
    "hint": ""
   },
   "index.contact.t48": {
    "section": "contact",
    "kind": "t",
    "ord": 179,
    "en": "End-to-end recruitment automation",
    "id": "Otomatisasi rekrutmen end-to-end",
    "hint": ""
   },
   "index.contact.t49": {
    "section": "contact",
    "kind": "t",
    "ord": 180,
    "en": "Send Message",
    "id": "Kirim Pesan",
    "hint": ""
   },
   "index.contact.t50": {
    "section": "contact",
    "kind": "t",
    "ord": 181,
    "en": "Service",
    "id": "Layanan",
    "hint": ""
   },
   "index.contact.t51": {
    "section": "contact",
    "kind": "t",
    "ord": 182,
    "en": "Name",
    "id": "Nama",
    "hint": ""
   },
   "index.contact.t52": {
    "section": "contact",
    "kind": "t",
    "ord": 183,
    "en": "Phone Number",
    "id": "Nomor Telepon",
    "hint": ""
   },
   "index.contact.t53": {
    "section": "contact",
    "kind": "t",
    "ord": 184,
    "en": "Message",
    "id": "Pesan",
    "hint": ""
   },
   "index.contact.t54": {
    "section": "contact",
    "kind": "t",
    "ord": 185,
    "en": "Send Message",
    "id": "Kirim Pesan",
    "hint": ""
   },
   "index.footer.t1": {
    "section": "footer",
    "kind": "t",
    "ord": 186,
    "en": "Built with plain HTML — hosted on GitHub Pages.",
    "id": "Dibangun dengan HTML murni — hosted di GitHub Pages.",
    "hint": ""
   },
   "index.header.a1": {
    "section": "header",
    "kind": "a",
    "ord": 1,
    "en": "#contact",
    "id": null,
    "hint": "Tautan — Hire Me"
   },
   "index.header.a2": {
    "section": "header",
    "kind": "a",
    "ord": 3,
    "en": "#home",
    "id": null,
    "hint": "Tautan — Home"
   },
   "index.header.a3": {
    "section": "header",
    "kind": "a",
    "ord": 5,
    "en": "#services",
    "id": null,
    "hint": "Tautan — Services"
   },
   "index.header.a4": {
    "section": "header",
    "kind": "a",
    "ord": 7,
    "en": "#skill",
    "id": null,
    "hint": "Tautan — Skills"
   },
   "index.header.a5": {
    "section": "header",
    "kind": "a",
    "ord": 9,
    "en": "#project",
    "id": null,
    "hint": "Tautan — Projects"
   },
   "index.header.a6": {
    "section": "header",
    "kind": "a",
    "ord": 11,
    "en": "#contact",
    "id": null,
    "hint": "Tautan — Contact"
   },
   "index.header.a7": {
    "section": "header",
    "kind": "a",
    "ord": 13,
    "en": "#contact",
    "id": null,
    "hint": "Tautan — Hire Me"
   },
   "index.home.a1": {
    "section": "home",
    "kind": "a",
    "ord": 17,
    "en": "#project",
    "id": null,
    "hint": "Tautan — See how it works ↓"
   },
   "index.home.a2": {
    "section": "home",
    "kind": "a",
    "ord": 19,
    "en": "#contact",
    "id": null,
    "hint": "Tautan — Get in touch"
   },
   "index.home.a3": {
    "section": "home",
    "kind": "a",
    "ord": 21,
    "en": "foto-profil-transparan-tajam.png",
    "id": null,
    "hint": "Gambar — Muhammad Aslambik"
   },
   "index.services.a1": {
    "section": "services",
    "kind": "a",
    "ord": 28,
    "en": "https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png",
    "id": null,
    "hint": "Gambar — n8n logo"
   },
   "index.skill.a1": {
    "section": "skill",
    "kind": "a",
    "ord": 40,
    "en": "https://cdn.simpleicons.org/n8n/EA4B71",
    "id": null,
    "hint": "Gambar — n8n logo"
   },
   "index.skill.a2": {
    "section": "skill",
    "kind": "a",
    "ord": 41,
    "en": "https://cdn.simpleicons.org/n8n/EA4B71",
    "id": null,
    "hint": "Gambar — n8n logo"
   },
   "index.skill.a3": {
    "section": "skill",
    "kind": "a",
    "ord": 42,
    "en": "assets/img/img-180a2c1999.png",
    "id": null,
    "hint": "Gambar — REST API logo"
   },
   "index.skill.a4": {
    "section": "skill",
    "kind": "a",
    "ord": 43,
    "en": "assets/img/img-6df32e2a39.png",
    "id": null,
    "hint": "Gambar — AI LLM logo"
   },
   "index.skill.a5": {
    "section": "skill",
    "kind": "a",
    "ord": 44,
    "en": "https://cdn.simpleicons.org/hubspot/FF7A59",
    "id": null,
    "hint": "Gambar — CRM logo"
   },
   "index.skill.a6": {
    "section": "skill",
    "kind": "a",
    "ord": 45,
    "en": "https://cdn.simpleicons.org/postgresql/4169E1",
    "id": null,
    "hint": "Gambar — Database logo"
   },
   "index.skill.a7": {
    "section": "skill",
    "kind": "a",
    "ord": 46,
    "en": "https://cdn.simpleicons.org/elastic/00BFB3",
    "id": null,
    "hint": "Gambar — Logging logo"
   },
   "index.skill.a8": {
    "section": "skill",
    "kind": "a",
    "ord": 47,
    "en": "https://cdn.simpleicons.org/python/3776AB",
    "id": null,
    "hint": "Gambar — Python logo"
   },
   "index.skill.a9": {
    "section": "skill",
    "kind": "a",
    "ord": 48,
    "en": "https://cdn.simpleicons.org/javascript/F7DF1E",
    "id": null,
    "hint": "Gambar — JavaScript logo"
   },
   "index.skill.a10": {
    "section": "skill",
    "kind": "a",
    "ord": 49,
    "en": "https://cdn.simpleicons.org/docker/2496ED",
    "id": null,
    "hint": "Gambar — Docker logo"
   },
   "index.skill.a11": {
    "section": "skill",
    "kind": "a",
    "ord": 50,
    "en": "assets/img/img-5491093119.jpg",
    "id": null,
    "hint": "Gambar — VPS logo"
   },
   "index.skill.a12": {
    "section": "skill",
    "kind": "a",
    "ord": 51,
    "en": "https://cdn.simpleicons.org/readthedocs/8B5CF6",
    "id": null,
    "hint": "Gambar — Documentation logo"
   },
   "index.skill.a13": {
    "section": "skill",
    "kind": "a",
    "ord": 52,
    "en": "https://cdn.simpleicons.org/n8n/EA4B71",
    "id": null,
    "hint": "Gambar — n8n logo"
   },
   "index.skill.a14": {
    "section": "skill",
    "kind": "a",
    "ord": 53,
    "en": "assets/img/img-180a2c1999.png",
    "id": null,
    "hint": "Gambar — REST API logo"
   },
   "index.skill.a15": {
    "section": "skill",
    "kind": "a",
    "ord": 54,
    "en": "assets/img/img-6df32e2a39.png",
    "id": null,
    "hint": "Gambar — AI LLM logo"
   },
   "index.skill.a16": {
    "section": "skill",
    "kind": "a",
    "ord": 55,
    "en": "https://cdn.simpleicons.org/hubspot/FF7A59",
    "id": null,
    "hint": "Gambar — CRM logo"
   },
   "index.skill.a17": {
    "section": "skill",
    "kind": "a",
    "ord": 56,
    "en": "https://cdn.simpleicons.org/postgresql/4169E1",
    "id": null,
    "hint": "Gambar — Database logo"
   },
   "index.skill.a18": {
    "section": "skill",
    "kind": "a",
    "ord": 57,
    "en": "https://cdn.simpleicons.org/elastic/00BFB3",
    "id": null,
    "hint": "Gambar — Logging logo"
   },
   "index.skill.a19": {
    "section": "skill",
    "kind": "a",
    "ord": 58,
    "en": "https://cdn.simpleicons.org/python/3776AB",
    "id": null,
    "hint": "Gambar — Python logo"
   },
   "index.skill.a20": {
    "section": "skill",
    "kind": "a",
    "ord": 59,
    "en": "https://cdn.simpleicons.org/javascript/F7DF1E",
    "id": null,
    "hint": "Gambar — JavaScript logo"
   },
   "index.skill.a21": {
    "section": "skill",
    "kind": "a",
    "ord": 60,
    "en": "https://cdn.simpleicons.org/docker/2496ED",
    "id": null,
    "hint": "Gambar — Docker logo"
   },
   "index.skill.a22": {
    "section": "skill",
    "kind": "a",
    "ord": 61,
    "en": "assets/img/img-5491093119.jpg",
    "id": null,
    "hint": "Gambar — VPS logo"
   },
   "index.skill.a23": {
    "section": "skill",
    "kind": "a",
    "ord": 62,
    "en": "https://cdn.simpleicons.org/readthedocs/8B5CF6",
    "id": null,
    "hint": "Gambar — Documentation logo"
   },
   "index.skill.a24": {
    "section": "skill",
    "kind": "a",
    "ord": 65,
    "en": "https://cdn.simpleicons.org/wordpress/21759B",
    "id": null,
    "hint": "Gambar — WordPress logo"
   },
   "index.skill.a25": {
    "section": "skill",
    "kind": "a",
    "ord": 66,
    "en": "https://cdn.simpleicons.org/github/24292F",
    "id": null,
    "hint": "Gambar — GitHub logo"
   },
   "index.skill.a26": {
    "section": "skill",
    "kind": "a",
    "ord": 67,
    "en": "https://cdn.simpleicons.org/wordpress/21759B",
    "id": null,
    "hint": "Gambar — WordPress logo"
   },
   "index.skill.a27": {
    "section": "skill",
    "kind": "a",
    "ord": 68,
    "en": "https://cdn.simpleicons.org/github/24292F",
    "id": null,
    "hint": "Gambar — GitHub logo"
   },
   "index.skill.a28": {
    "section": "skill",
    "kind": "a",
    "ord": 71,
    "en": "https://cdn.simpleicons.org/docker/2496ED",
    "id": null,
    "hint": "Gambar — Docker logo"
   },
   "index.skill.a29": {
    "section": "skill",
    "kind": "a",
    "ord": 72,
    "en": "https://cdn.simpleicons.org/whatsapp/25D366",
    "id": null,
    "hint": "Gambar — WhatsApp logo"
   },
   "index.skill.a30": {
    "section": "skill",
    "kind": "a",
    "ord": 73,
    "en": "https://fonnte.com/wp-content/uploads/2023/03/Logo-Fonnte-1536x368.png",
    "id": null,
    "hint": "Gambar — Fonnte logo"
   },
   "index.skill.a31": {
    "section": "skill",
    "kind": "a",
    "ord": 74,
    "en": "https://cdn.simpleicons.org/telegram/26A5E4",
    "id": null,
    "hint": "Gambar — Telegram logo"
   },
   "index.skill.a32": {
    "section": "skill",
    "kind": "a",
    "ord": 75,
    "en": "https://cdn.simpleicons.org/tailscale/4C9EEB",
    "id": null,
    "hint": "Gambar — Tailscale logo"
   },
   "index.skill.a33": {
    "section": "skill",
    "kind": "a",
    "ord": 76,
    "en": "https://cdn.simpleicons.org/youtube/FF0000",
    "id": null,
    "hint": "Gambar — YouTube logo"
   },
   "index.skill.a34": {
    "section": "skill",
    "kind": "a",
    "ord": 77,
    "en": "https://cdn.simpleicons.org/googlesheets/34A853",
    "id": null,
    "hint": "Gambar — Google Sheets logo"
   },
   "index.skill.a35": {
    "section": "skill",
    "kind": "a",
    "ord": 78,
    "en": "https://cdn.simpleicons.org/googledrive/4285F4",
    "id": null,
    "hint": "Gambar — Google Drive logo"
   },
   "index.skill.a36": {
    "section": "skill",
    "kind": "a",
    "ord": 79,
    "en": "https://cdn.simpleicons.org/gmail/EA4335",
    "id": null,
    "hint": "Gambar — Gmail logo"
   },
   "index.skill.a37": {
    "section": "skill",
    "kind": "a",
    "ord": 80,
    "en": "https://cdn.simpleicons.org/google/4285F4",
    "id": null,
    "hint": "Gambar — Google logo"
   },
   "index.skill.a38": {
    "section": "skill",
    "kind": "a",
    "ord": 81,
    "en": "https://cdn.simpleicons.org/googlegemini/8E75B2",
    "id": null,
    "hint": "Gambar — Google Gemini logo"
   },
   "index.skill.a39": {
    "section": "skill",
    "kind": "a",
    "ord": 82,
    "en": "https://cdn.simpleicons.org/anthropic/D97757",
    "id": null,
    "hint": "Gambar — Claude AI logo"
   },
   "index.skill.a40": {
    "section": "skill",
    "kind": "a",
    "ord": 83,
    "en": "https://cdn.simpleicons.org/openai/10A37F",
    "id": null,
    "hint": "Gambar — ChatGPT logo"
   },
   "index.skill.a41": {
    "section": "skill",
    "kind": "a",
    "ord": 84,
    "en": "https://cdn.simpleicons.org/deepseek/4D6BFE",
    "id": null,
    "hint": "Gambar — DeepSeek logo"
   },
   "index.skill.a42": {
    "section": "skill",
    "kind": "a",
    "ord": 85,
    "en": "https://cdn.simpleicons.org/docker/2496ED",
    "id": null,
    "hint": "Gambar — Docker logo"
   },
   "index.skill.a43": {
    "section": "skill",
    "kind": "a",
    "ord": 86,
    "en": "https://cdn.simpleicons.org/whatsapp/25D366",
    "id": null,
    "hint": "Gambar — WhatsApp logo"
   },
   "index.skill.a44": {
    "section": "skill",
    "kind": "a",
    "ord": 87,
    "en": "https://fonnte.com/wp-content/uploads/2023/03/Logo-Fonnte-1536x368.png",
    "id": null,
    "hint": "Gambar — Fonnte logo"
   },
   "index.skill.a45": {
    "section": "skill",
    "kind": "a",
    "ord": 88,
    "en": "https://cdn.simpleicons.org/telegram/26A5E4",
    "id": null,
    "hint": "Gambar — Telegram logo"
   },
   "index.skill.a46": {
    "section": "skill",
    "kind": "a",
    "ord": 89,
    "en": "https://cdn.simpleicons.org/tailscale/4C9EEB",
    "id": null,
    "hint": "Gambar — Tailscale logo"
   },
   "index.skill.a47": {
    "section": "skill",
    "kind": "a",
    "ord": 90,
    "en": "https://cdn.simpleicons.org/youtube/FF0000",
    "id": null,
    "hint": "Gambar — YouTube logo"
   },
   "index.skill.a48": {
    "section": "skill",
    "kind": "a",
    "ord": 91,
    "en": "https://cdn.simpleicons.org/googlesheets/34A853",
    "id": null,
    "hint": "Gambar — Google Sheets logo"
   },
   "index.skill.a49": {
    "section": "skill",
    "kind": "a",
    "ord": 92,
    "en": "https://cdn.simpleicons.org/googledrive/4285F4",
    "id": null,
    "hint": "Gambar — Google Drive logo"
   },
   "index.skill.a50": {
    "section": "skill",
    "kind": "a",
    "ord": 93,
    "en": "https://cdn.simpleicons.org/gmail/EA4335",
    "id": null,
    "hint": "Gambar — Gmail logo"
   },
   "index.skill.a51": {
    "section": "skill",
    "kind": "a",
    "ord": 94,
    "en": "https://cdn.simpleicons.org/google/4285F4",
    "id": null,
    "hint": "Gambar — Google logo"
   },
   "index.skill.a52": {
    "section": "skill",
    "kind": "a",
    "ord": 95,
    "en": "https://cdn.simpleicons.org/googlegemini/8E75B2",
    "id": null,
    "hint": "Gambar — Google Gemini logo"
   },
   "index.skill.a53": {
    "section": "skill",
    "kind": "a",
    "ord": 96,
    "en": "https://cdn.simpleicons.org/anthropic/D97757",
    "id": null,
    "hint": "Gambar — Claude AI logo"
   },
   "index.skill.a54": {
    "section": "skill",
    "kind": "a",
    "ord": 97,
    "en": "https://cdn.simpleicons.org/openai/10A37F",
    "id": null,
    "hint": "Gambar — ChatGPT logo"
   },
   "index.skill.a55": {
    "section": "skill",
    "kind": "a",
    "ord": 98,
    "en": "https://cdn.simpleicons.org/deepseek/4D6BFE",
    "id": null,
    "hint": "Gambar — DeepSeek logo"
   },
   "index.project.a1": {
    "section": "project",
    "kind": "a",
    "ord": 104,
    "en": "https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png",
    "id": null,
    "hint": "Gambar — n8n logo"
   },
   "index.project.a2": {
    "section": "project",
    "kind": "a",
    "ord": 110,
    "en": "https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png",
    "id": null,
    "hint": "Gambar — n8n logo"
   },
   "index.project.a3": {
    "section": "project",
    "kind": "a",
    "ord": 116,
    "en": "https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png",
    "id": null,
    "hint": "Gambar — n8n logo"
   },
   "index.project.a4": {
    "section": "project",
    "kind": "a",
    "ord": 120,
    "en": "https://memorisejarah.eu.org",
    "id": null,
    "hint": "Tautan — Visit Website"
   },
   "index.project.a5": {
    "section": "project",
    "kind": "a",
    "ord": 122,
    "en": "https://github.com/muhammadaslambik/memorisejarah",
    "id": null,
    "hint": "Tautan — View on GitHub"
   },
   "index.contact.a1": {
    "section": "contact",
    "kind": "a",
    "ord": 129,
    "en": "mailto:job.muhammadaslambik@gmail.com",
    "id": null,
    "hint": "Tautan"
   },
   "index.contact.a2": {
    "section": "contact",
    "kind": "a",
    "ord": 130,
    "en": "https://github.com/muhammadaslambik",
    "id": null,
    "hint": "Tautan"
   },
   "index.contact.a3": {
    "section": "contact",
    "kind": "a",
    "ord": 131,
    "en": "https://www.linkedin.com/in/muhammadaslambik/",
    "id": null,
    "hint": "Tautan"
   },
   "index.contact.a4": {
    "section": "contact",
    "kind": "a",
    "ord": 132,
    "en": "https://www.instagram.com/muhammad_aslambik",
    "id": null,
    "hint": "Tautan"
   },
   "index.contact.a5": {
    "section": "contact",
    "kind": "a",
    "ord": 177,
    "en": "https://raw.githubusercontent.com/n8n-io/n8n/master/assets/n8n-logo.png",
    "id": null,
    "hint": "Gambar — n8n logo"
   }
  },
  "menus": {
   "header": [
    {
     "labelEn": "Home",
     "labelId": "Beranda",
     "href": "#home",
     "attrs": " data-navlink",
     "newTab": false
    },
    {
     "labelEn": "Services",
     "labelId": "Layanan",
     "href": "#services",
     "attrs": " data-navlink",
     "newTab": false
    },
    {
     "labelEn": "Skills",
     "labelId": "Keahlian",
     "href": "#skill",
     "attrs": " data-navlink",
     "newTab": false
    },
    {
     "labelEn": "Projects",
     "labelId": "Proyek",
     "href": "#project",
     "attrs": " data-navlink",
     "newTab": false
    },
    {
     "labelEn": "Contact",
     "labelId": "Kontak",
     "href": "#contact",
     "attrs": " data-navlink",
     "newTab": false
    }
   ]
  }
 },
 "demo": {
  "id": "demo",
  "label": "Demo: Beranda",
  "out": "demo/index.html",
  "htmlAttrs": " lang=\"en\"",
  "bodyAttrs": "",
  "head": "<meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n<title>AI Automation Lab — Muhammad Aslambik</title>\r\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\r\n<link href=\"https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap\" rel=\"stylesheet\">\r\n<style>\r\n:root{--bg:#0B0D10;--surface:#12151A;--surface2:#181C22;--border:#242931;--text:#F0EDE6;--muted:#8B9198;--amber:#FFB454;--teal:#5EEAD4;--r:10px;--display:'Space Grotesk',sans-serif;--body:'Inter',sans-serif;--mono:'JetBrains Mono',monospace}*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}body{background:var(--bg);color:var(--text);font-family:var(--body);line-height:1.6}body:before{content:\"\";position:fixed;inset:0;background-image:linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px);background-size:64px 64px;opacity:.18;pointer-events:none;z-index:-1}a{text-decoration:none;color:inherit}.wrap{width:min(1180px,calc(100% - 40px));margin:auto}\r\nheader{position:sticky;top:0;z-index:9;background:rgba(11,13,16,.85);backdrop-filter:blur(14px);border-bottom:1px solid var(--border)}nav{min-height:72px;display:flex;align-items:center;justify-content:space-between}.brand{display:flex;gap:10px;align-items:center;font-family:var(--display);font-weight:700}.mark{width:34px;height:34px;display:grid;place-items:center;border:1px solid var(--amber);border-radius:8px;color:var(--amber);font:13px var(--mono)}.navlinks{display:flex;gap:8px}.navlinks a{padding:9px 13px;color:var(--muted);font-size:14px;border-radius:8px}.navlinks a:hover{background:var(--surface);color:var(--text)}\r\n.hero{padding:86px 0 50px;text-align:center}.eyebrow{display:inline-flex;align-items:center;gap:9px;padding:8px 13px;border:1px solid var(--border);border-radius:999px;background:var(--surface);color:var(--teal);font:12px var(--mono);letter-spacing:.05em;margin-bottom:22px}.dot{width:7px;height:7px;border-radius:50%;background:var(--teal);box-shadow:0 0 14px var(--teal)}h1{font:700 clamp(42px,8vw,82px)/.98 var(--display);letter-spacing:-.055em}.accent{color:var(--amber)}.hero p{max-width:720px;margin:24px auto;color:var(--muted);font-size:17px}\r\n.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;max-width:760px;margin:40px auto 0}.stat{padding:18px;border:1px solid var(--border);border-radius:var(--r);background:rgba(18,21,26,.8)}.stat strong{display:block;font:700 25px var(--display)}.stat span{color:var(--muted);font:12px var(--mono)}\r\nsection{padding:52px 0}.section-head{display:flex;justify-content:space-between;align-items:end;gap:20px;margin-bottom:22px}.label{color:var(--teal);font:12px var(--mono);text-transform:uppercase;letter-spacing:.1em;margin-bottom:8px}h2{font:700 clamp(30px,4vw,46px)/1.05 var(--display);letter-spacing:-.04em}.note{max-width:520px;color:var(--muted)}\r\n.projects{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.card{min-height:290px;padding:22px;display:flex;flex-direction:column;border:1px solid var(--border);border-radius:var(--r);background:linear-gradient(180deg,var(--surface2),var(--surface));transition:.25s}.card:hover{transform:translateY(-5px);border-color:rgba(255,180,84,.48)}.number{color:#5B6169;font:12px var(--mono);margin-bottom:28px}.icon{width:46px;height:46px;display:grid;place-items:center;border:1px solid rgba(94,234,212,.22);border-radius:10px;background:rgba(94,234,212,.08);color:var(--teal);font-size:21px;margin-bottom:18px}.card h3{font:700 21px/1.15 var(--display)}.card p{color:var(--muted);font-size:14px;margin-top:12px}.tags{display:flex;flex-wrap:wrap;gap:7px;margin-top:18px}.tag{padding:5px 8px;border:1px solid var(--border);border-radius:6px;color:var(--muted);font:10px var(--mono)}.footer{margin-top:auto;padding-top:20px;color:var(--amber);font:12px var(--mono)}.coming{opacity:.72}.coming .icon{color:var(--amber);border-color:rgba(255,180,84,.18);background:rgba(255,180,84,.06)}\r\n.cta{margin-top:26px;padding:28px;display:flex;justify-content:space-between;align-items:center;gap:25px;border:1px solid var(--border);border-radius:var(--r);background:var(--surface)}.cta h3{font:700 24px var(--display)}.cta p{color:var(--muted);margin-top:6px}.btn{padding:12px 17px;background:var(--amber);color:#1b140b;border-radius:8px;font-weight:700;font-size:14px;white-space:nowrap}footer{border-top:1px solid var(--border);padding:30px 0;margin-top:36px;color:#5B6169;font-size:13px}\r\n@media(max-width:950px){.projects{grid-template-columns:repeat(2,1fr)}}@media(max-width:680px){.wrap{width:calc(100% - 28px)}.hero{padding:64px 0 30px}.stats,.projects{grid-template-columns:1fr}.section-head,.cta{flex-direction:column;align-items:flex-start}.btn{width:100%;text-align:center}.brand{font-size:14px}}\r\n</style>",
  "body": "\r\n<header><nav class=\"wrap\"><a class=\"brand\" href=\"{{a:demo.header.a1}}\"><span class=\"mark\">MA</span><span>Muhammad Aslambik</span></a><div class=\"navlinks\"><a href=\"{{a:demo.header.a2}}\">← Portfolio</a><a href=\"{{a:demo.header.a3}}\">Projects</a></div></nav></header>\r\n<main><section class=\"hero\"><div class=\"wrap\"><div class=\"eyebrow\"><span class=\"dot\"></span>AI AUTOMATION LAB</div><h1>Practical AI<br><span class=\"accent\">Automation Projects.</span></h1><p>A growing collection of practical automation systems built to solve real business problems using AI, n8n, APIs, and modern business tools.</p><div class=\"stats\"><div class=\"stat\"><strong>10</strong><span>PROJECT ROADMAP</span></div><div class=\"stat\"><strong>AI + n8n</strong><span>CORE AUTOMATION STACK</span></div><div class=\"stat\"><strong>1 HUB</strong><span>CENTRALIZED DEMO PORTFOLIO</span></div></div></div></section>\r\n<section id=\"projects\"><div class=\"wrap\"><div class=\"section-head\"><div><div class=\"label\">Project Collection</div><h2>Explore the <span class=\"accent\">Automation Lab.</span></h2></div><p class=\"note\">Each project focuses on a practical business use case and demonstrates workflow architecture, technologies, and automation logic.</p></div><div class=\"projects\">\r\n<a class=\"card\" href=\"{{a:demo.projects.a1}}\"><div class=\"number\">PROJECT 01</div><div class=\"icon\">◈</div><h3>AI Lead Qualification &amp; CRM Automation</h3><p>Automatically analyze incoming leads, evaluate their potential, update a CRM, and trigger follow-up actions.</p><div class=\"tags\"><span class=\"tag\">n8n</span><span class=\"tag\">AI</span><span class=\"tag\">Gmail</span><span class=\"tag\">CRM</span></div><div class=\"footer\">VIEW PROJECT →</div></a>\r\n<div class=\"card coming\"><div class=\"number\">PROJECT 02</div><div class=\"icon\">✉</div><h3>AI Sales Outreach &amp; Follow-up Automation</h3><p>Generate personalized outreach and automate follow-up workflows for sales and lead engagement.</p><div class=\"tags\"><span class=\"tag\">AI</span><span class=\"tag\">Gmail</span><span class=\"tag\">n8n</span></div><div class=\"footer\">COMING SOON</div></div>\r\n<div class=\"card coming\"><div class=\"number\">PROJECT 03</div><div class=\"icon\">◌</div><h3>AI Customer Support Agent with RAG</h3><p>Answer customer questions using an AI agent connected to a searchable knowledge base.</p><div class=\"tags\"><span class=\"tag\">AI Agent</span><span class=\"tag\">RAG</span><span class=\"tag\">API</span></div><div class=\"footer\">COMING SOON</div></div>\r\n<div class=\"card coming\"><div class=\"number\">PROJECT 04</div><div class=\"icon\">▣</div><h3>AI Business Process Automation</h3><p>Automate repetitive business processes by connecting AI, data, and operational tools.</p><div class=\"tags\"><span class=\"tag\">n8n</span><span class=\"tag\">AI</span><span class=\"tag\">API</span></div><div class=\"footer\">COMING SOON</div></div>\r\n<div class=\"card coming\"><div class=\"number\">PROJECT 05</div><div class=\"icon\">⌕</div><h3>AI Content &amp; Research Automation</h3><p>Automate research, information processing, and content generation workflows.</p><div class=\"tags\"><span class=\"tag\">AI</span><span class=\"tag\">Research</span><span class=\"tag\">Automation</span></div><div class=\"footer\">COMING SOON</div></div>\r\n<div class=\"card coming\"><div class=\"number\">PROJECT 06</div><div class=\"icon\">▤</div><h3>AI Document &amp; Data Processing</h3><p>Extract, classify, transform, and process business documents and structured data.</p><div class=\"tags\"><span class=\"tag\">OCR</span><span class=\"tag\">AI</span><span class=\"tag\">Data</span></div><div class=\"footer\">COMING SOON</div></div>\r\n<div class=\"card coming\"><div class=\"number\">PROJECT 07</div><div class=\"icon\">◉</div><h3>AI Voice Agent Automation</h3><p>Explore automated voice interactions powered by AI and connected business workflows.</p><div class=\"tags\"><span class=\"tag\">Voice AI</span><span class=\"tag\">AI Agent</span><span class=\"tag\">Automation</span></div><div class=\"footer\">COMING SOON</div></div>\r\n<div class=\"card coming\"><div class=\"number\">PROJECT 08</div><div class=\"icon\">▥</div><h3>AI Reporting &amp; Business Intelligence Automation</h3><p>Collect business data automatically, analyze key insights, and generate reports.</p><div class=\"tags\"><span class=\"tag\">Data</span><span class=\"tag\">AI</span><span class=\"tag\">Reporting</span></div><div class=\"footer\">COMING SOON</div></div>\r\n<div class=\"card coming\"><div class=\"number\">PROJECT 09</div><div class=\"icon\">◎</div><h3>Social Media Automation</h3><p>Automate content workflows and publishing processes for social media operations.</p><div class=\"tags\"><span class=\"tag\">Content</span><span class=\"tag\">API</span><span class=\"tag\">n8n</span></div><div class=\"footer\">COMING SOON</div></div>\r\n<div class=\"card coming\"><div class=\"number\">PROJECT 10</div><div class=\"icon\">✓</div><h3>CV Screening Automation</h3><p>Automatically process CV submissions, analyze candidate information, and support initial screening workflows.</p><div class=\"tags\"><span class=\"tag\">AI</span><span class=\"tag\">HR</span><span class=\"tag\">n8n</span></div><div class=\"footer\">AVAILABLE IN PORTFOLIO</div></div>\r\n</div><div class=\"cta\"><div><h3>Want to see an automation running live?</h3><p>Live demonstrations can be arranged directly for selected projects.</p></div><a class=\"btn\" href=\"{{a:demo.projects.a2}}\">Request a Live Demo →</a></div></div></section></main>\r\n<footer><div class=\"wrap\">© 2026 Muhammad Aslambik. AI Automation Lab.</div></footer>",
  "rootAssets": false,
  "sections": [
   {
    "id": "header",
    "label": "Header & Navigasi"
   },
   {
    "id": "projects",
    "label": "projects"
   }
  ],
  "slots": {
   "demo.header.a1": {
    "section": "header",
    "kind": "a",
    "ord": 0,
    "en": "../",
    "id": null,
    "hint": "Tautan"
   },
   "demo.header.a2": {
    "section": "header",
    "kind": "a",
    "ord": 1,
    "en": "../",
    "id": null,
    "hint": "Tautan"
   },
   "demo.header.a3": {
    "section": "header",
    "kind": "a",
    "ord": 2,
    "en": "#projects",
    "id": null,
    "hint": "Tautan"
   },
   "demo.projects.a1": {
    "section": "projects",
    "kind": "a",
    "ord": 3,
    "en": "./ai-lead-qualification-crm-automation/",
    "id": null,
    "hint": "Tautan"
   },
   "demo.projects.a2": {
    "section": "projects",
    "kind": "a",
    "ord": 4,
    "en": "mailto:YOUR_EMAIL_HERE?subject=Request%20a%20Live%20Demo",
    "id": null,
    "hint": "Tautan"
   }
  },
  "menus": {}
 },
 "demo-crm": {
  "id": "demo-crm",
  "label": "Demo: CRM Lead Qualification",
  "out": "demo/ai-lead-qualification-crm-automation/index.html",
  "htmlAttrs": " lang=\"en\"",
  "bodyAttrs": "",
  "head": "\r\n<meta charset=\"UTF-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\r\n<title>AI Lead Qualification & CRM Automation — Muhammad Aslambik</title>\r\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\"><link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\r\n<link href=\"https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap\" rel=\"stylesheet\">\r\n<style>\r\n:root{--bg:#0b0d10;--s:#12151a;--s2:#181c22;--b:#242931;--t:#f0ede6;--m:#8b9198;--a:#ffb454;--teal:#5eead4;--red:#f0876b;--r:10px;--d:'Space Grotesk',sans-serif;--body:'Inter',sans-serif;--mono:'JetBrains Mono',monospace}*{box-sizing:border-box;margin:0;padding:0}html{scroll-behavior:smooth}body{background:var(--bg);color:var(--t);font-family:var(--body);line-height:1.6}body:before{content:\"\";position:fixed;inset:0;z-index:-1;opacity:.18;background-image:linear-gradient(var(--b) 1px,transparent 1px),linear-gradient(90deg,var(--b) 1px,transparent 1px);background-size:64px 64px}.wrap{width:min(1100px,calc(100% - 40px));margin:auto}a{text-decoration:none;color:inherit}header{position:sticky;top:0;z-index:9;background:#0b0d10dd;backdrop-filter:blur(14px);border-bottom:1px solid var(--b)}nav{min-height:72px;display:flex;align-items:center;justify-content:space-between;gap:15px}.brand{display:flex;gap:10px;align-items:center;font-family:var(--d);font-weight:700}.mark{width:34px;height:34px;display:grid;place-items:center;border:1px solid var(--a);border-radius:8px;color:var(--a);font:13px var(--mono)}.nav{display:flex;gap:8px}.nav a{color:var(--m);font-size:14px;padding:8px 10px}.nav a:hover{color:var(--t)}.hero{padding:76px 0 52px}.crumb,.label{font:11px var(--mono);letter-spacing:.08em;color:#5b6169}.crumb{margin-bottom:25px}.eyebrow{display:inline-flex;align-items:center;gap:8px;border:1px solid var(--b);border-radius:999px;padding:8px 13px;color:var(--teal);font:11px var(--mono)}.dot{width:7px;height:7px;background:var(--teal);border-radius:50%;box-shadow:0 0 14px var(--teal)}h1,h2,h3{font-family:var(--d);letter-spacing:-.04em}h1{font-size:clamp(42px,7vw,74px);line-height:.98;margin-top:20px}.accent{color:var(--a)}.hero p,.intro{color:var(--m);max-width:760px;margin-top:22px;font-size:16px}.actions{display:flex;gap:12px;flex-wrap:wrap;margin-top:28px}.btn{display:inline-flex;justify-content:center;align-items:center;padding:13px 18px;border-radius:8px;font-weight:700;font-size:14px;cursor:pointer;border:0}.primary{background:var(--a);color:#1b140b}.secondary{background:var(--s);border:1px solid var(--b);color:var(--t)}section{padding:44px 0}.label{color:var(--teal);margin-bottom:8px;text-transform:uppercase}h2{font-size:clamp(30px,4vw,46px);line-height:1.08}.grid2,.demo{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:24px}.card{padding:24px;border:1px solid var(--b);border-radius:var(--r);background:#12151aee}.card p{color:var(--m);font-size:14px;margin-top:9px}.problem h3{color:var(--red)}.solution h3{color:var(--teal)}.arch{margin-top:24px;padding:24px;border:1px solid var(--b);border-radius:var(--r);background:#12151aee}.flow{display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-top:20px}.flow div{padding:15px;min-height:120px;border:1px solid var(--b);border-radius:9px;background:var(--s2)}.flow b{display:block;margin-top:9px;font-family:var(--d);font-size:15px}.flow small{display:block;color:var(--m);font-size:11px;margin-top:6px}.flow em{font:10px var(--mono);color:var(--teal);font-style:normal}.tech{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-top:22px}.tech div{padding:17px;border:1px solid var(--b);border-radius:9px;background:#12151aee}.tech span{display:block;color:var(--m);font-size:11px;margin-top:4px}.info,.formbox{padding:26px;border:1px solid var(--b);border-radius:var(--r);background:#12151af2}.info p,.formbox>p{color:var(--m);font-size:14px;margin-top:8px}.steps{margin-top:20px;display:grid;gap:13px}.step{display:flex;gap:11px}.no{width:27px;height:27px;display:grid;place-items:center;flex:none;border:1px solid #5eead433;border-radius:7px;color:var(--teal);font:10px var(--mono)}.step p{font-size:12px;margin-top:2px}.formgrid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:22px}.field{display:grid;gap:7px}.full{grid-column:1/-1}label{font:10px var(--mono);color:var(--m)}input,select,textarea{width:100%;padding:12px 13px;background:#0d1014;border:1px solid var(--b);border-radius:8px;color:var(--t);font:14px var(--body)}textarea{min-height:120px;resize:vertical}.submit{width:100%;margin-top:18px}.status{display:none;margin-top:12px;padding:11px;border-radius:8px;font-size:12px}.status.error{display:block;color:var(--red);background:#f0876b12;border:1px solid #f0876b33}.status.success{display:block;color:var(--teal);background:#5eead412;border:1px solid #5eead433}.note{font:10px var(--mono);color:#5b6169;margin-top:10px}.result{margin-top:25px;padding:20px;border:1px solid var(--b);border-radius:var(--r);background:#12151aee}.resultgrid{display:grid;grid-template-columns:repeat(4,1fr);margin-top:15px}.resultgrid div{padding:12px;border-right:1px solid var(--b)}.resultgrid span{display:block;font:10px var(--mono);color:#5b6169}.resultgrid b{display:block;margin-top:6px}footer{border-top:1px solid var(--b);padding:30px 0;margin-top:35px;color:#5b6169;font-size:12px}.foot{display:flex;justify-content:space-between;gap:15px}@media(max-width:900px){.grid2,.demo{grid-template-columns:1fr}.flow{grid-template-columns:1fr}.tech{grid-template-columns:1fr 1fr}}@media(max-width:650px){.wrap{width:min(100% - 28px,1100px)}nav{min-height:64px}.nav a{font-size:12px}.formgrid,.tech,.resultgrid{grid-template-columns:1fr}.full{grid-column:auto}.foot{flex-direction:column}}\r\n</style>\r\n",
  "body": "\r\n<header><nav class=\"wrap\"><a class=\"brand\" href=\"{{a:demo-crm.header.a1}}\"><span class=\"mark\">MA</span><span>Muhammad Aslambik</span></a><div class=\"nav\"><a href=\"{{a:demo-crm.header.a2}}\">← Portfolio</a><a href=\"{{a:demo-crm.header.a3}}\">Demo Hub</a><a href=\"{{a:demo-crm.header.a4}}\">Live Demo</a></div></nav></header>\r\n<main>\r\n<section class=\"hero\"><div class=\"wrap\"><div class=\"crumb\">PORTFOLIO / DEMO / AI LEAD QUALIFICATION</div><div class=\"eyebrow\"><span class=\"dot\"></span> PROJECT 01 · AI AUTOMATION</div><h1>AI Lead Qualification<br><span class=\"accent\">& CRM Automation.</span></h1><p>An automation workflow that receives incoming leads, analyzes their potential with AI, organizes the data, and triggers business follow-up actions automatically.</p><div class=\"actions\"><a class=\"btn primary\" href=\"{{a:demo-crm.header.a5}}\">Try the Lead Form ↓</a><a class=\"btn secondary\" href=\"{{a:demo-crm.header.a6}}\">View Architecture</a></div></div></section>\r\n<section><div class=\"wrap\"><div class=\"label\">01 · Project Overview</div><h2>From an incoming lead to an <span class=\"accent\">automated business action.</span></h2><p class=\"intro\">This project demonstrates how AI automation can reduce manual lead screening and help businesses process incoming enquiries in a more structured and scalable way.</p><div class=\"grid2\"><div class=\"card problem\"><h3>The Problem</h3><p>Businesses can receive leads from multiple sources, and manually reading, evaluating, prioritizing, and recording every enquiry can take time and create inconsistent processes.</p></div><div class=\"card solution\"><h3>The Solution</h3><p>Incoming lead data is sent to an automation workflow where AI helps analyze the enquiry, classify relevant information, update the lead record, and support follow-up actions.</p></div></div></div></section>\r\n<section id=\"architecture\"><div class=\"wrap\"><div class=\"label\">02 · Workflow Architecture</div><h2>How the <span class=\"accent\">automation flows.</span></h2><p class=\"intro\">The demo starts from a website form and passes the submitted data through the automation workflow.</p><div class=\"arch\"><div class=\"flow\"><div><em>STEP 01</em><b>Lead Form</b><small>Visitor submits information and requirements.</small></div><div><em>STEP 02</em><b>n8n Webhook</b><small>Workflow receives data from the website.</small></div><div><em>STEP 03</em><b>AI Analysis</b><small>Lead enquiry is analyzed and structured.</small></div><div><em>STEP 04</em><b>CRM / Data</b><small>Processed lead can be stored automatically.</small></div><div><em>STEP 05</em><b>Gmail Action</b><small>Notification or follow-up can be triggered.</small></div></div></div></div></section>\r\n<section><div class=\"wrap\"><div class=\"label\">03 · Technology Stack</div><h2>Tools behind the <span class=\"accent\">workflow.</span></h2><div class=\"tech\"><div><b>n8n</b><span>Workflow orchestration</span></div><div><b>AI / LLM</b><span>Lead analysis and qualification</span></div><div><b>Gmail</b><span>Email notification and follow-up</span></div><div><b>Website Form</b><span>Lead data collection</span></div></div></div></section>\r\n<section id=\"live-demo\"><div class=\"wrap\"><div class=\"label\">04 · Live Lead Form</div><h2>Test the <span class=\"accent\">automation input.</span></h2><p class=\"intro\">Submit a sample lead below. After the n8n Production Webhook URL is connected, this form can send data directly into the workflow.</p><div class=\"demo\"><div class=\"info\"><h3>What happens after you submit?</h3><p>This form is designed as the real input point for testing the AI Lead Qualification workflow.</p><div class=\"steps\"><div class=\"step\"><div class=\"no\">01</div><div><b>Submit lead data</b><p>Your sample information is collected from this website form.</p></div></div><div class=\"step\"><div class=\"no\">02</div><div><b>Send to n8n</b><p>The browser sends the form data to the configured webhook.</p></div></div><div class=\"step\"><div class=\"no\">03</div><div><b>Process with AI</b><p>The workflow can analyze the lead and prepare structured results.</p></div></div><div class=\"step\"><div class=\"no\">04</div><div><b>Trigger automation</b><p>The workflow can update data and send Gmail notifications.</p></div></div></div></div>\r\n<div class=\"formbox\"><h3>Tell Us About Your Project</h3><p>Use sample data to test the lead qualification workflow.</p><form id=\"leadForm\"><div class=\"formgrid\"><div class=\"field\"><label>FULL NAME</label><input name=\"name\" placeholder=\"John Smith\" required></div><div class=\"field\"><label>EMAIL ADDRESS</label><input name=\"email\" type=\"email\" placeholder=\"john@company.com\" required></div><div class=\"field\"><label>COMPANY</label><input name=\"company\" placeholder=\"Company name\"></div><div class=\"field\"><label>ESTIMATED BUDGET</label><select name=\"budget\" required><option value=\"\">Select a budget</option><option>Under $1,000</option><option>$1,000 - $5,000</option><option>$5,000 - $10,000</option><option>$10,000+</option></select></div><div class=\"field full\"><label>WHAT DO YOU NEED?</label><textarea name=\"need\" placeholder=\"Describe the business problem or automation you need...\" required></textarea></div><div class=\"field full\"><label>PROJECT URGENCY</label><select name=\"urgency\" required><option value=\"\">Select urgency</option><option>Just exploring</option><option>Within 30 days</option><option>Within 2 weeks</option><option>Urgent / ASAP</option></select></div></div><button id=\"submitButton\" class=\"btn primary submit\" type=\"submit\">Submit Test Lead →</button><div id=\"formStatus\" class=\"status\"></div><p class=\"note\">WEBHOOK CONNECTION WILL BE ACTIVATED AFTER THE N8N PRODUCTION URL IS ADDED.</p></form></div></div>\r\n<div class=\"result\"><b>Expected Workflow Output</b><div class=\"resultgrid\"><div><span>LEAD DATA</span><b>Structured</b></div><div><span>AI ANALYSIS</span><b>Qualified</b></div><div><span>CRM ACTION</span><b>Updated</b></div><div><span>EMAIL ACTION</span><b>Triggered</b></div></div></div></div></section>\r\n</main><footer><div class=\"wrap foot\"><span>© 2026 Muhammad Aslambik · AI Automation Lab</span><span>PROJECT 01 · LEAD AUTOMATION</span></div></footer>\r\n<script>\r\nconst WEBHOOK_URL=\"\"; // Paste your n8n PRODUCTION webhook URL here later.\r\nconst form=document.getElementById('leadForm'), statusBox=document.getElementById('formStatus'), button=document.getElementById('submitButton');\r\nform.addEventListener('submit',async e=>{e.preventDefault();if(!WEBHOOK_URL){statusBox.className='status error';statusBox.textContent='Webhook URL has not been connected yet. The form design is ready; the next step is adding your n8n Production Webhook URL.';return}const data=Object.fromEntries(new FormData(form).entries());button.disabled=true;button.textContent='Sending Lead...';try{const r=await fetch(WEBHOOK_URL,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});if(!r.ok)throw Error('failed');statusBox.className='status success';statusBox.textContent='Test lead submitted successfully. Check your n8n workflow for the incoming execution.';form.reset()}catch(err){statusBox.className='status error';statusBox.textContent='The lead could not be sent. Check the n8n webhook URL, workflow status, and CORS configuration.'}finally{button.disabled=false;button.textContent='Submit Test Lead →'}});\r\n</script>",
  "rootAssets": false,
  "sections": [
   {
    "id": "header",
    "label": "Header & Navigasi"
   }
  ],
  "slots": {
   "demo-crm.header.a1": {
    "section": "header",
    "kind": "a",
    "ord": 0,
    "en": "../../",
    "id": null,
    "hint": "Tautan"
   },
   "demo-crm.header.a2": {
    "section": "header",
    "kind": "a",
    "ord": 1,
    "en": "../../",
    "id": null,
    "hint": "Tautan"
   },
   "demo-crm.header.a3": {
    "section": "header",
    "kind": "a",
    "ord": 2,
    "en": "../",
    "id": null,
    "hint": "Tautan"
   },
   "demo-crm.header.a4": {
    "section": "header",
    "kind": "a",
    "ord": 3,
    "en": "#live-demo",
    "id": null,
    "hint": "Tautan"
   },
   "demo-crm.header.a5": {
    "section": "header",
    "kind": "a",
    "ord": 4,
    "en": "#live-demo",
    "id": null,
    "hint": "Tautan"
   },
   "demo-crm.header.a6": {
    "section": "header",
    "kind": "a",
    "ord": 5,
    "en": "#architecture",
    "id": null,
    "hint": "Tautan"
   }
  },
  "menus": {}
 }
};
