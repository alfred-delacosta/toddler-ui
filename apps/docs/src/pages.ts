import { escapeHtml } from "./guides";

const year = new Date().getFullYear();

function example(snippet: string): string {
  return `${snippet}<pre><code>${escapeHtml(snippet)}</code></pre>`;
}

function code(snippet: string): string {
  return `<pre><code>${escapeHtml(snippet)}</code></pre>`;
}

const basicGrid = `<tui-grid>
  <tui-card color="yellow"><h3>One</h3></tui-card>
  <tui-card color="sky"><h3>Two</h3></tui-card>
  <tui-card color="pink"><h3>Three</h3></tui-card>
  <tui-card color="lime"><h3>Four</h3></tui-card>
  <tui-card color="orange"><h3>Five</h3></tui-card>
  <tui-card color="purple"><h3>Six</h3></tui-card>
</tui-grid>`;

const fullWidthGrid = `<tui-grid>
  <tui-card color="teal" style="grid-column: 1 / -1"><h3>Full width banner</h3></tui-card>
  <tui-card color="yellow"><h3>One</h3></tui-card>
  <tui-card color="sky"><h3>Two</h3></tui-card>
  <tui-card color="pink"><h3>Three</h3></tui-card>
</tui-grid>`;

const sidebarCss = `.grid-main,
.grid-side {
  grid-column: 1 / -1;
}

@media (min-width: 840px) {
  .grid-main { grid-column: span 8; }
  .grid-side { grid-column: span 4; }
}`;

const sidebarGrid = `<tui-grid>
  <tui-card class="grid-main" color="sky"><h3>Main content</h3><p>8 of 12 columns on desktop.</p></tui-card>
  <tui-card class="grid-side" color="yellow"><h3>Sidebar</h3><p>4 of 12 columns on desktop.</p></tui-card>
</tui-grid>`;

const gapGrid = `<tui-grid style="--tui-gap: 32px">
  <tui-card color="red"><h3>Roomy</h3></tui-card>
  <tui-card color="green"><h3>Spaced</h3></tui-card>
  <tui-card color="blue"><h3>Out</h3></tui-card>
</tui-grid>`;

const cssOnlyGrid = `<div class="tui-grid">
  <div style="grid-column: span 2">Spans 2 columns</div>
  <div style="grid-column: span 2">Spans 2 columns</div>
</div>`;

type NavLink = { path: string; label: string; icon: string; color: string };

const learnLinks: NavLink[] = [
  { path: "/", label: "Home", icon: "home", color: "sky" },
  { path: "/components", label: "Components", icon: "star", color: "yellow" },
  { path: "/grid", label: "Grid", icon: "calendar", color: "teal" },
  { path: "/install", label: "Install", icon: "settings", color: "lime" },
];

const exampleLinks: NavLink[] = [
  { path: "/examples/portfolio", label: "Portfolio", icon: "user", color: "pink" },
  { path: "/examples/weather", label: "Weather", icon: "cloud", color: "sky" },
  { path: "/examples/concerts", label: "Concerts", icon: "music", color: "purple" },
  { path: "/examples/landing", label: "Landing", icon: "play", color: "orange" },
  { path: "/examples/tasks", label: "Tasks", icon: "check", color: "green" },
  { path: "/examples/shop", label: "Shop", icon: "cart", color: "red" },
];

function isCurrent(link: NavLink, path: string): boolean {
  if (link.path === "/") return path === "/";
  return path === link.path || path.startsWith(`${link.path}/`);
}

function navLinks(links: NavLink[], path: string): string {
  return links
    .map(
      (link) =>
        `<tui-button href="#${link.path}" icon="${link.icon}" color="${link.color}" block${isCurrent(link, path) ? " current" : ""}>${link.label}</tui-button>`,
    )
    .join("");
}

function drawer(path: string): string {
  return `
  <tui-drawer>
    <tui-stack>
      <div class="drawer-head">
        <tui-text variant="heading">Menu</tui-text>
        <tui-button id="drawer-close" icon="close" icon-only label="Close menu" color="white"></tui-button>
      </div>
      <nav aria-label="Main menu">
        <tui-stack>
          <h2 class="drawer-label">Learn</h2>
          ${navLinks(learnLinks, path)}
          <tui-divider></tui-divider>
          <h2 class="drawer-label">Examples</h2>
          ${navLinks(exampleLinks, path)}
        </tui-stack>
      </nav>
    </tui-stack>
  </tui-drawer>
`;
}

const header = `
  <tui-header>
    <tui-container>
      <tui-app-bar heading="Toddler UI">
        <tui-button slot="start" id="menu-btn" icon="menu" icon-only label="Menu" color="yellow"></tui-button>
        <tui-cluster slot="end">
          <tui-button id="mode-toggle" color="lime" icon="star">Mode</tui-button>
          <tui-button id="contrast-toggle" color="orange">Contrast</tui-button>
        </tui-cluster>
      </tui-app-bar>
    </tui-container>
  </tui-header>
`;

const bottom = `
  <tui-bottom-nav>
    <tui-button href="#/" icon="home" color="sky">Home</tui-button>
    <tui-button href="#/components" icon="star" color="yellow">UI</tui-button>
    <tui-button href="#/install" icon="settings" color="lime">Install</tui-button>
    <tui-button href="#/examples/weather" icon="cloud" color="pink">Play</tui-button>
  </tui-bottom-nav>
`;

function shell(path: string, title: string, body: string): string {
  return `
    <tui-page>
      ${header}
      ${drawer(path)}
      <tui-main>
        <tui-container>
          <tui-text variant="title">${title}</tui-text>
          ${body}
        </tui-container>
      </tui-main>
      <tui-footer>Copyright (c) ${year} Advanced Software and AI Solutions LLC</tui-footer>
      ${bottom}
    </tui-page>
  `;
}

const pages: Record<string, (path: string) => string> = {
  "/": (path) =>
    shell(
      path,
      "Toddler UI",
      `
      <tui-stack>
        <p>Chunky buttons, big type, and bright toy colors for web apps that should feel easy to tap.</p>
        <tui-grid>
          <tui-tile href="#/components" color="yellow" label="Components"><span slot="picture">⭐</span></tui-tile>
          <tui-tile href="#/install" color="lime" label="Install"><span slot="picture">⬇️</span></tui-tile>
          <tui-tile href="#/examples/portfolio" color="pink" label="Portfolio"><span slot="picture">😊</span></tui-tile>
          <tui-tile href="#/examples/weather" color="sky" label="Weather"><span slot="picture">☀️</span></tui-tile>
          <tui-tile href="#/examples/concerts" color="purple" label="Concerts"><span slot="picture">🎵</span></tui-tile>
          <tui-tile href="#/examples/shop" color="orange" label="Shop"><span slot="picture">🛒</span></tui-tile>
        </tui-grid>
      </tui-stack>
    `,
    ),
  "/components": (path) =>
    shell(
      path,
      "Kitchen sink",
      `
      <tui-stack>
        <tui-cluster>
          <tui-button color="sky" icon="save">Save</tui-button>
          <tui-button color="yellow" icon="cancel">Cancel</tui-button>
          <tui-button color="red" icon="delete">Delete</tui-button>
          <tui-button color="lime" icon="search">Search</tui-button>
          <tui-button color="pink" icon="heart">Love</tui-button>
          <tui-button color="orange" icon="warning">Warn</tui-button>
          <tui-button color="green" icon="check">Go</tui-button>
          <tui-button color="teal" icon="info">Info</tui-button>
          <tui-button color="blue" icon="home">Home</tui-button>
          <tui-button color="cream" icon="edit">Edit</tui-button>
          <tui-button color="white" icon="settings">Settings</tui-button>
          <tui-button id="open-dialog" color="purple">Open dialog</tui-button>
          <tui-button color="sky" icon="save" disabled>Disabled</tui-button>
        </tui-cluster>
        <tui-card color="pink">
          <tui-text-field id="demo-name" label="Name" name="demo-name" placeholder="Type here"></tui-text-field>
          <tui-checkbox label="I like chunky buttons"></tui-checkbox>
          <tui-switch label="Sounds stay optional"></tui-switch>
          <tui-slider label="Volume" value="40"></tui-slider>
        </tui-card>
        <tui-alert>Everything here is a real custom element. Laying out a page? See the <a href="#/grid">grid guide</a>.</tui-alert>
        <tui-progress value="64"></tui-progress>
        <tui-accordion heading="More controls">
          <tui-radio name="pick" label="Apple" value="apple"></tui-radio>
          <tui-radio name="pick" label="Ball" value="ball"></tui-radio>
        </tui-accordion>
        <tui-dialog heading="Toy dialog">
          <p>Big targets, simple words.</p>
          <tui-button color="lime" icon="check">Done</tui-button>
        </tui-dialog>
      </tui-stack>
    `,
    ),
  "/grid": (path) =>
    shell(
      path,
      "Grid",
      `
      <tui-stack>
        <p><code>tui-grid</code> lays out its children in responsive columns. Drop items inside it and they wrap into rows on their own.</p>
        <tui-list>
          <tui-list-item>Phones: 4 columns, each item spans 2, so 2 items per row.</tui-list-item>
          <tui-list-item>Tablets (600px and up): 8 columns, each item spans 2, so 4 items per row.</tui-list-item>
          <tui-list-item>Desktop (840px and up): 12 columns, each item spans 4, so 3 items per row.</tui-list-item>
        </tui-list>

        <h2>Basic grid</h2>
        <p>Resize the window to watch the cards reflow.</p>
        ${example(basicGrid)}

        <h2>Full-width items</h2>
        <p>Set <code>grid-column: 1 / -1</code> on a child to stretch it across every column at every screen size.</p>
        ${example(fullWidthGrid)}

        <h2>Custom widths per screen size</h2>
        <p>Your own CSS beats the default spans. The column count changes by screen size, so set spans inside media queries. A span wider than the current column count adds extra columns and breaks the layout on small screens.</p>
        <style>${sidebarCss}</style>
        ${code(sidebarCss)}
        ${example(sidebarGrid)}

        <h2>Spacing</h2>
        <p>The gap comes from <code>--tui-gap</code> (12px by default, 16px in toddler mode). Override it on one grid or on <code>:root</code>.</p>
        ${example(gapGrid)}

        <h2>CSS-only grid</h2>
        <p>Not using the components? The stylesheet ships a <code>.tui-grid</code> class with the same 4, 8, and 12 columns. It has no default spans, so each child fills one column until you give it a span.</p>
        ${code(cssOnlyGrid)}
      </tui-stack>
    `,
    ),
  "/install": (path) =>
    shell(
      path,
      "Install",
      `
      <tui-stack>
        <p>Pick the guide that matches your app. Full copies also live in docs/install.</p>
        <tui-list>
          <tui-list-item><a href="#/install/plain-html-cdn">Plain HTML with CDN</a></tui-list-item>
          <tui-list-item><a href="#/install/plain-html-self-hosted">Self-hosted HTML</a></tui-list-item>
          <tui-list-item><a href="#/install/vite-vanilla">Vite vanilla</a></tui-list-item>
          <tui-list-item><a href="#/install/react-19-vite">React 19 + Vite</a></tui-list-item>
          <tui-list-item><a href="#/install/react-18-vite">React 18 + Vite</a></tui-list-item>
          <tui-list-item><a href="#/install/nextjs-app-router">Next.js App Router</a></tui-list-item>
          <tui-list-item><a href="#/install/nextjs-pages-router">Next.js Pages Router</a></tui-list-item>
          <tui-list-item><a href="#/install/vue-vite">Vue 3 + Vite</a></tui-list-item>
          <tui-list-item><a href="#/install/all">All install guides</a></tui-list-item>
        </tui-list>
      </tui-stack>
    `,
    ),
  "/examples/portfolio": (path) =>
    shell(
      path,
      "Sunny Portfolio",
      `
      <tui-grid>
        <tui-card color="yellow"><h2>Hello</h2><p>I build friendly web apps with big, obvious controls.</p></tui-card>
        <tui-card color="sky"><h2>Work</h2><p>Dashboards, shops, and tools that work on phones first.</p></tui-card>
        <tui-card color="pink"><h2>Contact</h2><tui-button color="lime" icon="mail">Email me</tui-button></tui-card>
      </tui-grid>
    `,
    ),
  "/examples/weather": (path) =>
    shell(
      path,
      "Weather",
      `
      <form id="weather-form">
        <tui-stack>
          <tui-text-field id="city" label="City" name="city" value="Miami"></tui-text-field>
          <tui-button type="submit" color="sky" icon="search">Check weather</tui-button>
          <div id="weather-result"><tui-empty heading="Search a city">Weather appears here.</tui-empty></div>
        </tui-stack>
      </form>
    `,
    ),
  "/examples/concerts": (path) =>
    shell(
      path,
      "Concerts",
      `
      <tui-stack>
        <tui-card color="purple"><h2>Rainbow Night</h2><p>Friday, big hall, 3 seats left in this demo.</p><tui-button data-book color="pink" icon="ticket">Hold tickets</tui-button></tui-card>
        <tui-card color="orange"><h2>Sunny Matinee</h2><p>Sunday afternoon show.</p><tui-button data-book color="yellow" icon="ticket">Hold tickets</tui-button></tui-card>
        <tui-toast></tui-toast>
      </tui-stack>
    `,
    ),
  "/examples/landing": (path) =>
    shell(
      path,
      "Playroom Apps",
      `
      <tui-stack>
        <p>Build sites that feel like a toy laptop: bright, chunky, and obvious.</p>
        <tui-button href="#/install" color="lime" icon="star">Start building</tui-button>
      </tui-stack>
    `,
    ),
  "/examples/tasks": (path) =>
    shell(
      path,
      "Tasks",
      `
      <form id="task-form">
        <tui-stack>
          <tui-text-field id="task" label="New task" name="task"></tui-text-field>
          <tui-button type="submit" color="lime" icon="add">Add task</tui-button>
          <tui-list id="task-list">
            <tui-list-item>Pack the toy bag</tui-list-item>
          </tui-list>
        </tui-stack>
      </form>
    `,
    ),
  "/examples/shop": (path) =>
    shell(
      path,
      "Toy Shop",
      `
      <tui-grid>
        <tui-card color="red"><h2>Apple block</h2><p>$8</p><tui-button color="yellow" icon="cart">Add</tui-button></tui-card>
        <tui-card color="sky"><h2>Star drum</h2><p>$12</p><tui-button color="yellow" icon="cart">Add</tui-button></tui-card>
        <tui-card color="lime"><h2>Cloud rattle</h2><p>$6</p><tui-button color="yellow" icon="cart">Add</tui-button></tui-card>
      </tui-grid>
    `,
    ),
};

export function renderRoute(path: string): string {
  if (path.startsWith("/install/") || path === "/install/all") {
    const slug = path.replace("/install/", "") || "all";
    return shell(path, "Install guide", `<div id="guide" data-guide="${slug}"><tui-spinner></tui-spinner></div>`);
  }
  return path in pages ? pages[path](path) : pages["/"]("/");
}
