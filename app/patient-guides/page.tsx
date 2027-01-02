import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import PageSchema from "@/components/seo/PageSchema";
import GuideIcon from "@/components/patient-guides/GuideIcon";
import { formatGuideDate, patientGuides, patientGuidePath } from "@/lib/patient-guides";
import { pageMetadata } from "@/lib/seo/metadata";
import PageScript from "./Script";
import "./page.css";

export const metadata: Metadata = pageMetadata("/patient-guides/");

export default function PatientGuidesPage() {
  const [featured, ...rest] = patientGuides;
  return (
    <div className="pg-patient-guides">
      <SiteHeader current="/patient-guides/" />
      <main id="top">
        <section className="ghero" id="hero" aria-labelledby="h1">
          <div className="wrap">
            <nav className="crumb ld" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">Patient Guides</span>
            </nav>
            <div className="ghgrid">
              <div>
                <p className="kick ld d1"><span>Patient Guides</span>Clear answers before you decide</p>
                <h1 id="h1" className="ld d2">Patient guides: questions to ask <em>before radiation</em></h1>
                <p className="lede ld d3">Plain-language answer pages by Dr Gaurav Jaswal for patients and families comparing doctors, hospitals, treatment plans and second opinions in Pune.</p>
                <div className="row ld d4" style={{ marginTop: "30px" }}>
                  <a className="btn btn-p mag" href="#guides">Read the guides <span className="ic"><svg className="i" style={{ width: "16px", height: "16px" }}><use href="#i-arrow"/></svg></span></a>
                  <Link className="btn btn-o mag" href="/second-opinion/">Ask for a second opinion</Link>
                </div>
              </div>
              <div className="ghpanel ld d3" aria-label="Patient guide topics">
                {patientGuides.slice(0, 5).map((guide, index) => (
                  <Link href={patientGuidePath(guide.slug)} key={guide.slug} style={{ "--n": index } as CSSProperties}>
                    <span className="ghi"><GuideIcon icon={guide.icon} /></span>
                    <span><small>{guide.category}</small><b>{guide.title}</b></span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="guide-index" id="guides" aria-labelledby="guides-h">
          <div className="wrap">
            <div className="section-head rv">
              <p className="eyebrow">Thirty answer pages</p>
              <h2 id="guides-h">Start with the question <em>you are carrying.</em></h2>
            </div>
            <div className="guide-grid">
              <article className="guide-card featured rv">
                <Link href={patientGuidePath(featured.slug)} aria-label={featured.title}>
                  <span className="card-icon"><GuideIcon icon={featured.icon} /></span>
                  <span className="meta"><b>{featured.category}</b><span>{formatGuideDate(featured.published)} · {featured.readingTime} min read</span></span>
                  <h3>{featured.title}</h3>
                  <p>{featured.excerpt}</p>
                  <span className="read">Read guide <svg className="i"><use href="#i-arrow"/></svg></span>
                </Link>
              </article>
              {rest.map((guide, index) => (
                <article className="guide-card rv" style={{ transitionDelay: `${(index + 1) * 70}ms` }} key={guide.slug}>
                  <Link href={patientGuidePath(guide.slug)} aria-label={guide.title}>
                    <span className="card-icon"><GuideIcon icon={guide.icon} /></span>
                    <span className="meta"><b>{guide.category}</b><span>{formatGuideDate(guide.published)} · {guide.readingTime} min read</span></span>
                    <h3>{guide.title}</h3>
                    <p>{guide.excerpt}</p>
                    <span className="read">Read guide <svg className="i"><use href="#i-arrow"/></svg></span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="guide-cta dark" aria-labelledby="cta-h">
          <div className="wrap cta-grid">
            <div className="rv">
              <p className="eyebrow">Bring your reports</p>
              <h2 id="cta-h">A careful answer starts with <em>your own scan.</em></h2>
            </div>
            <div className="rv d2">
              <p>Send your biopsy report, scan reports and treatment plan before you travel. Dr Jaswal will tell you what can be answered from the records and whether a clinic visit is needed.</p>
              <div className="row" style={{ marginTop: "24px" }}>
                <a className="btn btn-l mag" href="https://wa.me/917009521950?text=Hello%2C%20I%20would%20like%20Dr%20Gaurav%20Jaswal%20to%20review%20my%20reports." target="_blank" rel="noopener">Send reports <span className="ic"><svg className="i" style={{ width: "16px", height: "16px" }}><use href="#i-arrow"/></svg></span></a>
                <Link className="btn btn-g mag" href="/contact/#book">Book a consultation</Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
      <PageSchema path="/patient-guides/" />
      <PageScript />
    </div>
  );
}
