/* Allyviora AI · public landing page ("Journey Path") */
"use strict";

(() => {
  const ic = {
    shield: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/>',
    shieldOk: '<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    chev: '<path d="M6 9l6 6 6-6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  };
  const svg = (name, size = 18, sw = 2.4) =>
    `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[name]}</svg>`;

  const STEPS = [
    { label: "Find", title: "Find opportunities", body: "Real roles from company boards and free job feeds, ranked by how well they fit your resume.",
      rows: [
        ["ST", "Software Engineer, Payments", "ExamplePay · Toronto · Hybrid", "86% match", "good"],
        ["CF", "Backend Developer", "ExampleCloud · Remote, Canada", "74% match", "mid"],
        ["SH", "Developer II", "ExampleShop · Remote, Canada", "71% match", "mid"],
      ] },
    { label: "Stay safe", title: "Stay safe", body: "Every posting gets an evidence-based trust tag before you share your details.",
      rows: [
        ["ST", "ExamplePay · Greenhouse board", "Company board, matching domain", "Strong evidence", "good"],
        ["NV", "Example Staffing", "Agency listing, vacancy not confirmed", "Agency assessed", "mid"],
        ["QX", "Remote data entry, $45/hr", "Asks for payment by gift card", "Likely scam", "warn"],
      ] },
    { label: "Prepare", title: "Prepare to succeed", body: "Tailor your resume for each role, then practise with a debrief and a next-round drill.",
      rows: [
        ["CV", "Resume tailored for ExamplePay", "6 changes · 2 skills to add", "Ready", "good"],
        ["IV", "Interview debrief", "STAR structure in 3 of 4 answers", "Score 78", "mid"],
        ["DR", "Next-round drill", "5 questions from weaker answers", "Start", "warn"],
      ] },
  ];

  const SAMPLES = [
    { title: "Software Engineer, Payments", where: "ExamplePay · via Greenhouse", tone: "good", label: "Strong supporting evidence",
      advice: "In this fictional example, the evidence supports further checking on the company site.",
      ev: [["g", "Posted on ExamplePay's own Greenhouse careers board"], ["g", "Apply link stays on example.invalid"], ["g", "Sample salary range appears plausible"], ["g", "No requests for money or ID documents"]] },
    { title: "Junior .NET Developer", where: "Example Staffing · via sample feed", tone: "mid", label: "Agency assessed; vacancy unconfirmed",
      advice: "Ask the recruiter which client the role is for before sending your resume.",
      ev: [["g", "Sample agency registration evidence"], ["m", "End client is not named"], ["m", "Same posting appears on several boards"], ["g", "Pay range is listed"]] },
    { title: "Remote data entry — $45/hr", where: "Unknown sender · shared on Telegram", tone: "warn", label: "Likely scam",
      advice: "Don't reply or send documents. Report the posting.",
      ev: [["r", "Asks you to buy equipment with gift cards"], ["r", "Contact is a personal email address"], ["r", "Pay is far above market for the work"], ["m", "No company website found"]] },
  ];

  const PREP = [
    { key: "Interview", sub: "Live transcript, with consent", title: "Interview, with consent", body: "Allyviora Listen transcribes your interview live in Chrome or Edge — only after everyone has agreed. It never feeds you answers during the call.",
      html: () => `<div class="lp-live"><span class="lp-rec"><i></i>Listening · consent recorded</span>
        <div class="lp-line q"><b>Interviewer</b>Tell me about a time you handled a production outage.</div>
        <div class="lp-line a"><b>You</b>At a fictional company, a billing job failed overnight. I traced it to…</div>
        <div class="lp-wave">${Array.from({ length: 28 }, (_, i) => `<i style="animation-delay:${(i % 7) * 0.12}s"></i>`).join("")}</div></div>` },
    { key: "Debrief", sub: "Every answer scored", title: "Debrief that tells you why", body: "After the call, every answer is scored for STAR structure, specifics, job keywords, filler words and hedging — with a focus list and a thank-you email draft.",
      html: () => `<div class="lp-debrief"><div class="lp-score"><b>78</b><small>overall</small></div><div class="lp-meters">
        ${[["Situation & task", 90], ["Action", 80], ["Result with numbers", 45], ["Job keywords", 72], ["Clear, confident wording", 84]]
          .map(([l, v]) => `<div><span>${l}<em>${v}</em></span><i><u style="--w:${v}%"></u></i></div>`).join("")}</div></div>` },
    { key: "Next-round drill", sub: "Practise your weak spots", title: "A drill built from your weak spots", body: "Practice questions come from your weakest answers, the job's skills and common next-round topics. Every attempt is scored, so you can see yourself improve.",
      html: () => `<div class="lp-drill"><div class="lp-drill-q"><small>Question 2 of 5 · from your debrief</small><b>Walk me through a result you measured. What changed, and by how much?</b></div>
        <button type="button" class="lp-btn line sm" id="lptip">Show a tip</button><p class="lp-tip" id="lptiptext" hidden>Lead with the number: “cut failed billing runs from 12 a month to 2”. Then say what you did to get there.</p>
        <div class="lp-attempts"><span>Attempts</span><i style="--h:42%"></i><i style="--h:58%"></i><i style="--h:71%"></i><i style="--h:83%"></i></div></div>` },
  ];

  const PILLARS = [
    ["One search, many sources", "Company boards like Greenhouse and Lever plus free job feeds, filtered for Toronto, the GTA and remote-in-Canada.", "search"],
    ["Your inbox, organised", "Read-only Gmail sync turns recruiter emails into application updates — you approve every change.", "mail"],
    ["Practice that adapts", "Debriefs score your answers and build the next drill from the questions you found hardest.", "mic"],
  ];

  // Future plans (from the team's V3 pricing proposal). Not live: everything is free during the pilot.
  const PLANS = [
    { name: "Standard", tag: "Start your journey", price: 0, features: ["Job search with trust tags", "Track up to 20 active jobs", "3 trust reports and 2 resume analyses a month", "1 AI debrief, drill and career plan a month"] },
    { name: "Plus", tag: "Accelerate your journey", price: 9.99, best: true, features: ["Everything in Standard", "Inbox sync and automatic updates", "Allyviora Listen: 120 minutes a month", "10 AI debriefs and drills, 15 resume analyses"] },
    { name: "Premium", tag: "Unlock your potential", price: 19.99, features: ["Everything in Plus", "Unlimited tracked jobs", "600 listening minutes, 30 debriefs and drills", "500 work questions and 10 career plans a month"] },
  ];
  const COMPARE = [
    ["Discover", "AI job matches*", "5", "50", "200"], ["Discover", "Detailed trust reports", "3", "30", "100"],
    ["Prepare", "Resume analyses", "2", "15", "50"], ["Prepare", "Cover letters*", "2", "15", "50"],
    ["Apply", "Active tracked jobs", "20", "200", "Unlimited"], ["Apply", "Inbox sync", "–", "✓", "✓"], ["Apply", "AI follow-up drafts*", "–", "20", "100"],
    ["Succeed", "AI debriefs", "1", "10", "30"], ["Succeed", "Live listening minutes", "–", "120", "600"], ["Succeed", "Next-round drills", "1", "10", "30"],
    ["Support", "AI work questions", "5", "100", "500"], ["Thrive", "Career roadmaps", "1", "4", "10"], ["Thrive", "Promotion readiness*", "–", "–", "✓"],
  ];

  A.views.welcome = () => {
    const signedIn = !!A.state.me;
    const primaryHref = signedIn ? "#/jobs" : "#/signup";
    let step = 0, sample = 0;

    A.$("#app").innerHTML = `
    <div class="lp">
      <header class="lp-head">
        <div class="lp-wrap lp-head-in">
          <a class="lp-brand" href="#/welcome"><img src="./logo.png" alt="" width="36" height="36"><span>Allyviora <em>AI</em></span></a>
          <nav class="lp-nav" id="lpnav" aria-label="Main">
            <a href="${primaryHref}" class="on">Find jobs</a>
            <button type="button" data-go="lp-check">Job safety</button>
            <button type="button" data-go="lp-prep">Interview prep</button>
            <button type="button" data-go="lp-about">About</button>
            <button type="button" data-go="lp-pricing">Pricing</button>
            <div class="lp-nav-cta">
              ${signedIn
                ? `<a class="lp-btn solid" href="#/jobs">Open my dashboard</a>`
                : `<a class="lp-btn line" href="#/login">Sign in</a><a class="lp-btn solid" href="#/signup">Try demo</a>`}
            </div>
          </nav>
          <button type="button" class="lp-burger" id="lpburger" aria-label="Open menu" aria-expanded="false" aria-controls="lpnav">${svg("menu", 22)}</button>
        </div>
      </header>

      <section class="lp-wrap lp-hero">
        <div class="lp-hero-copy">
          <span class="lp-chip">${svg("shieldOk", 14)}Allyviora AI · Your career companion</span>
          <h1>Beyond the hire.<br><span class="lp-mark">Beside you always.</span></h1>
          <p class="lp-lead">Find opportunities across Canada, check postings for scam signals, prepare for interviews and keep growing in your career — all in one calm place.</p>
          <div class="lp-ctas">
            <a class="lp-btn solid lg" href="${primaryHref}">Explore jobs ${svg("arrow")}</a>
            <button type="button" class="lp-btn soft lg" data-go="lp-check">${svg("shield", 18, 2.2)}Check a job posting</button>
          </div>
          <ul class="lp-proof">
            ${["Gmail read-only, never sends", "Your live interview companion, with consent", "Built for Canadian job seekers"].map((t) => `<li>${svg("check", 16, 2.6)}${t}</li>`).join("")}
          </ul>
        </div>

        <div class="lp-story-hero" id="lp-story"><h2>Meet Maya and Ally</h2><p>Our career journey in a short animated story.</p><video controls preload="none" playsinline poster="./media/demo-poster.jpg" src="./media/demo.mp4?v=51#t=1">Your browser does not support video.</video></div>
      </section>
      <section class="lp-wrap lp-sec" aria-label="Career journey">
        <div class="lp-journey" id="lpjourney">
          <div class="lp-journey-top"><h2>Your career journey</h2><span class="lp-stepno" id="lpstepno"></span></div>
          <div class="lp-tabs" role="tablist" aria-label="Journey steps">
            ${STEPS.map((s, i) => `<button type="button" role="tab" data-step="${i}" id="lptab${i}" aria-controls="lppanel"><span class="n">${i + 1}</span>${s.label}</button>`).join("")}
          </div>
          <div class="lp-bar"><i id="lpbar"></i></div>
          <div class="lp-panel" id="lppanel" role="tabpanel" aria-live="polite"></div>
          <div class="lp-journey-foot">
            <button type="button" class="lp-btn line sm" id="lpprev">Back</button>
            <button type="button" class="lp-btn teal sm" id="lpnext"></button>
          </div>
        </div>
      </section>
      <section class="lp-wrap" id="lp-check">
        <div class="lp-check">
          <div class="lp-check-copy">
            <div class="lp-kicker">Job safety · try it, no sign-up</div>
            <h2>Is this job posting real?</h2>
            <p>Pick a sample posting to see how the evidence check works. Allyviora looks at the company, the source board, the wording and the pay — and tells you why.</p>
            <div class="lp-samples" role="radiogroup" aria-label="Sample postings">
              ${SAMPLES.map((s, i) => `<button type="button" role="radio" data-sample="${i}"><b>${A.esc(s.title)}</b><span>${A.esc(s.where)}</span></button>`).join("")}
            </div>
          </div>
          <div class="lp-verdict" id="lpverdict" aria-live="polite"></div>
        </div>
      </section>

      <section class="lp-wrap lp-sec" id="lp-prep">
        <div class="lp-sec-head"><div class="lp-kicker dark">Interview prep</div><h2>Walk in ready. Walk out learning.</h2>
          <p>Three tools that work together, from the first call to the final round.</p></div>
        <div class="lp-prep">
          <div class="lp-prep-tabs" role="tablist" aria-label="Interview prep tools">
            ${PREP.map((p, i) => `<button type="button" role="tab" data-prep="${i}" id="lpprep${i}"><span class="n">${i + 1}</span><span><b>${p.key}</b><small>${p.sub}</small></span></button>`).join("")}
          </div>
          <div class="lp-prep-panel" id="lppreppanel" role="tabpanel" aria-live="polite"></div>
        </div>
      </section>

      <section class="lp-wrap lp-pillars" id="lp-pillars">
        ${PILLARS.map(([t, d, i]) => `<article><div class="lp-pic">${svg(i, 22, 2.2)}</div><h3>${t}</h3><p>${d}</p></article>`).join("")}
      </section>

      <section class="lp-wrap lp-sec" id="lp-about">
        <div class="lp-about">
          <div class="lp-about-copy">
            <div class="lp-kicker dark">About Allyviora</div>
            <h2>Built beside you, not for recruiters.</h2>
            <p>Allyviora is a free companion for people searching for work in Canada. It started from a simple idea: job seekers deserve the same quality of tools that recruiters get — without paying for them and without giving up their privacy.</p>
            <div class="lp-promises">
              ${[["Never applies for you", "Every application is your decision."], ["Never sends your email", "Gmail access is read-only."], ["Never invents experience", "Tailoring only uses facts you've checked."], ["Your data, your call", "Export or delete everything in one click."]]
                .map(([t, d]) => `<div>${svg("check", 18, 2.6)}<span><b>${t}</b><small>${d}</small></span></div>`).join("")}
            </div>
          </div>
          <ol class="lp-how">
            <li><b>Create a free account</b><span>Upload your resume once and check the facts.</span></li>
            <li><b>Search and check</b><span>Find roles that fit and see a trust tag on each one.</span></li>
            <li><b>Apply and let your inbox update you</b><span>Recruiter emails move your tracker forward.</span></li>
            <li><b>Prepare and improve</b><span>Debrief every interview and drill the next round.</span></li>
          </ol>
        </div>
        <div class="lp-final">
          <div><b>Ready when you are.</b><span>Free for everyone searching in Canada.</span></div>
          <a class="lp-btn solid lg" href="${primaryHref}">${signedIn ? "Go to Find Jobs" : "Enter demo"} ${svg("arrow")}</a>
        </div>
      </section>

      <section class="lp-wrap lp-sec" id="lp-pricing">
        <div class="lp-sec-head lp-center"><div class="lp-kicker dark">Pricing · our future plans</div><h2>Your career. Your journey. Your plan.</h2>
          <p>Start free and grow with us. These are the plans we intend to offer when Allyviora launches.</p></div>
        <div class="lp-pilot">${svg("check", 18, 2.6)}<span><b>Everything is free during the pilot.</b> No payment, card or subscription is taken today; prices and limits are proposals and may change.</span></div>
        <div class="lp-bill" role="radiogroup" aria-label="Billing period"><button type="button" role="radio" data-bill="m" aria-checked="true">Monthly</button><button type="button" role="radio" data-bill="y" aria-checked="false">Yearly <em>2 months free</em></button></div>
        <div class="lp-plans">${PLANS.map((p) => `
          <article class="lp-plan ${p.best ? "best" : ""}">
            ${p.best ? `<span class="lp-ribbon">Recommended</span>` : ""}
            <h3>${p.name}</h3><p class="lp-tagline">${p.tag}</p>
            <div class="lp-price"><b data-m="${p.price ? "$" + p.price.toFixed(2) : "$0"}" data-y="${p.price ? "$" + (p.price * 10).toFixed(2) : "$0"}">${p.price ? "$" + p.price.toFixed(2) : "$0"}</b><span data-m="CAD / month" data-y="CAD / year">CAD / month</span></div>
            <ul>${p.features.map((f) => `<li>${svg("check", 16, 2.6)}${f}</li>`).join("")}</ul>
            <a class="lp-btn ${p.best ? "solid" : "line"}" href="${signedIn ? "#/profile?plans=1" : primaryHref}">${signedIn ? "View demo plans" : "Explore demo"}</a>
          </article>`).join("")}</div>
        <details class="lp-compare"><summary>Compare all proposed features ${svg("chev", 16)}</summary>
          <div class="lp-table-wrap"><table><thead><tr><th>Pillar</th><th>Feature</th><th>Standard</th><th>Plus</th><th>Premium</th></tr></thead><tbody>
            ${COMPARE.map((r) => `<tr>${r.map((c, i) => `<td class="${i > 1 ? "c" : ""}">${c}</td>`).join("")}</tr>`).join("")}
          </tbody></table></div>
          <p class="small">Monthly limits unless noted. * Coming after launch. During the pilot you can switch plans for free in Profile to try each one. Safety warnings, consent and your confirmation of AI findings stay free on every plan.</p>
        </details>
      </section>

      <footer class="lp-wrap lp-foot"><span>© ${new Date().getFullYear()} Allyviora AI</span><span>Beyond the hire. Beside you always.</span></footer>

      <div class="lp-sticky">${signedIn
        ? `<a class="lp-btn teal lg" href="#/jobs">Open Find Jobs</a>`
        : `<a class="lp-btn teal lg" href="#/signup">Try demo</a>`}</div>
    </div>`;

    const root = A.$(".lp");
    const tone = { good: "lp-tag good", mid: "lp-tag mid", warn: "lp-tag warn" };

    const drawStep = () => {
      const s = STEPS[step];
      A.$$("[data-step]", root).forEach((b, i) => {
        b.setAttribute("aria-selected", String(i === step));
        b.classList.toggle("on", i === step);
        b.classList.toggle("done", i < step);
      });
      A.$("#lpstepno").textContent = `Step ${step + 1} of 3`;
      A.$("#lpbar").style.width = `${((step + 1) / 3) * 100}%`;
      A.$("#lppanel").setAttribute("aria-labelledby", `lptab${step}`);
      A.$("#lppanel").innerHTML = `<h3>${s.title}</h3><p>${s.body}</p>
        <div class="lp-rows">${s.rows.map(([b, a, sub, tag, t]) => `
          <div class="lp-row"><span class="lp-badge">${b}</span><div class="grow"><b>${A.esc(a)}</b><small>${A.esc(sub)}</small></div><span class="${tone[t]}">${A.esc(tag)}</span></div>`).join("")}
        </div>`;
      A.$("#lpnext").innerHTML = (step === 2 ? "Start over" : `Next: ${STEPS[step + 1].label}`) + svg("arrow", 16);
      A.$("#lpprev").disabled = step === 0;
    };

    const drawSample = () => {
      const s = SAMPLES[sample];
      A.$$("[data-sample]", root).forEach((b, i) => { b.setAttribute("aria-checked", String(i === sample)); b.classList.toggle("on", i === sample); });
      A.$("#lpverdict").innerHTML = `
        <div class="lp-verdict-top"><span class="lp-vicon ${s.tone}">${svg("shield", 22)}</span>
          <div><small>Trust check · sample</small><b>${A.esc(s.label)}</b></div></div>
        <ul>${s.ev.map(([k, t]) => `<li><i class="d-${k}"></i>${A.esc(t)}</li>`).join("")}</ul>
        <p>${A.esc(s.advice)}</p>
        <a class="lp-btn line sm" href="${signedIn ? "#/jobs" : "#/signup"}">${signedIn ? "Check a real posting" : "Sign up to check real postings"} ${svg("arrow", 16)}</a>`;
    };

    // Journey steps: click, keyboard arrows, back/next.
    A.$$("[data-step]", root).forEach((b) => {
      b.onclick = () => { step = +b.dataset.step; drawStep(); };
      b.onkeydown = (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        step = (step + (e.key === "ArrowRight" ? 1 : 2)) % 3;
        drawStep();
        A.$(`#lptab${step}`).focus();
      };
    });
    A.$("#lpprev").onclick = () => { step = Math.max(0, step - 1); drawStep(); };
    A.$("#lpnext").onclick = () => { step = step === 2 ? 0 : step + 1; drawStep(); };
    A.$$("[data-sample]", root).forEach((b) => { b.onclick = () => { sample = +b.dataset.sample; drawSample(); }; });

    // Mobile menu and in-page links (the hash is used for routing, so scroll instead of #anchors).
    const burger = A.$("#lpburger");
    const setMenu = (open) => {
      root.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      burger.innerHTML = svg(open ? "close" : "menu", 22);
    };
    burger.onclick = () => setMenu(!root.classList.contains("menu-open"));
    let prep = 0;
    const drawPrep = () => {
      const p = PREP[prep];
      A.$$("[data-prep]", root).forEach((b, i) => { b.classList.toggle("on", i === prep); b.setAttribute("aria-selected", String(i === prep)); });
      const panel = A.$("#lppreppanel");
      panel.setAttribute("aria-labelledby", `lpprep${prep}`);
      panel.innerHTML = `<div class="lp-prep-copy"><h3>${p.title}</h3><p>${p.body}</p>
        <a class="lp-btn solid" href="${signedIn ? "#/" + ["interview", "debrief", "drill"][prep] : "#/signup"}">${signedIn ? "Open " + p.key : "Try it free"} ${svg("arrow", 16)}</a></div>
        <div class="lp-prep-demo">${p.html()}</div>`;
      const tip = A.$("#lptip", panel);
      if (tip) tip.onclick = () => { const t = A.$("#lptiptext", panel); t.hidden = !t.hidden; tip.textContent = t.hidden ? "Show a tip" : "Hide tip"; };
    };
    A.$$("[data-prep]", root).forEach((b) => { b.onclick = () => { prep = +b.dataset.prep; drawPrep(); }; });

    // Nav: scroll to the section just below the sticky header, then briefly highlight it.
    const goTo = (id) => {
      const sec = A.$("#" + id);
      if (!sec) return;
      const top = sec.getBoundingClientRect().top + window.scrollY - A.$(".lp-head").offsetHeight - 12;
      window.scrollTo({ top, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      sec.classList.remove("lp-flash");
      void sec.offsetWidth;
      sec.classList.add("lp-flash");
      setNav(id);
    };
    A.$$("[data-go]", root).forEach((b) => { b.onclick = () => { setMenu(false); goTo(b.dataset.go); }; });

    // Highlight the menu item for the section in view.
    const navBtns = A.$$("#lpnav [data-go]", root);
    const setNav = (id) => navBtns.forEach((b) => b.classList.toggle("on", b.dataset.go === id));
    const navA = A.$("#lpnav > a", root);
    const spy = () => {
      if (!root.isConnected) return window.removeEventListener("scroll", spy);
      const line = A.$(".lp-head").offsetHeight + 120;
      let current = "";
      ["lp-check", "lp-prep", "lp-about", "lp-pricing"].forEach((id) => { const r = A.$("#" + id).getBoundingClientRect(); if (r.top <= line && r.bottom > line) current = id; });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "lp-pricing";
      setNav(current);
      navA.classList.toggle("on", !current);
    };
    window.addEventListener("scroll", spy, { passive: true });
    A.$$("#lpnav a", root).forEach((a) => a.addEventListener("click", () => setMenu(false)));

    drawStep();
    drawSample();
    drawPrep();
    A.$$("[data-bill]", root).forEach((b) => (b.onclick = () => {
      const y = b.dataset.bill === "y";
      A.$$("[data-bill]", root).forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      A.$$(".lp-price [data-m]", root).forEach((n) => { n.textContent = y ? n.dataset.y : n.dataset.m; n.classList.remove("flip"); void n.offsetWidth; n.classList.add("flip"); });
    }));
    spy();
    window.scrollTo(0, 0);
  };
})();
