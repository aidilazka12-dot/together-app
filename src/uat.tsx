import { useState } from "react";
const labels = {
  en: {
    states: ["Pending", "Pass", "Fail"],
    issue: "Issue",
    sample: "Reset sample profile",
    reset: "Full test reset",
    confirm: "Clear all results, issues and ratings?",
    report: "Report",
    ratings: ["UI design", "Ease of use"],
    gate: "Requires 12/12 passes and both ratings ≥ 4/5",
    hint: "Test reset controls first with dummy entries. Results stay in this browser. Use fictional details only.",
    cases: [
      "Visit all five tabs and check the selected tab.",
      "Switch profiles and check the Home greeting.",
      "Try light, dark and system. Change the device theme.",
      "Switch English and Indonesian, then reload.",
      "Check consistency, stock totals and both product lists.",
      "Follow each quick action to its preview.",
      "Check one-handed navigation and scroll to the last item.",
      "Mark a trial failure and verify its issue in the report.",
      "Reset the sample profile and verify the report is preserved.",
      "Run full reset and check all cases return to Pending.",
      "Open /uat on the separate production build. Check for empty previews and no UAT tools.",
      "Review Sage Glass readability and usability with your partner.",
    ],
  },
  id: {
    states: ["Tertunda", "Lulus", "Gagal"],
    issue: "Masalah",
    sample: "Atur ulang profil contoh",
    reset: "Atur ulang semua tes",
    confirm: "Hapus semua hasil, masalah dan nilai?",
    report: "Laporan",
    ratings: ["Desain UI", "Kemudahan penggunaan"],
    gate: "Perlu 12/12 lulus dan kedua nilai ≥ 4/5",
    hint: "Uji pengaturan ulang dahulu dengan data contoh. Hasil disimpan di peramban ini. Gunakan data fiktif saja.",
    cases: [
      "Buka kelima tab dan periksa tab aktif.",
      "Ganti profil dan periksa sapaan di Beranda.",
      "Coba terang, gelap dan sistem. Ubah tema perangkat.",
      "Ganti bahasa Inggris dan Indonesia lalu muat ulang.",
      "Periksa konsistensi, total stok dan kedua daftar produk.",
      "Buka pratinjau dari setiap aksi cepat.",
      "Coba navigasi satu tangan dan gulir hingga item terakhir.",
      "Catat kegagalan percobaan dan periksa masalah di laporan.",
      "Atur ulang profil contoh dan pastikan laporan tetap ada.",
      "Atur ulang semua tes dan pastikan semua kembali Tertunda.",
      "Buka /uat pada versi produksi terpisah. Pastikan pratinjau kosong dan alat UAT tidak tersedia.",
      "Tinjau keterbacaan dan kemudahan Sage Glass bersama pasangan.",
    ],
  },
};
const key = "foundation-080-manual-12";
type Result = { status: number; issue: string };
type Report = { results: Result[]; ratings: number[] };
export function Uat({ lang, reset }: { lang: string; reset: () => void }) {
  const l = lang === "id" ? labels.id : labels.en;
  const blank: Report = {
    results: l.cases.map(() => ({ status: 0, issue: "" })),
    ratings: [0, 0],
  };
  const [report, set] = useState<Report>(
    () => JSON.parse(localStorage.getItem(key) ?? "null") ?? blank,
  );
  function save(next: Report) {
    localStorage.setItem(key, JSON.stringify(next));
    set(next);
  }
  const { results, ratings } = report;
  const counts = l.states.map(
    (_, i) => results.filter((r) => r.status === i).length,
  );
  const outcome =
    counts[2] || ratings.some((n) => n > 0 && n < 4)
      ? 2
      : counts[0] || ratings.includes(0)
        ? 0
        : 1;
  return (
    <section className="min-w-0">
      <div className="mb-5">{l.hint}</div>
      {l.cases.map((name, i) => {
        const r = results[i];
        const code = "F" + String(i + 1).padStart(2, "0");
        function update(change: Partial<Result>) {
          save({
            ...report,
            results: results.map((x, j) => (i === j ? { ...x, ...change } : x)),
          });
        }
        return (
          <div key={code}>
            <h2>
              {code} · {name}
            </h2>
            <div className="choices">
              <select
                aria-label={name}
                value={r.status}
                onChange={(e) => update({ status: +e.target.value })}
              >
                {l.states.map((x, j) => (
                  <option key={x} value={j}>
                    {x}
                  </option>
                ))}
              </select>
              <input
                className="w-full"
                aria-label={code + " " + l.issue}
                placeholder={l.issue}
                value={r.issue}
                onChange={(e) => update({ issue: e.target.value })}
              />
            </div>
          </div>
        );
      })}
      {l.ratings.map((label, i) => (
        <label className="choices" key={label}>
          {label}
          <select
            value={ratings[i]}
            onChange={(e) =>
              save({
                ...report,
                ratings: ratings.map((n, j) => (i === j ? +e.target.value : n)),
              })
            }
          >
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {n ? n + "/5" : l.states[0]}
              </option>
            ))}
          </select>
        </label>
      ))}
      <h2>
        {l.report} · {l.states[outcome]}
      </h2>
      <div>{l.gate}</div>
      <div>{counts.map((n, i) => l.states[i] + " " + n).join(" · ")}</div>
      {ratings.map((n, i) => (
        <div key={i}>
          {l.ratings[i]} — {n ? n + "/5" : l.states[0]}
        </div>
      ))}
      {results.map((r, i) => (
        <p className="wrap-anywhere my-2" key={i}>
          {i + 1}. {l.cases[i]} — {l.states[r.status]} {r.issue}
        </p>
      ))}
      <button onClick={reset}>{l.sample}</button>
      <button
        onClick={() => {
          if (confirm(l.confirm)) {
            reset();
            save(blank);
          }
        }}
      >
        {l.reset}
      </button>
    </section>
  );
}
