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
 * Visual direction inspired by monochrome terminal manuals (pure/near-black ground,
 * 1px hairlines, 0px radius, monospace voice + readable sans prose, restrained blue links).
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
    ignorePatterns: [".git", ".github", ".quartz", "private", "templates", ".obsidian"],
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
          light: "#fbfbfb",
          lightgray: "#e0e0e0",
          gray: "#6b6b6b",
          darkgray: "#262626",
          dark: "#0a0a0a",
          secondary: "#3b5cf6",
          tertiary: "#1d4ed8",
          highlight: "rgba(59, 92, 246, 0.08)",
          textHighlight: "rgba(59, 92, 246, 0.22)",
        },
        darkMode: {
          light: "#0a0a0a",
          lightgray: "#262626",
          gray: "#737373",
          darkgray: "#d4d4d4",
          dark: "#f5f5f5",
          secondary: "#54a2ff",
          tertiary: "#90c5ff",
          highlight: "rgba(84, 162, 255, 0.10)",
          textHighlight: "rgba(84, 162, 255, 0.28)",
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
          light: "github-light",
          dark: "one-dark-pro",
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
