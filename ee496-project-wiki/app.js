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
  requirements: { label: 'Requirements', icon: 'requirements', owner: 'Satwik' },
  concept: { label: 'Concept & CONOPS', icon: 'concept', owner: 'Satwik' },
  trade: { label: 'Pugh & Utility Analysis', icon: 'trade', owner: 'Satwik' },
  design: { label: 'System Design', icon: 'design', owner: 'Satwik' },
  sources: { label: 'Sources & decisions', icon: 'sources' },
  team: { label: 'Team workspace', icon: 'team' }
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
    <div class="page-header-meta"><span class="meta-tag"><b>${owner || 'Project team'}</b> · owner</span><span class="meta-tag">Content follows course source files</span></div>
  </header>`;
}

function emptyState(title, description) {
  return `<div class="empty-state"><strong>${title}</strong><p>${description}</p></div>`;
}

function overview() {
  return `<section class="hero">
    <div class="eyebrow"><span class="eyebrow-mark"></span>EE 496 · TEAM DELIVERABLE</div>
    <h1>Project Wiki</h1>
    <p>A living record of the project mission, requirements, concept, trade decisions, and system design. The scope and technical content will follow the team’s established project and course work.</p>
    <div class="hero-meta"><span class="hero-chip">Current scope · Satwik’s sections</span><span class="hero-chip">Format · Living wiki</span><span class="hero-chip">Status · Draft in progress</span></div>
  </section>
  <div class="callout warning"><strong>Draft status.</strong> Project-specific claims, numerical targets, and design choices are being tied to the course source material. The raw course export is excluded from this site.</div>
  <div class="content-heading"><div><h2>Project sections</h2><p>Open a page to see its scope and the evidence it will contain.</p></div></div>
  <div class="section-grid">
    ${card('requirements','L0 / L1 requirements','Mission, stakeholder needs, measurable system requirements, subsystem requirements, interfaces, use cases, and traceability.','01')}
    ${card('concept','Concept & CONOPS','The selected concept, visual sketch, operating scenario, user interactions, and mission phases.','02')}
    ${card('trade','Pugh & utility analysis','A sourced comparison of alternatives, selection criteria, weighted scoring, and sensitivity checks.','03')}
    ${card('design','System design','Subsystem architecture, interfaces, implementation choices, and design rationale.','04')}
  </div>
  <div class="content-heading"><div><h2>How this wiki will be grounded</h2><p>Course documents remain the source of project-specific facts.</p></div></div>
  <div class="section-grid">
    ${card('sources','Sources & decisions','A review trail for the packet, external engineering references, and decisions tied to evidence.','SRC',true)}
    ${card('team','Team workspace','Integration notes and places for the other owners’ assigned project pages.','TEAM',true)}
  </div>`;
}

function card(key, title, text, tag, teal = false) {
  return `<a class="page-card" href="#${key}"><div class="card-top"><span class="card-icon ${teal ? 'teal' : ''}">${icons[pageMap[key].icon]}</span><span class="card-status">${tag}</span></div><h3>${title}</h3><p>${text}</p></a>`;
}

function requirements() {
  return `${header('F · SYSTEM REQUIREMENTS','Requirements','Translate the mission and stakeholder needs into verifiable system and subsystem requirements. The final page will include interfaces, behaviors, use cases, and evidence-based trade notes.','Satwik')}
    <div class="two-column">
      <section class="panel"><h2>Planned requirements baseline</h2><p>Once the packet is available, this page will state the project mission and operating boundary, then trace each requirement to its source and verification method.</p>
        <ul class="check-list"><li>L0 mission and system-level outcomes</li><li>L1 system functional and non-functional requirements</li><li>Subsystem requirements with units, conditions, and acceptance limits</li><li>Hardware and software inputs, outputs, interfaces, and behaviors</li><li>Use cases and requirement traceability</li></ul>
        <div class="callout warning"><strong>Source discipline.</strong> Numerical thresholds and product behavior will be traced to the project brief, HW assignments, or an explicitly labeled engineering assumption.</div>
      </section>
      <aside class="panel"><h2>Requirement quality checks</h2><dl class="info-list"><div class="info-row"><dt>Precise</dt><dd>One clear, testable obligation per statement</dd></div><div class="info-row"><dt>Verifiable</dt><dd>Inspection, analysis, demonstration, or test</dd></div><div class="info-row"><dt>Traceable</dt><dd>Linked to source need and design element</dd></div><div class="info-row"><dt>Controlled</dt><dd>Units, operating conditions, owner, and revision</dd></div></dl></aside>
    </div>
    <div class="content-heading"><div><h2>Subsystem boundary and interfaces</h2><p>The blocks below are a structure only; subsystem names and flow labels will be replaced with the actual project architecture.</p></div></div>
    <div class="diagram-shell"><div class="diagram"><div class="diagram-node"><strong>Input / user context</strong><small>Mission need · environment · user actions</small></div><div class="diagram-flow" aria-label="flows into">→</div><div class="diagram-node"><strong>System under design</strong><small>Actual subsystem set pending source review</small></div><div class="diagram-flow" aria-label="flows to">→</div><div class="diagram-node primary"><strong>Verified output</strong><small>Measurable outcome tied to requirements</small></div></div></div>
    ${emptyState('Baseline details are being assembled','This page will record the project mission, stakeholder needs, design constraints, and existing HW requirements with trace links to their source material.')}`;
}

function concept() {
  return `${header('G · OPERATING CONCEPT','Concept description & CONOPS','Describe the chosen product concept and show how it is used across the mission lifecycle, from setup through operation and recovery.','Satwik')}
    <div class="two-column"><section class="panel"><h2>Concept record</h2><p>The final concept description will be anchored to the idea already selected for the project, including decisions and sketches from HW 4 when present.</p><ul class="check-list"><li>Product purpose, users, and use environment</li><li>Key physical and software elements</li><li>Setup, normal operation, exception handling, and shutdown</li><li>Human interactions and system boundaries</li></ul></section><aside class="panel"><h2>CONOPS structure</h2><div class="sequence"><div class="sequence-step"><span class="step-num">1</span><div><strong>Prepare</strong><span>Entry conditions, setup, and readiness checks</span></div></div><div class="sequence-step"><span class="step-num">2</span><div><strong>Operate</strong><span>User actions, system response, and feedback</span></div></div><div class="sequence-step"><span class="step-num">3</span><div><strong>Respond</strong><span>Abnormal conditions and safe recovery</span></div></div><div class="sequence-step"><span class="step-num">4</span><div><strong>Close out</strong><span>Shutdown, data handling, and maintenance</span></div></div></div></aside></div>
    <div class="content-heading"><div><h2>Sketch & user scenario</h2><p>Concept art and the primary scenario will be added from HW 4 and project materials.</p></div></div>
    ${emptyState('Concept evidence is waiting for the course files','I’ll use the existing project concept if the packet defines one. If it contains multiple options, the selected concept and its rationale will be made explicit rather than choosing a new project.')}`;
}

function trade() {
  return `${header('H · DECISION ANALYSIS','Pugh matrix & utility analysis','Make the concept decision visible: alternatives, criteria, scoring anchors, weights, evidence, and the effect of reasonable weight changes.','Satwik')}
    <section class="panel" style="margin-top:26px"><h2>Comparison basis</h2><p>The alternatives and decision criteria will be taken from the existing concept work and project constraints. Scores will be justified with references or labeled estimates, not presented as measured facts without evidence.</p>
      <div class="table-wrap"><table><thead><tr><th>Criterion</th><th>Basis / units</th><th>Weight</th><th>Concept A</th><th>Concept B</th><th>Concept C</th><th>Evidence</th></tr></thead><tbody>
      <tr><td>Criteria from project</td><td>To be defined from stakeholder needs</td><td><span class="matrix-skeleton">TBD</span></td><td><span class="matrix-skeleton">TBD</span></td><td><span class="matrix-skeleton">TBD</span></td><td><span class="matrix-skeleton">TBD</span></td><td>Source-linked</td></tr>
      <tr><td>Engineering feasibility</td><td>Prototype, resources, and schedule fit</td><td><span class="matrix-skeleton">TBD</span></td><td><span class="matrix-skeleton">TBD</span></td><td><span class="matrix-skeleton">TBD</span></td><td><span class="matrix-skeleton">TBD</span></td><td>Source-linked</td></tr>
      <tr><td>User and safety impact</td><td>Project-specific measure</td><td><span class="matrix-skeleton">TBD</span></td><td><span class="matrix-skeleton">TBD</span></td><td><span class="matrix-skeleton">TBD</span></td><td><span class="matrix-skeleton">TBD</span></td><td>Source-linked</td></tr>
      </tbody></table></div>
      <div class="callout warning"><strong>Scoring is intentionally blank.</strong> A credible matrix needs the actual candidate concepts, stakeholder priorities, and HW 4 context from the course packet.</div>
    </section>
    <div class="two-column"><section class="panel"><h2>Pugh method</h2><p>Use a clearly identified datum concept. Score each alternative relative to the datum (better, same, worse) for each criterion, explain non-obvious judgments, and compare the net results.</p></section><section class="panel"><h2>Utility method</h2><p>Define a consistent scale, criterion weights that sum to 1.0, score each candidate against evidence, calculate weighted utility, and check whether the ranking changes under plausible weight adjustments.</p></section></div>`;
}

function design() {
  return `${header('I · IMPLEMENTATION','System design','Turn the selected concept into a buildable architecture with explicit hardware, software, interfaces, data or energy flows, and justified implementation choices.','Satwik')}
    <div class="content-heading"><div><h2>Architecture view</h2><p>Placeholder boundary; the real subsystem decomposition will follow the project materials.</p></div></div>
    <div class="diagram-shell"><div class="diagram"><div class="diagram-node"><strong>Subsystem A</strong><small>Inputs · outputs · interface pending</small></div><div class="diagram-flow" aria-label="interface">↔</div><div class="diagram-node primary"><strong>Core system</strong><small>Mission behavior pending source review</small></div><div class="diagram-node"><strong>Subsystem B</strong><small>Inputs · outputs · interface pending</small></div><div class="diagram-flow" aria-label="interface">↔</div><div class="diagram-node"><strong>User / environment</strong><small>Interaction and boundary conditions pending</small></div></div></div>
    <div class="two-column"><section class="panel"><h2>Design decisions to document</h2><ul class="check-list"><li>Architecture and allocation of system functions</li><li>Hardware selection, sizing, power, sensing, and measurement interfaces</li><li>Software responsibilities, state flow, data handling, and user interface</li><li>Safety, reliability, maintainability, and prototype constraints</li><li>Trade rationale, implementation steps, and verification hooks</li></ul></section><aside class="panel"><h2>Design evidence</h2><p>Each major design choice will cite its source: course requirements, a standard, a manufacturer datasheet, or a clearly marked estimate.</p><div class="topic-list"><a class="topic-link" href="#requirements"><span>Open requirements</span><span>Trace design to needs</span></a><a class="topic-link" href="#trade"><span>Open decision analysis</span><span>Trace selection rationale</span></a></div></aside></div>
    ${emptyState('Implementation research is pending the project topic','The right standards, hardware details, and software design depend on the product already selected. I’ll research those after extracting the project context.')}`;
}

function sources() {
  return `${header('TRACEABILITY','Sources & decisions','Keep project facts, assumptions, external references, and unresolved questions in one auditable place.','Project team')}
    <div class="two-column"><section class="panel"><h2>Project source register</h2><p>This register will capture the course documents and prior homework used to establish the project baseline. Only summaries and citations belong in the published wiki; the raw course export stays out of the repository and site.</p>${emptyState('Source register in progress','Each cited item will identify the document, relevant section or page, and the project claim it supports.')}</section><aside class="panel"><h2>Evidence rules</h2><ul class="check-list"><li>Separate sourced fact from assumption</li><li>Attach units and conditions to numeric values</li><li>Use stable links and access dates for external sources</li><li>Connect each major design choice to a requirement</li></ul></aside></div>`;
}

function team() {
  return `${header('INTEGRATION','Team workspace','A shared index for the project context and the sections owned by the rest of the team.','Project team')}
    <div class="section-grid" style="margin-top:25px">
      ${plainCard('Project introduction','Team owner: Fin','Project mission, use cases, and background will be linked here.')}
      ${plainCard('Team profiles & charter','Team owner: Fin','Roles, contact details, expectations, expertise, and team rules.')}
      ${plainCard('Project plan & stakeholders','Team owner: Fin','Work breakdown structure, schedule, stakeholder stakes, and management plan.')}
      ${plainCard('Test, risk & constraints','Team owner: Dave','Test plan, failure modes, mitigation, real-world constraints, and standards.')}
    </div>
    <div class="callout"><strong>Integration note.</strong> This local workspace currently contains the structural shell and Satwik’s page outlines. Team-owned content and the actual project baseline need to come from the course packet and team contributions.</div>`;
}

function plainCard(title, owner, text) {
  return `<article class="page-card"><div class="card-top"><span class="card-icon teal">${icons.team}</span><span class="card-status">Index</span></div><h3>${title}</h3><p><strong>${owner}.</strong> ${text}</p></article>`;
}

const renderers = { overview, requirements, concept, trade, design, sources, team };

function render() {
  const key = location.hash.replace('#', '') || 'overview';
  const page = pageMap[key] ? key : 'overview';
  document.title = `${pageMap[page].label} · EE 496 Project Wiki`;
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
