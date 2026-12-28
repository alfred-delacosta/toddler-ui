import "toddler-ui/css";
import "toddler-ui";
import { setHighContrast, setTapSounds, setToddlerMode } from "toddler-ui";
import { getGuide } from "./guides";
import { renderRoute } from "./pages";

const app = document.querySelector("#app") as HTMLElement | null;
if (!app) throw new Error("Missing #app");
const root = app;

function currentPath(): string {
  return location.hash.replace(/^#/, "") || "/";
}

function paint(): void {
  root.innerHTML = renderRoute(currentPath());
  bindChrome();
  bindPage();
  const guide = document.querySelector("#guide") as HTMLElement | null;
  if (guide) guide.innerHTML = getGuide(guide.dataset.guide || "all");
  window.scrollTo(0, 0);
}

function bindChrome(): void {
  document.querySelector("#mode-toggle")?.addEventListener("click", () => {
    const next = document.documentElement.dataset.tuiMode === "toddler" ? "adult" : "toddler";
    setToddlerMode(next);
    paint();
  });
  document.querySelector("#contrast-toggle")?.addEventListener("click", () => {
    const on = document.documentElement.dataset.tuiContrast !== "high";
    setHighContrast(on);
  });
  document.querySelector("#sound-toggle")?.addEventListener("click", () => {
    const on = document.documentElement.dataset.tuiSound !== "on";
    setTapSounds(on);
  });
  document.querySelector("#menu-btn")?.addEventListener("click", () => {
    const drawer = document.querySelector("tui-drawer") as HTMLElement & { open: boolean };
    if (drawer) drawer.open = true;
  });
  const drawer = document.querySelector("tui-drawer") as (HTMLElement & { open: boolean }) | null;
  drawer?.addEventListener("click", (event) => {
    const target = event.target as Element;
    if (target === drawer || target.closest("#drawer-close, tui-button[href]")) {
      drawer.open = false;
    }
  });
  document.addEventListener("keydown", closeDrawerOnEscape);
}

function closeDrawerOnEscape(event: KeyboardEvent): void {
  const drawer = document.querySelector("tui-drawer") as (HTMLElement & { open: boolean }) | null;
  if (event.key === "Escape" && drawer?.open) drawer.open = false;
}

function bindPage(): void {
  document.querySelector("#open-dialog")?.addEventListener("click", () => {
    const dialog = document.querySelector("tui-dialog") as HTMLElement & { open: boolean };
    if (dialog) dialog.open = true;
  });
  document.querySelector("#weather-form")?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const field = document.querySelector("#city") as HTMLElement & { value: string };
    const result = document.querySelector("#weather-result");
    if (!field || !result) return;
    result.innerHTML = "<tui-spinner></tui-spinner>";
    try {
      const geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(field.value)}&count=1`);
      const geoJson = await geo.json();
      const place = geoJson.results?.[0];
      if (!place) {
        result.innerHTML = "<tui-alert tone='error'>No city found. Try another name.</tui-alert>";
        return;
      }
      const weather = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code,wind_speed_10m`);
      const weatherJson = await weather.json();
      const current = weatherJson.current;
      result.innerHTML = `<tui-card color="sky"><h2>${place.name}</h2><p>${current.temperature_2m} C</p><p>Wind ${current.wind_speed_10m} km/h</p></tui-card>`;
    } catch {
      result.innerHTML = "<tui-alert tone='error'>Weather is unavailable right now. Try again.</tui-alert>";
    }
  });
  document.querySelectorAll("[data-book]").forEach((button) => {
    button.addEventListener("click", () => {
      const toast = document.querySelector("tui-toast") as HTMLElement & { open: boolean; message: string };
      if (!toast) return;
      toast.message = "Tickets held. This demo does not take payment.";
      toast.open = true;
    });
  });
  document.querySelector("#task-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const field = document.querySelector("#task") as HTMLElement & { value: string };
    const list = document.querySelector("#task-list");
    if (!field?.value || !list) return;
    list.insertAdjacentHTML("beforeend", `<tui-list-item>${field.value}</tui-list-item>`);
    field.value = "";
  });
}

window.addEventListener("hashchange", paint);
paint();
