import { PageLayout, SharedLayout } from "./quartz/cfg"
import * as Component from "./quartz/components"

const repoUrl = process.env.WIKI_REPO_URL || ""
const footerLinks: Record<string, string> = {
  ...(repoUrl ? { Source: repoUrl } : {}),
  Quartz: "https://quartz.jzhao.xyz/",
}

const explorer = Component.Explorer({
  title: "Directory",
  folderDefaultState: "open",
  folderClickBehavior: "link",
  useSavedState: true,
  filterFn: (node) => node.slugSegment !== "tags",
  mapFn: (node) => {
    const labels: Record<string, string> = {
      wiki: "Wiki",
      sources: "Sources",
      candidates: "Candidates",
      log: "Operation Log",
      GUIDE: "Editorial Guide",
    }
    if (node.slugSegment in labels && (!node.data || node.data.title === node.slugSegment)) {
      node.displayName = labels[node.slugSegment]!
    }
  },
  sortFn: (a, b) => {
    if (a.isFolder !== b.isFolder) {
      return a.isFolder ? -1 : 1
    }
    if (a.isFolder && b.isFolder) {
      const folderOrder: Record<string, number> = { wiki: 0, sources: 1 }
      const oa = folderOrder[a.slugSegment] ?? 99
      const ob = folderOrder[b.slugSegment] ?? 99
      if (oa !== ob) return oa - ob
    }
    // Sort source notes newest-first (YYYY-MM-DD-... filenames)
    if (!a.isFolder && !b.isFolder && a.slug.startsWith("sources/") && b.slug.startsWith("sources/")) {
      return b.slugSegment.localeCompare(a.slugSegment, undefined, {
        numeric: true,
        sensitivity: "base",
      })
    }
    return a.displayName.localeCompare(b.displayName, undefined, {
      numeric: true,
      sensitivity: "base",
    })
  },
})

export const sharedPageComponents: SharedLayout = {
  head: Component.Head(),
  header: [],
  afterBody: [],
  footer: Component.Footer({
    links: footerLinks,
  }),
}

// Every Sacho markdown page starts with its own `# H1` (including `[^source]` on source notes),
// so we omit `Component.ArticleTitle()` on content pages to avoid duplicate H1 headings.
export const defaultContentPageLayout: PageLayout = {
  beforeBody: [
    Component.ConditionalRender({
      component: Component.Breadcrumbs({
        spacerSymbol: "/",
        rootName: "index",
      }),
      condition: (page) => page.fileData.slug !== "index",
    }),
    Component.ContentMeta({ showReadingTime: true, showComma: false }),
    Component.TagList(),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
        { Component: Component.ReaderMode() },
      ],
    }),
    explorer,
  ],
  right: [
    Component.Graph({
      localGraph: {
        drag: true,
        zoom: true,
        depth: 1,
        scale: 1.1,
        repelForce: 0.5,
        centerForce: 0.3,
        linkDistance: 30,
        fontSize: 0.6,
        opacityScale: 1,
        showTags: false,
      },
      globalGraph: {
        drag: true,
        zoom: true,
        depth: -1,
        scale: 0.9,
        repelForce: 0.5,
        centerForce: 0.3,
        linkDistance: 30,
        fontSize: 0.6,
        opacityScale: 1,
        showTags: false,
      },
    }),
    Component.DesktopOnly(Component.TableOfContents()),
    Component.Backlinks(),
  ],
}

// Auto-generated folder and tag index pages have no body H1, so keep ArticleTitle here.
export const defaultListPageLayout: PageLayout = {
  beforeBody: [
    Component.Breadcrumbs({
      spacerSymbol: "/",
      rootName: "index",
    }),
    Component.ArticleTitle(),
    Component.ContentMeta({ showReadingTime: false }),
  ],
  left: [
    Component.PageTitle(),
    Component.MobileOnly(Component.Spacer()),
    Component.Flex({
      components: [
        {
          Component: Component.Search(),
          grow: true,
        },
        { Component: Component.Darkmode() },
      ],
    }),
    explorer,
  ],
  right: [],
}
