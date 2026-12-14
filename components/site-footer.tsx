import { site } from "@/content/profile";
import { Github, Linkedin, Mail } from "./icons";

// Evaluated at build time, so this is the date of the last deploy.
const updated = new Date();

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          &copy; {updated.getFullYear()} {site.name}
        </p>
        <ul>
          <li>
            <a href={`mailto:${site.email}`}>
              <Mail /> Email
            </a>
          </li>
          <li>
            <a href={site.links.linkedin}>
              <Linkedin /> LinkedIn
            </a>
          </li>
          <li>
            <a href={site.links.github}>
              <Github /> GitHub
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
