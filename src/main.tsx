import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import { BrowserRouter, NavLink, Link, useLocation } from "react-router-dom";
import {
  House,
  CircleCheckBig,
  Package,
  ShoppingBasket,
  ChartNoAxesColumn,
  Settings,
  ChevronsUpDown,
} from "lucide-react";
import { en, id } from "./copy";
import { sample } from "./sample";
import { Screen } from "./screens";
import { Uat } from "./uat";
import "@fontsource-variable/dm-sans";
import "./style.css";
const pages = [
  "home",
  "habits",
  "stock",
  "shop",
  "review",
  "settings",
] as const;
const icons = [
  House,
  CircleCheckBig,
  Package,
  ShoppingBasket,
  ChartNoAxesColumn,
];
function usePreference(key: string, options: string[]) {
  const saved = localStorage.getItem(key);
  const [value, set] = useState(
    saved && options.includes(saved) ? saved : options[0],
  );
  return [
    value,
    (next: string) => {
      localStorage.setItem(key, next);
      set(next);
    },
  ] as const;
}
function App() {
  const { pathname, search } = useLocation();
  const [theme, setTheme] = usePreference("appearance", [
    "system",
    "light",
    "dark",
  ]);
  const [lang, setLang] = usePreference("language", ["en", "id"]);
  const [person, switchTo] = useState(0);
  const t = lang === "en" ? en : id;
  const data = __DEMO__ ? sample(t) : undefined;
  const name = data?.names[person] ?? [t.husband, t.wife][person];
  const view = new URLSearchParams(search).get("view");
  const action = (["check", "goals", "add", "receipt"] as const).find(
    (k) => k === view,
  );
  const page = pages.find((p) => pathname === "/" + p) ?? "home";
  const uat = __DEMO__ && pathname === "/uat";
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.theme = theme;
  }, [lang, theme]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);
  return (
    <>
      <header>
        <Link to="/" className="brand">
          <img width="34" src="/mark.svg" alt="" />
          together
        </Link>
        <button
          className="ml-auto"
          aria-label={t.profile}
          title={t.profile}
          onClick={() => switchTo(1 - person)}
        >
          <b className="avatar">{name[0]}</b>
          {name}
          <ChevronsUpDown size={16} />
        </button>
        <Link aria-label={t.settings} to="/settings">
          <Settings />
        </Link>
      </header>
      <main>
        <div className={page === "home" && !uat ? "hero" : ""}>
          <small>{data ? t.demo : t.empty}</small>
          <h1>
            {uat
              ? t.uat
              : page === "home"
                ? t.hello + ", " + name + "!"
                : action
                  ? t[page] + " · " + t[action]
                  : t[page]}
          </h1>
        </div>
        {__DEMO__ && uat ? (
          <Uat lang={lang} reset={() => switchTo(0)} />
        ) : page === "settings" ? (
          <section>
            <h2>{t.theme}</h2>
            <div className="choices">
              {(["light", "dark", "system"] as const).map((k) => (
                <button
                  key={k}
                  aria-pressed={theme === k}
                  onClick={() => setTheme(k)}
                >
                  {t[k]}
                </button>
              ))}
            </div>
            <h2>{t.language}</h2>
            <div className="choices">
              {["English", "Bahasa Indonesia"].map((x, i) => (
                <button
                  key={x}
                  aria-pressed={lang === (i ? "id" : "en")}
                  onClick={() => setLang(i ? "id" : "en")}
                >
                  {x}
                </button>
              ))}
            </div>
            {__DEMO__ && <Link to="/uat">{t.uat}</Link>}
          </section>
        ) : (
          <Screen page={page} data={data} t={t} />
        )}
      </main>
      <nav>
        {icons.map((Icon, i) => (
          <NavLink key={i} to={i ? "/" + pages[i] : "/"}>
            <Icon />
            {t[pages[i]]}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
if (!__DEMO__ && "serviceWorker" in navigator)
  void navigator.serviceWorker.register("/sw.js");
