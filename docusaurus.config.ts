import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type { Options as DocsOptions } from "@docusaurus/plugin-content-docs";
import type * as Preset from "@docusaurus/preset-classic";
import storybooks from "./src/data/storybooks.json";

const projects = [
  { id: "nyte", label: "Install" },
  { id: "nyte-server", label: "Server" },
  { id: "nyte-web", label: "Web" },
  { id: "nyte-ui", label: "UI" }
];

const config: Config = {
  title: "Nyte Docs",
  tagline: "Documentation for Nyte, a self-hosted media platform",
  future: { v4: true },
  url: "https://use-nyte.github.io",
  baseUrl: "/docs/",
  organizationName: "use-nyte",
  projectName: "docs",
  onBrokenLinks: "throw",
  staticDirectories: ["static", ".generated/static"],
  plugins: projects.map(({ id }): [string, DocsOptions] => [
    "@docusaurus/plugin-content-docs",
    {
      id,
      path: `.generated/docs/${id}`,
      routeBasePath: id,
      // TypeDoc includes TanStack Router's __root directory in the web reference.
      ...(id === "nyte-web" ? { exclude: ["**/_*.{md,mdx}", "**/__tests__/**"] } : {}),
      editUrl: ({ docPath }) =>
        docPath.startsWith("api/") ? undefined : `https://github.com/use-nyte/${id}/edit/main/docs/${docPath}`,
      async sidebarItemsGenerator({
        defaultSidebarItemsGenerator,
        ...args
      }): Promise<Awaited<ReturnType<typeof defaultSidebarItemsGenerator>>> {
        const items = await defaultSidebarItemsGenerator(args);
        for (const item of items) {
          if (item.type === "category" && item.link?.type === "doc" && item.link.id === "api/index") {
            item.label = "API reference";
          }
        }
        if (storybooks.some(({ repository }) => repository === id)) {
          items.push({ type: "link", label: "Storybook examples", href: `/examples#${id}`, autoAddBaseUrl: true });
        }
        return items;
      }
    }
  ]),
  presets: [
    [
      "classic",
      {
        docs: false,
        blog: false,
        theme: { customCss: "./src/css/custom.css" }
      } satisfies Preset.Options
    ]
  ],
  themeConfig: {
    colorMode: { defaultMode: "dark", respectPrefersColorScheme: false },
    navbar: {
      title: "Nyte Docs",
      items: [
        ...projects.map(({ id, label }) => ({
          type: "doc",
          docsPluginId: id,
          docId: "overview",
          label,
          position: "left" as const
        })),
        { to: "/examples", label: "Examples", position: "left" },
        { href: "https://github.com/use-nyte", label: "GitHub", position: "right" }
      ]
    },
    footer: {
      links: [
        {
          title: "Documentation",
          items: projects.map(({ id, label }) => ({ label, to: `/${id}/` }))
        },
        {
          title: "Resources",
          items: [
            { label: "Storybook examples", to: "/examples" },
            { label: "GitHub", href: "https://github.com/use-nyte" }
          ]
        }
      ]
    },
    prism: { theme: prismThemes.github, darkTheme: prismThemes.dracula }
  } satisfies Preset.ThemeConfig
};

export default config;
