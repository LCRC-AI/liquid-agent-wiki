import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { PortalCapabilities } from "./PortalCapabilities";
import { PortalWave } from "./PortalWave";
import { PortalResearchStats } from "./PortalResearchStats";
import { PortalNewsArticle, PortalNewsArchive, PortalNewsBlock } from "./PortalNews";
import { findPortalNews } from "./portalNewsContent";
import { LiquidWordmark } from "./LiquidWordmark";
import { currentLanguage } from "./i18n";
import { portalText as t } from "./portalText";
import { SOFTWARE_REPOSITORY_URL } from "./portalLinks";

const DNA_HISTORY = "https://le.ac.uk/news/2019/september/10-celebrating-35-years-of-dna-fingerprinting";
const LIQUID_RESEARCH = "https://le.ac.uk/lcrc/research/liquid-biopsy-for-detection-and-stratification-of-cancer";

function docsHref(path = "") {
  return `./docs/${currentLanguage() === "zh-CN" ? "zh" : "en"}/${path}`;
}

// Keep existing bookmarks useful while moving detailed instruction into Docs.
function legacyDestination(route: string): string | null {
  const section = route.replace(/^#\//, "").split("?")[0];
  if (["about", "values", "mission"].includes(section)) return "#/story";
  if (["capabilities", "evidence"].includes(section)) return "#/explore";
  if (section === "install" || section === "guides/setup") return docsHref("getting-started/installation/");
  if (section === "gallery") return docsHref("getting-started/workspace-walkthrough/");
  if (section.startsWith("gallery/")) {
    const page = section.split("/")[1];
    return docsHref(page === "joint" ? "guides/linked-tasks-and-memory/" : page === "skills" ? "guides/professional-skills/" : "guides/cfdna-analysis/");
  }
  if (section.startsWith("guides/")) {
    const guide = section.split("/")[1];
    const paths: Record<string, string> = {
      data: "getting-started/web-ui/", results: "getting-started/web-ui/",
      autopilot: "getting-started/web-ui/", llm: "guides/openai-configuration/",
      deployment: "getting-started/installation/", privacy: "guides/local-data-privacy/",
    };
    return docsHref(paths[guide] || "getting-started/workspace-walkthrough/");
  }
  if (section === "guides" || section === "modes") return docsHref();
  if (section === "trust") return docsHref("guides/local-data-privacy/");
  return null;
}

function PortalHeader({ page }: { page: string }) {
  const docs = docsHref();
  return <header className="liquid-header">
    <nav className="portal-nav liquid-navigation" aria-label={t("Portal navigation")}>
      <a className="liquid-brand" href="#/" aria-label={t("LIQUID-Agent home")}>
        <img src="./assets/portal/liquid-agent-mark.png" width="29" height="29" alt="" />
        <LiquidWordmark />
      </a>
      <div className="portal-tags liquid-links">
        <a href="#/explore" aria-current={page === "explore" ? "page" : undefined}>{t("Explore")}</a>
        <a href="#/story" aria-current={page === "story" ? "page" : undefined}>{t("Our story")}</a>
        <a href={docs}>{t("Docs")}</a>
      </div>
      <div className="liquid-header-actions">
        <a className="portal-nav-cta liquid-button" href={docsHref("getting-started/installation/")}>{t("Try it")}</a>
      </div>
      <details className="liquid-mobile-menu" key={page} onClick={event => {
        if (!(event.target instanceof Element) || !event.target.closest("a")) return;
        event.currentTarget.open = false;
        event.currentTarget.querySelector<HTMLElement>("summary")?.focus();
      }}>
        <summary aria-label={t("Open portal menu")}>{t("Menu")}</summary>
        <nav aria-label={t("Mobile navigation")}>
          <a href="#/explore" aria-current={page === "explore" ? "page" : undefined}>{t("Explore")}</a>
          <a href="#/story" aria-current={page === "story" ? "page" : undefined}>{t("Our story")}</a>
          <a href={docs}>{t("Docs")}</a>
        </nav>
      </details>
    </nav>
  </header>;
}

const FOOTER_GROUPS = [
  { title: "Start", links: [
    { label: "Install", href: SOFTWARE_REPOSITORY_URL },
    { label: "Attach data", path: "getting-started/web-ui/" },
    { label: "Plan and run", path: "getting-started/web-ui/" },
    { label: "Review outputs", path: "guides/images-and-result-actions/" },
  ] },
  { title: "Examples", links: [
    { label: "Fragmentomics", path: "guides/cfdna-analysis/" },
    { label: "LPWGS / CNV", path: "guides/cfdna-analysis/" },
    { label: "Joint sources", path: "guides/linked-tasks-and-memory/" },
    { label: "Skill memory", path: "guides/professional-skills/" },
  ] },
  { title: "Resources", links: [
    { label: "Docs", path: "" },
    { label: "Workflow examples", path: "getting-started/workspace-walkthrough/" },
    { label: "Current capabilities", path: "reference/capability-status/" },
    { label: "Research references", path: "reference/bibliography/" },
  ] },
];

function PortalFooter() {
  return <footer className="portal-footer liquid-footer" aria-label={t("Liquid Agent site map")}>
    <div className="liquid-footer-top">
      <div className="liquid-footer-brand">
        <a className="liquid-footer-wordmark" href="#/"><LiquidWordmark /></a>
        <a className="liquid-university-logo" href="https://le.ac.uk/" target="_blank" rel="noreferrer">
          <img src="./assets/portal/university-of-leicester.svg" width="180" height="48" alt={t("University of Leicester")} loading="lazy" />
        </a>
      </div>
      <nav className="liquid-footer-contact" aria-label={t("Contact links")}>
        <h2>{t("Contact")}</h2>
        <a href="https://superhy.github.io/" target="_blank" rel="noopener noreferrer">{t("Founder")}</a>
        <div className="liquid-footer-socials">
          <a className="liquid-social-link" href="https://www.linkedin.com/in/superhy/" target="_blank" rel="noopener noreferrer" aria-label={t("Founder on LinkedIn")} title="LinkedIn">
            <span className="liquid-social-icon liquid-social-icon-linkedin" aria-hidden="true" />
          </a>
          <a className="liquid-social-link" href="https://x.com/superhy199148" target="_blank" rel="noopener noreferrer" aria-label={t("Founder on X")} title="X">
            <span className="liquid-social-icon liquid-social-icon-x" aria-hidden="true" />
          </a>
        </div>
      </nav>
      {FOOTER_GROUPS.map(group => <nav key={group.title} aria-label={t("{0} links", { 0: t(group.title) })}>
        <h2>{t(group.title)}</h2>
        {group.links.map(link => <a key={link.label} href={"href" in link ? link.href : docsHref(link.path)}>{t(link.label)}</a>)}
        {group.title === "Resources" && <a href={SOFTWARE_REPOSITORY_URL} target="_blank" rel="noreferrer">{t("Source on GitHub")}</a>}
      </nav>)}
    </div>
    <div className="liquid-footer-bottom">
      <div className="liquid-footer-copyright">
        <span>© {new Date().getFullYear()} <LiquidWordmark />.</span>
        <span>{t("For liquid-biopsy research.")}</span>
        <a href={SOFTWARE_REPOSITORY_URL} target="_blank" rel="noopener noreferrer">V0.2 code · GPL-3.0-only</a>
      </div>
      <div className="liquid-footer-legal" role="group" aria-label={t("Terms and licensing references")}>
        <span>Early-access programme</span>
        <a className="portal-footer-terms" href={docsHref("release-terms/")}>{t("Terms of Use & Licensing")}</a>
      </div>
    </div>
  </footer>;
}

function PortalHome() {
  return <main id="liquid-main" tabIndex={-1}>
    <section className="portal-hero liquid-hero liquid-hero-immersive">
      <PortalWave className="liquid-hero-wave" />
      <div className="liquid-hero-body">
        <h1>{t("Tracking the early signs of danger.")}</h1>
        <p>{t("AI for liquid-biopsy research, helping scientists investigate the molecular signals of cancer.")}</p>
        <a className="liquid-text-link" href={SOFTWARE_REPOSITORY_URL}>{t("Explore")} <LiquidWordmark /></a>
      </div>
    </section>
    <PortalNewsBlock />
    <section className="liquid-home-statement">
      <h2>{t("Earlier insight begins with a closer look.")}</h2>
      <p>{t("We bring intelligence to the research question, helping scientists follow small signals toward a deeper understanding of cancer.")}</p>
      <a className="liquid-text-link" href="#/story">{t("Our story")}</a>
    </section>
    <PortalResearchStats />
  </main>;
}

function PortalStory() {
  return <main id="liquid-main" className="liquid-story" tabIndex={-1}>
    <section className="portal-hero liquid-hero">
      <h1>{t("Earlier insight. More tomorrows.")}</h1>
      <p>{t("Our ambition is to help researchers understand cancer sooner, through the molecular clues it leaves behind.")}</p>
    </section>
    <section className="liquid-history" aria-labelledby="liquid-history-title">
      <div className="liquid-history-year" data-year="1984" aria-hidden="true">1984</div>
      <div className="liquid-story-copy">
        <h2 id="liquid-history-title">{t("A discovery that taught us to look closer.")}</h2>
        <p>{t("In 1984, Sir Alec Jeffreys discovered DNA fingerprinting at the University of Leicester, revealing the power of looking closely at molecular differences.")}</p>
        <p>{t("That breakthrough transformed forensic science. Its enduring lesson is broader: small differences can carry profound meaning.")}</p>
        <a className="liquid-text-link" href={DNA_HISTORY} target="_blank" rel="noreferrer">{t("The Leicester discovery")}</a>
      </div>
    </section>
    <section className="liquid-research-story">
      <h2>{t("From identity to possibility.")}</h2>
      <p>{t("Today, Leicester’s liquid-biopsy research investigates cancer signals in blood, including cell free DNA (cfDNA), circulating tumour DNA (ctDNA), and so on, to study detection, relapse and treatment response.")}</p>
      <a className="liquid-text-link" href={LIQUID_RESEARCH} target="_blank" rel="noreferrer">{t("Liquid-biopsy research at Leicester")}</a>
    </section>
    <section className="liquid-ambition">
      <h2>{t("Intelligence in service of life.")}</h2>
      <p>{t("Inspired by that scientific tradition,")} <LiquidWordmark /> {t("brings AI into liquid-biopsy analysis, helping researchers connect data, evidence and the next meaningful question.")}</p>
      <p>{t("We work toward a future where earlier understanding opens more possibilities. Scientific judgment remains with the researcher; our role is to support it.")}</p>
      <a className="liquid-text-link" href={SOFTWARE_REPOSITORY_URL}>{t("Explore the research workspace")}</a>
    </section>
  </main>;
}

export function LiquidPortal({ route }: { route: string }) {
  const shell = useRef<HTMLDivElement>(null);
  const language = currentLanguage();
  useLayoutEffect(() => {
    document.documentElement.lang = "en";
    // Keep the latest explicit preference for Docs and the workbench, including
    // changes made in another tab while the English portal is open.
    return () => { document.documentElement.lang = currentLanguage(); };
  }, [language]);
  const destination = legacyDestination(route);
  const newsArchive = route === "#/news";
  const page = route.startsWith("#/explore") ? "explore" : route.startsWith("#/story") ? "story" : newsArchive || route.startsWith("#/news/") ? "news" : "home";
  const newsTitle = newsArchive ? "News" : findPortalNews(route)?.title || "News article not found";
  const [immersed, setImmersed] = useState(page === "home");
  useEffect(() => {
    setImmersed(page === "home");
    const hero = shell.current?.querySelector(".liquid-hero-immersive");
    if (page !== "home" || !hero) return;
    // The water's darker top overlay moves away on scroll. Restore a solid
    // header early so navigation never relies on the brighter lower water.
    const observer = new IntersectionObserver(([entry]) => {
      setImmersed(entry.isIntersecting && entry.intersectionRatio >= 0.8);
    }, {
      root: shell.current, rootMargin: "-76px 0px 0px 0px", threshold: [0, 0.8],
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [page]);
  useEffect(() => {
    document.title = `LIQUID-Agent | ${page === "explore" ? t("Explore") : page === "story" ? t("Our story") : page === "news" ? newsTitle : t("Tracking the early signs of danger.")}`;
  }, [page, language, newsTitle]);
  useEffect(() => {
    if (destination) { window.location.replace(destination); return; }
    shell.current?.scrollTo({ top: 0, behavior: "instant" });
    if (page === "news") shell.current?.querySelector<HTMLElement>("main")?.focus({ preventScroll: true });
    const closeMenu = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      shell.current?.querySelectorAll<HTMLDetailsElement>("details[open]").forEach(menu => {
        menu.open = false;
        menu.querySelector<HTMLElement>("summary")?.focus();
      });
    };
    shell.current?.addEventListener("keydown", closeMenu);
    const element = shell.current;
    return () => element?.removeEventListener("keydown", closeMenu);
  }, [route, destination, page]);
  return <div ref={shell} className={`liquid-portal${page === "home" ? " liquid-portal-home" : ""}${immersed && page === "home" ? " liquid-portal-immersed" : ""}`}>
    <a className="liquid-skip" href="#liquid-main" onClick={event => {
      event.preventDefault();
      document.getElementById("liquid-main")?.focus();
    }}>{t("Skip to content")}</a>
    <PortalHeader page={page} />
    {page === "explore" ? <PortalCapabilities /> : page === "story" ? <PortalStory /> : page === "news" ? (newsArchive ? <PortalNewsArchive /> : <PortalNewsArticle route={route} />) : <PortalHome />}
    <PortalFooter />
  </div>;
}
