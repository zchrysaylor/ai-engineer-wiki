import { QuartzConfig } from "./quartz/cfg"
import * as Plugin from "./quartz/plugins"

const repoSlug = process.env.WIKI_REPO_NAME || "sacho-wiki"
const defaultTitle = repoSlug
  .split(/[-_]+/)
  .filter(Boolean)
  .map((part) => (part.toLowerCase() === "ai" ? "AI" : part[0]!.toUpperCase() + part.slice(1)))
  .join(" ")

const pageTitle = process.env.WIKI_TITLE || defaultTitle
const baseUrl = (process.env.WIKI_BASE_URL || "").replace(/^https?:\/\//, "").replace(/\/+$/, "")

/**
 * Sacho Wiki — Quartz 4 Configuration
 *
 * Palette: Petrol Lagoon (from Rex / rexbones.nvim) — deep petrol ground (#0c1618),
 * cool ice-teal foreground (#c2d8d8), lagoon teal accent (#3fc4b7), paired with
 * hairline terminal-manual typography (Geist Mono + Inter).
 */
const config: QuartzConfig = {
  configuration: {
    pageTitle,
    pageTitleSuffix: ` · ${pageTitle}`,
    enableSPA: true,
    enablePopovers: true,
    analytics: null,
    locale: "en-US",
    baseUrl: baseUrl || "localhost",
    ignorePatterns: [".git", ".github", ".quartz", "README.md", "private", "templates", ".obsidian"],
    defaultDateType: "modified",
    theme: {
      fontOrigin: "googleFonts",
      cdnCaching: true,
      typography: {
        header: "Geist Mono",
        body: "Inter",
        code: "Geist Mono",
      },
      colors: {
        lightMode: {
          light: "#f4f8f8",
          lightgray: "#d3e2e3",
          gray: "#557174",
          darkgray: "#1f3336",
          dark: "#0c1618",
          secondary: "#0f8b81",
          tertiary: "#2b6e91",
          highlight: "rgba(15, 139, 129, 0.10)",
          textHighlight: "rgba(209, 179, 102, 0.35)",
        },
        darkMode: {
          light: "#0c1618",
          lightgray: "#1e3135",
          gray: "#6d8a8d",
          darkgray: "#c2d8d8",
          dark: "#e3f0f0",
          secondary: "#3fc4b7",
          tertiary: "#72e3d7",
          highlight: "rgba(63, 196, 183, 0.12)",
          textHighlight: "rgba(209, 179, 102, 0.28)",
        },
      },
    },
  },
  plugins: {
    transformers: [
      Plugin.FrontMatter(),
      Plugin.CreatedModifiedDate({
        priority: ["frontmatter", "git", "filesystem"],
      }),
      Plugin.SyntaxHighlighting({
        theme: {
          light: "vitesse-light",
          dark: "vitesse-dark",
        },
        keepBackground: false,
      }),
      Plugin.ObsidianFlavoredMarkdown({ enableInHtmlEmbed: false }),
      Plugin.GitHubFlavoredMarkdown(),
      Plugin.TableOfContents(),
      Plugin.CrawlLinks({ markdownLinkResolution: "relative" }),
      Plugin.Description(),
    ],
    filters: [Plugin.RemoveDrafts()],
    emitters: [
      Plugin.AliasRedirects(),
      Plugin.ComponentResources(),
      Plugin.ContentPage(),
      Plugin.FolderPage(),
      Plugin.TagPage(),
      Plugin.ContentIndex({
        enableSiteMap: true,
        enableRSS: true,
      }),
      Plugin.Assets(),
      Plugin.Static(),
      Plugin.Favicon(),
      Plugin.NotFoundPage(),
    ],
  },
}

export default config
