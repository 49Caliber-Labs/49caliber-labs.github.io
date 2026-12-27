/* ==========================================================================
   Branham Hills Legacy Edition NFL Pool — Landing Page Interactive Controls
   Pure vanilla JavaScript • Zero build step • Zero external dependencies
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (menuBtn && mobileDrawer) {
    menuBtn.addEventListener('click', function () {
      const open = mobileDrawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    mobileDrawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        mobileDrawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. Interactive Hero Mini Straight-Up Pick Sheet
        Strictly enforces Don's Code: City/Region names only (NO mascots).
     ------------------------------------------------------------------------ */
  const pickRows = document.querySelectorAll('[data-pick-game]');
  const pickCounterEl = document.getElementById('hero-pick-counter');
  const pickStatusEl = document.getElementById('hero-pick-status');
  const selectedPicks = {
    1: 'San Francisco',
    2: 'LA Rams',
    3: 'Buffalo'
  };

  function updatePickSummary() {
    const total = pickRows.length;
    const picked = Object.keys(selectedPicks).length;
    if (pickCounterEl) {
      pickCounterEl.textContent = picked + '/' + total + ' Locked';
    }
    if (pickStatusEl) {
      const summary = Object.values(selectedPicks).join(' • ');
      pickStatusEl.textContent = 'Locked: ' + summary;
    }
  }

  pickRows.forEach(function (row) {
    const gameId = row.getAttribute('data-pick-game');
    const buttons = row.querySelectorAll('.pick-btn');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const team = btn.getAttribute('data-team');
        if (!gameId || !team) return;
        selectedPicks[gameId] = team;
        buttons.forEach(function (b) {
          const isMatch = b.getAttribute('data-team') === team;
          b.classList.toggle('is-picked', isMatch);
          b.setAttribute('aria-pressed', String(isMatch));
          const badge = b.querySelector('.pick-badge');
          if (badge) badge.textContent = isMatch ? 'PICKED ✓' : 'TAP';
        });
        updatePickSummary();
      });
    });
  });

  updatePickSummary();

  /* ------------------------------------------------------------------------
     3. Authentic Commish Lore & Quote Vault
        Verified quotes from data/commish-archives/quotes.json & email vault
     ------------------------------------------------------------------------ */
  const COMMISH_QUOTES = [
    {
      category: 'authority',
      quote: 'If I pick better than You, Or you pick better than Me, I\'m still Commish....anyone want this Job?',
      context: '2018 Week 1 Dispatch • Umpire Authority'
    },
    {
      category: 'rules',
      quote: 'DO NOT USE MASCOTS! City, State, or Region only....I have spoken! Teams have moved: you must list LA Rams or LA Chargers. There is NO team in St Louis!',
      context: '2017 Week 2 Rules Warning • Don\'s Code'
    },
    {
      category: 'rules',
      quote: 'Clarification: Any OBJECTION earns a Penalty Flag in the Umpire Jar! I have spoken!',
      context: '2012 Penalty Enforcement Memo • Umpire Jar'
    },
    {
      category: 'elvis',
      quote: 'Rudy, you gotta give Elvis different picks, otherwise it\'s just a wash!',
      context: '2011 Commish Decree • The Legend of Elvis'
    },
    {
      category: 'roasts',
      quote: 'Bunching up...from 90 to 85...12 players in the scrum! Great competition! Winners Walk, Losers Stalk!',
      context: '2018 Week 10 Dispatch • Standings Roast'
    },
    {
      category: 'roasts',
      quote: 'If you need sticky to pick winners....try some super glue....a win just might stick on you! For those below the line...you can join Elvis in that big Gold Record in the sky!',
      context: '2017 Week 14 Dispatch • Cellar Patrol'
    },
    {
      category: 'authority',
      quote: 'AnyONE else questions my integrity will immediately become the new Commish! I have spoken!',
      context: '2012 Week 9 Integrity Defense'
    },
    {
      category: 'rules',
      quote: 'Annual Secret To Picking Winners, also known as: ASTPW! Use the SJ Mercury Newspaper Latest Line!',
      context: '2016 Week 8 Wisdom Dispatch'
    },
    {
      category: 'roasts',
      quote: 'Week 4 brought 4 DIFFERENT weekly winners: Jennifer, Marcio, Jordan and Rudy. If you want to win the week…Don\'t be Weak!',
      context: '2026 Week 4 Locker Room Decree'
    },
    {
      category: 'elvis',
      quote: 'Rudy is not shameful, only shameless! Elvis is still in the building....Tied for overall lead!',
      context: '2013 Week 3 Dispatch • Vegas Bot Chase'
    }
  ];

  let activeQuoteCategory = 'all';
  let activeQuoteIndex = 0;
  const quoteTextEl = document.getElementById('quote-text');
  const quoteMetaEl = document.getElementById('quote-meta');
  const quoteCounterEl = document.getElementById('quote-counter');
  const nextQuoteBtn = document.getElementById('next-quote-btn');
  const quoteFilterBtns = document.querySelectorAll('.quote-filter-btn');

  function getFilteredQuotes() {
    if (activeQuoteCategory === 'all') return COMMISH_QUOTES;
    return COMMISH_QUOTES.filter(function (q) {
      return q.category === activeQuoteCategory;
    });
  }

  function renderQuote() {
    const list = getFilteredQuotes();
    if (!list.length) return;
    if (activeQuoteIndex >= list.length) activeQuoteIndex = 0;
    const item = list[activeQuoteIndex];
    if (quoteTextEl) quoteTextEl.textContent = '“' + item.quote + '”';
    if (quoteMetaEl) quoteMetaEl.textContent = '— The Commish • ' + item.context;
    if (quoteCounterEl) quoteCounterEl.textContent = (activeQuoteIndex + 1) + ' / ' + list.length;
  }

  quoteFilterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeQuoteCategory = btn.getAttribute('data-quote-filter') || 'all';
      activeQuoteIndex = 0;
      quoteFilterBtns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      renderQuote();
    });
  });

  if (nextQuoteBtn) {
    nextQuoteBtn.addEventListener('click', function () {
      const list = getFilteredQuotes();
      activeQuoteIndex = (activeQuoteIndex + 1) % list.length;
      renderQuote();
    });
  }

  renderQuote();

  /* ------------------------------------------------------------------------
     4. Authentic 3-Slot Weekly Email Dispatch Showcase
        Default: Tuesday Weekly Final (Week 6 actual results from initialData.ts)
        Team names formatted strictly as City/Region per Don's Code.
     ------------------------------------------------------------------------ */
  const DISPATCHES = {
    friday: {
      subject: '[Branham Hills Pool] Friday Kickoff Preview • Week 6 (Nine Contenders Walk Off a Cliff Together)',
      sender: 'Branham Hills Crew Chief <commish@branhamhills-pool.app>',
      timestamp: 'Fri, Oct 16 • 6:05 AM PT',
      label: 'Dispatch 1 of 3',
      attachments: ['Week6-Kickoff-Preview.pdf', 'Week6-Blank-Sheet.docx'],
      html: [
        '<div class="bs-masthead">',
        '  <div class="bs-edition-pill">🏈 DISPATCH 1 OF 3: FRIDAY KICKOFF PREVIEW</div>',
        '  <div class="bs-pool-name">BRANHAM HILLS FOOTBALL POOL</div>',
        '  <h4>LEGACY EDITION</h4>',
        '  <div class="bs-anniv-bar">⭐ 40TH ANNIVERSARY SEASON • EST. 1986 ⭐</div>',
        '  <div class="bs-byline">Commissioner Emeritus: The Commish • Operations: The Admin</div>',
        '</div>',
        '<div class="bs-narrative">',
        '  <h5>FRIDAY KICKOFF PREVIEW • WEEK 6 🏈</h5>',
        '  <p>Grab your coffee and inspect the skid marks, because Thursday Night Football just threw a cold bucket of reality over three-quarters of the league. <strong>Denver</strong> marched into primetime and clipped <strong>Seattle 17–14</strong>—leaving exactly three brave souls standing in the sunlight at <strong>1–0</strong>: <strong>Jessica, Don, and Brian</strong>. Everybody else can spend Friday explaining why they trusted a Thursday favorite on short rest.</p>',
        '  <p>For the nine contenders currently admiring the view from <strong>0–1</strong> (<strong>Rudy, Lanny, Elvis, Jennifer, Trevor, Marcio, Tyler, Joel, and Jordan</strong>): congratulations on holding hands and marching straight off the Thursday cliff together. Good news? Even <strong>Elvis the Bot</strong> went 0–1, so at least the toaster didn’t beat you before the weekend started. Thirteen games remain—and per Don’s Code, write the <em>city</em>, not the mascot, unless you enjoy donating honorary Flags to The Umpire Penalty Jar.</p>',
        '</div>',
        '<div class="bs-card">',
        '  <div class="bs-card-header"><strong>⚡ THURSDAY NIGHT ROLL CALL</strong><span>Denver 17 – Seattle 14 (Final)</span></div>',
        '  <div class="bs-split-grid">',
        '    <div class="bs-split-box bs-split-box--green"><strong>✅ DREW FIRST BLOOD (1–0)</strong>Brian • Don • Jessica<br/><em>Sole survivors who ignored the herd</em></div>',
        '    <div class="bs-split-box bs-split-box--slate"><strong>📝 TOOK THE OPENER HIT (0–1)</strong>Elvis • Jennifer • Joel • Jordan • Lanny • Marcio • Rudy • Trevor • Tyler<br/><em>Misery loves company (population: 9)</em></div>',
        '  </div>',
        '</div>',
        '<div class="bs-card">',
        '  <div class="bs-card-header"><strong>🏥 KEY WEEKEND INJURY & SLATE WATCH</strong><span>Straight-Up Lines • Zero Spreads Count</span></div>',
        '  <div class="bs-split-grid">',
        '    <div class="bs-split-box bs-split-box--red"><strong>🎯 MARQUEE SUNDAY BATTLES</strong>Philadelphia at Carolina (10:00 AM)<br/>Baltimore at Cleveland (10:00 AM)<br/>LA Rams at Arizona (1:05 PM)</div>',
        '    <div class="bs-split-box bs-split-box--green"><strong>🌉 MONDAY NIGHT FINALE</strong>Washington at San Francisco<br/>Kickoff: 5:15 PM PT • Levi’s Stadium<br/><em>No mascots. Seriously. We check.</em></div>',
        '  </div>',
        '</div>',
        '<div class="bs-footer-block">',
        '  <div class="bs-admin-note"><strong>ADMIN NOTE • THE ADMIN</strong><p>Picks auto-lock individually at kickoff—so you have until Sunday morning to overthink your gut instinct and switch to the wrong team.</p></div>',
        '  <div class="bs-quote-footer">',
        '    <div class="kicker">📜 FROM THE COMMISH ARCHIVES (1986–2026)</div>',
        '    <blockquote>“DO NOT USE MASCOTS! City, State, or Region only....I have spoken!”</blockquote>',
        '    <cite>— The Commish • 2017 Week 2 Rules Warning</cite>',
        '  </div>',
        '</div>'
      ].join('')
    },
    sunday: {
      subject: '[Branham Hills Pool] Sunday Night Live • Week 6 (Everybody Copied the Same Homework)',
      sender: 'Branham Hills Crew Chief <commish@branhamhills-pool.app>',
      timestamp: 'Sun, Oct 18 • 9:05 PM PT',
      label: 'Dispatch 2 of 3',
      attachments: ['Week6-Sunday-Race.pdf', 'Week6-Standings-Matrix.docx'],
      html: [
        '<div class="bs-masthead">',
        '  <div class="bs-edition-pill">⭐ DISPATCH 2 OF 3: SUNDAY NIGHT LIVE</div>',
        '  <div class="bs-pool-name">BRANHAM HILLS FOOTBALL POOL</div>',
        '  <h4>LEGACY EDITION</h4>',
        '  <div class="bs-anniv-bar">⭐ 40TH ANNIVERSARY SEASON • EST. 1986 ⭐</div>',
        '  <div class="bs-byline">Commissioner Emeritus: The Commish • Operations: The Admin</div>',
        '</div>',
        '<div class="bs-narrative">',
        '  <h5>SUNDAY NIGHT LIVE • WEEK 6</h5>',
        '  <p>What a glorious Sunday dumpster fire of chalk! Four underdogs cashed outright—<strong>Cleveland</strong> edged <strong>Baltimore (13–10)</strong>, <strong>Tennessee</strong> toppled <strong>Indianapolis (26–20)</strong>, <strong>Carolina</strong> flattened <strong>Philadelphia (25–14)</strong>, and <strong>Arizona</strong> stunned <strong>LA Rams (18–16)</strong>—and roughly twelve coffee mugs hit the table in unison across San Jose.</p>',
        '  <p>Standing solo atop the Sunday Race is <strong>Jessica at 8–5</strong>, one full game clear of <strong>Brian (7–6)</strong> and <strong>Don (7–6)</strong>. Now for the comedy twist heading into Monday Night Football: <strong>all 12 contenders picked San Francisco.</strong> That means you accidentally formed a 12-person cheering section where nobody can catch Jessica even if San Francisco wins by forty. Next week, maybe peek at the leader’s sheet before copying the homework.</p>',
        '</div>',
        '<div class="bs-card">',
        '  <div class="bs-card-header"><strong>⭐ WEEK 6 SUNDAY RACE LEADERS (HEADING INTO MNF)</strong><span>Straight-Up Outright Wins</span></div>',
        '  <div class="bs-podium-grid">',
        '    <div class="bs-podium-box bs-podium-box--gold"><div class="bs-podium-rank">⭐ #1 Sunday Leader</div><div class="bs-podium-name">Jessica</div><div class="bs-podium-score">8 Wins (8–5)</div><div class="bs-podium-note">Cruising with the whole room on her pick</div></div>',
        '    <div class="bs-podium-box bs-podium-box--silver"><div class="bs-podium-rank">🥈 T-#2 Sunday Chasers</div><div class="bs-podium-name">Brian • Don</div><div class="bs-podium-score">7 Wins (7–6)</div><div class="bs-podium-note">1 game back • Zero room to maneuver</div></div>',
        '    <div class="bs-podium-box bs-podium-box--bronze"><div class="bs-podium-rank">🔥 Chasing Pack</div><div class="bs-podium-name">6 Contenders</div><div class="bs-podium-score">6 Wins (6–7)</div><div class="bs-podium-note">Rudy • Elvis • +4 hoping for a miracle</div></div>',
        '  </div>',
        '</div>',
        '<div class="bs-card">',
        '  <div class="bs-card-header"><strong>🏈 MONDAY NIGHT FOOTBALL SHOWDOWN</strong><span>Not Much of a Showdown, Honestly</span></div>',
        '  <div class="bs-split-grid">',
        '    <div class="bs-split-box bs-split-box--slate"><strong>RIDING WASHINGTON:</strong>Nobody. Zero. Literally tumbleweeds in the dugout.</div>',
        '    <div class="bs-split-box bs-split-box--green"><strong>RIDING SAN FRANCISCO (ALL 12):</strong>Brian, Don, Elvis, Jennifer, Jessica, Joel, Jordan, Lanny, Marcio, Rudy, Trevor, Tyler</div>',
        '  </div>',
        '</div>',
        '<div class="bs-footer-block">',
        '  <div class="bs-admin-note"><strong>ADMIN NOTE • THE ADMIN</strong><p>Final Week 6 standings lock at midnight after MNF. Somebody remind Brian that we’re predicting football scores, not bowling games.</p></div>',
        '  <div class="bs-quote-footer">',
        '    <div class="kicker">📜 FROM THE COMMISH ARCHIVES (1986–2026)</div>',
        '    <blockquote>“Rudy is not shameful, only shameless! Elvis is still in the building....Tied for overall lead!”</blockquote>',
        '    <cite>— The Commish • 2013 Week 3 Dispatch</cite>',
        '  </div>',
        '</div>'
      ].join('')
    },
    tuesday: {
      subject: '[Branham Hills Pool] The Weekly Final • Week 6 (Jessica Wins, Brian Thinks It’s Basketball)',
      sender: 'Branham Hills Crew Chief <commish@branhamhills-pool.app>',
      timestamp: 'Tue, Oct 20 • 6:00 AM PT',
      label: 'Dispatch 3 of 3',
      attachments: ['Week6-Weekly-Final.pdf', 'Week6-Official-Ledger.docx'],
      html: [
        '<div class="bs-masthead">',
        '  <div class="bs-edition-pill">👑 DISPATCH 3 OF 3: THE WEEKLY FINAL</div>',
        '  <div class="bs-pool-name">BRANHAM HILLS FOOTBALL POOL</div>',
        '  <h4>LEGACY EDITION</h4>',
        '  <div class="bs-anniv-bar">⭐ 40TH ANNIVERSARY SEASON • EST. 1986 ⭐</div>',
        '  <div class="bs-byline">Commissioner Emeritus: The Commish • Operations: The Admin</div>',
        '</div>',
        '<div class="bs-narrative">',
        '  <h5>THE WEEKLY FINAL • WEEK 6 👑</h5>',
        '  <p>Put down the ibuprofen and step away from the standings sheet—Week 6 is officially sealed in the vault. After a Sunday slate that felt like picking stocks blindfolded on a rollercoaster (<strong>Denver</strong> clipped <strong>Seattle 17–14</strong>, <strong>Cleveland</strong> nudged <strong>Baltimore 13–10</strong>, <strong>Carolina</strong> dunked on <strong>Philadelphia 25–14</strong>, and <strong>Arizona</strong> ambushed <strong>LA Rams 18–16</strong>), Monday Night finally gave the room a mercy win. <strong>San Francisco</strong> beat <strong>Washington 23–17</strong> (combined total: 40), meaning every single contender went 1–0 on Monday Night and immediately acted like they’d seen it coming all along.</p>',
        '  <p>Standing tall on top of the wreckage and claiming the <strong>Week 6 Crown outright is Jessica (9–5, TB: 51)</strong>! Because she backed Denver on Thursday while nine other people trusted the favorite, she didn’t even need a tiebreaker calculator to lock up the trophy. Sharing silver Co-Runner-Up honors are <strong>Don (8–6, TB: 55)</strong> and <strong>Brian (8–6, TB: 149)</strong>—and the officiating crew would gently like to remind Brian that Monday Night Football is played with a pigskin, not a basketball. Nobody has hung 149 points since the leather-helmet era.</p>',
        '  <p>Meanwhile, in the overall season chase, <strong>Rudy (59)</strong> clings to a 1-game edge over <strong>Lanny (58)</strong>, while <strong>Elvis (Bot, 56)</strong> lurks in 4th place—proof that an automated bot who doesn’t even own a couch is currently out-picking eight humans. Down in the damp basement, your humble Admin <strong>Joel (5–9)</strong> claims solo cellar duty. Proof positive nobody is rigging the software: if the Admin were cheating, he’d at least cheat his way past five wins. One honorary Penalty Flag straight into The Umpire Penalty Jar, right next to the contender who tried typing a team mascot on Thursday morning. You know who you are.</p>',
        '</div>',
        '<div class="bs-card">',
        '  <div class="bs-card-header"><strong>👑 WEEK 6 WEEKLY RACE PODIUM</strong><span>Official Weekly Race Certification</span></div>',
        '  <div class="bs-podium-grid">',
        '    <div class="bs-podium-box bs-podium-box--gold"><div class="bs-podium-rank">👑 #1 Weekly Crown</div><div class="bs-podium-name">Jessica</div><div class="bs-podium-score">9 Wins (9–5)</div><div class="bs-podium-note">Outright champ • TB: 51 (never needed it)</div></div>',
        '    <div class="bs-podium-box bs-podium-box--silver"><div class="bs-podium-rank">🥈 T-#2 Runner-Up</div><div class="bs-podium-name">Brian • Don</div><div class="bs-podium-score">8 Wins (8–6)</div><div class="bs-podium-note">TB: 55 vs. 149 (overtime? six times?)</div></div>',
        '    <div class="bs-podium-box bs-podium-box--bronze"><div class="bs-podium-rank">🥉 #3 Weekly Podium</div><div class="bs-podium-name">None (Vacated)</div><div class="bs-podium-score">—</div><div class="bs-podium-note">Vacated (2-way tie at #2)</div></div>',
        '  </div>',
        '</div>',
        '<div class="bs-ledger-title">📊 OFFICIAL CUMULATIVE SEASON STANDINGS LEDGER (THROUGH WEEK 6)</div>',
        '<div class="bs-table-wrap">',
        '  <table class="bs-table">',
        '    <thead><tr><th>RK</th><th class="is-left">CONTENDER</th><th>WK1</th><th>WK2</th><th>WK3</th><th>WK4</th><th>WK5</th><th>WK6</th><th>TOTAL</th></tr></thead>',
        '    <tbody>',
        '      <tr><td>#1</td><td class="is-left"><strong>Rudy</strong></td><td><span class="bs-wk-crown">👑 13</span></td><td>10</td><td>9</td><td>9</td><td><span class="bs-wk-crown">👑 11</span></td><td>7</td><td><strong>59</strong></td></tr>',
        '      <tr><td>#2</td><td class="is-left"><strong>Lanny</strong></td><td>11</td><td>11</td><td>10</td><td>10</td><td>10</td><td>6</td><td><strong>58</strong></td></tr>',
        '      <tr class="is-crown-row"><td>#3 👑</td><td class="is-left">Jessica <span class="bs-wk-tag">Wk 6 Crown</span></td><td>11</td><td>11</td><td>8</td><td>9</td><td>9</td><td><span class="bs-wk-crown">👑 9</span></td><td><strong>57</strong></td></tr>',
        '      <tr><td>#4</td><td class="is-left">Elvis <span style="font-size:10px;color:#64748b;">(Bot)</span></td><td>10</td><td>11</td><td>10</td><td>9</td><td>9</td><td>7</td><td><strong>56</strong></td></tr>',
        '      <tr><td>#5</td><td class="is-left">Jennifer</td><td>10</td><td>11</td><td>6</td><td><span class="bs-wk-crown">👑 13</span></td><td>8</td><td>7</td><td><strong>55</strong></td></tr>',
        '      <tr><td>#5</td><td class="is-left">Trevor</td><td>9</td><td>10</td><td>11</td><td>10</td><td>8</td><td>7</td><td><strong>55</strong></td></tr>',
        '      <tr><td>#7</td><td class="is-left">Marcio</td><td>10</td><td><span class="bs-wk-crown">👑 12</span></td><td>8</td><td>10</td><td>8</td><td>6</td><td><strong>54</strong></td></tr>',
        '      <tr><td>#8</td><td class="is-left">Don</td><td>10</td><td>11</td><td>9</td><td>8</td><td>7</td><td>8</td><td><strong>53</strong></td></tr>',
        '      <tr><td>#9</td><td class="is-left">Brian</td><td>8</td><td>9</td><td>6</td><td>9</td><td>10</td><td>8</td><td><strong>50</strong></td></tr>',
        '      <tr><td>#9</td><td class="is-left">Tyler</td><td>8</td><td>9</td><td>7</td><td>10</td><td>9</td><td>7</td><td><strong>50</strong></td></tr>',
        '      <tr><td>#11</td><td class="is-left">Joel</td><td>8</td><td>9</td><td>10</td><td>8</td><td>9</td><td>5</td><td><strong>49</strong></td></tr>',
        '      <tr><td>#12</td><td class="is-left">Jordan</td><td>6</td><td>9</td><td><span class="bs-wk-crown">👑 12</span></td><td>9</td><td>5</td><td>7</td><td><strong>48</strong></td></tr>',
        '    </tbody>',
        '  </table>',
        '  <div class="bs-table-footnote">* Translucent gold chips (👑) mark weekly crowns. Actual cumulative points equal the sum of all weekly outright wins.</div>',
        '</div>',
        '<div class="bs-footer-block">',
        '  <div class="bs-admin-note"><strong>ADMIN NOTE • THE ADMIN</strong><p>Week 6 is certified, locked, and slightly embarrassing for the front office. Congratulations to Jessica (9–5)—Week 7 pick sheets open Tuesday morning!</p></div>',
        '  <div class="bs-quote-footer">',
        '    <div class="kicker">📜 FROM THE COMMISH ARCHIVES (1986–2026)</div>',
        '    <blockquote>“If you need sticky to pick winners....try some super glue....a win just might stick on you! For those below the line...you can join Elvis in that big Gold Record in the sky!”</blockquote>',
        '    <cite>— The Commish • 2017 Week 14 Dispatch</cite>',
        '  </div>',
        '</div>'
      ].join('')
    }
  };

  const slotCards = document.querySelectorAll('[data-dispatch-slot]');
  const dispatchBodyEl = document.getElementById('dispatch-body');
  const inboxSubjectEl = document.getElementById('inbox-subject');
  const inboxSenderEl = document.getElementById('inbox-sender');
  const inboxTimeEl = document.getElementById('inbox-time');
  const inboxLabelEl = document.getElementById('inbox-label');
  const inboxAttachmentsEl = document.getElementById('inbox-attachments');
  const dispatchFrameEl = document.getElementById('dispatch-frame');
  const viewBtns = document.querySelectorAll('[data-dispatch-view]');

  function renderDispatch(slotKey) {
    const data = DISPATCHES[slotKey];
    if (!data) return;

    slotCards.forEach(function (card) {
      const active = card.getAttribute('data-dispatch-slot') === slotKey;
      card.classList.toggle('is-active', active);
      card.setAttribute('aria-pressed', String(active));
    });

    if (inboxSubjectEl) inboxSubjectEl.textContent = data.subject;
    if (inboxSenderEl) inboxSenderEl.textContent = data.sender;
    if (inboxTimeEl) inboxTimeEl.textContent = data.timestamp;
    if (inboxLabelEl) inboxLabelEl.textContent = data.label;
    if (inboxAttachmentsEl) {
      inboxAttachmentsEl.innerHTML = data.attachments
        .map(function (name) {
          return '<span class="attach-chip">📎 ' + name + '</span>';
        })
        .join('');
    }
    if (dispatchBodyEl) {
      dispatchBodyEl.innerHTML = data.html;
    }
  }

  slotCards.forEach(function (card) {
    card.addEventListener('click', function () {
      const key = card.getAttribute('data-dispatch-slot');
      if (key) renderDispatch(key);
    });
  });

  viewBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const mode = btn.getAttribute('data-dispatch-view');
      viewBtns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      if (dispatchFrameEl) {
        dispatchFrameEl.classList.toggle('is-broadsheet', mode === 'broadsheet');
      }
    });
  });

  renderDispatch('tuesday');

  /* ------------------------------------------------------------------------
     5. Interactive Roster Size Recommender (No prices repeated outside Buy cards)
     ------------------------------------------------------------------------ */
  const rosterBtns = document.querySelectorAll('[data-roster-size]');
  const standardCard = document.getElementById('card-standard');
  const leagueCard = document.getElementById('card-league');
  const rosterNoteEl = document.getElementById('roster-calc-note');

  function applyRosterRecommendation(size) {
    const count = Number(size) || 20;
    const isLeague = count > 20;
    const editionName = isLeague
      ? 'League Edition (up to 50 contenders)'
      : 'Standard Edition (up to 20 contenders)';

    if (standardCard) standardCard.classList.toggle('is-recommended', !isLeague);
    if (leagueCard) leagueCard.classList.toggle('is-recommended', isLeague);

    if (rosterNoteEl) {
      rosterNoteEl.textContent =
        'Recommended: ' + editionName + ' • One-time Commissioner license — invited players always join FREE.';
    }
  }

  rosterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      const size = btn.getAttribute('data-roster-size');
      rosterBtns.forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      applyRosterRecommendation(size);
    });
  });

  applyRosterRecommendation(30);
})();
