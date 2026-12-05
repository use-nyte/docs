/* eslint-disable solid/no-destructure, solid/no-react-specific-props, solid/prefer-for -- Docusaurus renders these pages with React. */
import React, { useState, type ReactElement } from "react";
import Link from "@docusaurus/Link";
import useBaseUrl from "@docusaurus/useBaseUrl";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";
import examples from "../data/storybooks.json";

type Example = (typeof examples)[number];

/** Show a selected story inline and link to its controls in the full Storybook. */
function StorybookPreview({ repository, title, project, description, stories }: Example): ReactElement {
  const [story, setStory] = useState(stories[0]);
  const storybookUrl = useBaseUrl(`/storybook/${repository}/`);

  return (
    <section className="story-panel" aria-labelledby={repository}>
      <header className="story-panel__header">
        <Link to={`/${repository}/`}>{project}</Link>
        <Heading as="h2" id={repository}>
          {title}
        </Heading>
        <p>{description}</p>
      </header>
      {stories.length > 1 && (
        <div className="story-controls" role="group" aria-label="Story">
          {stories.map((option) => (
            <button
              type="button"
              className="story-controls__button"
              key={option.id}
              aria-pressed={option.id === story.id}
              onClick={() => setStory(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
      <iframe
        className={`story-preview story-preview--${repository}`}
        title={`${title} · ${story.label}`}
        src={`${storybookUrl}iframe.html?id=${encodeURIComponent(story.id)}&viewMode=story`}
        loading="lazy"
      />
      <div className="story-panel__footer">
        <a href={`${storybookUrl}?path=/story/${encodeURIComponent(story.id)}`}>Open in {project} Storybook</a>
      </div>
    </section>
  );
}

/** Display real stories built from the Web and UI repositories. */
export default function ExamplesPage(): ReactElement {
  return (
    <Layout title="Storybook examples" description="Explore interactive Nyte Web and Nyte UI examples.">
      <div className="site-container examples-page">
        <h1>Storybook examples</h1>
        <p className="examples-page__description">Preview Nyte Web layouts and try the components from Nyte UI.</p>
        <div className="examples-grid">
          {examples.map((example) => (
            <StorybookPreview key={example.repository} {...example} />
          ))}
        </div>
      </div>
    </Layout>
  );
}
