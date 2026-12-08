import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageSchema from "@/components/seo/PageSchema";
import LegalScript from "./LegalScript";
import type { LegalBlock, LegalContent } from "./types";

function Block({ block, index }: { block: LegalBlock; index: number }) {
  if (block.type === "p") return <p key={index}>{block.children}</p>;
  if (block.type === "note") return <p key={index} className="lnote">{block.children}</p>;
  if (block.type === "ul") return <ul key={index}>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul>;
  if (block.type === "ol") return <ol key={index}>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ol>;
  if (block.type === "table") {
    return (
      <div className="ltable" key={index}>
        <table>
          {block.caption ? <caption>{block.caption}</caption> : null}
          <thead><tr>{block.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j} data-th={block.head[j]}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  return (
    <div className="lfaqs" key={index}>
      {block.items.map((item) => (
        <details key={item.q}>
          <summary>{item.q}<i aria-hidden="true" /></summary>
          <div className="la">{item.a}</div>
        </details>
      ))}
    </div>
  );
}

export default function LegalPage({ content }: { content: LegalContent }) {
  return (
    <div className={`pg-legal lg-${content.slug}`}>
      <SiteHeader current={content.path} />
      <main id="top">
        <section className="lhero" id="hero" aria-labelledby="h1">
          <div className="wrap lhgrid">
            <div>
              <nav className="crumb ld" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">{content.title}</span></nav>
              <p className="lkick ld d1"><i />{content.eyebrow}</p>
              <h1 id="h1" className="ld d2">{content.heroTitle}</h1>
              <p className="lede ld d3">{content.heroText}</p>
              <div className="lmeta ld d4">
                <span><b>Last updated</b>{content.updated}</span>
                <span><b>Reading time</b>{content.readingTime}</span>
                <span><b>Written for</b>Patients and families</span>
              </div>
            </div>
            <div className="lvisual ld d3" aria-hidden="true">
              <div className="lv-ring" />
              <div className="lv-doc">
                <span className="lv-k">{content.eyebrow}</span>
                <strong>{content.title}</strong>
                <i /><i /><i /><i />
                <small>{content.updated}</small>
              </div>
              <div className="lv-seal"><span>Plain<br />words</span></div>
              <div className="lv-note">Education, not a substitute for consultation</div>
            </div>
          </div>
        </section>

        <section className="lsummary" aria-labelledby="summary-h">
          <div className="wrap">
            <div className="lshead rv">
              <p className="eyebrow">In plain words</p>
              <h2 id="summary-h">The short version, <em>before the detail.</em></h2>
            </div>
            <div className="lsgrid">
              {content.summary.map((item, i) => (
                <article className="rv" key={item.title} style={{ transitionDelay: `${i * 70}ms` }}>
                  <span>{String(i + 1).padStart(2, "0")}</span>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="lbody" id="doc" aria-label={`${content.title} full text`}>
          <div className="wrap lgrid">
            <aside className="ltocw">
              <nav className="ltoc" aria-label="Contents">
                <b>Contents</b>
                {content.sections.map((section) => (
                  <a key={section.id} href={`#${section.id}`} data-toc={section.id}><span>{section.num}</span>{section.title}</a>
                ))}
                <button type="button" className="lprint" data-print>Print this page</button>
              </nav>
            </aside>
            <div className="lcontent">
              {content.sections.map((section) => (
                <section className="lawsec rv" id={section.id} key={section.id}>
                  <h2><span>{section.num}</span>{section.title}</h2>
                  <p className="plain">{section.plain}</p>
                  {section.blocks.map((block, i) => <Block block={block} index={i} key={i} />)}
                </section>
              ))}
            </div>
          </div>
        </section>

        <section className="lcta dark" id="ask">
          <div className="wrap">
            <p className="eyebrow rv">Questions about this page?</p>
            <h2 className="rv">{content.ctaTitle}</h2>
            <p className="lede rv">{content.ctaText}</p>
            <div className="row rv" style={{ justifyContent: "center" }}>
              <a className="btn btn-l mag" href="https://wa.me/917009521950?text=Hello%2C%20I%20have%20a%20question%20about%20the%20information%20on%20Dr%20Gaurav%20Jaswal%27s%20website." target="_blank" rel="noopener">Message on WhatsApp <span className="ic"><svg className="i" style={{ width: "16px", height: "16px" }}><use href="#i-arrow" /></svg></span></a>
              <a className="btn btn-g mag" href="tel:+917009521950"><svg className="i" style={{ width: "18px", height: "18px" }}><use href="#i-phone" /></svg>Call +91 70095 21950</a>
            </div>
            <p className="lemerg">Medical emergency? Call <a href="tel:108">108</a> or <a href="tel:112">112</a>, or go to the nearest emergency department.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
      <PageSchema path={content.path} />
      <LegalScript />
    </div>
  );
}
