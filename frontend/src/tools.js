// Single source of truth for the tools shown in the sidebar and page headers.
export const toolGroups = [
  {
    label: "Links",
    tools: [
      {
        path: "/href-extractor",
        name: "Href Extractor",
        description: "Pull every link out of a block of HTML.",
        icon: "link",
      },
      {
        path: "/href-editor",
        name: "Href Editor",
        description: "Change the href links in HTML and copy the result.",
        icon: "edit",
      },
    ],
  },
  {
    label: "Domains",
    tools: [
      {
        path: "/domain-filter",
        name: "Domain Filter",
        description: "Remove a list of domains from another list.",
        icon: "filter",
      },
      {
        path: "/server-unique",
        name: "Server Unique",
        description: "Remove duplicate servers from a list.",
        icon: "server",
      },
    ],
  },
  {
    label: "Subdomains",
    tools: [
      {
        path: "/subdomain-generator",
        name: "Subdomain Generator",
        description: "Generate random subdomains from two word lists.",
        icon: "sparkles",
      },
      {
        path: "/subdomain-domain-generator",
        name: "Subdomain Collect",
        description: "Combine every subdomain with every domain.",
        icon: "layers",
      },
      {
        path: "/subdomain-extractor",
        name: "Subdomain Extractor",
        description: "Extract the part after return@ from each line.",
        icon: "search",
      },
    ],
  },
  {
    label: "Developer",
    tools: [
      {
        path: "/code-snippets",
        name: "Code Snippets",
        description: "Ready-to-copy snippets you use often.",
        icon: "code",
      },
    ],
  },
];

export const allTools = toolGroups.flatMap((g) => g.tools);

export const findTool = (pathname) =>
  allTools.find((t) => t.path === pathname);
