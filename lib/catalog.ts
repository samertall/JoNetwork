import catalog from "../data/catalog.json";
import type { EventRecord } from "./events";
export type Catalog = { events: EventRecord[]; updatedAt: string; checkedSources?: string[] };
export async function readCatalog(): Promise<Catalog> { return catalog as Catalog; }
