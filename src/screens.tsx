import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  Target,
  PackagePlus,
  ScanLine,
  CalendarDays,
  PackageOpen,
  Clock3,
  BatteryLow,
} from "lucide-react";
import type { Copy } from "./copy";
import type { sample } from "./sample";
type Props = { t: Copy; data?: ReturnType<typeof sample> };
function Rows({
  title,
  rows,
  icon,
}: {
  title: string;
  rows?: string[][];
  icon?: React.ReactNode;
}) {
  return (
    <section>
      <h2>
        {icon}
        {title}
      </h2>
      {rows?.map(([emoji, label, value]) => (
        <div className="row" key={label}>
          <span className="text-xl">{emoji}</span>
          {label}
          <small className="ml-auto">{value}</small>
        </div>
      )) ?? "—"}
    </section>
  );
}
function Week({ t, data }: Props) {
  return (
    <section>
      <h2>
        <CalendarDays />
        {t.week}
      </h2>
      <div className="flex justify-around mt-5">
        {(data?.names ?? [t.husband, t.wife, t.shared]).map((name, i) => (
          <div key={name} className="text-center font-medium">
            <div
              className="ringChart"
              style={
                { "--rate": (data?.rates[i] ?? 0) + "%" } as React.CSSProperties
              }
            >
              <strong>{data ? data.rates[i] + "%" : "—"}</strong>
            </div>
            {name}
          </div>
        ))}
      </div>
    </section>
  );
}
function Inventory({ t, data, home }: Props & { home?: boolean }) {
  return (
    <>
      <section>
        <h2>
          <PackageOpen />
          {t.inventory}
          {home && (
            <Link className="ml-auto" to="/stock">
              {t.all}
              <ArrowRight size={16} />
            </Link>
          )}
        </h2>
        <div className="grid grid-cols-3 text-center mt-4 divide-x divide-[var(--border)]">
          {[t.total, t.soon, t.low].map((x, i) => (
            <div key={x}>
              <b className="block text-3xl">{data?.counts[i] ?? "—"}</b>
              <small>{x}</small>
            </div>
          ))}
        </div>
      </section>
      <div className="pair">
        <Rows title={t.soon} icon={<Clock3 />} rows={data?.soon} />
        <Rows title={t.low} icon={<BatteryLow />} rows={data?.low} />
      </div>
    </>
  );
}
export function Screen({ t, data, page }: Props & { page: string }) {
  const props = { t, data };
  switch (page) {
    case "habits":
      return (
        <div className="pair">
          <Rows title={t.habits} rows={data?.habits} />
          <Rows title={t.goals} rows={data?.goals} />
        </div>
      );
    case "stock":
      return <Inventory {...props} />;
    case "shop":
      return (
        <Rows
          title={t.list}
          rows={data?.low.map(([icon, name]) => [icon, name, "× 1"])}
        />
      );
    case "review":
      return (
        <>
          <div className="pair">
            <Week {...props} />
            <Rows title={t.inventory} rows={data?.review} />
          </div>
          <section>
            <h2>{t.reflection}</h2>
            {data?.note ?? "—"}
          </section>
        </>
      );
    default:
      return (
        <>
          <div className="pair">
            <Week {...props} />
            <section>
              <h2>{t.quick}</h2>
              <div className="actions">
                {[Check, Target, PackagePlus, ScanLine].map((Icon, i) => (
                  <Link
                    key={i}
                    to={
                      [
                        "/habits?view=check",
                        "/habits?view=goals",
                        "/stock?view=add",
                        "/shop?view=receipt",
                      ][i]
                    }
                  >
                    <span>
                      <Icon />
                    </span>
                    {[t.check, t.goals, t.add, t.receipt][i]}
                  </Link>
                ))}
              </div>
            </section>
          </div>
          <Inventory {...props} home />
        </>
      );
  }
}
