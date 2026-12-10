export type PortalNewsItem = {
  slug: string;
  title: string;
  summary: string;
  subtitle: string;
  date: string;
  dateLabel: string;
  illustration?: string;
  introduction: string[];
  sections: { heading: string; paragraphs: string[] }[];
  resources: { label: string; href: string }[];
};

export const portalNews: PortalNewsItem[] = [
  {
    slug: "liquid-agent-is-open-source",
    title: "LIQUID-Agent is now open source",
    summary: "Starting with V0.2, anyone can run the workbench, inspect the code behind an analysis and adapt it for their lab.",
    subtitle: "An invitation to explore, question and improve the tools we use in liquid-biopsy research.",
    date: "2026-12-10",
    dateLabel: "10 December 2026",
    illustration: "./assets/portal/news/open-source-box.png",
    introduction: [
      "Today we’re opening the source code for LIQUID-Agent. Starting with V0.2, researchers, students and developers everywhere can download the workbench, run it on their own computers and build on it together.",
      "We built LIQUID-Agent around a familiar moment in research. A figure catches your eye, and you want to know how the analysis produced it. Now you can follow that question all the way into the code.",
    ],
    sections: [
      {
        heading: "Follow a result back to the method",
        paragraphs: [
          "Suppose you spot a second peak in a plot of cell-free DNA fragment lengths. In the workbench, you can ask about the peak and inspect the values behind it. With the source open, a colleague can also examine how the software fits the distribution, check the assumptions behind the curve and try a different approach on the same measurements.",
          "The research skills are open too. You can read the guidance the agent uses to recognize an assay, choose a workflow and explain the limits of a result. If your lab handles a particular measurement differently, you can see exactly where your approaches diverge.",
        ],
      },
      {
        heading: "Bring your lab’s experience",
        paragraphs: [
          "Some of the most useful improvements start with a small observation. A unit needs a clearer label. A file from a different instrument uses an unfamiliar column name. A figure would be easier to interpret with a second view of the data. We invite you to share those observations, suggest changes or develop an adaptation that others can try.",
          "We’re releasing the project’s own code under the GNU General Public License version 3 only (GPL-3.0-only). You can study, modify and share it under that license. Third-party software, models and datasets retain their own terms.",
        ],
      },
      {
        heading: "Open the workbench",
        paragraphs: [
          "You can get started without writing code. Download the source ZIP, extract it and follow the guided setup for macOS, Windows or Linux. The workbench opens in your browser. From there, bring a research question, choose your model and explore the evidence with your team.",
        ],
      },
    ],
    resources: [
      { label: "View on GitHub", href: "https://github.com/LCRC-AI/liquid-agent-release" },
      { label: "Installation guide", href: "./docs/en/getting-started/installation/" },
      { label: "Explore V0.2", href: "#/news/introducing-liquid-agent-v0-2" },
    ],
  },
  {
    slug: "introducing-liquid-agent-v0-2",
    title: "LIQUID-Agent V0.2: Research that carries forward",
    summary: "V0.2 brings the source code to GitHub, remembers research decisions across conversations and opens up more ways to explore the evidence.",
    subtitle: "More continuity. More ways to follow the evidence.",
    date: "2026-10-29",
    dateLabel: "29 October 2026",
    illustration: "./assets/portal/news/v02-test-tube-rack.png",
    introduction: [
      "Good research rarely fits into a single conversation. A question becomes a plan; a result raises another question. Along the way, there are choices worth remembering, corrections worth learning from and evidence that deserves a closer look.",
      "With LIQUID-Agent V0.2, we’re opening the source code on GitHub. You can download the project as a ZIP and follow the installation guide to run it on your own computer.",
      "This release brings longer-lasting research context, local behavior learning and a broader set of liquid-biopsy analyses into the same workspace. It also makes everyday work more fluid, from choosing a model to questioning a figure and saving a publication image. The purpose stays the same: help researchers follow the molecular signals of cancer with their evidence in view.",
    ],
    sections: [
      {
        heading: "Pick up where your research left off",
        paragraphs: [
          "V0.2 gives continuity a larger role in the research process. Task memory keeps decisions, corrections, progress and references to completed results available when a conversation is reopened. Local checkpoints help recover relevant older context when a project grows beyond a model’s immediate conversation window. Related tasks can contribute separate handoffs to a new synthesis conversation, so findings can be considered together without losing their origins.",
          "Long-term user memory keeps relevant preferences across conversations, such as how you like a report structured or which limitations you want highlighted first. You can update those preferences or ask the agent to forget them in ordinary conversation. Your latest instructions take precedence, keeping remembered context in service of the work you are doing now.",
        ],
      },
      {
        heading: "Let useful experience carry forward, too",
        paragraphs: [
          "Local behavior learning adds a different kind of continuity. Supported corrections and task outcomes can become conditional advisory checks for later work. If a correction establishes that a cohort contains repeated measurements, a relevant future plan can be reminded to check patient-level dependence. The reminder keeps its context instead of becoming a rule applied to every dataset.",
          "This happens through the existing conversation, without another panel to manage. You can inspect, pause, forget or clear local experience. A contribution package can be prepared locally for voluntary feedback, with sharing always left to you. Experience informs relevant suggestions while you remain in charge of analysis plans, permissions and scientific decisions.",
        ],
      },
      {
        heading: "Follow more kinds of liquid-biopsy evidence",
        paragraphs: [
          "The analysis workspace now reaches further across the measurements used in liquid-biopsy research. Alongside established cfDNA, cfRNA and processed signal workflows, V0.2 brings LC–MS quality control and feature extraction from centroid mzML, feature-level protein comparisons, cfRNA target-sequence evidence and molecular representations. Fragment-length decomposition adds another way to reveal the structure of an observed cfDNA distribution.",
          "Each route starts with what was actually measured. The workspace checks the assay, value scale, references and sample design before making a runnable plan, keeping biological samples, technical injections and declared patient pairing distinct. Following a review by liquid biopsy experts, we clarified how the agent selects assay workflows, assesses the origin of plasma variants and interprets digital PCR when sample input is low. Figures, numerical tables, reports and provenance stay together so a researcher can examine what an operation produced and decide what comes next.",
        ],
      },
      {
        heading: "Connect molecular views with a clearer study design",
        paragraphs: [
          "A liquid-biopsy study can tell its story through more than one molecular view. V0.2 helps you explore those relationships with MOFA factors and loadings, then apply the frozen training model to the same study’s predeclared held-out subjects. DIABLO brings supervised integration to paired, complete-view data, with training-time tuning and a choice of voting strategies.",
          "The result is a clearer path from individual measurements to a combined view of the study. Explore shared patterns, inspect the features behind them and see how class decisions behave on held-out material. Training and evaluation stay distinct, with the figures and tables ready for a closer look.",
        ],
      },
      {
        heading: "Go further with the measurements you have",
        paragraphs: [
          "There are more ways to pursue the next question, too: cfRNA peak workflows, raw-droplet review and quantification, SNV background modeling, fragment-origin ranking, tumour-fraction research and patient-matched CNA monitoring. The workspace helps connect each question to the inputs and reference resources it needs.",
          "These workflows use the same familiar inspection, configuration and run controls. Review peaks and counts, inspect droplet assignments, explore background evidence or compare fragment-derived signals, then bring the resulting tables and figures back into the conversation. References and sample relationships remain attached to the work as your question develops.",
        ],
      },
      {
        heading: "Stay with the result, then look closer",
        paragraphs: [
          "Results remain part of the conversation. Select a mapped figure region to ask about the exact marks it contains, or bring up to four images into one question. Screenshots and image exports from interactive Plotly figures use the same image-discussion flow, making it easier to compare a broad view with a detail. Verified source mappings connect exact numerical selections to the underlying results.",
          "A shared scientific plotting style brings cleaner typography, restrained colors, more readable labels and clearer missing-value displays across the supported figure families. Export an existing figure as PNG, SVG or PDF, choose 300, 600 or 900 DPI, and save it through the browser’s save flow. The original size and typography are retained by default; publication exports preserve earlier results and do not rerun the science. Saved coordinates also support carefully scoped redraws of historical PCA and feature-profile figures.",
        ],
      },
      {
        heading: "Choose your model, keep your task",
        paragraphs: [
          "GPT-6.1 Terra is now the default, alongside the retained GPT-6.1 Sol and GPT-6 choices. Gemini Pro, Flash and Flash-Lite provide additional cloud options, while the expanded local-model library offers compatible choices across different hardware budgets. Named API keys and one default key per provider make switching models less repetitive; the local library keeps installation, selection and hardware checks in their familiar place.",
          "Changing GPT, Gemini or a local profile continues the same scientific task. Instructions, attachments, plans and references to completed results carry forward with the conversation. You choose the model and remain in control of what is shared, so trying a different way to reason does not mean starting your research again.",
        ],
      },
      {
        heading: "The details that make a research day easier",
        paragraphs: [
          "This release also improves result downloads, image controls, readable tables, key-management dialogs and small layout details throughout the workbench. Task-owned files and local state stay separate from original datasets, while optional learning work yields to the foreground research task. You can stop work, revisit earlier results and continue without treating a completed analysis as something to repeat.",
          "The Docs bring these capabilities together with English and Simplified Chinese guides, a visual capability gallery and a bibliography with bilingual paper summaries. The portal stays concise; the detail is there when you need it. We’re excited to see the questions researchers bring to V0.2, and to keep improving the workspace through the experience of using it.",
        ],
      },
      {
        heading: "Get the source code",
        paragraphs: [
          "The project code is available under the GNU General Public License version 3 only (GPL-3.0-only). Third-party software, models and data retain their own terms. The early-access agreement applies to the separate testing programme.",
        ],
      },
    ],
    resources: [
      { label: "Download source", href: "https://github.com/LCRC-AI/liquid-agent-release/archive/refs/heads/main.zip" },
      { label: "Installation guide", href: "./docs/en/getting-started/installation/" },
      { label: "Explore the workspace", href: "#/explore" },
      { label: "What’s included", href: "./docs/en/reference/capability-status/" },
      { label: "Read the guides", href: "./docs/en/" },
    ],
  },
  {
    slug: "introducing-liquid-agent",
    title: "Introducing LIQUID-Agent",
    summary: "Our first beta brings conversational AI to liquid-biopsy research, from the initial question to analysis plans and reviewable results.",
    subtitle: "A research workspace for following molecular signals, with the evidence and the researcher in view.",
    date: "2026-10-12",
    dateLabel: "12 October 2026",
    illustration: "./assets/portal/news/first-beta-test-tube.png",
    introduction: [
      "Today we are introducing the first beta of LIQUID-Agent, a local research workspace designed to help scientists investigate the molecular signals found in liquid-biopsy data. It brings natural-language interaction, scientific tools and reviewable results into one place, helping researchers move from an initial question to a focused analysis and a considered next step.",
      "Liquid-biopsy research draws on many kinds of evidence. Understanding that evidence requires attention to what was measured, how the data were prepared and which conclusions the available inputs can support. LIQUID-Agent starts there: with the data and the research question.",
    ],
    sections: [
      {
        heading: "From a question to an analysis",
        paragraphs: [
          "Researchers can attach a local dataset and ask LIQUID-Agent to inspect its structure, identify supported inputs and explain missing prerequisites. The agent can propose an analysis plan, run the steps the researcher authorizes and bring the resulting figures, tables and reports back into the conversation.",
          "The first beta includes established workflows for cfDNA fragment signals, low-pass whole-genome sequencing and copy-number summaries, supported methylation signals and variant tables. Available operations depend on the input format, installed tools and required resources. Suggestions for further analysis are distinguished from steps the workspace can execute.",
        ],
      },
      {
        heading: "Keep the evidence in view",
        paragraphs: [
          "Results are starting points for further investigation. Researchers can ask questions about generated figures and tables, examine a selected figure region and continue from completed work. Linked conversations help bring findings from related tasks into a shared discussion while retaining their source context.",
          "A professional skill library supplies domain and workflow guidance. Task memory supports continuity, and proposed changes to reusable guidance can be inspected and accepted or declined by the researcher.",
        ],
      },
      {
        heading: "A local workspace, with researcher control",
        paragraphs: [
          "Scientific tools process data in the local workspace. Researchers choose their model connection and control what is shared with it. Cloud connections use conversation content and permitted summaries, while analysis files remain available locally for review.",
          "Researchers remain in charge of the question, the analysis scope and the next action. Plans can be revised, active work can be stopped and earlier results can be revisited. This beta is designed for research and supports scientific judgment through visible evidence.",
        ],
      },
      {
        heading: "Join the first beta",
        paragraphs: [
          "This first release begins with limited early access. We invite researchers to explore the workspace and share feedback on its usefulness, clarity and scientific fit. The Docs explain how to get started, and Try it takes you to the early-access information and application.",
        ],
      },
    ],
    resources: [
      { label: "Install the current version", href: "./docs/en/getting-started/installation/" },
    ],
  },
];

export function getSortedPortalNews(): PortalNewsItem[] {
  return [...portalNews].sort((left, right) => right.date.localeCompare(left.date) || left.slug.localeCompare(right.slug));
}

export function getLatestPortalNews(limit = 3): PortalNewsItem[] {
  return getSortedPortalNews().slice(0, Math.min(3, Math.max(0, Math.floor(limit))));
}

export function findPortalNews(route: string) {
  return portalNews.find(item => route === `#/news/${item.slug}`);
}
