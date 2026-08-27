// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'index', // points to docs/index.md
    {
      type: 'category',
      label: 'Application Audits',
      items: [
        'antigravity-desktop-configuration',
      ],
    },
  ],
};

export default sidebars;
