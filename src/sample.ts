import type { Copy } from "./copy";
export function sample(t: Copy) {
  return {
    names: ["Ardi", "Maya", t.shared],
    rates: [86, 72, 94],
    counts: [34, 2, 2],
    soon: [
      ["🥛", t.milk, t.tomorrow],
      ["🥚", t.eggs, t.days],
    ],
    low: [
      ["🧴", t.soap, "15%"],
      ["🍚", t.rice, "0.5 kg"],
    ],
    habits: [
      ["🚶", t.walk, "4 / 5"],
      ["💧", t.water, "6 / 8"],
    ],
    goals: [["📚", t.read, "7 / 12"]],
    review: [
      ["📦", t.finished, "4"],
      ["🍂", t.waste, "Rp12.000"],
      ["🏷️", t.backup, "Rp85.000"],
    ],
    note: t.note,
  };
}
