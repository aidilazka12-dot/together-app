type ID = string;
type DateISO = string;
interface Entity {
  id: ID;
  householdId: ID;
}
type Owner = { kind: "shared" } | { kind: "personal"; memberId: ID };
interface Personal extends Entity {
  owner: Owner;
  visibility: "private" | "household";
}
export interface Member extends Entity {
  accountId: ID;
  name: string;
  reminders: { enabled: boolean; time: string; timezone: string };
}
export interface Habit extends Personal {
  name: string;
  emoji: string;
  target: number;
  period: "day" | "week";
}
export interface Activity extends Entity {
  habitId: ID;
  memberId: ID;
  date: DateISO;
  count: number;
}
export interface Goal extends Personal {
  name: string;
  target: number;
  progress: number;
}
export interface Category extends Entity {
  name: string;
  emoji: string;
}
export interface Product extends Entity {
  categoryId: ID;
  owner: Owner;
  name: string;
  photoKey?: string;
  unit: string;
  threshold: number;
  aliases: string[];
}
export interface Batch extends Entity {
  productId: ID;
  location: string;
  remaining: { mode: "exact" | "percent"; value: number };
  unopened: number;
  priceMinor: number;
  printedExpiry: DateISO | null;
  opened: DateISO | null;
  paoMonths: number | null;
}
export interface StockEvent extends Entity {
  batchId: ID;
  kind: "waste" | "finished" | "opened";
  amount: number;
  valueMinor: number;
  date: DateISO;
}
export interface ShoppingItem extends Entity {
  productId: ID;
  quantity: number;
  purchaseId?: ID;
}
export interface Receipt extends Entity {
  merchant: string;
  date: DateISO | null;
  reference: string | null;
  fileKey: string;
  lines: {
    label: string;
    productId: ID | null;
    quantity: number;
    priceMinor: number;
    exclude: boolean;
    purchaseId?: ID;
  }[];
}
export interface Reflection extends Entity {
  memberId: ID;
  week: DateISO;
  text: string;
}
interface Read<T extends Entity> {
  list(householdId: ID): Promise<readonly T[]>;
}
interface Store<T extends Entity> extends Read<T> {
  save(value: T): Promise<void>;
  remove(id: ID): Promise<void>;
}
export interface Repositories {
  members: Read<Member>;
  habits: Store<Habit>;
  activity: Store<Activity>;
  goals: Store<Goal>;
  categories: Store<Category>;
  products: Store<Product>;
  batches: Store<Batch>;
  events: Read<StockEvent>;
  shopping: Store<ShoppingItem>;
  reflections: Store<Reflection>;
  receipts: Read<Receipt>;
  commitPurchase(request: {
    key: string;
    confirmed: true;
    source: Receipt | ShoppingItem;
  }): Promise<ID>;
}
