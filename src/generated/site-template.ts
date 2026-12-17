// Dibuat otomatis oleh scripts/extract-content.mjs. Jangan diedit manual.
import type { PageTemplate } from "../lib/site-types";

export const pages: Record<string, PageTemplate> = {
 "index": {
  "id": "index",
  "label": "Beranda",
  "out": "index.html",
  "htmlAttrs": " lang=\"en\" data-lang=\"en\"",
  "bodyAttrs": "",
  "head": "\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n<link rel=\"preconnect\" href=\"https://fonts.googleapis.com\">\n<link rel=\"preconnect\" href=\"https://fonts.gstatic.com\" crossorigin>\n<link href=\"https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap\" rel=\"stylesheet\">\n<link rel=\"stylesheet\" href=\"css/site.css\">\n{{seo}}\n",
  "body": "\n<header>\n<div class=\"container bar\">\n<a href=\"{{a:index.header.a1}}\" class=\"brand\"><span class=\"logo\">MA</span><span class=\"brand-text\"><span class=\"brand-name\">Muhammad Aslambik</span><span class=\"brand-role\">{{t:index.header.t1}}</span></span></a>\n<div class=\"navlinks\">{{menu:header}}</div>\n<div class=\"bar-right\">\n<div class=\"lang-toggle\" role=\"group\" aria-label=\"Language\"><button type=\"button\" data-setlang=\"en\">EN</button><button type=\"button\" data-setlang=\"id\">ID</button></div>\n<a href=\"{{a:index.header.a2}}\" class=\"btn btn-cta\">{{t:index.header.t2}}</a>\n<button class=\"navmenu-toggle\" type=\"button\" aria-label=\"Menu\" aria-expanded=\"false\" aria-controls=\"mobile-menu\"><span></span><span></span><span></span></button>\n</div>\n</div>\n<div class=\"mobile-menu\" id=\"mobile-menu\">\n<div class=\"container\">\n<div class=\"navlinks-mobile\">\n<a href=\"{{a:index.header.a3}}\" data-navlink>{{t:index.header.t3}}</a>\n<a href=\"{{a:index.header.a4}}\" data-navlink>{{t:index.header.t4}}</a>\n<a href=\"{{a:index.header.a5}}\" data-navlink>{{t:index.header.t5}}</a>\n<a href=\"{{a:index.header.a6}}\" data-navlink>{{t:index.header.t6}}</a>\n<a href=\"{{a:index.header.a7}}\" data-navlink>{{t:index.header.t7}}</a>\n<a href=\"{{a:index.header.a8}}\" data-navlink>{{t:index.header.t8}}</a>\n</div>\n<a href=\"{{a:index.header.a9}}\" class=\"btn btn-cta btn-block\">{{t:index.header.t9}}</a>\n</div>\n</div>\n</header>\n<main>\n<section id=\"home\" class=\"hero\">\n<div class=\"hero-grid\"></div><div class=\"glow glow-a\"></div><div class=\"glow glow-b\"></div>\n<div class=\"container hero-inner\">\n<div class=\"hero-copy\">\n<div class=\"badge\"><span class=\"dot\"></span>{{t:index.home.t1}}</div>\n<h1 class=\"headline\">Muhammad<br><span class=\"text-gradient\">Aslambik</span></h1>\n<p class=\"role\">{{t:index.home.t2}}</p>\n<p class=\"lede\">{{t:index.home.t3}}</p>\n<div class=\"hero-cta\">\n<a href=\"{{a:index.home.a1}}\" class=\"btn btn-primary\">{{t:index.home.t4}}<svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/></svg></a>\n<a href=\"{{a:index.home.a2}}\" class=\"btn btn-ghost\">{{t:index.home.t5}}</a>\n</div>\n<div class=\"chips\"><span class=\"chip\">{{t:index.home.t6}}</span><span class=\"chip\">{{t:index.home.t7}}</span><span class=\"chip\">{{t:index.home.t8}}</span><span class=\"chip\">{{t:index.home.t9}}</span><span class=\"chip\">{{t:index.home.t10}}</span></div>\n<div class=\"stats\"><div class=\"stat\"><p class=\"stat-n\">{{t:index.home.t11}}</p><p class=\"stat-l\">{{t:index.home.t12}}</p></div><div class=\"stat\"><p class=\"stat-n\">{{t:index.home.t13}}</p><p class=\"stat-l\">{{t:index.home.t14}}</p></div><div class=\"stat\"><p class=\"stat-n\">{{t:index.home.t15}}</p><p class=\"stat-l\">{{t:index.home.t16}}</p></div></div>\n</div>\n<figure class=\"hero-photo\">\n<div class=\"photo-frame\"><img src=\"{{a:index.home.a3}}\" alt=\"Muhammad Aslambik\" width=\"800\" height=\"1011\"></div>\n<figcaption><span class=\"cap-name\">Muhammad Aslambik</span><span class=\"cap-role\">{{t:index.home.t17}}</span></figcaption>\n</figure>\n</div>\n</section>\n<section id=\"about\" class=\"sec\">\n<div class=\"container about-grid\">\n<div><h2 class=\"sec-title\">{{t:index.about.t1}}</h2><p class=\"about-lead\">{{t:index.about.t2}}</p></div>\n<div class=\"about-body\">\n<p>{{t:index.about.t3}}</p>\n<p>{{t:index.about.t4}}</p>\n<div class=\"mini-grid\"><div class=\"mini-card\"><svg class=\"c-amber\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"/></svg><p class=\"mini-t\">{{t:index.about.t5}}</p><p class=\"mini-d\">{{t:index.about.t6}}</p></div><div class=\"mini-card\"><svg class=\"c-sky\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z\"/></svg><p class=\"mini-t\">{{t:index.about.t7}}</p><p class=\"mini-d\">{{t:index.about.t8}}</p></div><div class=\"mini-card\"><svg class=\"c-violet\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z\"/></svg><p class=\"mini-t\">{{t:index.about.t9}}</p><p class=\"mini-d\">{{t:index.about.t10}}</p></div></div>\n</div>\n</div>\n</section>\n<section id=\"skill\" class=\"sec sec-alt\">\n<div class=\"container\">\n<div class=\"sec-head\"><div><h2 class=\"sec-title\">{{t:index.skill.t1}}</h2><p class=\"sec-sub\">{{t:index.skill.t2}}</p></div><span class=\"mono-note\">{{t:index.skill.t3}}</span></div>\n<div class=\"grid grid-3\"><article class=\"card skill-card\"><div class=\"skill-head\"><span class=\"icon-sq\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"16 18 22 12 16 6\"/><polyline points=\"8 6 2 12 8 18\"/></svg></span><h3>{{t:index.skill.t4}}</h3></div><div class=\"skill-list\"><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t5}}</span><span class=\"skill-pct\">90%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:90%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t6}}</span><span class=\"skill-pct\">88%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:88%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t7}}</span><span class=\"skill-pct\">78%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:78%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t8}}</span><span class=\"skill-pct\">92%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:92%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t9}}</span><span class=\"skill-pct\">87%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:87%\"></div></div></div></div></article><article class=\"card skill-card\"><div class=\"skill-head\"><span class=\"icon-sq\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z\"/><path d=\"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z\"/><path d=\"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0\"/><path d=\"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5\"/></svg></span><h3>{{t:index.skill.t10}}</h3></div><div class=\"skill-list\"><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t11}}</span><span class=\"skill-pct\">82%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:82%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t12}}</span><span class=\"skill-pct\">88%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:88%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t13}}</span><span class=\"skill-pct\">86%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:86%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t14}}</span><span class=\"skill-pct\">84%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:84%\"></div></div></div></div></article><article class=\"card skill-card\"><div class=\"skill-head\"><span class=\"icon-sq\"><svg width=\"22\" height=\"22\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3z\"/></svg></span><h3>{{t:index.skill.t15}}</h3></div><div class=\"skill-list\"><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t16}}</span><span class=\"skill-pct\">90%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:90%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t17}}</span><span class=\"skill-pct\">86%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:86%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t18}}</span><span class=\"skill-pct\">91%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:91%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t19}}</span><span class=\"skill-pct\">84%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:84%\"></div></div></div><div class=\"skill\"><div class=\"skill-top\"><span class=\"skill-name\">{{t:index.skill.t20}}</span><span class=\"skill-pct\">82%</span></div><div class=\"bar-track\"><div class=\"bar-fill\" style=\"width:82%\"></div></div></div></div></article></div>\n</div>\n</section>\n<section id=\"project\" class=\"sec\">\n<div class=\"container\">\n<div class=\"sec-head\"><div><h2 class=\"sec-title\">{{t:index.project.t1}}</h2><p class=\"sec-sub\">{{t:index.project.t2}}</p></div><span class=\"mono-note\">{{t:index.project.t3}}</span></div>\n<div class=\"filters\" id=\"project-filters\" role=\"group\" aria-label=\"Filter\"></div>\n<div class=\"grid grid-proj\" id=\"project-grid\"><article class=\"card proj-card\"><div class=\"proj-top\" style=\"background:linear-gradient(135deg,#7c5cff,#2563eb)\"><span class=\"proj-ini\">{{t:index.project.t4}}</span><span class=\"proj-cat\">{{t:index.project.t5}}</span></div><div class=\"proj-body\"><div class=\"proj-title\"><h3>{{t:index.project.t6}}</h3><a class=\"proj-go\" href=\"{{a:index.project.a1}}\" aria-label=\"Open project\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg></a></div><p class=\"proj-desc\">{{t:index.project.t7}}</p><p class=\"proj-dom\">{{t:index.project.t8}}</p><div class=\"tags\"><span class=\"tag\">{{t:index.project.t9}}</span><span class=\"tag\">{{t:index.project.t10}}</span><span class=\"tag\">{{t:index.project.t11}}</span></div></div></article><article class=\"card proj-card\"><div class=\"proj-top\" style=\"background:linear-gradient(135deg,#2563eb,#06b6d4)\"><span class=\"proj-ini\">{{t:index.project.t12}}</span><span class=\"proj-cat\">{{t:index.project.t13}}</span></div><div class=\"proj-body\"><div class=\"proj-title\"><h3>{{t:index.project.t14}}</h3><a class=\"proj-go\" href=\"{{a:index.project.a2}}\" aria-label=\"Open project\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg></a></div><p class=\"proj-desc\">{{t:index.project.t15}}</p><p class=\"proj-dom\">{{t:index.project.t16}}</p><div class=\"tags\"><span class=\"tag\">{{t:index.project.t17}}</span><span class=\"tag\">{{t:index.project.t18}}</span><span class=\"tag\">{{t:index.project.t19}}</span></div></div></article><article class=\"card proj-card\"><div class=\"proj-top\" style=\"background:linear-gradient(135deg,#a855f7,#ec4899)\"><span class=\"proj-ini\">{{t:index.project.t20}}</span><span class=\"proj-cat\">{{t:index.project.t21}}</span></div><div class=\"proj-body\"><div class=\"proj-title\"><h3>{{t:index.project.t22}}</h3><a class=\"proj-go\" href=\"{{a:index.project.a3}}\" aria-label=\"Open project\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg></a></div><p class=\"proj-desc\">{{t:index.project.t23}}</p><p class=\"proj-dom\">{{t:index.project.t24}}</p><div class=\"tags\"><span class=\"tag\">{{t:index.project.t25}}</span><span class=\"tag\">{{t:index.project.t26}}</span><span class=\"tag\">{{t:index.project.t27}}</span></div></div></article><article class=\"card proj-card\"><div class=\"proj-top\" style=\"background:linear-gradient(135deg,#f59e0b,#f43f5e)\"><span class=\"proj-ini\">{{t:index.project.t28}}</span><span class=\"proj-cat\">{{t:index.project.t29}}</span></div><div class=\"proj-body\"><div class=\"proj-title\"><h3>{{t:index.project.t30}}</h3><a class=\"proj-go\" href=\"{{a:index.project.a4}}\" aria-label=\"Open project\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg></a></div><p class=\"proj-desc\">{{t:index.project.t31}}</p><p class=\"proj-dom\">{{t:index.project.t32}}</p><div class=\"tags\"><span class=\"tag\">{{t:index.project.t33}}</span><span class=\"tag\">{{t:index.project.t34}}</span><span class=\"tag\">{{t:index.project.t35}}</span></div></div></article><article class=\"card proj-card\"><div class=\"proj-top\" style=\"background:linear-gradient(135deg,#16a34a,#0ea5e9)\"><span class=\"proj-ini\">{{t:index.project.t36}}</span><span class=\"proj-cat\">{{t:index.project.t37}}</span></div><div class=\"proj-body\"><div class=\"proj-title\"><h3>{{t:index.project.t38}}</h3><a class=\"proj-go\" href=\"{{a:index.project.a5}}\" aria-label=\"Open project\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg></a></div><p class=\"proj-desc\">{{t:index.project.t39}}</p><p class=\"proj-dom\">{{t:index.project.t40}}</p><div class=\"tags\"><span class=\"tag\">{{t:index.project.t41}}</span><span class=\"tag\">{{t:index.project.t42}}</span><span class=\"tag\">{{t:index.project.t43}}</span></div></div></article><article class=\"card proj-card\"><div class=\"proj-top\" style=\"background:linear-gradient(135deg,#6366f1,#38bdf8)\"><span class=\"proj-ini\">{{t:index.project.t44}}</span><span class=\"proj-cat\">{{t:index.project.t45}}</span></div><div class=\"proj-body\"><div class=\"proj-title\"><h3>{{t:index.project.t46}}</h3><a class=\"proj-go\" href=\"{{a:index.project.a6}}\" aria-label=\"Open project\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg></a></div><p class=\"proj-desc\">{{t:index.project.t47}}</p><p class=\"proj-dom\">{{t:index.project.t48}}</p><div class=\"tags\"><span class=\"tag\">{{t:index.project.t49}}</span><span class=\"tag\">{{t:index.project.t50}}</span><span class=\"tag\">{{t:index.project.t51}}</span></div></div></article><article class=\"card proj-card\"><div class=\"proj-top\" style=\"background:linear-gradient(135deg,#b45309,#f59e0b)\"><span class=\"proj-ini\">{{t:index.project.t52}}</span><span class=\"proj-cat\">{{t:index.project.t53}}</span></div><div class=\"proj-body\"><div class=\"proj-title\"><h3>{{t:index.project.t54}}</h3><a class=\"proj-go\" href=\"{{a:index.project.a7}}\" aria-label=\"Open project\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg></a></div><p class=\"proj-desc\">{{t:index.project.t55}}</p><p class=\"proj-dom\">{{t:index.project.t56}}</p><div class=\"tags\"><span class=\"tag\">{{t:index.project.t57}}</span><span class=\"tag\">{{t:index.project.t58}}</span><span class=\"tag\">{{t:index.project.t59}}</span></div></div></article><article class=\"card proj-card\"><div class=\"proj-top\" style=\"background:linear-gradient(135deg,#db2777,#7c5cff)\"><span class=\"proj-ini\">{{t:index.project.t60}}</span><span class=\"proj-cat\">{{t:index.project.t61}}</span></div><div class=\"proj-body\"><div class=\"proj-title\"><h3>{{t:index.project.t62}}</h3><a class=\"proj-go\" href=\"{{a:index.project.a8}}\" aria-label=\"Open project\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M7 7h10v10\"/><path d=\"M7 17 17 7\"/></svg></a></div><p class=\"proj-desc\">{{t:index.project.t63}}</p><p class=\"proj-dom\">{{t:index.project.t64}}</p><div class=\"tags\"><span class=\"tag\">{{t:index.project.t65}}</span><span class=\"tag\">{{t:index.project.t66}}</span><span class=\"tag\">{{t:index.project.t67}}</span></div></div></article></div>\n</div>\n</section>\n<section id=\"services\" class=\"sec sec-alt\">\n<div class=\"container\">\n<h2 class=\"sec-title\">{{t:index.services.t1}}</h2>\n<p class=\"sec-sub\">{{t:index.services.t2}}</p>\n<div class=\"grid grid-4\"><article class=\"card svc-card\"><div class=\"svc-top\"><span class=\"icon-sq icon-lg\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><polyline points=\"16 18 22 12 16 6\"/><polyline points=\"8 6 2 12 8 18\"/></svg></span><span class=\"mono-note\">01</span></div><h3>{{t:index.services.t3}}</h3><p class=\"svc-desc\">{{t:index.services.t4}}</p><ul><li><span class=\"bullet\"></span>{{t:index.services.t5}}</li><li><span class=\"bullet\"></span>{{t:index.services.t6}}</li><li><span class=\"bullet\"></span>{{t:index.services.t7}}</li></ul></article><article class=\"card svc-card\"><div class=\"svc-top\"><span class=\"icon-sq icon-lg\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M12 8V4H8\"/><rect width=\"16\" height=\"12\" x=\"4\" y=\"8\" rx=\"2\"/><path d=\"M2 14h2\"/><path d=\"M20 14h2\"/><path d=\"M15 13v2\"/><path d=\"M9 13v2\"/></svg></span><span class=\"mono-note\">02</span></div><h3>{{t:index.services.t8}}</h3><p class=\"svc-desc\">{{t:index.services.t9}}</p><ul><li><span class=\"bullet\"></span>{{t:index.services.t10}}</li><li><span class=\"bullet\"></span>{{t:index.services.t11}}</li><li><span class=\"bullet\"></span>{{t:index.services.t12}}</li></ul></article><article class=\"card svc-card\"><div class=\"svc-top\"><span class=\"icon-sq icon-lg\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"/><path d=\"M3 9h18\"/><path d=\"M9 21V9\"/></svg></span><span class=\"mono-note\">03</span></div><h3>{{t:index.services.t13}}</h3><p class=\"svc-desc\">{{t:index.services.t14}}</p><ul><li><span class=\"bullet\"></span>{{t:index.services.t15}}</li><li><span class=\"bullet\"></span>{{t:index.services.t16}}</li><li><span class=\"bullet\"></span>{{t:index.services.t17}}</li></ul></article><article class=\"card svc-card\"><div class=\"svc-top\"><span class=\"icon-sq icon-lg\"><svg width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"13.5\" cy=\"6.5\" r=\".5\"/><circle cx=\"17.5\" cy=\"10.5\" r=\".5\"/><circle cx=\"8.5\" cy=\"7.5\" r=\".5\"/><circle cx=\"6.5\" cy=\"12.5\" r=\".5\"/><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"/></svg></span><span class=\"mono-note\">04</span></div><h3>{{t:index.services.t18}}</h3><p class=\"svc-desc\">{{t:index.services.t19}}</p><ul><li><span class=\"bullet\"></span>{{t:index.services.t20}}</li><li><span class=\"bullet\"></span>{{t:index.services.t21}}</li><li><span class=\"bullet\"></span>{{t:index.services.t22}}</li></ul></article></div>\n</div>\n</section>\n<!--no-apps-->\n<section id=\"contact\" class=\"sec contact\">\n<div class=\"glow glow-c\"></div>\n<div class=\"container contact-grid\">\n<div>\n<h2 class=\"sec-title\">{{t:index.contact.t1}}</h2>\n<p class=\"contact-lead\">{{t:index.contact.t2}}</p>\n<div class=\"channels\">\n<button type=\"button\" class=\"channel ch-wa\" data-channel=\"whatsapp\" data-msg-en=\"Hi Muhammad, I would like to discuss a project via WhatsApp.\" data-msg-id=\"Halo Muhammad, saya ingin berdiskusi tentang proyek via WhatsApp.\"><span class=\"ch-l\"><span class=\"ch-ic\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m22 2-7 20-4-9-9-4z\"/><path d=\"M22 2 11 13\"/></svg></span><span><span class=\"ch-t\">WhatsApp</span><span class=\"ch-s\">{{t:index.contact.t3}}</span></span></span><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/></svg></button>\n<button type=\"button\" class=\"channel ch-mail\" data-channel=\"email\" data-msg-en=\"Hi Muhammad, I would like to discuss a project via email.\" data-msg-id=\"Halo Muhammad, saya ingin berdiskusi tentang proyek via email.\"><span class=\"ch-l\"><span class=\"ch-ic\"><svg width=\"19\" height=\"19\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"/><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"/></svg></span><span><span class=\"ch-t\">Email</span><span class=\"ch-s\">{{t:index.contact.t4}}</span></span></span><svg width=\"18\" height=\"18\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M5 12h14\"/><path d=\"m12 5 7 7-7 7\"/></svg></button>\n</div>\n<div class=\"chips chips-c\"><span class=\"chip\">{{t:index.contact.t5}}</span><span class=\"chip\">{{t:index.contact.t6}}</span><span class=\"chip\">{{t:index.contact.t7}}</span></div>\n<div class=\"socials\"><a class=\"soc soc-github\" href=\"{{a:index.contact.a1}}\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"GitHub\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4\"/><path d=\"M9 18c-4.51 2-5-2-7-2\"/></svg></a><a class=\"soc soc-linkedin\" href=\"{{a:index.contact.a2}}\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"LinkedIn\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z\"/><rect width=\"4\" height=\"12\" x=\"2\" y=\"9\"/><circle cx=\"4\" cy=\"4\" r=\"2\"/></svg></a><a class=\"soc soc-instagram\" href=\"{{a:index.contact.a3}}\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect width=\"20\" height=\"20\" x=\"2\" y=\"2\" rx=\"5\" ry=\"5\"/><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\"/><line x1=\"17.5\" x2=\"17.51\" y1=\"6.5\" y2=\"6.5\"/></svg></a></div>\n</div>\n<form id=\"contact-form\" class=\"card form-card\" action=\"https://api.staticforms.dev/submit\" method=\"POST\">\n<input type=\"hidden\" name=\"apiKey\" value=\"sf_6b4ccbd6e3f0d3b43ee471de\">\n<input type=\"text\" name=\"honeypot\" tabindex=\"-1\" autocomplete=\"off\" style=\"display:none\">\n<input type=\"hidden\" name=\"subject\" value=\"New message from muhammadaslambik.github.io\">\n<input type=\"hidden\" name=\"from_name\" value=\"Muhammad Aslambik Portfolio\">\n<input type=\"checkbox\" name=\"botcheck\" style=\"display:none\">\n<div class=\"form-row\">\n<label class=\"field\"><span class=\"lbl\">{{t:index.contact.t8}}</span><input id=\"contact-name\" name=\"name\" type=\"text\" autocomplete=\"name\" required placeholder=\"Your full name\" data-placeholder-en=\"Your full name\" data-placeholder-id=\"Nama lengkap Anda\"></label>\n<label class=\"field\"><span class=\"lbl\">Email</span><input id=\"contact-email\" name=\"email\" type=\"email\" autocomplete=\"email\" required placeholder=\"name@email.com\" data-placeholder-en=\"name@email.com\" data-placeholder-id=\"nama@email.com\"></label>\n</div>\n<label class=\"field\"><span class=\"lbl\">{{t:index.contact.t9}}</span><textarea id=\"contact-message\" name=\"message\" rows=\"6\" required placeholder=\"Tell me about your project, main features, and target timeline…\" data-placeholder-en=\"Tell me about your project, main features, and target timeline…\" data-placeholder-id=\"Ceritakan proyek, fitur utama, dan target waktu Anda…\"></textarea></label>\n<p id=\"contact-status\" role=\"status\" aria-live=\"polite\" class=\"form-status\"></p>\n<button type=\"submit\" class=\"btn btn-primary btn-block\" id=\"contact-submit\">{{t:index.contact.t10}}<svg width=\"17\" height=\"17\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"m22 2-7 20-4-9-9-4z\"/><path d=\"M22 2 11 13\"/></svg></button>\n<p class=\"form-note\">{{t:index.contact.t11}}</p>\n</form>\n</div>\n</section>\n</main>\n<footer>\n<div class=\"container foot\">\n<div><div class=\"foot-brand\"><span class=\"logo logo-sm\">MA</span><span class=\"brand-name\">Muhammad Aslambik</span></div><p class=\"foot-role\">{{t:index.footer.t1}}</p></div>\n<nav class=\"foot-nav\" aria-label=\"Footer\">\n<a href=\"{{a:index.footer.a1}}\" data-navlink>{{t:index.footer.t2}}</a>\n<a href=\"{{a:index.footer.a2}}\" data-navlink>{{t:index.footer.t3}}</a>\n<a href=\"{{a:index.footer.a3}}\" data-navlink>{{t:index.footer.t4}}</a>\n<a href=\"{{a:index.footer.a4}}\" data-navlink>{{t:index.footer.t5}}</a>\n<a href=\"{{a:index.footer.a5}}\" data-navlink>{{t:index.footer.t6}}</a>\n<a href=\"{{a:index.footer.a6}}\" data-navlink>{{t:index.footer.t7}}</a>\n</nav>\n<p class=\"foot-copy\">Muhammad Aslambik © 2026</p>\n</div>\n</footer>\n<script src=\"js/site.js\"></script>\n",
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
    "id": "about",
    "label": "Tentang"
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
    "id": "services",
    "label": "Layanan"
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
    "ord": 1,
    "en": "Junior Full Stack Website/Software Developer<br>AI Automation Engineer",
    "id": "Junior Full Stack Website/Software Developer<br>AI Automation Engineer",
    "hint": ""
   },
   "index.header.t2": {
    "section": "header",
    "kind": "t",
    "ord": 3,
    "en": "Start Project",
    "id": "Mulai Proyek",
    "hint": ""
   },
   "index.header.t3": {
    "section": "header",
    "kind": "t",
    "ord": 5,
    "en": "Home",
    "id": "Beranda",
    "hint": ""
   },
   "index.header.t4": {
    "section": "header",
    "kind": "t",
    "ord": 7,
    "en": "About",
    "id": "Tentang",
    "hint": ""
   },
   "index.header.t5": {
    "section": "header",
    "kind": "t",
    "ord": 9,
    "en": "Skills",
    "id": "Keahlian",
    "hint": ""
   },
   "index.header.t6": {
    "section": "header",
    "kind": "t",
    "ord": 11,
    "en": "Projects",
    "id": "Proyek",
    "hint": ""
   },
   "index.header.t7": {
    "section": "header",
    "kind": "t",
    "ord": 13,
    "en": "Services",
    "id": "Layanan",
    "hint": ""
   },
   "index.header.t8": {
    "section": "header",
    "kind": "t",
    "ord": 15,
    "en": "Contact",
    "id": "Kontak",
    "hint": ""
   },
   "index.header.t9": {
    "section": "header",
    "kind": "t",
    "ord": 17,
    "en": "Start Project",
    "id": "Mulai Proyek",
    "hint": ""
   },
   "index.home.t1": {
    "section": "home",
    "kind": "t",
    "ord": 18,
    "en": "Available for web &amp; automation projects",
    "id": "Siap untuk proyek web &amp; otomasi",
    "hint": ""
   },
   "index.home.t2": {
    "section": "home",
    "kind": "t",
    "ord": 19,
    "en": "Junior Full Stack Website/Software Developer &amp; AI Automation Engineer",
    "id": "Junior Full Stack Website/Software Developer &amp; AI Automation Engineer",
    "hint": ""
   },
   "index.home.t3": {
    "section": "home",
    "kind": "t",
    "ord": 20,
    "en": "Building fast, clean, AI-automated web applications — from idea, interface, to a product ready to use.",
    "id": "Membangun aplikasi web yang cepat, rapi, dan terotomasi dengan AI — dari ide, antarmuka, sampai produk yang bisa langsung dipakai.",
    "hint": ""
   },
   "index.home.t4": {
    "section": "home",
    "kind": "t",
    "ord": 22,
    "en": "View Projects",
    "id": "Lihat Proyek",
    "hint": ""
   },
   "index.home.t5": {
    "section": "home",
    "kind": "t",
    "ord": 24,
    "en": "Contact Me",
    "id": "Hubungi Saya",
    "hint": ""
   },
   "index.home.t6": {
    "section": "home",
    "kind": "t",
    "ord": 25,
    "en": "React",
    "id": "React",
    "hint": ""
   },
   "index.home.t7": {
    "section": "home",
    "kind": "t",
    "ord": 26,
    "en": "TypeScript",
    "id": "TypeScript",
    "hint": ""
   },
   "index.home.t8": {
    "section": "home",
    "kind": "t",
    "ord": 27,
    "en": "Cloudflare Pages",
    "id": "Cloudflare Pages",
    "hint": ""
   },
   "index.home.t9": {
    "section": "home",
    "kind": "t",
    "ord": 28,
    "en": "AI Workflow",
    "id": "AI Workflow",
    "hint": ""
   },
   "index.home.t10": {
    "section": "home",
    "kind": "t",
    "ord": 29,
    "en": "n8n-style automation",
    "id": "n8n-style automation",
    "hint": ""
   },
   "index.home.t11": {
    "section": "home",
    "kind": "t",
    "ord": 30,
    "en": "8",
    "id": "8",
    "hint": ""
   },
   "index.home.t12": {
    "section": "home",
    "kind": "t",
    "ord": 31,
    "en": "Featured Projects",
    "id": "Proyek pilihan",
    "hint": ""
   },
   "index.home.t13": {
    "section": "home",
    "kind": "t",
    "ord": 32,
    "en": "4",
    "id": "4",
    "hint": ""
   },
   "index.home.t14": {
    "section": "home",
    "kind": "t",
    "ord": 33,
    "en": "Services",
    "id": "Layanan",
    "hint": ""
   },
   "index.home.t15": {
    "section": "home",
    "kind": "t",
    "ord": 34,
    "en": "3",
    "id": "3",
    "hint": ""
   },
   "index.home.t16": {
    "section": "home",
    "kind": "t",
    "ord": 35,
    "en": "Skill Areas",
    "id": "Bidang keahlian",
    "hint": ""
   },
   "index.home.t17": {
    "section": "home",
    "kind": "t",
    "ord": 37,
    "en": "Junior Full Stack Website/Software Developer &amp; AI Automation Engineer",
    "id": "Junior Full Stack Website/Software Developer &amp; AI Automation Engineer",
    "hint": ""
   },
   "index.about.t1": {
    "section": "about",
    "kind": "t",
    "ord": 38,
    "en": "About",
    "id": "Tentang",
    "hint": ""
   },
   "index.about.t2": {
    "section": "about",
    "kind": "t",
    "ord": 39,
    "en": "I build web products that are easy to use and easy to grow — without sacrificing speed and visual quality.",
    "id": "Saya membangun produk web yang mudah dipakai dan mudah dikembangkan — tanpa mengorbankan kecepatan dan kualitas visual.",
    "hint": ""
   },
   "index.about.t3": {
    "section": "about",
    "kind": "t",
    "ord": 40,
    "en": "I am a Junior Full Stack Website/Software Developer &amp; AI Automation Engineer. I work with React/Vite to build clean, responsive, and consistent interfaces, then ship them through Cloudflare Pages so products can be released quickly and stably.",
    "id": "Saya adalah Junior Full Stack Website/Software Developer &amp; AI Automation Engineer. Saya bekerja dengan React/Vite untuk membangun antarmuka yang bersih, responsif, dan konsisten, lalu menerapkannya lewat Cloudflare Pages agar produk bisa dirilis cepat dan stabil.",
    "hint": ""
   },
   "index.about.t4": {
    "section": "about",
    "kind": "t",
    "ord": 41,
    "en": "On the automation side, I design AI workflows that help work run more efficiently — from AI-based content, music, and visual processing to repetitive processes that can run automatically with an n8n-style automation approach.",
    "id": "Di sisi otomasi, saya merancang AI workflow yang membantu pekerjaan berjalan lebih efisien — mulai dari pengolahan konten, musik, dan visual berbasis AI, hingga proses berulang yang bisa berjalan otomatis dengan pendekatan n8n-style automation.",
    "hint": ""
   },
   "index.about.t5": {
    "section": "about",
    "kind": "t",
    "ord": 42,
    "en": "Fast",
    "id": "Cepat",
    "hint": ""
   },
   "index.about.t6": {
    "section": "about",
    "kind": "t",
    "ord": 43,
    "en": "Lightweight, responsive, and ready to ship.",
    "id": "Ringan, responsif, dan siap rilis.",
    "hint": ""
   },
   "index.about.t7": {
    "section": "about",
    "kind": "t",
    "ord": 44,
    "en": "Clean",
    "id": "Rapi",
    "hint": ""
   },
   "index.about.t8": {
    "section": "about",
    "kind": "t",
    "ord": 45,
    "en": "Clear structure and easy to maintain.",
    "id": "Struktur jelas dan mudah dirawat.",
    "hint": ""
   },
   "index.about.t9": {
    "section": "about",
    "kind": "t",
    "ord": 46,
    "en": "Automated",
    "id": "Terotomasi",
    "hint": ""
   },
   "index.about.t10": {
    "section": "about",
    "kind": "t",
    "ord": 47,
    "en": "AI helps the workflow.",
    "id": "AI membantu proses kerja.",
    "hint": ""
   },
   "index.skill.t1": {
    "section": "skill",
    "kind": "t",
    "ord": 48,
    "en": "Skills",
    "id": "Keahlian",
    "hint": ""
   },
   "index.skill.t2": {
    "section": "skill",
    "kind": "t",
    "ord": 49,
    "en": "Three foundations I use to turn needs into working products.",
    "id": "Tiga fondasi yang saya pakai untuk mengubah kebutuhan menjadi produk yang berfungsi.",
    "hint": ""
   },
   "index.skill.t3": {
    "section": "skill",
    "kind": "t",
    "ord": 50,
    "en": "MAIN STACK // 2026",
    "id": "STACK UTAMA // 2026",
    "hint": ""
   },
   "index.skill.t4": {
    "section": "skill",
    "kind": "t",
    "ord": 51,
    "en": "Frontend",
    "id": "Frontend",
    "hint": ""
   },
   "index.skill.t5": {
    "section": "skill",
    "kind": "t",
    "ord": 52,
    "en": "React",
    "id": "React",
    "hint": ""
   },
   "index.skill.t6": {
    "section": "skill",
    "kind": "t",
    "ord": 53,
    "en": "Vite",
    "id": "Vite",
    "hint": ""
   },
   "index.skill.t7": {
    "section": "skill",
    "kind": "t",
    "ord": 54,
    "en": "Astro",
    "id": "Astro",
    "hint": ""
   },
   "index.skill.t8": {
    "section": "skill",
    "kind": "t",
    "ord": 55,
    "en": "Tailwind CSS",
    "id": "Tailwind CSS",
    "hint": ""
   },
   "index.skill.t9": {
    "section": "skill",
    "kind": "t",
    "ord": 56,
    "en": "JavaScript / TypeScript",
    "id": "JavaScript / TypeScript",
    "hint": ""
   },
   "index.skill.t10": {
    "section": "skill",
    "kind": "t",
    "ord": 57,
    "en": "Backend &amp; Tools",
    "id": "Backend &amp; Tools",
    "hint": ""
   },
   "index.skill.t11": {
    "section": "skill",
    "kind": "t",
    "ord": 58,
    "en": "Node.js",
    "id": "Node.js",
    "hint": ""
   },
   "index.skill.t12": {
    "section": "skill",
    "kind": "t",
    "ord": 59,
    "en": "Cloudflare Pages",
    "id": "Cloudflare Pages",
    "hint": ""
   },
   "index.skill.t13": {
    "section": "skill",
    "kind": "t",
    "ord": 60,
    "en": "Git",
    "id": "Git",
    "hint": ""
   },
   "index.skill.t14": {
    "section": "skill",
    "kind": "t",
    "ord": 61,
    "en": "REST API",
    "id": "REST API",
    "hint": ""
   },
   "index.skill.t15": {
    "section": "skill",
    "kind": "t",
    "ord": 62,
    "en": "AI &amp; Automation",
    "id": "AI &amp; Automation",
    "hint": ""
   },
   "index.skill.t16": {
    "section": "skill",
    "kind": "t",
    "ord": 63,
    "en": "AI Workflow",
    "id": "AI Workflow",
    "hint": ""
   },
   "index.skill.t17": {
    "section": "skill",
    "kind": "t",
    "ord": 64,
    "en": "Suno / AI Music",
    "id": "Suno / AI Music",
    "hint": ""
   },
   "index.skill.t18": {
    "section": "skill",
    "kind": "t",
    "ord": 65,
    "en": "Prompt Engineering",
    "id": "Prompt Engineering",
    "hint": ""
   },
   "index.skill.t19": {
    "section": "skill",
    "kind": "t",
    "ord": 66,
    "en": "AI Image Generation",
    "id": "AI Image Generation",
    "hint": ""
   },
   "index.skill.t20": {
    "section": "skill",
    "kind": "t",
    "ord": 67,
    "en": "n8n-style automation",
    "id": "n8n-style automation",
    "hint": ""
   },
   "index.project.t1": {
    "section": "project",
    "kind": "t",
    "ord": 68,
    "en": "Featured Projects",
    "id": "Proyek Pilihan",
    "hint": ""
   },
   "index.project.t2": {
    "section": "project",
    "kind": "t",
    "ord": 69,
    "en": "Work that shows how I build web, AI, game, and company profile products.",
    "id": "Karya yang menunjukkan cara saya membangun produk web, AI, game, dan company profile.",
    "hint": ""
   },
   "index.project.t3": {
    "section": "project",
    "kind": "t",
    "ord": 70,
    "en": "08 PROJECTS",
    "id": "08 PROYEK",
    "hint": ""
   },
   "index.project.t4": {
    "section": "project",
    "kind": "t",
    "ord": 71,
    "en": "MP",
    "id": "MP",
    "hint": ""
   },
   "index.project.t5": {
    "section": "project",
    "kind": "t",
    "ord": 72,
    "en": "Web App",
    "id": "Web App",
    "hint": ""
   },
   "index.project.t6": {
    "section": "project",
    "kind": "t",
    "ord": 73,
    "en": "MAB-Player",
    "id": "MAB-Player",
    "hint": ""
   },
   "index.project.t7": {
    "section": "project",
    "kind": "t",
    "ord": 75,
    "en": "A video player with a modern UI and a responsive visualizer for a more lively watching experience.",
    "id": "Video player dengan UI modern dan visualizer yang responsif untuk pengalaman menonton yang lebih hidup.",
    "hint": ""
   },
   "index.project.t8": {
    "section": "project",
    "kind": "t",
    "ord": 76,
    "en": "mab-player",
    "id": "mab-player",
    "hint": ""
   },
   "index.project.t9": {
    "section": "project",
    "kind": "t",
    "ord": 77,
    "en": "React",
    "id": "React",
    "hint": ""
   },
   "index.project.t10": {
    "section": "project",
    "kind": "t",
    "ord": 78,
    "en": "Vite",
    "id": "Vite",
    "hint": ""
   },
   "index.project.t11": {
    "section": "project",
    "kind": "t",
    "ord": 79,
    "en": "Audio Visualizer",
    "id": "Audio Visualizer",
    "hint": ""
   },
   "index.project.t12": {
    "section": "project",
    "kind": "t",
    "ord": 80,
    "en": "PDF",
    "id": "PDF",
    "hint": ""
   },
   "index.project.t13": {
    "section": "project",
    "kind": "t",
    "ord": 81,
    "en": "Web App",
    "id": "Web App",
    "hint": ""
   },
   "index.project.t14": {
    "section": "project",
    "kind": "t",
    "ord": 82,
    "en": "MAB-PDF",
    "id": "MAB-PDF",
    "hint": ""
   },
   "index.project.t15": {
    "section": "project",
    "kind": "t",
    "ord": 84,
    "en": "A Vite/React-based web PDF tool running fast on Cloudflare Pages for everyday document needs.",
    "id": "PDF tool web berbasis Vite/React yang berjalan cepat di Cloudflare Pages untuk kebutuhan dokumen harian.",
    "hint": ""
   },
   "index.project.t16": {
    "section": "project",
    "kind": "t",
    "ord": 85,
    "en": "mab-app.eu.org/mab-pdf",
    "id": "mab-app.eu.org/mab-pdf",
    "hint": ""
   },
   "index.project.t17": {
    "section": "project",
    "kind": "t",
    "ord": 86,
    "en": "Vite",
    "id": "Vite",
    "hint": ""
   },
   "index.project.t18": {
    "section": "project",
    "kind": "t",
    "ord": 87,
    "en": "React",
    "id": "React",
    "hint": ""
   },
   "index.project.t19": {
    "section": "project",
    "kind": "t",
    "ord": 88,
    "en": "Cloudflare Pages",
    "id": "Cloudflare Pages",
    "hint": ""
   },
   "index.project.t20": {
    "section": "project",
    "kind": "t",
    "ord": 89,
    "en": "MF",
    "id": "MF",
    "hint": ""
   },
   "index.project.t21": {
    "section": "project",
    "kind": "t",
    "ord": 90,
    "en": "Web App",
    "id": "Web App",
    "hint": ""
   },
   "index.project.t22": {
    "section": "project",
    "kind": "t",
    "ord": 91,
    "en": "MAB-File",
    "id": "MAB-File",
    "hint": ""
   },
   "index.project.t23": {
    "section": "project",
    "kind": "t",
    "ord": 93,
    "en": "A web file manager with clear navigation, tidy file handling, and a lightweight interface.",
    "id": "File manager web dengan navigasi yang jelas, pengelolaan berkas yang rapi, dan antarmuka yang ringan.",
    "hint": ""
   },
   "index.project.t24": {
    "section": "project",
    "kind": "t",
    "ord": 94,
    "en": "mab-file",
    "id": "mab-file",
    "hint": ""
   },
   "index.project.t25": {
    "section": "project",
    "kind": "t",
    "ord": 95,
    "en": "React",
    "id": "React",
    "hint": ""
   },
   "index.project.t26": {
    "section": "project",
    "kind": "t",
    "ord": 96,
    "en": "TypeScript",
    "id": "TypeScript",
    "hint": ""
   },
   "index.project.t27": {
    "section": "project",
    "kind": "t",
    "ord": 97,
    "en": "Tailwind",
    "id": "Tailwind",
    "hint": ""
   },
   "index.project.t28": {
    "section": "project",
    "kind": "t",
    "ord": 98,
    "en": "MM",
    "id": "MM",
    "hint": ""
   },
   "index.project.t29": {
    "section": "project",
    "kind": "t",
    "ord": 99,
    "en": "AI",
    "id": "AI",
    "hint": ""
   },
   "index.project.t30": {
    "section": "project",
    "kind": "t",
    "ord": 100,
    "en": "MAB-Music",
    "id": "MAB-Music",
    "hint": ""
   },
   "index.project.t31": {
    "section": "project",
    "kind": "t",
    "ord": 102,
    "en": "An AI music app powered by ACE-Step 1.5 for exploring and creating music with artificial intelligence.",
    "id": "Aplikasi musik AI yang memanfaatkan ACE-Step 1.5 untuk eksplorasi dan pembuatan musik berbasis kecerdasan buatan.",
    "hint": ""
   },
   "index.project.t32": {
    "section": "project",
    "kind": "t",
    "ord": 103,
    "en": "mab-app.eu.org/mab-music",
    "id": "mab-app.eu.org/mab-music",
    "hint": ""
   },
   "index.project.t33": {
    "section": "project",
    "kind": "t",
    "ord": 104,
    "en": "AI Music",
    "id": "AI Music",
    "hint": ""
   },
   "index.project.t34": {
    "section": "project",
    "kind": "t",
    "ord": 105,
    "en": "ACE-Step 1.5",
    "id": "ACE-Step 1.5",
    "hint": ""
   },
   "index.project.t35": {
    "section": "project",
    "kind": "t",
    "ord": 106,
    "en": "Web Audio",
    "id": "Web Audio",
    "hint": ""
   },
   "index.project.t36": {
    "section": "project",
    "kind": "t",
    "ord": 107,
    "en": "FB",
    "id": "FB",
    "hint": ""
   },
   "index.project.t37": {
    "section": "project",
    "kind": "t",
    "ord": 108,
    "en": "Game",
    "id": "Game",
    "hint": ""
   },
   "index.project.t38": {
    "section": "project",
    "kind": "t",
    "ord": 109,
    "en": "MAB-Football",
    "id": "MAB-Football",
    "hint": ""
   },
   "index.project.t39": {
    "section": "project",
    "kind": "t",
    "ord": 111,
    "en": "A grassroots football game with a PES concept, featuring anthems and cover music for match atmosphere.",
    "id": "Game sepak bola tarkam dengan konsep PES, dilengkapi anthem dan cover music untuk atmosfer pertandingan.",
    "hint": ""
   },
   "index.project.t40": {
    "section": "project",
    "kind": "t",
    "ord": 112,
    "en": "mab-football",
    "id": "mab-football",
    "hint": ""
   },
   "index.project.t41": {
    "section": "project",
    "kind": "t",
    "ord": 113,
    "en": "Game Design",
    "id": "Game Design",
    "hint": ""
   },
   "index.project.t42": {
    "section": "project",
    "kind": "t",
    "ord": 114,
    "en": "AI Music",
    "id": "AI Music",
    "hint": ""
   },
   "index.project.t43": {
    "section": "project",
    "kind": "t",
    "ord": 115,
    "en": "Web Game",
    "id": "Web Game",
    "hint": ""
   },
   "index.project.t44": {
    "section": "project",
    "kind": "t",
    "ord": 116,
    "en": "MA",
    "id": "MA",
    "hint": ""
   },
   "index.project.t45": {
    "section": "project",
    "kind": "t",
    "ord": 117,
    "en": "Platform",
    "id": "Platform",
    "hint": ""
   },
   "index.project.t46": {
    "section": "project",
    "kind": "t",
    "ord": 118,
    "en": "mab-app.eu.org",
    "id": "mab-app.eu.org",
    "hint": ""
   },
   "index.project.t47": {
    "section": "project",
    "kind": "t",
    "ord": 120,
    "en": "A desktop &amp; mobile app container repository bringing apps, games, business, and education together in one place.",
    "id": "Container repository aplikasi desktop &amp; mobile yang menghimpun aplikasi, game, bisnis, dan edukasi dalam satu tempat.",
    "hint": ""
   },
   "index.project.t48": {
    "section": "project",
    "kind": "t",
    "ord": 121,
    "en": "mab-app.eu.org",
    "id": "mab-app.eu.org",
    "hint": ""
   },
   "index.project.t49": {
    "section": "project",
    "kind": "t",
    "ord": 122,
    "en": "Repository",
    "id": "Repository",
    "hint": ""
   },
   "index.project.t50": {
    "section": "project",
    "kind": "t",
    "ord": 123,
    "en": "Web Platform",
    "id": "Web Platform",
    "hint": ""
   },
   "index.project.t51": {
    "section": "project",
    "kind": "t",
    "ord": 124,
    "en": "App Catalog",
    "id": "App Catalog",
    "hint": ""
   },
   "index.project.t52": {
    "section": "project",
    "kind": "t",
    "ord": 125,
    "en": "PM",
    "id": "PM",
    "hint": ""
   },
   "index.project.t53": {
    "section": "project",
    "kind": "t",
    "ord": 126,
    "en": "Company Profile",
    "id": "Company Profile",
    "hint": ""
   },
   "index.project.t54": {
    "section": "project",
    "kind": "t",
    "ord": 127,
    "en": "Pandawa Mebel",
    "id": "Pandawa Mebel",
    "hint": ""
   },
   "index.project.t55": {
    "section": "project",
    "kind": "t",
    "ord": 129,
    "en": "An HPL &amp; aluminium furniture website: kitchen sets, wardrobes, and partitions with a clean, convincing product presentation.",
    "id": "Website furniture HPL &amp; aluminium: kitchen set, lemari, dan partisi dengan presentasi produk yang bersih dan meyakinkan.",
    "hint": ""
   },
   "index.project.t56": {
    "section": "project",
    "kind": "t",
    "ord": 130,
    "en": "pandawamebel.pages.dev",
    "id": "pandawamebel.pages.dev",
    "hint": ""
   },
   "index.project.t57": {
    "section": "project",
    "kind": "t",
    "ord": 131,
    "en": "Company Profile",
    "id": "Company Profile",
    "hint": ""
   },
   "index.project.t58": {
    "section": "project",
    "kind": "t",
    "ord": 132,
    "en": "Product Catalog",
    "id": "Product Catalog",
    "hint": ""
   },
   "index.project.t59": {
    "section": "project",
    "kind": "t",
    "ord": 133,
    "en": "Basic SEO",
    "id": "Basic SEO",
    "hint": ""
   },
   "index.project.t60": {
    "section": "project",
    "kind": "t",
    "ord": 134,
    "en": "AW",
    "id": "AW",
    "hint": ""
   },
   "index.project.t61": {
    "section": "project",
    "kind": "t",
    "ord": 135,
    "en": "Company Profile",
    "id": "Company Profile",
    "hint": ""
   },
   "index.project.t62": {
    "section": "project",
    "kind": "t",
    "ord": 136,
    "en": "Afina &amp; Wisnu Digital Invitation",
    "id": "Afina &amp; Wisnu Digital Invitation",
    "hint": ""
   },
   "index.project.t63": {
    "section": "project",
    "kind": "t",
    "ord": 138,
    "en": "A digital invitation with guest names via URL, digital gifts, music, RSVP confirmation, and a wishes column.",
    "id": "Undangan digital dengan nama tamu via URL, gift digital, musik, konfirmasi kehadiran, dan kolom wishes.",
    "hint": ""
   },
   "index.project.t64": {
    "section": "project",
    "kind": "t",
    "ord": 139,
    "en": "afina-wisnu.pages.dev",
    "id": "afina-wisnu.pages.dev",
    "hint": ""
   },
   "index.project.t65": {
    "section": "project",
    "kind": "t",
    "ord": 140,
    "en": "Digital Invitation",
    "id": "Digital Invitation",
    "hint": ""
   },
   "index.project.t66": {
    "section": "project",
    "kind": "t",
    "ord": 141,
    "en": "RSVP",
    "id": "RSVP",
    "hint": ""
   },
   "index.project.t67": {
    "section": "project",
    "kind": "t",
    "ord": 142,
    "en": "Digital Gift",
    "id": "Digital Gift",
    "hint": ""
   },
   "index.services.t1": {
    "section": "services",
    "kind": "t",
    "ord": 143,
    "en": "Services",
    "id": "Layanan",
    "hint": ""
   },
   "index.services.t2": {
    "section": "services",
    "kind": "t",
    "ord": 144,
    "en": "Choose the service that best fits your product stage right now.",
    "id": "Pilih layanan yang paling sesuai dengan tahap produk Anda saat ini.",
    "hint": ""
   },
   "index.services.t3": {
    "section": "services",
    "kind": "t",
    "ord": 145,
    "en": "Web Development",
    "id": "Web Development",
    "hint": ""
   },
   "index.services.t4": {
    "section": "services",
    "kind": "t",
    "ord": 146,
    "en": "Fast, responsive, and easy-to-maintain web applications — from MVP to a product ready for users.",
    "id": "Aplikasi web cepat, responsif, dan mudah dirawat — dari MVP sampai produk yang siap dipakai pengguna.",
    "hint": ""
   },
   "index.services.t5": {
    "section": "services",
    "kind": "t",
    "ord": 147,
    "en": "React / Vite / Astro",
    "id": "React / Vite / Astro",
    "hint": ""
   },
   "index.services.t6": {
    "section": "services",
    "kind": "t",
    "ord": 148,
    "en": "API integration &amp; deployment",
    "id": "Integrasi API &amp; deployment",
    "hint": ""
   },
   "index.services.t7": {
    "section": "services",
    "kind": "t",
    "ord": 149,
    "en": "Performance and clean structure",
    "id": "Performa dan struktur rapi",
    "hint": ""
   },
   "index.services.t8": {
    "section": "services",
    "kind": "t",
    "ord": 150,
    "en": "AI Automation",
    "id": "AI Automation",
    "hint": ""
   },
   "index.services.t9": {
    "section": "services",
    "kind": "t",
    "ord": 151,
    "en": "Automated workflows that cut repetitive work and connect the tools you already use.",
    "id": "Workflow otomatis yang memangkas pekerjaan berulang dan menghubungkan tools yang sudah Anda pakai.",
    "hint": ""
   },
   "index.services.t10": {
    "section": "services",
    "kind": "t",
    "ord": 152,
    "en": "Business process automation",
    "id": "Otomasi proses bisnis",
    "hint": ""
   },
   "index.services.t11": {
    "section": "services",
    "kind": "t",
    "ord": 153,
    "en": "Practical AI workflows",
    "id": "Workflow AI yang praktis",
    "hint": ""
   },
   "index.services.t12": {
    "section": "services",
    "kind": "t",
    "ord": 154,
    "en": "Usage documentation",
    "id": "Dokumentasi cara pakai",
    "hint": ""
   },
   "index.services.t13": {
    "section": "services",
    "kind": "t",
    "ord": 155,
    "en": "Landing Page / Company Profile",
    "id": "Landing Page / Company Profile",
    "hint": ""
   },
   "index.services.t14": {
    "section": "services",
    "kind": "t",
    "ord": 156,
    "en": "Pages that explain your product clearly and guide visitors toward the next action.",
    "id": "Halaman yang menjelaskan produk secara jelas dan mengarahkan pengunjung ke tindakan berikutnya.",
    "hint": ""
   },
   "index.services.t15": {
    "section": "services",
    "kind": "t",
    "ord": 157,
    "en": "Sharp content structure",
    "id": "Struktur konten yang tajam",
    "hint": ""
   },
   "index.services.t16": {
    "section": "services",
    "kind": "t",
    "ord": 158,
    "en": "Premium &amp; responsive design",
    "id": "Desain premium &amp; responsif",
    "hint": ""
   },
   "index.services.t17": {
    "section": "services",
    "kind": "t",
    "ord": 159,
    "en": "Conversion focus",
    "id": "Fokus konversi",
    "hint": ""
   },
   "index.services.t18": {
    "section": "services",
    "kind": "t",
    "ord": 160,
    "en": "UI Redesign CMS",
    "id": "UI Redesign CMS",
    "hint": ""
   },
   "index.services.t19": {
    "section": "services",
    "kind": "t",
    "ord": 161,
    "en": "Refresh a legacy CMS into a clean, consistent interface that is comfortable to use every day.",
    "id": "Perbarui tampilan CMS lama menjadi antarmuka yang bersih, konsisten, dan nyaman digunakan setiap hari.",
    "hint": ""
   },
   "index.services.t20": {
    "section": "services",
    "kind": "t",
    "ord": 162,
    "en": "UI &amp; UX audit",
    "id": "Audit UI &amp; UX",
    "hint": ""
   },
   "index.services.t21": {
    "section": "services",
    "kind": "t",
    "ord": 163,
    "en": "Consistent component system",
    "id": "Sistem komponen konsisten",
    "hint": ""
   },
   "index.services.t22": {
    "section": "services",
    "kind": "t",
    "ord": 164,
    "en": "Gradual design migration",
    "id": "Migrasi desain bertahap",
    "hint": ""
   },
   "index.contact.t1": {
    "section": "contact",
    "kind": "t",
    "ord": 165,
    "en": "Let's build something useful.",
    "id": "Mari bangun sesuatu yang berguna.",
    "hint": ""
   },
   "index.contact.t2": {
    "section": "contact",
    "kind": "t",
    "ord": 166,
    "en": "Tell me about your project needs — main features, target users, and your expected timeline. I will reply with the most sensible next step.",
    "id": "Ceritakan kebutuhan proyek Anda — fitur utama, target pengguna, dan waktu yang Anda harapkan. Saya akan membalas dengan langkah berikutnya yang paling masuk akal.",
    "hint": ""
   },
   "index.contact.t3": {
    "section": "contact",
    "kind": "t",
    "ord": 167,
    "en": "Prepare a message for WhatsApp",
    "id": "Siapkan pesan untuk WhatsApp",
    "hint": ""
   },
   "index.contact.t4": {
    "section": "contact",
    "kind": "t",
    "ord": 168,
    "en": "Prepare a message for email",
    "id": "Siapkan pesan untuk email",
    "hint": ""
   },
   "index.contact.t5": {
    "section": "contact",
    "kind": "t",
    "ord": 169,
    "en": "Structured response",
    "id": "Respon terstruktur",
    "hint": ""
   },
   "index.contact.t6": {
    "section": "contact",
    "kind": "t",
    "ord": 170,
    "en": "Clear scope",
    "id": "Ruang lingkup jelas",
    "hint": ""
   },
   "index.contact.t7": {
    "section": "contact",
    "kind": "t",
    "ord": 171,
    "en": "Outcome focus",
    "id": "Fokus hasil",
    "hint": ""
   },
   "index.contact.t8": {
    "section": "contact",
    "kind": "t",
    "ord": 175,
    "en": "Name",
    "id": "Nama",
    "hint": ""
   },
   "index.contact.t9": {
    "section": "contact",
    "kind": "t",
    "ord": 176,
    "en": "Message",
    "id": "Pesan",
    "hint": ""
   },
   "index.contact.t10": {
    "section": "contact",
    "kind": "t",
    "ord": 177,
    "en": "Send Message",
    "id": "Kirim Pesan",
    "hint": ""
   },
   "index.contact.t11": {
    "section": "contact",
    "kind": "t",
    "ord": 178,
    "en": "Messages go straight to my inbox.",
    "id": "Pesan langsung masuk ke inbox saya.",
    "hint": ""
   },
   "index.footer.t1": {
    "section": "footer",
    "kind": "t",
    "ord": 179,
    "en": "Junior Full Stack Website/Software Developer<br>AI Automation Engineer",
    "id": "Junior Full Stack Website/Software Developer<br>AI Automation Engineer",
    "hint": ""
   },
   "index.footer.t2": {
    "section": "footer",
    "kind": "t",
    "ord": 181,
    "en": "Home",
    "id": "Beranda",
    "hint": ""
   },
   "index.footer.t3": {
    "section": "footer",
    "kind": "t",
    "ord": 183,
    "en": "About",
    "id": "Tentang",
    "hint": ""
   },
   "index.footer.t4": {
    "section": "footer",
    "kind": "t",
    "ord": 185,
    "en": "Skills",
    "id": "Keahlian",
    "hint": ""
   },
   "index.footer.t5": {
    "section": "footer",
    "kind": "t",
    "ord": 187,
    "en": "Projects",
    "id": "Proyek",
    "hint": ""
   },
   "index.footer.t6": {
    "section": "footer",
    "kind": "t",
    "ord": 189,
    "en": "Services",
    "id": "Layanan",
    "hint": ""
   },
   "index.footer.t7": {
    "section": "footer",
    "kind": "t",
    "ord": 191,
    "en": "Contact",
    "id": "Kontak",
    "hint": ""
   },
   "index.header.a1": {
    "section": "header",
    "kind": "a",
    "ord": 0,
    "en": "#home",
    "id": null,
    "hint": "Tautan — Junior Full Stack Website/Software Developer AI Automation E"
   },
   "index.header.a2": {
    "section": "header",
    "kind": "a",
    "ord": 2,
    "en": "#contact",
    "id": null,
    "hint": "Tautan — Start Project"
   },
   "index.header.a3": {
    "section": "header",
    "kind": "a",
    "ord": 4,
    "en": "#home",
    "id": null,
    "hint": "Tautan — Home"
   },
   "index.header.a4": {
    "section": "header",
    "kind": "a",
    "ord": 6,
    "en": "#about",
    "id": null,
    "hint": "Tautan — About"
   },
   "index.header.a5": {
    "section": "header",
    "kind": "a",
    "ord": 8,
    "en": "#skill",
    "id": null,
    "hint": "Tautan — Skills"
   },
   "index.header.a6": {
    "section": "header",
    "kind": "a",
    "ord": 10,
    "en": "#project",
    "id": null,
    "hint": "Tautan — Projects"
   },
   "index.header.a7": {
    "section": "header",
    "kind": "a",
    "ord": 12,
    "en": "#services",
    "id": null,
    "hint": "Tautan — Services"
   },
   "index.header.a8": {
    "section": "header",
    "kind": "a",
    "ord": 14,
    "en": "#contact",
    "id": null,
    "hint": "Tautan — Contact"
   },
   "index.header.a9": {
    "section": "header",
    "kind": "a",
    "ord": 16,
    "en": "#contact",
    "id": null,
    "hint": "Tautan — Start Project"
   },
   "index.home.a1": {
    "section": "home",
    "kind": "a",
    "ord": 21,
    "en": "#project",
    "id": null,
    "hint": "Tautan — View Projects"
   },
   "index.home.a2": {
    "section": "home",
    "kind": "a",
    "ord": 23,
    "en": "#contact",
    "id": null,
    "hint": "Tautan — Contact Me"
   },
   "index.home.a3": {
    "section": "home",
    "kind": "a",
    "ord": 36,
    "en": "foto-profil-transparan-tajam.png",
    "id": null,
    "hint": "Gambar — Muhammad Aslambik"
   },
   "index.project.a1": {
    "section": "project",
    "kind": "a",
    "ord": 74,
    "en": "#project",
    "id": null,
    "hint": "Tautan — A video player with a modern UI and a responsive visualizer "
   },
   "index.project.a2": {
    "section": "project",
    "kind": "a",
    "ord": 83,
    "en": "https://mab-app.eu.org/mab-pdf/",
    "id": null,
    "hint": "Tautan — A Vite/React-based web PDF tool running fast on Cloudflare P"
   },
   "index.project.a3": {
    "section": "project",
    "kind": "a",
    "ord": 92,
    "en": "#project",
    "id": null,
    "hint": "Tautan — A web file manager with clear navigation, tidy file handling"
   },
   "index.project.a4": {
    "section": "project",
    "kind": "a",
    "ord": 101,
    "en": "https://mab-app.eu.org/mab-music/",
    "id": null,
    "hint": "Tautan — An AI music app powered by ACE-Step 1.5 for exploring and cr"
   },
   "index.project.a5": {
    "section": "project",
    "kind": "a",
    "ord": 110,
    "en": "#project",
    "id": null,
    "hint": "Tautan — A grassroots football game with a PES concept, featuring ant"
   },
   "index.project.a6": {
    "section": "project",
    "kind": "a",
    "ord": 119,
    "en": "https://mab-app.eu.org/",
    "id": null,
    "hint": "Tautan — A desktop & mobile app container repository bringing apps, g"
   },
   "index.project.a7": {
    "section": "project",
    "kind": "a",
    "ord": 128,
    "en": "https://pandawamebel.pages.dev/",
    "id": null,
    "hint": "Tautan — An HPL & aluminium furniture website: kitchen sets, wardrobe"
   },
   "index.project.a8": {
    "section": "project",
    "kind": "a",
    "ord": 137,
    "en": "https://afina-wisnu.pages.dev/",
    "id": null,
    "hint": "Tautan — A digital invitation with guest names via URL, digital gifts"
   },
   "index.contact.a1": {
    "section": "contact",
    "kind": "a",
    "ord": 172,
    "en": "https://github.com/muhammadaslambik",
    "id": null,
    "hint": "Tautan"
   },
   "index.contact.a2": {
    "section": "contact",
    "kind": "a",
    "ord": 173,
    "en": "https://www.linkedin.com/in/muhammadaslambik/",
    "id": null,
    "hint": "Tautan"
   },
   "index.contact.a3": {
    "section": "contact",
    "kind": "a",
    "ord": 174,
    "en": "https://www.instagram.com/muhammad_aslambik",
    "id": null,
    "hint": "Tautan"
   },
   "index.footer.a1": {
    "section": "footer",
    "kind": "a",
    "ord": 180,
    "en": "#home",
    "id": null,
    "hint": "Tautan — Home"
   },
   "index.footer.a2": {
    "section": "footer",
    "kind": "a",
    "ord": 182,
    "en": "#about",
    "id": null,
    "hint": "Tautan — About"
   },
   "index.footer.a3": {
    "section": "footer",
    "kind": "a",
    "ord": 184,
    "en": "#skill",
    "id": null,
    "hint": "Tautan — Skills"
   },
   "index.footer.a4": {
    "section": "footer",
    "kind": "a",
    "ord": 186,
    "en": "#project",
    "id": null,
    "hint": "Tautan — Projects"
   },
   "index.footer.a5": {
    "section": "footer",
    "kind": "a",
    "ord": 188,
    "en": "#services",
    "id": null,
    "hint": "Tautan — Services"
   },
   "index.footer.a6": {
    "section": "footer",
    "kind": "a",
    "ord": 190,
    "en": "#contact",
    "id": null,
    "hint": "Tautan — Contact"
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
     "labelEn": "About",
     "labelId": "Tentang",
     "href": "#about",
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
     "labelEn": "Services",
     "labelId": "Layanan",
     "href": "#services",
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
