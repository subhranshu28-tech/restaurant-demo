import Link from "next/link";
import { nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand">
              {site.wordmark} <span>{site.wordmarkAccent}</span>
            </Link>
            <p>{site.description}</p>
          </div>

          <div>
            <h4>Find us</h4>
            <ul>
              <li>{site.address.line1}</li>
              <li>{site.address.line2}</li>
              <li>
                <a href={site.address.maps} target="_blank" rel="noreferrer">
                  Get directions
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4>Hours</h4>
            <ul>
              {site.hours.map((h) => (
                <li key={h.day}>
                  {h.day} · {h.time}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4>Elsewhere</h4>
            <ul>
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`}>{site.email}</a>
              </li>
              <li>
                <a href={site.phoneHref}>{site.phone}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </span>
          <span>Design demo — not a real restaurant.</span>
        </div>
      </div>
    </footer>
  );
}
