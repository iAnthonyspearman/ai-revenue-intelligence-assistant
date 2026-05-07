const companyName = document.getElementById("companyName");
const contactName = document.getElementById("contactName");
const dealValue = document.getElementById("dealValue");
const salesNotes = document.getElementById("salesNotes");
const repQuestion = document.getElementById("repQuestion");

const loadDemoBtn = document.getElementById("loadDemoBtn");
const clearBtn = document.getElementById("clearBtn");
const analyzeBtn = document.getElementById("analyzeBtn");
const copyReportBtn = document.getElementById("copyReportBtn");

const emptyState = document.getElementById("emptyState");
const loadingState = document.getElementById("loadingState");
const results = document.getElementById("results");

const demoDeal = {
  companyName: "Meridian Health Partners",
  contactName: "Dana Mitchell, VP of Operations",
  dealValue: "$185,000 annual platform contract",
  repQuestion: "What should the sales team do next to move this deal forward?",
  salesNotes: `Call notes from discovery and follow-up:

Meridian Health Partners is trying to reduce manual coordination between 18 outpatient clinics. Their operations team currently tracks training, compliance, customer service issues, and internal escalations across spreadsheets, email threads, and disconnected vendor portals.

Dana said the team is tired of chasing updates and wants a clearer way to see what needs attention. She mentioned that leadership is interested in AI but does not want a generic chatbot. They want something that can summarize account issues, identify operational risks, and create follow-up tasks for managers.

Current pain:
- Managers spend too much time searching across notes and emails.
- Compliance training reminders are inconsistent.
- Regional directors do not have a simple view of risk by clinic.
- Their current CRM does not capture the full operational picture.
- Dana said the team loses momentum after meetings because action items are not always assigned clearly.

Buying signals:
- Dana asked if a pilot could be ready within 30 days.
- She asked about integrating with their CRM later.
- She requested a sample executive summary for the COO.
- She said, "If this can save our managers 5 to 10 hours a week, I can get leadership to look at it."
- She asked what onboarding would look like for the first three clinics.

Objections:
- Budget has not been fully approved.
- IT will need to review data handling.
- They are nervous about AI giving unsupported answers.
- Dana wants proof that the system can produce useful CRM notes and follow-up emails.

Decision process:
Dana is the business champion. COO signs off on budget. IT reviews security. If the pilot works with three clinics, they may expand across all 18 clinics.

Rep notes:
Need to send recap email, include pilot plan, show risk controls, and propose a 30-minute meeting with Dana, COO, and IT lead next week.`
};

const fallbackAnalysis = {
  dealHealthScore: 87,
  dealHealthLabel: "Strong expansion opportunity",
  opportunityStage: "Qualified / Pilot Proposal",
  riskLevel: "Medium",
  pipelineStatus: "Move from discovery into pilot proposal",
  activePipelineStage: "Proposal",
  painPoints: [
    "Managers are losing time searching across spreadsheets, emails, and vendor portals.",
    "Compliance training reminders are inconsistent across clinics.",
    "Regional directors lack a clear operational risk view by clinic.",
    "Meetings are not consistently converted into assigned action items."
  ],
  buyingSignals: [
    "The champion asked if a pilot could be ready within 30 days.",
    "The customer asked about future CRM integration.",
    "The champion requested an executive summary for the COO.",
    "The customer quantified value around saving managers 5 to 10 hours per week."
  ],
  objections: [
    "Budget has not been fully approved.",
    "IT must review data handling and security.",
    "The customer is concerned about unsupported AI answers.",
    "Leadership needs proof through a practical pilot."
  ],
  nextBestAction:
    "Send a concise recap with a 30-day pilot plan, evidence controls, CRM-note examples, and ask for a joint meeting with the COO and IT lead next week.",
  crmNote:
`Account: Meridian Health Partners
Contact: Dana Mitchell, VP of Operations
Deal Value: $185,000 annual platform contract
Stage: Qualified / Pilot Proposal
Deal Health: 87% - Strong expansion opportunity

Summary:
Customer is seeking an AI-supported operational intelligence system to reduce manual coordination across 18 outpatient clinics. Main needs include summarizing operational issues, identifying risks, creating manager follow-up tasks, and improving visibility for regional directors.

Pain:
Disconnected workflows across spreadsheets, emails, vendor portals, and CRM. Action items are not consistently assigned after meetings.

Buying Signals:
Customer asked about a 30-day pilot, future CRM integration, executive summary for COO, and onboarding for first three clinics.

Risks:
Budget approval pending. IT security review required. Customer needs confidence that AI answers are grounded and reliable.

Recommended Next Step:
Send pilot plan and schedule joint meeting with Dana, COO, and IT lead.`,
  followUpEmail:
`Subject: Meridian Health Partners - 30-Day AI Revenue Intelligence Pilot

Hi Dana,

Thank you for the conversation. Based on what you shared, Meridian’s biggest opportunity is reducing the manual coordination burden across clinics while giving leadership a clearer view of operational risk, follow-up tasks, and compliance activity.

A strong next step would be a focused 30-day pilot with three clinics. The pilot can show how the system turns meeting notes, operational updates, and account information into grounded summaries, risk flags, CRM-ready notes, and assigned next actions.

Recommended pilot focus:
1. Summarize operational issues by clinic
2. Identify compliance and follow-up risks
3. Generate manager-ready action items
4. Create executive summaries for leadership
5. Produce CRM-ready notes after each review

I also recommend including your COO and IT lead in the next meeting so we can walk through business value, data handling, and pilot success criteria together.

Would next week work for a 30-minute pilot planning call?

Best,
Anthony`,
  tasks: [
    {
      title: "Send pilot recap email",
      owner: "Account Owner",
      priority: "High",
      status: "Ready"
    },
    {
      title: "Prepare COO executive summary",
      owner: "Revenue Team",
      priority: "High",
      status: "In Progress"
    },
    {
      title: "Create IT security talking points",
      owner: "Solutions Engineer",
      priority: "Medium",
      status: "Needs Review"
    },
    {
      title: "Define three-clinic pilot success metrics",
      owner: "Customer + Sales Team",
      priority: "High",
      status: "Next"
    }
  ],
  timeline: [
    {
      timing: "Today",
      action: "Send recap email with pilot proposal and meeting request."
    },
    {
      timing: "Next 3 Days",
      action: "Share executive summary, sample CRM note, and risk-control explanation."
    },
    {
      timing: "Next Week",
      action: "Run joint meeting with champion, COO, and IT lead."
    },
    {
      timing: "30-Day Pilot",
      action: "Launch first three-clinic workflow and measure time saved, task clarity, and risk visibility."
    }
  ],
  executiveSummary:
    "Meridian Health Partners is a strong opportunity because the customer has clear pain, a business champion, measurable value, and interest in a fast pilot. The primary blocker is not interest but confidence: budget, IT review, and proof that the AI system can deliver grounded, useful outputs. The best move is to convert the conversation into a 30-day pilot proposal with leadership and IT included."
};

function setDemo() {
  companyName.value = demoDeal.companyName;
  contactName.value = demoDeal.contactName;
  dealValue.value = demoDeal.dealValue;
  repQuestion.value = demoDeal.repQuestion;
  salesNotes.value = demoDeal.salesNotes;

  emptyState.classList.remove("hidden");
  loadingState.classList.add("hidden");
  results.classList.add("hidden");
}

function clearWorkspace() {
  companyName.value = "";
  contactName.value = "";
  dealValue.value = "";
  repQuestion.value = "";
  salesNotes.value = "";

  emptyState.classList.remove("hidden");
  loadingState.classList.add("hidden");
  results.classList.add("hidden");

  setAgentState("Lead Analyst Agent");
}

function setAgentState(agentName) {
  document.querySelectorAll(".agent-card").forEach((card) => {
    card.classList.toggle("active", card.dataset.agent === agentName);
  });
}

function showLoading() {
  emptyState.classList.add("hidden");
  results.classList.add("hidden");
  loadingState.classList.remove("hidden");

  const sequence = [
    "Lead Analyst Agent",
    "Buying Signal Agent",
    "Pain Point Agent",
    "Objection/Risk Agent",
    "Follow-Up Writer Agent"
  ];

  sequence.forEach((agent, index) => {
    setTimeout(() => setAgentState(agent), index * 500);
  });
}

function showResults() {
  loadingState.classList.add("hidden");
  emptyState.classList.add("hidden");
  results.classList.remove("hidden");
}

function normalizeList(value) {
  if (!Array.isArray(value)) return [];
  return value.filter(Boolean).map((item) => String(item));
}

function renderList(id, items) {
  const element = document.getElementById(id);
  element.innerHTML = "";

  normalizeList(items).forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    element.appendChild(li);
  });
}

function renderTasks(tasks) {
  const taskBoard = document.getElementById("taskBoard");
  taskBoard.innerHTML = "";

  normalizeList(tasks).forEach((task) => {
    const item = typeof task === "string"
      ? { title: task, owner: "Sales Team", priority: "Medium", status: "Next" }
      : task;

    const div = document.createElement("div");
    div.className = "task";
    div.innerHTML = `
      <strong>${escapeHtml(item.title || "Revenue task")}</strong>
      <div class="task-meta">
        <span>Owner: ${escapeHtml(item.owner || "Sales Team")}</span>
        <span>Priority: ${escapeHtml(item.priority || "Medium")}</span>
        <span>Status: ${escapeHtml(item.status || "Next")}</span>
      </div>
    `;
    taskBoard.appendChild(div);
  });
}

function renderTimeline(timeline) {
  const salesTimeline = document.getElementById("salesTimeline");
  salesTimeline.innerHTML = "";

  normalizeList(timeline).forEach((step) => {
    const item = typeof step === "string"
      ? { timing: "Next", action: step }
      : step;

    const div = document.createElement("div");
    div.className = "timeline-item";
    div.innerHTML = `
      <strong>${escapeHtml(item.timing || "Next")}</strong>
      <p>${escapeHtml(item.action || "")}</p>
    `;
    salesTimeline.appendChild(div);
  });
}

function renderAnalysis(data) {
  const analysis = {
    ...fallbackAnalysis,
    ...data,
    painPoints: data?.painPoints || fallbackAnalysis.painPoints,
    buyingSignals: data?.buyingSignals || fallbackAnalysis.buyingSignals,
    objections: data?.objections || fallbackAnalysis.objections,
    tasks: data?.tasks || fallbackAnalysis.tasks,
    timeline: data?.timeline || fallbackAnalysis.timeline
  };

  document.getElementById("dealHealthScore").textContent = `${analysis.dealHealthScore}%`;
  document.getElementById("dealHealthLabel").textContent = analysis.dealHealthLabel;
  document.getElementById("opportunityStage").textContent = analysis.opportunityStage;
  document.getElementById("riskLevel").textContent = analysis.riskLevel;
  document.getElementById("pipelineStatus").textContent = analysis.pipelineStatus;
  document.getElementById("activePipelineStage").textContent = analysis.activePipelineStage || "Proposal";

  renderList("painPoints", analysis.painPoints);
  renderList("buyingSignals", analysis.buyingSignals);
  renderList("objections", analysis.objections);

  document.getElementById("nextBestAction").textContent = analysis.nextBestAction;
  document.getElementById("crmNote").textContent = analysis.crmNote;
  document.getElementById("followUpEmail").textContent = analysis.followUpEmail;
  document.getElementById("executiveSummary").textContent = analysis.executiveSummary;

  renderTasks(analysis.tasks);
  renderTimeline(analysis.timeline);

  showResults();
}

async function runAnalysis() {
  const payload = {
    companyName: companyName.value.trim(),
    contactName: contactName.value.trim(),
    dealValue: dealValue.value.trim(),
    salesNotes: salesNotes.value.trim(),
    repQuestion: repQuestion.value.trim()
  };

  if (!payload.salesNotes) {
    alert("Paste customer conversation notes first, or click Load Premium Demo.");
    return;
  }

  showLoading();

  try {
    const response = await fetch("/api/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    const data = await response.json();

    setTimeout(() => {
      renderAnalysis(data);
      setAgentState("Follow-Up Writer Agent");
    }, 850);
  } catch (error) {
    console.warn("Using fallback demo analysis:", error);

    setTimeout(() => {
      renderAnalysis(fallbackAnalysis);
      setAgentState("Follow-Up Writer Agent");
    }, 850);
  }
}

async function copyReport() {
  const report = `
AI Revenue Intelligence Assistant Report

Company: ${companyName.value || "Not provided"}
Contact: ${contactName.value || "Not provided"}
Deal Value: ${dealValue.value || "Not provided"}

Deal Health Score: ${document.getElementById("dealHealthScore").textContent}
Opportunity Stage: ${document.getElementById("opportunityStage").textContent}
Risk Level: ${document.getElementById("riskLevel").textContent}

Next Best Action:
${document.getElementById("nextBestAction").textContent}

CRM Note:
${document.getElementById("crmNote").textContent}

Follow-Up Email:
${document.getElementById("followUpEmail").textContent}

Executive Summary:
${document.getElementById("executiveSummary").textContent}
  `.trim();

  try {
    await navigator.clipboard.writeText(report);
    copyReportBtn.textContent = "Copied";
    setTimeout(() => {
      copyReportBtn.textContent = "Copy Report";
    }, 1500);
  } catch {
    alert("Copy failed. You can still manually select and copy the report.");
  }
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

salesNotes.addEventListener("paste", () => {
  setTimeout(() => {
    salesNotes.value = salesNotes.value
      .replace(/\r\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .replace(/(Pain|Buying signals|Objections|Decision process|Rep notes|Current pain):/gi, "\n$1:")
      .trim();

    results.classList.add("hidden");
    loadingState.classList.add("hidden");
    emptyState.classList.remove("hidden");
  }, 0);
});

loadDemoBtn.addEventListener("click", setDemo);
clearBtn.addEventListener("click", clearWorkspace);
analyzeBtn.addEventListener("click", runAnalysis);
copyReportBtn.addEventListener("click", copyReport);