'use strict';

// All fixtures are fictional. No credentials, private document IDs, or network calls.
const fixtures = [
  { id: 'sample-01', title: 'Marketing Analyst', company: 'Northline Studio', location: 'Vancouver, BC', score: 84, parts: [35, 26, 15, 8], description: 'Analyze digital campaigns, monitor acquisition performance, and translate customer insights into recommendations. Familiarity with SEO and web analytics is valuable.', reason: 'Worth reviewing: campaign analytics and SEO provide relevant evidence; advanced statistical modeling remains unverified.', resume: 'PROFESSIONAL SUMMARY\nMarketing professional with experience in SEO, campaign analysis, and website optimization, bringing an analytical approach to understanding customer behavior.\n\nSELECTED EXPERIENCE\n• Analyzed customer behavior and competitors to inform campaign decisions.\n• Developed KPI reports and tested marketing approaches.\n• Researched keywords and optimized website content.', letter: 'Dear Hiring Team,\n\nI am interested in the Marketing Analyst role at Northline Studio. My background connects digital campaign execution with performance reporting and SEO.\n\nAnalyzing customer behavior and developing KPI reports have helped me turn marketing questions into practical recommendations. I would welcome the opportunity to bring that approach to your team.\n\nThank you for your consideration.' },
  { id: 'sample-02', title: 'Junior Data Analyst', company: 'Cedar Metrics', location: 'Burnaby, BC', score: 73, parts: [29, 22, 14, 8], description: 'Maintain reporting datasets, validate operational records, and communicate findings. The role includes SQL reporting and dashboard maintenance.', reason: 'Consider applying: operational records and reporting are relevant; production SQL experience needs verification.', resume: 'PROFESSIONAL SUMMARY\nA detail-oriented professional combining operational data administration, reporting workflows, and data analytics studies.\n\nSELECTED EXPERIENCE\n• Maintained accurate operational records.\n• Supported repeatable reporting workflows.\n• Used Excel automation in data administration.', letter: 'Dear Hiring Team,\n\nI am interested in the Junior Data Analyst role at Cedar Metrics. My experience maintaining operational records and supporting repeatable reporting workflows provides a practical foundation for data quality work.\n\nI am continuing to develop my analytical skills through data analytics studies and would appreciate the opportunity to discuss how my experience relates to the role.\n\nThank you for your time.' },
  { id: 'sample-03', title: 'Growth Marketing Specialist', company: 'Harbour & Field', location: 'Richmond, BC', score: 78, parts: [33, 24, 14, 7], description: 'Support acquisition experiments, optimize landing pages, and report on search and paid campaign performance.', reason: 'Worth reviewing: landing-page optimization, paid campaigns, and testing align; ownership of large growth budgets is unverified.', resume: 'PROFESSIONAL SUMMARY\nMarketing professional connecting search strategy, website improvements, and campaign testing to support audience acquisition.\n\nSELECTED EXPERIENCE\n• Researched audiences and competitors to inform campaigns.\n• Refreshed landing pages and optimized website content.\n• Tested marketing approaches and reported on campaign performance.', letter: 'Dear Hiring Team,\n\nI am interested in the Growth Marketing Specialist role at Harbour & Field. My experience spans SEO, landing-page updates, campaign execution, and performance reporting.\n\nI enjoy connecting audience research with practical website improvements and testing. I would welcome a conversation about how this experience could support your acquisition work.\n\nThank you for your consideration.' },
  { id: 'sample-04', title: 'Senior Analytics Engineer', company: 'Evergreen Systems', location: 'Vancouver, BC', score: 46, parts: [17, 12, 9, 8], description: 'Lead data modeling and production analytics infrastructure. Requires substantial experience with cloud warehouses, dbt, and engineering ownership.', reason: 'Lower priority: an analytical background is relevant, but senior engineering ownership and the required production stack are unverified.', resume: 'PROFESSIONAL SUMMARY\nA professional with marketing analytics and operational data administration experience, currently developing further analytics skills.\n\nSELECTED EXPERIENCE\n• Supported accurate operational records and reporting.\n• Used performance insights to inform marketing work.\n\nReview note: senior engineering requirements are not established by this sample evidence.', letter: 'Dear Hiring Team,\n\nI am exploring the Senior Analytics Engineer opportunity at Evergreen Systems. My background is in marketing analytics and data administration rather than senior analytics engineering.\n\nWhile I bring reporting experience and an interest in reliable data, I would want to clarify the depth of engineering ownership required before proceeding.\n\nThank you for your time.' },
  { id: 'sample-05', title: 'SEO & Content Analyst', company: 'Juniper Digital', location: 'Vancouver, BC', score: 89, parts: [37, 28, 16, 8], description: 'Research search intent, audit websites, and use content performance data to prioritize organic growth opportunities.', reason: 'Strong review candidate: keyword research, audits, and content optimization align; organization-specific reporting tools need confirmation.', resume: 'PROFESSIONAL SUMMARY\nSEO professional with experience in keyword research, website audits, content optimization, and organic performance analysis.\n\nSELECTED EXPERIENCE\n• Researched keywords and competitors using SEO tools.\n• Planned content and optimized website structure.\n• Coordinated on-page optimization and outreach tasks.', letter: 'Dear Hiring Team,\n\nI am interested in the SEO & Content Analyst role at Juniper Digital. My experience combines keyword research, website audits, content planning, and on-page optimization.\n\nI enjoy using search intent and performance insights to identify useful content improvements. I would welcome the opportunity to discuss how that approach could support your organic growth work.\n\nThank you for your consideration.' },
  { id: 'sample-06', title: 'Product Data Scientist', company: 'Pacific Signal', location: 'Vancouver, BC', score: 58, parts: [23, 16, 11, 8], description: 'Develop statistical models, design product experiments, and use Python to investigate customer behavior at scale.', reason: 'Explore cautiously: customer analysis and testing are transferable; statistical modeling and production Python experience remain unverified.', resume: 'PROFESSIONAL SUMMARY\nMarketing and analytics professional with experience analyzing customer behavior and testing campaign approaches.\n\nSELECTED EXPERIENCE\n• Analyzed audience and customer behavior.\n• Tested marketing approaches and reviewed performance.\n\nReview note: this excerpt does not establish production data-science experience.', letter: 'Dear Hiring Team,\n\nI am exploring the Product Data Scientist role at Pacific Signal. My customer-analysis and campaign-testing experience offers a transferable perspective on product questions.\n\nI would welcome clarification of the required statistical modeling depth, as my current experience does not establish production data-science ownership.\n\nThank you for your consideration.' }
];
const $ = (selector) => document.querySelector(selector);
let jobs, selectedId, running = false, generation = 0, activeTab = 'resume';
let activity = [];
function logActivity(message) {
  activity.push(message);
  $('#activity-log').innerHTML = activity.map((item) => '<li>' + escapeHtml(item) + '</li>').join('');
}
const labels = { pending: 'Pending', review: 'To review', applied: 'Applied' };
const escapeHtml = (text) => String(text).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));

function reset() {
  generation++;
  running = false;
  jobs = fixtures.map((job) => ({ ...job, status: 'pending' }));
  selectedId = jobs[0].id;
  activeTab = 'resume';
  $('#search').value = '';
  $('#filter').value = 'all';
  $('#run').disabled = false;
  $('#run-all').disabled = false;
  activity = [];
  logActivity('Demo reset. Six fictional jobs loaded; no external services connected.');
  $('#run-status').textContent = 'Choose a job or process the full sample queue.';
  document.querySelectorAll('.pipeline li').forEach((step) => step.classList.remove('done', 'active'));
  render();
}

function render() {
  $('#total').textContent = jobs.length;
  $('#review-count').textContent = jobs.filter((job) => job.status === 'review').length;
  $('#priority-count').textContent = jobs.filter((job) => job.status !== 'pending' && job.score >= 70).length;
  $('#applied-count').textContent = jobs.filter((job) => job.status === 'applied').length;
  const query = $('#search').value.trim().toLowerCase();
  const filter = $('#filter').value;
  const visible = jobs.filter((job) => `${job.title} ${job.company}`.toLowerCase().includes(query) && (filter === 'all' || (filter === 'priority' ? job.status !== 'pending' && job.score >= 70 : job.status === filter)));
  $('#result-count').textContent = `${visible.length} of ${jobs.length} jobs`;
  if (!visible.some((job) => job.id === selectedId)) selectedId = visible[0]?.id;
  $('#job-list').innerHTML = visible.length ? visible.map((job) => `<button type="button" class="job ${job.id === selectedId ? 'selected' : ''}" data-job="${job.id}" aria-pressed="${job.id === selectedId}"><span class="job-top"><strong>${escapeHtml(job.title)}</strong><span class="score">${job.status === 'pending' ? '—' : `${job.score}/100`}</span></span><small>${escapeHtml(job.company)} · ${escapeHtml(job.location)}</small><span class="job-bottom"><span class="badge ${job.status}">${labels[job.status]}</span>${job.status !== 'pending' && job.score >= 70 ? '<span class="badge priority">Priority match</span>' : '<span class="badge">Sample listing</span>'}</span></button>`).join('') : '<p class="empty">No jobs match these filters. Try another search or show all jobs.</p>';
  renderInspector();
}

function renderInspector() {
  const job = jobs.find((item) => item.id === selectedId);
  if (!job) { $('#inspector').innerHTML = '<p class="empty">Select a job after adjusting the filters to explore its details.</p>'; return; }
  const processed = job.status !== 'pending';
  $('#inspector').innerHTML = `<p class="eyebrow">${escapeHtml(job.id)} / FICTIONAL OPPORTUNITY</p><h3>${escapeHtml(job.title)}</h3><p class="company">${escapeHtml(job.company)} · ${escapeHtml(job.location)}</p><h4>Role snapshot</h4><p class="description">${escapeHtml(job.description)}</p>${processed ? `<div class="assessment"><div class="score-large">${job.score}<small> / 100 · sample fit score</small></div><p>${escapeHtml(job.reason)}</p><h4>Illustrative scoring breakdown</h4><div class="breakdown"><span>Experience: ${job.parts[0]} / 40</span><span>Skills & tools: ${job.parts[1]} / 30</span><span>Seniority: ${job.parts[2]} / 20</span><span>Education: ${job.parts[3]} / 10</span></div></div><div class="tabs" role="tablist" aria-label="Sample document excerpts"><button type="button" role="tab" id="resume-tab" aria-controls="document-panel" aria-selected="${activeTab === 'resume'}" tabindex="${activeTab === 'resume' ? 0 : -1}" data-tab="resume">Resume excerpt</button><button type="button" role="tab" id="letter-tab" aria-controls="document-panel" aria-selected="${activeTab === 'letter'}" tabindex="${activeTab === 'letter' ? 0 : -1}" data-tab="letter">Cover letter excerpt</button></div><div class="document" id="document-panel" role="tabpanel" aria-labelledby="${activeTab === 'resume' ? 'resume-tab' : 'letter-tab'}" tabindex="0">${escapeHtml(job[activeTab])}</div><p class="doc-note">Prewritten sample excerpts—not AI-generated output or complete application documents.</p><div class="review-actions"><button class="secondary" type="button" id="download">Download sample excerpt ↓</button>${job.status === 'review' ? '<button class="primary" type="button" id="mark-applied">Mark applied (demo)</button>' : '<span class="badge applied">Marked applied in this demo</span>'}</div>` : `<div class="assessment"><h4>Waiting in the queue</h4><p>Run the morning demo to reveal this job’s prewritten fit assessment and application excerpts. Choose this job, process the next job, or run the full queue.</p><button class="primary" type="button" id="process-selected" ${running ? 'disabled' : ''}>Process this job ↗</button></div>`}`;
}

async function runDemo(mode = 'next') {
  if (running) return;
  const pending = jobs.filter((job) => job.status === 'pending');
  const queue = mode === 'all' ? pending : mode === 'selected' ? pending.filter((job) => job.id === selectedId) : pending.slice(0, 1);
  if (!queue.length) { $('#run-status').textContent = 'No pending jobs to process. Reset the demo to start again.'; return; }
  running = true;
  const token = ++generation;
  $('#run').disabled = true;
  $('#run-all').disabled = true;
  $('#search').value = '';
  $('#filter').value = 'all';
  const steps = [...document.querySelectorAll('.pipeline li')];
  logActivity('Started ' + queue.length + '-job simulation. Using the saved queue; discovery is skipped.');
  for (let jobIndex = 0; jobIndex < queue.length; jobIndex++) {
    const job = queue[jobIndex];
    selectedId = job.id;
    activeTab = 'resume';
    render();
    const messages = [
      'Checking pending status for ' + job.title,
      'Using saved job ID ' + job.id + '; no duplicate row added',
      'Revealing prewritten fit assessment: ' + job.score + '/100',
      'Preparing prewritten résumé and cover letter excerpts',
      'Saving sample status: To review'
    ];
    steps.forEach((step) => { step.classList.remove('done', 'active'); });
    for (let index = 0; index < messages.length; index++) {
      if (token !== generation) return;
      $('#run-status').textContent = (jobIndex + 1) + '/' + queue.length + ' · ' + messages[index] + '…';
      steps[index].classList.add('active');
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (token !== generation) return;
      steps[index].classList.remove('active');
      steps[index].classList.add('done');
    }
    job.status = 'review';
    logActivity(job.title + ' → To review · ' + job.score + '/100 · ' + (job.score >= 70 ? 'Priority match' : 'Below priority threshold'));
    render();
  }
  running = false;
  $('#run').disabled = false;
  $('#run-all').disabled = false;
  render();
  $('#run-status').textContent = queue.length + ' job(s) ready for review. No applications sent; no external data changed.';
}

$('#run').addEventListener('click', () => runDemo());
$('#run-all').addEventListener('click', () => runDemo('all'));
$('#export').addEventListener('click', () => {
  const rows = [['Demo job ID', 'Role', 'Company', 'Location', 'Status', 'Sample fit score', 'Priority'], ...jobs.map((job) => [job.id, job.title, job.company, job.location, labels[job.status], job.status === 'pending' ? '' : job.score, job.status !== 'pending' && job.score >= 70 ? 'Yes' : 'No'])];
  const csv = rows.map((row) => row.map((cell) => '"' + String(cell).replace(/"/g, '""') + '"').join(',')).join('\r\n');
  const url = URL.createObjectURL(new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'fictional-job-queue.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  logActivity('Exported fictional queue as CSV.');
});
$('#reset').addEventListener('click', reset);
$('#search').addEventListener('input', render);
$('#filter').addEventListener('change', render);
$('#job-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-job]');
  if (!button) return;
  selectedId = button.dataset.job;
  activeTab = 'resume';
  render();
  $(`[data-job="${selectedId}"]`)?.focus({ preventScroll: true });
});
$('#inspector').addEventListener('click', (event) => {
  if (event.target.closest('#process-selected')) { runDemo('selected'); return; }
  const tab = event.target.closest('[data-tab]');
  if (tab) { activeTab = tab.dataset.tab; renderInspector(); $(`[data-tab="${activeTab}"]`).focus(); }
  if (event.target.closest('#mark-applied')) {
    const job = jobs.find((item) => item.id === selectedId);
    job.status = 'applied';
    logActivity(job.title + ' marked applied manually in the demo; no application sent.');
    render();
    $('#run-status').textContent = `${job.title} marked applied in this browser demo. No real application was sent.`;
  }
  if (event.target.closest('#download')) {
    const job = jobs.find((item) => item.id === selectedId);
    const blob = new Blob([`FICTIONAL PORTFOLIO DEMO — ${job.title}\nPrewritten ${activeTab === 'resume' ? 'resume' : 'cover letter'} excerpt. Not a complete application.\n\n${job[activeTab]}`], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${job.id}-${activeTab}-sample.txt`;
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
});
$('#inspector').addEventListener('keydown', (event) => {
  if (!event.target.closest('[role="tab"]') || !['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
  event.preventDefault();
  activeTab = event.key === 'Home' ? 'resume' : event.key === 'End' ? 'letter' : activeTab === 'resume' ? 'letter' : 'resume';
  renderInspector();
  $(`[data-tab="${activeTab}"]`).focus();
});
reset();
