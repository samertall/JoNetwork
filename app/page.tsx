import { readCatalog } from "../lib/catalog";
import EventExplorer from "./explorer";
export const dynamic="force-dynamic";
export default async function Home(){const catalog=await readCatalog();return <EventExplorer catalog={catalog}/>}
