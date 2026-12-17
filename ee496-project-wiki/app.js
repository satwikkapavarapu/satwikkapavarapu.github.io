const icons = {
  overview: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h7v6H4zM14 5h6v4h-6zM14 12h6v7h-6zM4 14h7v5H4z"/></svg>',
  requirements: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/></svg>',
  concept: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18h6M10 22h4M8.5 14.5a7 7 0 1 1 7 0c-.9.7-1.3 1.6-1.4 2.5h-4.2c-.1-.9-.5-1.8-1.4-2.5Z"/></svg>',
  trade: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V5M4 19h17M8 15l3-4 3 2 5-7"/><path d="M16 6h3v3"/></svg>',
  design: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="9" y="14" width="6" height="6" rx="1"/><path d="M7 10v2.5h5M17 10v2.5h-5"/></svg>',
  sources: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"/></svg>',
  team: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 20v-1a5.5 5.5 0 0 1 11 0v1zM16 5.5a3 3 0 0 1 0 5.8M17 14a5 5 0 0 1 3.5 4.8V20h-3"/></svg>'
};

const pageMap = {
  overview: { label: 'Overview', icon: 'overview' },
  context: { label: 'Background & use cases', icon: 'overview', owner: 'Fin Do' },
  requirements: { label: 'Requirements', icon: 'requirements', owner: 'Satwik' },
  concept: { label: 'Concept & CONOPS', icon: 'concept', owner: 'Satwik' },
  trade: { label: 'Pugh & Utility Analysis', icon: 'trade', owner: 'Satwik' },
  design: { label: 'System Design', icon: 'design', owner: 'Satwik' },
  sources: { label: 'Sources & decisions', icon: 'sources' },
  team: { label: 'Team & task ownership', icon: 'team' }
};

const nav = document.getElementById('primary-nav');
const content = document.getElementById('page-content');
const breadcrumb = document.getElementById('breadcrumb-current');

function navMarkup() {
  return Object.entries(pageMap).map(([key, page]) => `
    <a class="nav-link" data-page="${key}" href="#${key}">
      <span class="nav-icon">${icons[page.icon]}</span><span>${page.label}</span>
    </a>`).join('');
}

function header(eyebrow, title, lede, owner) {
  return `<header class="page-header">
    <div class="eyebrow"><span class="eyebrow-mark"></span>${eyebrow}</div>
    <h1>${title}</h1>
    <p class="lede">${lede}</p>
    <div class="page-header-meta"><span class="meta-tag"><b>${owner || 'Project team'}</b> · section owner</span><span class="meta-tag">Draft · source traceability in progress</span></div>
  </header>`;
}

function emptyState(title, description) {
  return `<div class="empty-state"><strong>${title}</strong><p>${description}</p></div>`;
}

function overview() {
  return `<section class="hero">
    <div class="eyebrow"><span class="eyebrow-mark"></span>EE 496 · PROJECT SYNTHESIS 6</div>
    <h1>VR Headset Heart &amp; Breathing Sensing</h1>
    <p>A three-month systems-engineering project to measure a VR headset user’s heart rate and breathing rate, then integrate those measurements with the headset. This wiki records the system requirements, concept, trade rationale, and proposed implementation.</p>
    <div class="hero-meta"><span class="hero-chip">Project scope · HR + breathing rate</span><span class="hero-chip">Host system · VR headset</span><span class="hero-chip">Status · Working draft</span></div>
  </section>
  <div class="callout warning"><strong>Design status.</strong> The project scope and section ownership are established. Sensor choices, performance targets, and operating decisions are identified as proposals until the team’s existing HW work confirms them. Source course files remain private.</div>
  <div class="content-heading"><div><h2>Project sections</h2><p>Open a page to review the scope, rationale, and working design record.</p></div></div>
  <div class="section-grid">
    ${card('context','Background & use cases','Project objective, system boundary, and candidate VR wellness, training, and research use cases.','A')}
    ${card('requirements','L0 / L1 requirements','Mission, stakeholder needs, measurable system requirements, subsystem requirements, interfaces, and verification traceability.','F')}
    ${card('concept','Concept & CONOPS','Candidate measurement architecture, user sequence, operational states, and sketch-ready block diagram.','G')}
    ${card('trade','Pugh & utility analysis','A scored comparison of sensor-integration concepts with transparent criteria, weights, evidence, and assumptions.','H')}
    ${card('design','System design','Proposed subsystem architecture, signal flow, interfaces, implementation, and verification hooks.','I')}
  </div>
  <div class="content-heading"><div><h2>Team integration</h2><p>The full outline is indexed by the assigned section owners.</p></div></div>
  <div class="section-grid">
    ${card('sources','Sources & decisions','External engineering literature, standards, and course-source trace notes.','SRC',true)}
    ${card('team','Team & task ownership','All three members and the explicit A–M section split used for the website deliverable.','TEAM',true)}
  </div>`;
}

function context() {
  return `${header('A · BACKGROUND / INTRODUCTION','Project context','A three-month systems-engineering effort to measure a VR headset user’s heart rate and breathing rate and integrate those measurements with the headset.','Fin Do')}
    <div class="two-column">
      <section class="panel"><h2>Mission statement</h2><p>Design and plan a prototype system that acquires heart-rate and breathing-rate information from a person using a VR headset, processes the signals into understandable rate estimates, and presents or transfers those estimates through the headset experience.</p><p>The exact sensor placement and communication path remain design choices for the team to confirm against the HW2 headset reference and HW4 concept.</p>
        <div class="callout"><strong>System boundary.</strong> User physiology, sensing hardware, signal processing, headset integration, user feedback, and optional data logging. The project brief does not specify a medical diagnostic function.</div>
      </section>
      <aside class="panel"><h2>Candidate use cases</h2><div class="sequence">
        <div class="sequence-step"><span class="step-num">1</span><div><strong>VR fitness or training</strong><span>Help a participant or coach see session-level physiological trends while exercising in VR.</span></div></div>
        <div class="sequence-step"><span class="step-num">2</span><div><strong>Research and human factors</strong><span>Synchronize heart and breathing rate with VR events in a consented study.</span></div></div>
        <div class="sequence-step"><span class="step-num">3</span><div><strong>Adaptive experience</strong><span>Explore optional scene pacing or break prompts based on user-approved feedback.</span></div></div>
      </div></aside>
    </div>
    <div class="callout warning"><strong>Use-case boundary.</strong> Candidate applications require stakeholder review. The prototype should not diagnose, treat, or issue emergency alarms, and should present signal quality and limitations clearly.</div>`;
}

function card(key, title, text, tag, teal = false) {
  return `<a class="page-card" href="#${key}"><div class="card-top"><span class="card-icon ${teal ? 'teal' : ''}">${icons[pageMap[key].icon]}</span><span class="card-status">${tag}</span></div><h3>${title}</h3><p>${text}</p></a>`;
}

function requirements() {
  return `${header('F · SYSTEM REQUIREMENTS','L0 / L1 requirements','Proposed, verifiable requirements for measuring heart rate and breathing rate during VR use. Numeric targets below are initial engineering targets for team review, not previously approved project decisions.','Raghavendra Satwik Kapavarapu')}
    <div class="two-column">
      <section class="panel"><h2>Mission and system boundary</h2><p><strong>L0 mission.</strong> Provide a VR-headset user with heart-rate and breathing-rate estimates during a VR session by sensing physiological signals, processing them into rate values with an explicit quality state, and integrating the results with the headset experience.</p><p><strong>System boundary.</strong> User and fit interface, physiological sensor(s), headset motion signal, acquisition and processing software, the HMD interface, on-headset display, and optional user-authorized session log. ECG and a respiratory belt are reference instruments for verification, not baseline product hardware.</p><div class="callout warning"><strong>Provisional targets.</strong> The project brief gives the mission and three-month scope but no quantitative acceptance limits. Confirm these targets against HW2, HW4, and the full Project 2 brief before calling them the team's baseline.</div></section>
      <aside class="panel"><h2>Requirement structure</h2><dl class="info-list"><div class="info-row"><dt>L0</dt><dd>Mission outcome and intended operating context</dd></div><div class="info-row"><dt>L1</dt><dd>System functions, performance, interface, privacy, and usability</dd></div><div class="info-row"><dt>Subsystem</dt><dd>Sensor, signal processing, headset bridge, user interface, and data handling</dd></div><div class="info-row"><dt>Evidence</dt><dd>Each target has a verification method and source or assumption label</dd></div></dl></aside>
    </div>
    <div class="content-heading"><div><h2>L1 system requirements</h2><p>All performance criteria are proposed first-prototype goals; the operating envelope is intentionally explicit.</p></div></div>
    <div class="table-wrap"><table><thead><tr><th>ID</th><th>Requirement</th><th>Rationale / source</th><th>Verification</th><th>Status</th></tr></thead><tbody>
      <tr><td>SYS-01 HR</td><td>For a seated wearer with valid sensor quality, the system shall estimate heart rate over 40–180 bpm with mean absolute error ≤5 bpm against synchronized ECG over a 5-minute session.</td><td>Proposed target. HMD inertial and PPG evidence is strongest in restricted movement [01, 03]; motion robustness must be measured.</td><td>Test; report MAE, bias, 95% limits of agreement, and valid-estimate coverage.</td><td><span class="matrix-skeleton">Proposed</span></td></tr>
      <tr><td>SYS-02 RR</td><td>For a seated wearer following paced breathing with valid signal quality, the system shall estimate breathing rate over 6–30 breaths/min with MAE ≤2 breaths/min against a respiratory belt using a 30-second rolling window.</td><td>Proposed target. Head-worn PPG and inertial respiration are feasible in controlled studies [01, 02, 04], but independent belt-reference validation is required for this prototype.</td><td>Test; compare each 30-second estimate with the belt reference.</td><td><span class="matrix-skeleton">Proposed</span></td></tr>
      <tr><td>SYS-03 Update</td><td>The interface shall refresh valid estimates at least once per second and shall display the analysis-window length and estimate timestamp.</td><td>Frequent screen refresh must not be presented as instantaneous physiology; HR and RR use longer observation windows.</td><td>Demonstration and timestamp analysis.</td><td><span class="matrix-skeleton">Proposed</span></td></tr>
      <tr><td>SYS-04 Quality</td><td>When motion, poor optical contact, or signal quality prevents a valid estimate for three consecutive updates, the interface shall show “unavailable” or “reposition headset” instead of repeating a numeric value as current.</td><td>Prevents artifact-corrupted or stale estimates from appearing trustworthy.</td><td>Test with deliberate headset movement, sensor lift, and signal interruption.</td><td><span class="matrix-skeleton">Proposed</span></td></tr>
      <tr><td>SYS-05 Timing</td><td>The acquisition subsystem shall timestamp PPG and IMU samples on a monotonic clock and align their timestamps within 50 ms.</td><td>Proposed interface target to support motion-artifact rejection and comparison with headset events.</td><td>Inject a shared timing event and measure offset and drift.</td><td><span class="matrix-skeleton">Proposed</span></td></tr>
      <tr><td>SYS-06 Integration</td><td>The system shall transmit HR, RR, quality state, and source timestamp to the HMD application using an interface supported by the HW2 headset design.</td><td>Interface and transport are open until the headset model, SDK, and electrical limits are checked.</td><td>Integration demonstration on the selected HMD.</td><td><span class="matrix-skeleton">Open</span></td></tr>
      <tr><td>SYS-07 Privacy</td><td>Physiological acquisition shall be user initiated; raw data shall remain in volatile local memory by default and be cleared at session end unless the user explicitly enables a documented research log.</td><td>VR motion sensors can reveal heartbeat, breathing, and sensitive traits even when an app is not designed as a health monitor [09].</td><td>Inspection of data flow and session-storage behavior.</td><td><span class="matrix-skeleton">Proposed</span></td></tr>
      <tr><td>SYS-08 Claims</td><td>The interface and project documentation shall identify the output as an estimate and shall not label the prototype as diagnostic, treatment, or emergency-alert equipment.</td><td>The project brief defines measurement and headset integration, not medical-device performance.</td><td>Inspection of UI text and documentation.</td><td><span class="matrix-skeleton">Proposed</span></td></tr>
    </tbody></table></div>
    <div class="content-heading"><div><h2>Subsystem inputs, outputs, interfaces, and behavior</h2><p>Transport details and electrical limits must be reconciled with the actual HW2 headset reference.</p></div></div>
    <div class="table-wrap"><table><thead><tr><th>Subsystem</th><th>Inputs</th><th>Outputs / interface</th><th>Required behavior</th></tr></thead><tbody>
      <tr><td>Forehead or temple PPG (proposed)</td><td>Skin-reflected optical pulse waveform, fit/contact condition, sensor supply.</td><td>Timestamped raw PPG samples to the acquisition processor; candidate internal interface is I²C or SPI on the sensor board.</td><td>Acquire at a proposed ≥100 samples/s; preserve raw samples for processing; expose contact or signal-quality indicators where the selected part supports them.</td></tr>
      <tr><td>HMD IMU</td><td>Three-axis acceleration and angular velocity from the HW2 headset.</td><td>Timestamped motion vector via the supported HMD SDK or local data interface.</td><td>Provide motion context to quality gating and artifact rejection; it is not the primary rate source in the proposed concept.</td></tr>
      <tr><td>Rate-estimation software</td><td>PPG waveform, IMU motion, sample timestamps, and fit/quality values.</td><td>{HR bpm, RR breaths/min, quality state, window end-time, and age-of-data} to the HMD bridge.</td><td>Remove baseline drift and motion artifacts; estimate HR from the pulse signal and RR from respiratory modulation; suppress estimates below quality thresholds.</td></tr>
      <tr><td>HMD bridge and HUD</td><td>Timestamped rate estimates, quality state, user start/stop action.</td><td>In-headset text/trend view; optional research event stream only after consent.</td><td>Show units, timestamp, quality, and unavailable state; do not obscure the main VR task or imply medical diagnosis.</td></tr>
      <tr><td>Verification reference (test only)</td><td>ECG for HR and respiratory inductance or strain-gauge belt for RR, recorded alongside HMD data.</td><td>Time-aligned reference rates and event markers for error analysis.</td><td>Used on the bench or in an approved participant study; not part of the proposed everyday headset assembly.</td></tr>
    </tbody></table></div>
    <div class="content-heading"><div><h2>Subsystem requirements and open interfaces</h2><p>Thresholds below are proposed starting points. Any value that depends on the selected headset remains an explicit design input.</p></div></div>
    <div class="table-wrap"><table><thead><tr><th>ID</th><th>Subsystem requirement</th><th>Verification</th><th>Status / dependency</th></tr></thead><tbody>
      <tr><td>PPG-SR-01</td><td>The optical acquisition path shall provide a timestamped PPG stream at ≥100 samples/s for a 5-minute seated capture and expose a detectable saturation or invalid-sample condition.</td><td>Bench capture; inspect timestamps, dropped samples, clipping, and sensor status.</td><td>Proposed; confirm selected sensor and its ADC/interface.</td></tr>
      <tr><td>PPG-SR-02</td><td>The sensor board shall use an optical wavelength and LED drive level supported by the selected PPG component, with skin-contact and thermal safety limits observed.</td><td>Datasheet review and measured optical/electrical operation; document the selected wavelength and LED current.</td><td>Open; choose part and mount after HW2 geometry and power rails are known.</td></tr>
      <tr><td>IMU-SR-01</td><td>The motion interface shall provide timestamped three-axis acceleration and angular-velocity samples at ≥50 samples/s when the HW2 headset API supports that rate.</td><td>Interface demonstration; measure sample rate, gaps, and timestamp alignment against PPG.</td><td>Proposed; confirm API and supported rate in HW2.</td></tr>
      <tr><td>PROC-SR-01</td><td>The processing subsystem shall return HR, RR, quality state, window end time, and data age; it shall suppress an estimate when the associated signal-quality gate fails.</td><td>Replay labeled signals and inject motion, contact loss, and stale-data cases.</td><td>Proposed; estimator thresholds require reference-data tuning.</td></tr>
      <tr><td>UI-SR-01</td><td>The headset interface shall display estimate names, units, timestamps, quality/unavailable state, and start/stop control without presenting an estimate as diagnostic advice.</td><td>Inspection and usability walk-through against representative valid, stale, and invalid states.</td><td>Proposed; implement with the selected HMD SDK.</td></tr>
      <tr><td>ELEC-SR-01</td><td>Any add-on sensor board shall operate only from documented HW2 supply rails and shall remain within the approved voltage, peak-current, and total power budget.</td><td>Review headset electrical documentation and component datasheets; measure rail voltage and peak/average current on the bench.</td><td>Open gate; numeric limits cannot be set until HW2 model and available power are confirmed.</td></tr>
    </tbody></table></div>
    <div class="callout"><strong>Traceability note.</strong> Proposed PPG and IMU rates and display behavior are engineering targets. HW2 will determine actual sensor mount, power rail, added mass allowance, SDK, and internal transport; those details should become controlled requirement revisions.</div>`;
}

function concept() {
  return `${header('G · CONCEPT / SKETCH / CONOPS','Proposed concept and operating story','A candidate HMD-integrated optical sensing concept for team review. The sketch reflects the current brief; HW4 may contain a previously selected design that supersedes it.','Raghavendra Satwik Kapavarapu')}
    <div class="two-column"><section class="panel"><h2>Concept statement</h2><p>Add a removable forehead or temple PPG module to the VR headset facial interface and use the HMD IMU as a motion-quality reference. The PPG waveform supplies the direct pulse signal for HR and an exploratory respiration-modulated signal for RR. The headset app receives only timestamped estimates and quality flags.</p><p>A separate ECG and respiratory belt serve as verification references during the prototype study. They are not assumed to be part of the final headset assembly.</p><div class="callout warning"><strong>Proposed, not adopted.</strong> Headset-integrated PPG has been demonstrated for HR in low-motion VR; the best published accuracy still depends on fit and movement. PPG-derived RR needs independent belt validation.</div></section><aside class="panel"><h2>CONOPS user sequence</h2><div class="sequence">
      <div class="sequence-step"><span class="step-num">1</span><div><strong>Fit and opt in</strong><span>User adjusts the headset, starts sensing, and sees sensor fit/quality status before estimates appear.</span></div></div>
      <div class="sequence-step"><span class="step-num">2</span><div><strong>Acquire baseline</strong><span>Sensor board samples PPG while the HMD IMU supplies motion context; software checks signal quality.</span></div></div>
      <div class="sequence-step"><span class="step-num">3</span><div><strong>Estimate rates</strong><span>HR is estimated from pulse activity; RR from slower respiratory modulation over a longer rolling window.</span></div></div>
      <div class="sequence-step"><span class="step-num">4</span><div><strong>Show or suppress</strong><span>Valid estimates appear with units and timestamp. Motion or poor fit changes the display to unavailable.</span></div></div>
      <div class="sequence-step"><span class="step-num">5</span><div><strong>Stop and clear</strong><span>User ends sensing; raw buffers clear unless explicit research logging was enabled.</span></div></div>
    </div></aside></div>
    <div class="content-heading"><div><h2>Concept block sketch</h2><p>Solid boxes are the proposed product path; the dashed reference box is for verification only.</p></div></div>
    <div class="diagram-shell"><svg class="system-svg" viewBox="0 0 940 330" role="img" aria-labelledby="concept-svg-title concept-svg-desc"><title id="concept-svg-title">VR physiology sensing concept</title><desc id="concept-svg-desc">Headset contact PPG and headset motion data feed quality-gated heart and breathing rate software, which sends estimates to a VR overlay. ECG and a respiration belt are used only as validation references.</desc><defs><marker id="arr" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 Z" fill="#438a98"/></marker></defs>
      <rect class="svg-node" x="20" y="45" width="185" height="75" rx="12"/><text class="svg-title" x="112" y="76" text-anchor="middle">User + HMD fit</text><text class="svg-sub" x="112" y="98" text-anchor="middle">skin contact · motion · consent</text>
      <rect class="svg-node" x="255" y="35" width="185" height="75" rx="12"/><text class="svg-title" x="347" y="66" text-anchor="middle">Forehead / temple PPG</text><text class="svg-sub" x="347" y="88" text-anchor="middle">pulse waveform · timestamp</text>
      <rect class="svg-node" x="255" y="165" width="185" height="75" rx="12"/><text class="svg-title" x="347" y="196" text-anchor="middle">HMD IMU</text><text class="svg-sub" x="347" y="218" text-anchor="middle">motion reference · quality gate</text>
      <rect class="svg-node svg-accent" x="505" y="92" width="195" height="88" rx="12"/><text class="svg-title svg-light" x="602" y="128" text-anchor="middle">Signal processing</text><text class="svg-sub svg-light" x="602" y="151" text-anchor="middle">HR + RR · confidence · time</text>
      <rect class="svg-node" x="755" y="92" width="165" height="88" rx="12"/><text class="svg-title" x="837" y="128" text-anchor="middle">VR app / HUD</text><text class="svg-sub" x="837" y="151" text-anchor="middle">rates · units · status</text>
      <rect class="svg-node svg-reference" x="505" y="230" width="195" height="66" rx="12"/><text class="svg-title" x="602" y="258" text-anchor="middle">ECG + respiration belt</text><text class="svg-sub" x="602" y="279" text-anchor="middle">test reference only</text>
      <line class="svg-arrow" x1="205" y1="82" x2="255" y2="76" marker-end="url(#arr)"/><line class="svg-arrow" x1="440" y1="76" x2="505" y2="116" marker-end="url(#arr)"/><line class="svg-arrow" x1="440" y1="202" x2="505" y2="156" marker-end="url(#arr)"/><line class="svg-arrow" x1="700" y1="136" x2="755" y2="136" marker-end="url(#arr)"/><line class="svg-arrow svg-dash" x1="602" y1="230" x2="602" y2="180" marker-end="url(#arr)"/>
    </svg></div>
    <div class="callout"><strong>HW4 reconciliation.</strong> Replace or refine this proposed sketch to match the team's prior HW4 concept and show the actual headset model, if specified there.</div>`;
}

function trade() {
  return `${header('H · DECISION ANALYSIS','Pugh matrix & utility analysis','Compare candidate sensor architectures against explicit system goals. The matrix is a proposed analysis; the team’s HW4 decision takes precedence when available.','Raghavendra Satwik Kapavarapu')}
    <section class="panel" style="margin-top:26px"><h2>Candidate concepts</h2><div class="info-list">
      <div class="info-row"><dt>A · Hybrid HMD</dt><dd>Forehead/temple contact PPG for HR and experimental PPG-derived RR; HMD IMU supplies motion quality and artifact context.</dd></div>
      <div class="info-row"><dt>B · IMU only</dt><dd>Use the headset accelerometer/gyroscope to infer cardiac and respiratory motion with no added physiological sensor.</dd></div>
      <div class="info-row"><dt>C · Chest reference</dt><dd>Pair ECG and respiratory-inductance/strain belt with the headset app for direct comparative measurements.</dd></div>
      <div class="info-row"><dt>D · Remote PPG</dt><dd>Add a close-range camera pointed at cheek/ear skin; estimate HR without skin contact.</dd></div>
    </div><div class="callout warning"><strong>Important distinction.</strong> C is a strong verification/reference architecture, but its extra wearable burden makes it less attractive as the integrated HMD product. This scoring treats it as a viable sensor path, not just test equipment.</div></section>
    <div class="content-heading"><div><h2>Pugh matrix</h2><p>Datum: B, existing HMD IMU only. “+” is better than datum, “0” similar or uncertain, and “−” worse for the criterion.</p></div></div>
    <div class="table-wrap"><table><thead><tr><th>Criterion</th><th>A · PPG + IMU</th><th>B · IMU only (datum)</th><th>C · ECG + respiration belt</th><th>D · camera rPPG</th></tr></thead><tbody>
      <tr><td>HR measurement evidence</td><td>+ · headset PPG has ECG-referenced feasibility</td><td>0 · motion-derived HR validated mainly at rest</td><td>+ · direct ECG reference channel</td><td>0 · early HMD study compared with wrist PPG, not ECG</td></tr>
      <tr><td>RR measurement evidence</td><td>0 · PPG modulation is promising; independent validation is limited</td><td>0 · respiration feasibility varies strongly by posture and stillness</td><td>+ · belt senses torso expansion directly</td><td>− · HMD camera study does not establish RR</td></tr>
      <tr><td>Movement / artifact handling</td><td>+ · IMU can gate PPG when motion corrupts optical signal</td><td>− · head movement is itself the measured signal</td><td>+ · torso references are less tied to head motion</td><td>0 · early dynamic-VR feasibility, limited agreement data</td></tr>
      <tr><td>HMD integration</td><td>+ · sensor can be mounted in a removable face pad</td><td>+ · uses existing headset sensors</td><td>− · strap setup and wireless/app integration required</td><td>0 · camera and compute module add integration work</td></tr>
      <tr><td>Comfort and setup</td><td>0 · no extra body-worn strap; face pressure and fit need evaluation</td><td>+ · no additional contact sensor</td><td>− · adds chest/respiration strap</td><td>+ · no direct skin-contact sensor</td></tr>
      <tr><td>Privacy surface</td><td>+ · no camera imagery, though physiology remains sensitive</td><td>0 · motion data can still reveal vital signs</td><td>0 · explicit physiological stream still needs consent</td><td>− · camera images add identifiable visual data</td></tr>
    </tbody></table></div>
    <div class="content-heading"><div><h2>Weighted utility analysis</h2><p>Scale: 1 = poor fit, 3 = acceptable with mitigation, 5 = strong fit. Weighted utility = Σ (criterion weight × concept score).</p></div></div>
    <div class="table-wrap"><table><thead><tr><th>Criterion</th><th>Weight</th><th>A</th><th>B</th><th>C</th><th>D</th><th>Scoring basis</th></tr></thead><tbody>
      <tr><td>Combined HR/RR evidence</td><td>0.25</td><td>4</td><td>2</td><td>5</td><td>3</td><td>Direct reference and independent validation matter most.</td></tr>
      <tr><td>Movement robustness</td><td>0.15</td><td>3</td><td>1</td><td>4</td><td>3</td><td>Artifact sensitivity during VR use.</td></tr>
      <tr><td>HMD integration</td><td>0.25</td><td>4</td><td>5</td><td>2</td><td>2</td><td>Mountability and supported data interface.</td></tr>
      <tr><td>Comfort / setup burden</td><td>0.15</td><td>3</td><td>5</td><td>2</td><td>4</td><td>Wear burden and fit change.</td></tr>
      <tr><td>Prototype cost / complexity</td><td>0.10</td><td>3</td><td>5</td><td>3</td><td>2</td><td>Parts, calibration, processing, and integration effort.</td></tr>
      <tr><td>Data minimization</td><td>0.10</td><td>4</td><td>2</td><td>3</td><td>1</td><td>Avoids camera capture and limits raw-data exposure.</td></tr>
      <tr><td><strong>Total utility / 5</strong></td><td><strong>1.00</strong></td><td><strong>3.60</strong></td><td><strong>3.35</strong></td><td><strong>3.25</strong></td><td><strong>2.60</strong></td><td>Preliminary engineering judgment.</td></tr>
    </tbody></table></div>
    <div class="two-column"><section class="panel"><h2>Proposed decision</h2><p>Prototype A as the integrated HMD concept, while using C as the ECG/respiration reference during verification. Keep B as a low-cost artifact/context channel, not the sole measurement source. Treat D as a research comparator only because it adds camera privacy and RR evidence is missing.</p><p>Headset PPG for HR is supported by low-motion studies; movement and fit still affect accuracy. PPG-derived RR is promising but requires independent belt comparison.</p></section><section class="panel"><h2>Sensitivity check</h2><p>Shift 0.125 weight from HMD integration to combined measurement validity (weights: 0.375, 0.15, 0.125, 0.15, 0.10, 0.10; total 1.00). Utilities become A 3.60, B 2.98, C 3.63, and D 2.73. C narrowly outranks A, so the recommendation depends on how strongly the team prioritizes a self-contained HMD over measurement confidence.</p><p>The numerical scores and weights are proposals for team review, not measured outcomes.</p></section></div>`;
}

function design() {
  return `${header('I · IMPLEMENTATION','Proposed system design','Build a modular HMD sensing path that separates the physiological signal, motion-quality signal, rate estimators, headset interface, and optional log. Reconcile exact mounting and transport with HW2 before procurement.','Raghavendra Satwik Kapavarapu')}
    <div class="content-heading"><div><h2>Subsystem interaction</h2><p>ECG and respiratory belt are shown as verification references, not everyday product components.</p></div></div>
    <div class="diagram-shell"><svg class="system-svg" viewBox="0 0 940 330" role="img" aria-labelledby="design-svg-title design-svg-desc"><title id="design-svg-title">Proposed VR physiology system architecture</title><desc id="design-svg-desc">PPG and headset IMU feed synchronized signal processing. Quality-gated HR and RR estimates go to a headset bridge and HUD. Optional local research logging requires user consent. ECG and respiration belt provide test references.</desc><defs><marker id="arr2" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto"><path d="M0,0 L9,4.5 L0,9 Z" fill="#438a98"/></marker></defs>
      <rect class="svg-node" x="20" y="40" width="185" height="75" rx="12"/><text class="svg-title" x="112" y="71" text-anchor="middle">HMD PPG module</text><text class="svg-sub" x="112" y="93" text-anchor="middle">pulse + respiratory modulation</text>
      <rect class="svg-node" x="20" y="155" width="185" height="75" rx="12"/><text class="svg-title" x="112" y="186" text-anchor="middle">HMD IMU</text><text class="svg-sub" x="112" y="208" text-anchor="middle">motion / artifact reference</text>
      <rect class="svg-node" x="255" y="84" width="190" height="80" rx="12"/><text class="svg-title" x="350" y="116" text-anchor="middle">Timestamp + preprocess</text><text class="svg-sub" x="350" y="139" text-anchor="middle">filter · contact · motion quality</text>
      <rect class="svg-node svg-accent" x="500" y="84" width="190" height="80" rx="12"/><text class="svg-title svg-light" x="595" y="116" text-anchor="middle">Rate estimators</text><text class="svg-sub svg-light" x="595" y="139" text-anchor="middle">HR pulse · RR modulation · gate</text>
      <rect class="svg-node" x="745" y="40" width="175" height="75" rx="12"/><text class="svg-title" x="832" y="71" text-anchor="middle">HMD bridge / HUD</text><text class="svg-sub" x="832" y="93" text-anchor="middle">value · unit · status · age</text>
      <rect class="svg-node" x="745" y="155" width="175" height="75" rx="12"/><text class="svg-title" x="832" y="186" text-anchor="middle">Opt-in session log</text><text class="svg-sub" x="832" y="208" text-anchor="middle">local, temporary, user controlled</text>
      <rect class="svg-node svg-reference" x="500" y="250" width="190" height="62" rx="12"/><text class="svg-title" x="595" y="276" text-anchor="middle">ECG + respiration belt</text><text class="svg-sub" x="595" y="297" text-anchor="middle">ground truth during tests</text>
      <line class="svg-arrow" x1="205" y1="78" x2="255" y2="110" marker-end="url(#arr2)"/><line class="svg-arrow" x1="205" y1="192" x2="255" y2="142" marker-end="url(#arr2)"/><line class="svg-arrow" x1="445" y1="124" x2="500" y2="124" marker-end="url(#arr2)"/><line class="svg-arrow" x1="690" y1="108" x2="745" y2="78" marker-end="url(#arr2)"/><line class="svg-arrow" x1="690" y1="142" x2="745" y2="192" marker-end="url(#arr2)"/><line class="svg-arrow svg-dash" x1="595" y1="250" x2="595" y2="164" marker-end="url(#arr2)"/>
    </svg></div>
    <div class="content-heading"><div><h2>Implementation blocks</h2><p>Proposed interfaces and subsystem behaviors for the three-month prototype plan.</p></div></div>
    <div class="section-grid">
      <article class="page-card"><div class="card-top"><span class="card-icon">${icons.requirements}</span><span class="card-status">Hardware</span></div><h3>Optical acquisition</h3><p>Mount a reflective PPG module in a removable forehead/temple pad. Start at a proposed 100 Hz, record the selected wavelength and LED drive, and provide contact-quality feedback. Explore cross-polarized optics only as a variant; the recent VR study found improved HR bias but substantially lower received IR light.</p></article>
      <article class="page-card"><div class="card-top"><span class="card-icon teal">${icons.design}</span><span class="card-status">Motion</span></div><h3>Artifact reference</h3><p>Read the headset IMU through the HW2-supported API. Use motion energy and gyro magnitude to qualify windows and assist artifact rejection. Do not assume motion-only estimates are reliable during active play.</p></article>
      <article class="page-card"><div class="card-top"><span class="card-icon">${icons.trade}</span><span class="card-status">Software</span></div><h3>Signal pipeline</h3><p>Timestamp, detrend, band-limit, and assess signal quality. Estimate HR from pulse peaks or the dominant pulse frequency; estimate RR from slower PPG amplitude/baseline/interval modulation over a longer window. Return estimate, timestamp, window duration, and quality state.</p></article>
      <article class="page-card"><div class="card-top"><span class="card-icon teal">${icons.team}</span><span class="card-status">HMD interface</span></div><h3>HUD and data controls</h3><p>Display “HR estimate” in bpm and “breathing rate estimate” in breaths/min with a quality/status label. Add a user start/stop control, consent notice, and opt-in research logging; default to local, session-only processing.</p></article>
    </div>
    <div class="two-column"><section class="panel"><h2>Key implementation choices</h2><ul class="check-list"><li>Use a stable skin-contact location and fit check for optical PPG.</li><li>Start with a 20-second HR window and 30-second RR window, refreshed once per second; tune from reference-test results.</li><li>Use the IMU as an artifact/quality input. Hold or suppress rates during motion rather than filling gaps with an unsupported value.</li><li>Validate HR against ECG and RR against a respiratory belt; correlation alone is not an acceptance metric.</li><li>Run offline analysis first, then implement causal live filters; offline zero-phase filtering cannot be used as a real-time method.</li></ul></section><aside class="panel"><h2>Open hardware decisions</h2><dl class="info-list"><div class="info-row"><dt>Headset</dt><dd>Exact HW2 model, SDK, and mount geometry</dd></div><div class="info-row"><dt>Power</dt><dd>Allowed rail, peak current, and available budget</dd></div><div class="info-row"><dt>Optics</dt><dd>Wavelength, detector, shielding, fit range</dd></div><div class="info-row"><dt>Transport</dt><dd>Internal bus, wired interface, or BLE bridge</dd></div><div class="info-row"><dt>Acceptance</dt><dd>Ratify the proposed targets on the Requirements page</dd></div></dl></aside></div>
    <div class="callout warning"><strong>Measurement limitation.</strong> Head-worn PPG and IMU studies largely use small samples and controlled or low-motion conditions. No sensor choice is claimed to work during unrestricted VR motion until the prototype is compared with ECG and a respiratory reference.</div>`;
}

function sources() {
  return `${header('TRACEABILITY','Sources & assumptions','Separate project facts, research evidence, proposed targets, and decisions still awaiting the HW2/HW4 source material.','Project team')}
    <div class="two-column"><section class="panel"><h2>Project source basis</h2><p>The Project 2 brief sets the scope: a three-month systems-engineering plan to measure a VR headset user’s HR and breathing rate and integrate both measurements with the headset. The EE496 Project Synthesis draft supplies the A–M outline and ownership split. Its draft contains no selected sensor, quantitative target, or adopted concept.</p><p>The course documents are private working sources. The public repository contains the authored wiki only; no raw course file is uploaded or linked.</p></section><aside class="panel"><h2>Evidence labels</h2><dl class="info-list"><div class="info-row"><dt>Brief fact</dt><dd>Directly stated in the Project 2 scope.</dd></div><div class="info-row"><dt>Published evidence</dt><dd>Supported by the linked paper; its test conditions are included.</dd></div><div class="info-row"><dt>Proposed target</dt><dd>Initial requirement or score for team confirmation.</dd></div><div class="info-row"><dt>Open decision</dt><dd>Needs HW2/HW4 or stakeholder confirmation.</dd></div></dl></aside></div>
    <div class="content-heading"><div><h2>Research references</h2><p>These studies inform the candidate design; their limitations are carried into the requirements and trade analysis.</p></div></div>
    <div class="source-list">
      ${sourceItem('01','Head-worn inertial sensing','Floris et al. (2020), “Feasibility of Heart Rate and Respiratory Rate Estimation by Inertial Sensors Embedded in a Virtual Reality Headset.” Sitting HR bias −1.6 bpm with 95% limits of agreement ±5.4 bpm; performance depended on posture and stillness.','https://doi.org/10.3390/s20247168')}
      ${sourceItem('02','Head-mounted PPG and references','Hernández et al. (2014), “BioGlass: Physiological parameter estimation using a head-mounted wearable device.” In 12 participants, reported HR MAE 0.83 bpm and RR MAE 1.18 breaths/min across controlled still postures, using ECG and chest-belt references; these results do not establish performance in active VR.','https://doi.org/10.4108/icst.mobihealth.2014.257219')}
      ${sourceItem('03','HMD-integrated forehead PPG','Gnacek et al. (2020), “Heart Rate Detection from the Supratrochlear Vessels using a Virtual Reality Headset integrated PPG Sensor.” ECG comparison supported feasibility in sitting and standing with limited movement; interactive VR performance remained future work.','https://doi.org/10.1145/3395035.3425323')}
      ${sourceItem('04','PPG-derived breathing rate','Stankoski et al. (2022), “Breathing Rate Estimation from Head-Worn Photoplethysmography Sensor Data Using Machine Learning.” Reports 1.38 breaths/min MAE with 20-second windows and motion-quality features; independent respiratory-reference accuracy during active VR remains unestablished.','https://doi.org/10.3390/s22062079')}
      ${sourceItem('05','Respiration reference and PPG site','Hartmann et al. (2019), “Toward Accurate Extraction of Respiratory Frequency From the Photoplethysmogram: Effect of Measurement Site.” Compared PPG-derived respiration at six body sites against a chest respiratory belt; accuracy varied with site and breathing pattern.','https://doi.org/10.3389/fphys.2019.00732')}
      ${sourceItem('06','Temple PPG under VR movement','Alshehhi et al. (2026), “Cross-polarised temple photoplethysmography for motion-robust and equitable cardiovascular sensing in virtual reality.” ECG-referenced temple PPG improved HR bias during free head movement, but was not an integrated real-time headset test.','https://doi.org/10.1364/BOE.609878')}
      ${sourceItem('07','Contactless HMD camera PPG','Shin et al. (2025), “A Novel HMD-Mounted Contactless Proxi-rPPG Sensor for Emotion Recognition in Free-Moving VR Environments.” Demonstrated a cheek/ear camera prototype; comparison used wrist PPG and did not establish RR or independent ECG agreement.','https://doi.org/10.1145/3714394.3754394')}
      ${sourceItem('08','Biometric sensing integration','Gnacek et al. (2022), “emteqPRO—Fully Integrated Biometric Sensing Array for Non-Invasive Biomedical Research in Virtual Reality.” Describes multi-sensor HMD research integration, Unity SDK use, and synchronization burdens.','https://doi.org/10.3389/frvir.2022.781218')}
      ${sourceItem('09','Privacy risk from motion sensors','Zhang et al. (2023), “FaceReader: Unobtrusively Mining Vital Signs and Vital Sign Embedded Sensitive Info via AR/VR Motion Sensors.” Demonstrates that HMD motion streams can reveal breathing, heartbeat, and sensitive traits; supports opt-in sensing and local data minimization.','https://doi.org/10.1145/3576915.3623102')}
    </div>
    <div class="content-heading"><div><h2>Candidate engineering standards</h2><p>Dave owns the final standards applicability section; these are starting points for team review.</p></div></div>
    <div class="source-list">
      ${sourceItem('S1','ISO/IEC/IEEE 29148:2018','Requirements engineering processes, requirement statements, and traceability. Candidate basis for the L0/L1 and subsystem requirement structure.','https://www.iso.org/standard/72089.html')}
      ${sourceItem('S2','ISO/IEC/IEEE 15288:2023','System life-cycle processes. Candidate framework for requirements, architecture, integration, verification, validation, and transition planning.','https://www.iso.org/standard/81702.html')}
      ${sourceItem('S3','ISO 9241-210:2019','Human-centred design for interactive systems. Relevant to consent, overlay clarity, fit checks, and user feedback; applicability to the course prototype should be reviewed.','https://www.iso.org/standard/77520.html')}
      ${sourceItem('S4','NIST Privacy Framework','Privacy risk-management guidance for handling physiological and motion-derived data.','https://www.nist.gov/privacy-framework')}
    </div>`;
}

function sourceItem(index,title,description,url) {
  return `<a class="source-item source-link" href="${url}" target="_blank" rel="noopener noreferrer"><span class="source-index">${index}</span><span><strong>${title}</strong><span>${description}</span></span></a>`;
}

function team() {
  return `${header('TEAM · PROJECT SYNTHESIS 6','Team & task ownership','The website names all three project members and labels the deliverable sections each person owns. Only section ownership is listed; no private contact details are published.','Project team')}
    <section class="panel" style="margin-top:26px"><h2>Member assignments</h2>
      <div class="table-wrap"><table><thead><tr><th>Member</th><th>Assignment label</th><th>Owned sections</th></tr></thead><tbody>
        <tr><td>Fin Do</td><td>Sections A–E</td><td>Background / introduction; team profiles; team charter; project plan; stakeholder analysis.</td></tr>
        <tr><td>Raghavendra Satwik Kapavarapu</td><td>Project Synthesis 6 · Satwik</td><td>Requirements; concept description, sketch, and CONOPS; Pugh matrix and utility analysis; system design.</td></tr>
        <tr><td>David Adam Kras</td><td>Sections J–M · Dave</td><td>Test plan; failure modes and mitigation strategies; real-world constraints; engineering standards.</td></tr>
      </tbody></table></div>
    </section>
    <div class="content-heading"><div><h2>Assignment page index</h2><p>Owner labels reflect the project outline.</p></div></div>
    <div class="section-grid">
      ${plainCard('A–E · Fin Do','Owner: Fin Do','Background, team profiles, charter, project plan, and stakeholder analysis.')}
      ${plainCard('F–I · Satwik','Owner: Raghavendra Satwik Kapavarapu','Requirements, concept / CONOPS, Pugh and utility analysis, and system design.')}
      ${plainCard('J–M · David Adam Kras','Owner: David Adam Kras','Test plan, project and team failure mitigation, real-world constraints, and standards.')}
    </div>
    <div class="callout"><strong>Team decision record.</strong> This page records the assignment split only. It does not infer managerial, budget, software, or hardware roles that the team has not documented.</div>`;
}

function plainCard(title, owner, text) {
  return `<article class="page-card"><div class="card-top"><span class="card-icon teal">${icons.team}</span><span class="card-status">Index</span></div><h3>${title}</h3><p><strong>${owner}.</strong> ${text}</p></article>`;
}

const renderers = { overview, context, requirements, concept, trade, design, sources, team };

function render() {
  const key = location.hash.replace('#', '') || 'overview';
  const page = pageMap[key] ? key : 'overview';
  document.title = `${pageMap[page].label} · EE 496 VR Physiology Wiki`;
  breadcrumb.textContent = pageMap[page].label;
  content.innerHTML = renderers[page]();
  document.querySelectorAll('.nav-link').forEach(link => {
    const active = link.dataset.page === page;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
  });
  content.focus({ preventScroll: true });
}

nav.innerHTML = navMarkup();
window.addEventListener('hashchange', render);
render();
