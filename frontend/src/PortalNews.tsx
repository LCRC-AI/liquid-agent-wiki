import { Fragment } from "react";
import { LiquidWordmark } from "./LiquidWordmark";
import { currentLanguage } from "./i18n";
import { findPortalNews, getLatestPortalNews, getSortedPortalNews } from "./portalNewsContent";
import "./portal-news.css";

const INSTALLER_DOWNLOAD = "https://huggingface.co/datasets/LCRC-AI/liquid-agent";

function newsResourceHref(href: string) {
  return href.startsWith("./docs/en/")
    ? href.replace("./docs/en/", `./docs/${currentLanguage() === "zh-CN" ? "zh" : "en"}/`)
    : href;
}

function NewsText({ text }: { text: string }) {
  return <>{text.split("LIQUID-Agent").map((part, index) => <Fragment key={index}>
    {index > 0 && <LiquidWordmark />}{part}
  </Fragment>)}</>;
}

export function PortalNewsBlock() {
  const latest = getLatestPortalNews(3);
  return <section className="liquid-news" aria-labelledby="liquid-news-title">
    <h2 id="liquid-news-title" className="liquid-news-title">News</h2>
    <div className="liquid-news-grid" data-count={latest.length}>
      {latest.map(item => <a className="liquid-news-card" key={item.slug}
        href={`#/news/${item.slug}`} aria-labelledby={`news-${item.slug}-title`}>
        <h3 id={`news-${item.slug}-title`}><NewsText text={item.title} /></h3>
        <time className="liquid-news-card-date" dateTime={item.date}>{item.dateLabel}</time>
        <p>{item.summary}</p>
        {item.illustration && <img className="liquid-news-illustration" src={item.illustration} width="1200" height="900"
          alt="" loading="lazy" decoding="async" />}
        <span className="liquid-news-read">Read the announcement <span aria-hidden="true">↗</span></span>
      </a>)}
      <a className="liquid-news-more" href="#/news">More <span aria-hidden="true">↗</span></a>
    </div>
  </section>;
}

export function PortalNewsArchive() {
  return <main id="liquid-main" className="liquid-news-archive" tabIndex={-1}>
    <a className="liquid-news-back" href="#/">← Back to home</a>
    <header className="liquid-news-archive-header"><h1>News</h1></header>
    <ul className="liquid-news-list">
      {getSortedPortalNews().map(item => <li key={item.slug}>
        <a href={`#/news/${item.slug}`}>
          <span><NewsText text={item.title} /></span>
          <time dateTime={item.date}>{item.dateLabel}</time>
        </a>
      </li>)}
    </ul>
  </main>;
}

export function PortalNewsArticle({ route }: { route: string }) {
  const item = findPortalNews(route);
  if (!item) return <main id="liquid-main" className="liquid-news-article" tabIndex={-1}>
    <a className="liquid-news-back" href="#/news">← All news</a>
    <h1>News article not found</h1>
    <p>This announcement is unavailable. Browse all news for the latest updates.</p>
  </main>;
  return <main id="liquid-main" className="liquid-news-article" tabIndex={-1}>
    <a className="liquid-news-back" href="#/news">← All news</a>
    <article aria-labelledby="liquid-announcement-title">
      <header className="liquid-news-article-header">
        <h1 id="liquid-announcement-title"><NewsText text={item.title} /></h1>
        <p className="liquid-news-subtitle">{item.subtitle}</p>
      </header>
      <div className="liquid-news-article-body">
        {item.introduction.map(paragraph => <p key={paragraph}><NewsText text={paragraph} /></p>)}
        {item.sections.map(section => <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}><NewsText text={paragraph} /></p>)}
        </section>)}
      </div>
      <footer className="liquid-news-article-ending">
        <nav className="liquid-news-article-links" aria-label="Announcement resources">
          {(item.resources ?? [{ label: "Download installer", href: INSTALLER_DOWNLOAD }]).map(resource => {
            const external = /^https?:\/\//i.test(resource.href);
            return <a className="liquid-text-link" href={newsResourceHref(resource.href)} key={resource.href}
              target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined}>{resource.label}</a>;
          })}
        </nav>
        <div className="liquid-news-article-date"><time dateTime={item.date}>{item.dateLabel}</time></div>
      </footer>
      {item.illustration && <img className="liquid-news-article-illustration" src={item.illustration} width="1200" height="900"
        alt="" loading="lazy" decoding="async" />}
    </article>
  </main>;
}
