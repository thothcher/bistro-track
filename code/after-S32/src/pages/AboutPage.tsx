import { Link } from "react-router";
import { Section } from "../components/Section";

// A page with no data, only text. What makes it a page: its own address, /about.
export function AboutPage() {
  return (
    <Section eyebrow="Our house" title="About Le Bistro">
      <div className="about">
        <p>A small French kitchen in Tbilisi. Open every evening from 18:00.</p>
        <p>
          The menu changes with the season: the kitchen sends it to this site through the Le
          Bistro API, so what you see is what is cooking today.
        </p>
        <Link to="/menu" className="btn">
          Book a table
        </Link>
      </div>
    </Section>
  );
}
