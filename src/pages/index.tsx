/* eslint-disable solid/no-react-specific-props, solid/prefer-for -- Docusaurus renders these pages with React. */
import React, { type ReactElement } from "react";
import Link from "@docusaurus/Link";
import CodeBlock from "@theme/CodeBlock";
import Layout from "@theme/Layout";

const projects = [
  {
    title: "Install Nyte",
    path: "/nyte/",
    description: "Run Nyte with Docker, choose an image, and check your installation."
  },
  {
    title: "Nyte Server",
    path: "/nyte-server/",
    description: "Run the backend locally, configure its network settings, and read the API reference."
  },
  {
    title: "Nyte Web",
    path: "/nyte-web/",
    description: "Develop the browser app and explore its API reference and screen layouts."
  },
  {
    title: "Nyte UI",
    path: "/nyte-ui/",
    description: "Use shared SolidJS components and TypeScript utilities in Nyte clients."
  }
];

const quickStart = [
  "docker run --rm " + "\\",
  "  -p 127.0.0.1:52470:52470 " + "\\",
  "  ghcr.io/use-nyte/nyte:nightly"
].join("\n");

/** The docs entry point for people installing Nyte and contributors working on a component. */
export default function Home(): ReactElement {
  return (
    <Layout description="Install Nyte, develop its server and web app, or explore its shared UI.">
      <header className="docs-hero">
        <div className="site-container docs-hero__grid">
          <div>
            <h1>Nyte documentation</h1>
            <p>Run your own media platform or build on Nyte’s server, web app, and shared UI.</p>
            <div className="site-actions">
              <Link className="button button--primary" to="/nyte/">
                Installation guide
              </Link>
              <Link className="button button--outline button--secondary" to="/examples">
                Explore examples
              </Link>
            </div>
          </div>
          <section className="quick-start" aria-labelledby="quick-start-title">
            <h2 id="quick-start-title">Try Nyte with Docker</h2>
            <CodeBlock language="bash">{quickStart}</CodeBlock>
            <p>
              Then open <a href="http://localhost:52470">localhost:52470</a>.
            </p>
          </section>
        </div>
      </header>

      <section className="site-container project-section" aria-labelledby="project-section-title">
        <h2 id="project-section-title">Project guides</h2>
        <div className="project-grid">
          {projects.map(({ title, path, description }) => (
            <Link key={path} to={path} className="project-card">
              <h3>
                <span>{title}</span>
                <span aria-hidden="true">↗</span>
              </h3>
              <p>{description}</p>
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
