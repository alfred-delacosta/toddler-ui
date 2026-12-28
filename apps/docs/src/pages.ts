const year = new Date().getFullYear();

const nav = `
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
  <tui-drawer>
    <tui-stack>
      <a href="#/">Home</a>
      <a href="#/components">Components</a>
      <a href="#/install">Install</a>
      <a href="#/examples/portfolio">Portfolio</a>
      <a href="#/examples/weather">Weather</a>
      <a href="#/examples/concerts">Concerts</a>
      <a href="#/examples/landing">Landing</a>
      <a href="#/examples/tasks">Tasks</a>
      <a href="#/examples/shop">Shop</a>
    </tui-stack>
  </tui-drawer>
`;

const bottom = `
  <tui-bottom-nav>
    <tui-button href="#/" icon="home" color="sky">Home</tui-button>
    <tui-button href="#/components" icon="star" color="yellow">UI</tui-button>
    <tui-button href="#/install" icon="settings" color="lime">Install</tui-button>
    <tui-button href="#/examples/weather" icon="cloud" color="pink">Play</tui-button>
  </tui-bottom-nav>
`;

function shell(title: string, body: string): string {
  return `
    <tui-page>
      ${nav}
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

const pages: Record<string, () => string> = {
  "/": () =>
    shell(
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
  "/components": () =>
    shell(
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
        <tui-alert>Everything here is a real custom element.</tui-alert>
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
  "/install": () =>
    shell(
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
  "/examples/portfolio": () =>
    shell(
      "Sunny Portfolio",
      `
      <tui-grid>
        <tui-card color="yellow"><h2>Hello</h2><p>I build friendly web apps with big, obvious controls.</p></tui-card>
        <tui-card color="sky"><h2>Work</h2><p>Dashboards, shops, and tools that work on phones first.</p></tui-card>
        <tui-card color="pink"><h2>Contact</h2><tui-button color="lime" icon="mail">Email me</tui-button></tui-card>
      </tui-grid>
    `,
    ),
  "/examples/weather": () =>
    shell(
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
  "/examples/concerts": () =>
    shell(
      "Concerts",
      `
      <tui-stack>
        <tui-card color="purple"><h2>Rainbow Night</h2><p>Friday, big hall, 3 seats left in this demo.</p><tui-button data-book color="pink" icon="ticket">Hold tickets</tui-button></tui-card>
        <tui-card color="orange"><h2>Sunny Matinee</h2><p>Sunday afternoon show.</p><tui-button data-book color="yellow" icon="ticket">Hold tickets</tui-button></tui-card>
        <tui-toast></tui-toast>
      </tui-stack>
    `,
    ),
  "/examples/landing": () =>
    shell(
      "Playroom Apps",
      `
      <tui-stack>
        <p>Build sites that feel like a toy laptop: bright, chunky, and obvious.</p>
        <tui-button href="#/install" color="lime" icon="star">Start building</tui-button>
      </tui-stack>
    `,
    ),
  "/examples/tasks": () =>
    shell(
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
  "/examples/shop": () =>
    shell(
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
    return shell("Install guide", `<div id="guide" data-guide="${slug}"><tui-spinner></tui-spinner></div>`);
  }
  return (pages[path] ?? pages["/"])();
}
