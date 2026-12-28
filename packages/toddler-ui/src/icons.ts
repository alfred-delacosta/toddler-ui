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

const emojis: Record<IconName, string> = {
  save: "💾",
  cancel: "❌",
  delete: "🗑️",
  back: "⬅️",
  search: "🔍",
  menu: "📋",
  home: "🏠",
  close: "✖️",
  add: "➕",
  edit: "✏️",
  check: "✅",
  warning: "⚠️",
  info: "ℹ️",
  star: "⭐",
  heart: "❤️",
  music: "🎵",
  cloud: "☁️",
  sun: "☀️",
  rain: "🌧️",
  ticket: "🎫",
  cart: "🛒",
  user: "👤",
  mail: "✉️",
  calendar: "📅",
  settings: "⚙️",
  play: "▶️",
  next: "➡️",
  prev: "⬅️",
};

export function iconEmoji(name: IconName): string {
  return emojis[name] ?? "⭐";
}

export function iconSvg(name: IconName, title = ""): string {
  const emoji = iconEmoji(name);
  if (title) {
    return `<span class="tui-emoji" role="img" aria-label="${title}">${emoji}</span>`;
  }
  return `<span class="tui-emoji" aria-hidden="true">${emoji}</span>`;
}

export const ICON_NAMES = Object.keys(emojis) as IconName[];
