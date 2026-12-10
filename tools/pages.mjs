/**
 * The pages of the site. This is the single list used by the sitemap and llms.txt builders.
 * Add a page here (and an HTML file) and re-run `node tools/build-sitemaps.mjs`.
 */
export const SITE = "https://welsolved.com";

/**
 * group name -> pages. `file` is the HTML source, `path` the public URL path.
 * `images` (optional) are listed with Google's image sitemap extension.
 */
export const GROUPS = {
  pages: [
    { path: "/", file: "index.html" },
    { path: "/about", file: "about.html" },
    { path: "/contact", file: "contact.html" },
    { path: "/privacy", file: "privacy.html" },
    { path: "/site-map", file: "site-map.html" },
    { path: "/ai-use-policy", file: "ai-use-policy.html" },
  ],
  services: [
    { path: "/services/custom-software-development", file: "services/custom-software-development.html",
      images: [{ path: "/assets/diagrams/custom-software-development.svg", title: "Three questions that help decide between a standard tool and custom software." }] },
    { path: "/services/mobile-app-development", file: "services/mobile-app-development.html",
      images: [{ path: "/assets/diagrams/mobile-app-development.svg", title: "How the needs of an app point to a way of building it." }] },
    { path: "/services/ai-automation", file: "services/ai-automation.html",
      images: [{ path: "/assets/diagrams/ai-automation.svg", title: "Where rules, AI and people fit in an automated workflow." }] },
    { path: "/services/ui-ux-design", file: "services/ui-ux-design.html",
      images: [{ path: "/assets/diagrams/ui-ux-design.svg", title: "How a design takes shape before any code is written." }] },
    { path: "/services/cloud-support", file: "services/cloud-support.html",
      images: [{ path: "/assets/diagrams/cloud-support.svg", title: "The monthly cycle that keeps a product healthy." }] },
    { path: "/services/mvp-development", file: "services/mvp-development.html",
      images: [{ path: "/assets/diagrams/mvp-development.svg", title: "How an MVP gets from idea to real users." }] },
  ],
  blog: [
    { path: "/blog", file: "blog/index.html" },
    { path: "/blog/custom-software-vs-off-the-shelf", file: "blog/custom-software-vs-off-the-shelf.html" },
    { path: "/blog/flutter-vs-react-native-vs-native", file: "blog/flutter-vs-react-native-vs-native.html" },
    { path: "/blog/software-project-cost-and-timeline-factors", file: "blog/software-project-cost-and-timeline-factors.html" },
    { path: "/blog/how-to-scope-an-mvp", file: "blog/how-to-scope-an-mvp.html" },
    { path: "/blog/business-process-automation-where-to-start", file: "blog/business-process-automation-where-to-start.html" },
    { path: "/blog/whatsapp-automation-for-business", file: "blog/whatsapp-automation-for-business.html" },
    { path: "/blog/why-design-before-development", file: "blog/why-design-before-development.html" },
    { path: "/blog/what-software-maintenance-includes", file: "blog/what-software-maintenance-includes.html" },
  ],
};
