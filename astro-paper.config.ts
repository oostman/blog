import { defineAstroPaperConfig } from "./src/types/config";

const [owner, repository] = (process.env.GITHUB_REPOSITORY ?? "").split("/");
const pagesUrl = owner && repository
  ? `https://${owner}.github.io/${repository.toLowerCase() === `${owner.toLowerCase()}.github.io` ? "" : `${repository}/`}`
  : "https://example.com/";

export default defineAstroPaperConfig({
  site: {
    url: pagesUrl,
    title: "My Blog",
    description: "A personal blog.",
    author: "Blog Author",
    ogImage: "default-og.jpg",
    lang: "en",
    timezone: "UTC",
    dir: "ltr",
  },
  posts: {
    perPage: 4,
    perIndex: 4,
  },
  features: {
    lightAndDarkMode: true,
    dynamicOgImage: true,
    showArchives: true,
    showBackButton: true,
    editPost: { enabled: false },
    search: "pagefind",
    toc: true,
  },
  socials: [],
  shareLinks: [
    { name: "whatsapp", url: "https://wa.me/?text=" },
    { name: "facebook", url: "https://www.facebook.com/sharer.php?u=" },
    { name: "x",        url: "https://x.com/intent/post?url=" },
    { name: "telegram", url: "https://t.me/share/url?url=" },
    { name: "pinterest", url: "https://pinterest.com/pin/create/button/?url=" },
    { name: "mail",     url: "mailto:?subject=See%20this%20post&body=" },
  ],
});
