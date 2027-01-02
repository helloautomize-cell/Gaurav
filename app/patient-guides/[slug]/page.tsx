import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageSchema from "@/components/seo/PageSchema";
import GuideIcon from "@/components/patient-guides/GuideIcon";
import GuideMarkdown, { markdownH2s } from "@/components/patient-guides/GuideMarkdown";
import { formatGuideDate, patientGuides, patientGuidePath } from "@/lib/patient-guides";
import { relatedTreatment } from "@/lib/related-treatment";
import { SITE_URL } from "@/lib/seo/url";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/seo/metadata";
import PageScript from "../Script";
import "../page.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return patientGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(patientGuidePath(slug));
}

function SourceItem({ source }: { source: string }) {
  const match = source.match(/https?:\/\/\S+/);
  if (!match) return <li>{source}</li>;
  const url = match[0].replace("https://gaurav-topaz-three.vercel.app", SITE_URL);
  const label = source.replace(match[0], "").replace(/\s+/g, " ").trim().replace(/[.\s]+$/, "");
  return <li><a href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>;
}

export default async function PatientGuideArticlePage({ params }: Props) {
  const { slug } = await params;
  const guide = patientGuides.find((item) => item.slug === slug);
  if (!guide) notFound();

  const path = patientGuidePath(guide.slug);
  const headings = markdownH2s(guide.content);
  const others = patientGuides.filter((item) => item.slug !== guide.slug);
  const related = [
    ...others.filter((item) => item.category === guide.category),
    ...others.filter((item) => item.category !== guide.category),
  ].slice(0, 2);
  const treatment = relatedTreatment(guide.slug);

  return (
    <div className="pg-patient-guides guide-article-page">
      <SiteHeader current="/patient-guides/" />
      <main id="top">
        <section className="ahero" id="hero" aria-labelledby="h1">
          <div className="wrap">
            <nav className="crumb ld" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/patient-guides/">Patient Guides</Link><span aria-hidden="true">/</span><span aria-current="page">{guide.category}</span>
            </nav>
            <div className="ahgrid">
              <div>
                <p className="kick ld d1"><span>{guide.category}</span>{"Published "}<time dateTime={guide.published}>{formatGuideDate(guide.published)}</time></p>
                <h1 id="h1" className="ld d2">{guide.title}</h1>
                <p className="lede ld d3">{guide.excerpt}</p>
                <div className="article-meta ld d4">
                  <span>Medically reviewed by <Link href="/about/">{site.name}</Link>, {site.degrees}, Reg. No. {site.registration.number}, on <time dateTime={guide.published}>{formatGuideDate(guide.published)}</time></span>
                  <span>{guide.readingTime} minute read</span>
                </div>
              </div>
              <div className="article-mark ld d3" aria-hidden="true">
                <GuideIcon icon={guide.icon} />
                <span>{guide.category}</span>
              </div>
            </div>
          </div>
        </section>

        <div className="wrap article-shell">
          <aside className="article-side" aria-label="Guide navigation">
            <div className="side-card">
              <b>On this page</b>
              {headings.map((heading) => <a href={`#${heading.id}`} key={heading.id}>{heading.text}</a>)}
            </div>
            <div className="side-cta">
              <b>Questions about your own reports?</b>
              <p>Share them before you travel and ask whether a clinic or video visit is the right first step.</p>
              <a href="https://wa.me/917009521950?text=Hello%2C%20I%20have%20a%20question%20about%20my%20cancer%20treatment%20plan." target="_blank" rel="noopener">Ask on WhatsApp</a>
            </div>
          </aside>

          <article className="article-body" aria-labelledby="h1">
            <GuideMarkdown markdown={guide.content} />

            {treatment ? (
              <p className="related-treatment"><b>Related treatment:</b> <Link href={treatment.path}>{treatment.label}</Link></p>
            ) : null}

            <section className="references" aria-labelledby="references-h">
              <h2 id="references-h">References</h2>
              <ol>
                {guide.sources.map((source) => <SourceItem source={source} key={source} />)}
              </ol>
            </section>

            <section className="article-disclaimer" aria-label="Medical disclaimer">
              <b>A note before you act on this guide</b>
              <p>This page is general information and does not replace a consultation, examination or advice from your treating doctor. If you have urgent symptoms, seek care the same day.</p>
            </section>

            <section className="related-guides" aria-labelledby="related-h">
              <p className="eyebrow">Continue reading</p>
              <h2 id="related-h">Related patient guides</h2>
              <div>
                {related.map((item) => (
                  <Link href={patientGuidePath(item.slug)} key={item.slug}>
                    <span className="card-icon"><GuideIcon icon={item.icon} /></span>
                    <span className="meta"><b>{item.category}</b><span>{formatGuideDate(item.published)} · {item.readingTime} min read</span></span>
                    <h3>{item.title}</h3>
                    <span className="read">Read guide <svg className="i"><use href="#i-arrow"/></svg></span>
                  </Link>
                ))}
              </div>
            </section>
          </article>
        </div>

        <section className="guide-cta dark" aria-labelledby="cta-h">
          <div className="wrap cta-grid">
            <div className="rv">
              <p className="eyebrow">Consult Dr Jaswal</p>
              <h2 id="cta-h">Bring the question. <em>Bring the reports.</em></h2>
            </div>
            <div className="rv d2">
              <p>A useful opinion depends on the biopsy report, scan images, treatment already given and the exact plan being discussed. Send them ahead so the consultation can focus on your decision.</p>
              <div className="row" style={{ marginTop: "24px" }}>
                <Link className="btn btn-l mag" href="/contact/#book">Book a consultation <span className="ic"><svg className="i" style={{ width: "16px", height: "16px" }}><use href="#i-arrow"/></svg></span></Link>
                <a className="btn btn-g mag" href="https://wa.me/917009521950?text=Hello%2C%20I%20would%20like%20to%20share%20my%20reports%20with%20Dr%20Gaurav%20Jaswal." target="_blank" rel="noopener">Share reports</a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <PageSchema path={path} />
      <PageScript />
    </div>
  );
}
