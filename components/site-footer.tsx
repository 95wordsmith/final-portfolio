import { site } from "@/content/profile";

// Evaluated at build time, so this is the date of the last deploy.
const updated = new Date();

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          &copy; {updated.getFullYear()} {site.name}. Last updated{" "}
          <time dateTime={updated.toISOString().slice(0, 10)}>
            {updated.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
          </time>
          .
        </p>
        <ul>
          <li>
            <a href={`mailto:${site.email}`}>Email</a>
          </li>
          <li>
            <a href={site.links.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={site.links.github}>GitHub</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
