export type IconName =
  | "save"
  | "cancel"
  | "delete"
  | "back"
  | "search"
  | "menu"
  | "home"
  | "close"
  | "add"
  | "edit"
  | "check"
  | "warning"
  | "info"
  | "star"
  | "heart"
  | "music"
  | "cloud"
  | "sun"
  | "rain"
  | "ticket"
  | "cart"
  | "user"
  | "mail"
  | "calendar"
  | "settings"
  | "play"
  | "next"
  | "prev";

const paths: Record<IconName, string> = {
  save: "M20 6.5 9.5 18 4 12.5l2.2-2.2 3.3 3.3L17.8 4.3z",
  cancel: "M7 7l10 10M17 7 7 17",
  delete: "M8 7h8l-.7 12H8.7zm2-3h4l1 2H9z",
  back: "M14.5 6 8 12l6.5 6",
  search: "M10.5 5.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm7.2 12.2-3.2-3.2",
  menu: "M5 7h14M5 12h14M5 17h14",
  home: "M4 11.5 12 5l8 6.5V20H4z",
  close: "M7 7l10 10M17 7 7 17",
  add: "M12 5v14M5 12h14",
  edit: "M5 16.5 15.5 6l2.5 2.5L7.5 19H5z",
  check: "M5 12.5 10 17.5 19 7",
  warning: "M12 4 21 20H3zm0 6v5m0 3h.01",
  info: "M12 4a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm0 7v5m0-8h.01",
  star: "M12 3.5 14.6 9l6 .5-4.6 3.9 1.5 5.8L12 16.8 6.5 19.2 8 13.4 3.4 9.5l6-.5z",
  heart: "M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 8a3.8 3.8 0 0 1 7 2.8C19 15.6 12 20 12 20z",
  music: "M9 18a2.5 2.5 0 1 1-2.5-2.5H9V6l10-2v11.5A2.5 2.5 0 1 1 16.5 13H19",
  cloud: "M7 17h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.6A3.5 3.5 0 0 0 7 17z",
  sun: "M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0-5v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4",
  rain: "M7 14h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.6A3.5 3.5 0 0 0 7 14zm1 3v3m4-3v3m4-3v3",
  ticket: "M4 8h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z",
  cart: "M5 6h2l1.4 9h9.2L20 8H8M9 20a1.4 1.4 0 1 0 0-2.8A1.4 1.4 0 0 0 9 20zm8 0a1.4 1.4 0 1 0 0-2.8A1.4 1.4 0 0 0 17 20z",
  user: "M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zm-7 8a7 7 0 0 1 14 0",
  mail: "M4 7h16v10H4zm0 0 8 6 8-6",
  calendar: "M5 6h14v14H5zm0 4h14M8 4v4m8-4v4",
  settings: "M12 8.5A3.5 3.5 0 1 1 12 15a3.5 3.5 0 0 1 0-6.5zM12 3.5l1.2 2.3 2.6-.4.8 2.5 2.4 1.1-1.1 2.4.9 2.4-2.4 1.1-.8 2.5-2.6-.4L12 20.5l-1.2-2.3-2.6.4-.8-2.5-2.4-1.1 1.1-2.4-.9-2.4 2.4-1.1.8-2.5 2.6.4z",
  play: "M8 6.5v11l10-5.5z",
  next: "M9 6.5 16 12 9 17.5",
  prev: "M15 6.5 8 12l7 5.5",
};

export function iconSvg(name: IconName, title = ""): string {
  const stroke = ["cancel", "back", "search", "menu", "close", "add", "edit", "check", "next", "prev", "sun", "rain", "mail", "calendar", "user", "cart", "warning", "info"].includes(name);
  const label = title ? ` role="img" aria-label="${title}"` : ` aria-hidden="true"`;
  if (stroke) {
    return `<svg viewBox="0 0 24 24" width="1.4em" height="1.4em" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"${label}><path d="${paths[name]}"></path></svg>`;
  }
  return `<svg viewBox="0 0 24 24" width="1.4em" height="1.4em" fill="currentColor"${label}><path d="${paths[name]}"></path></svg>`;
}

export const ICON_NAMES = Object.keys(paths) as IconName[];
