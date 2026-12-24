import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"JoNetwork — Discover what's happening in Jordan",description:"Explore verified upcoming events across Jordan. Find live music, culture, workshops and more by city. A SamerTall project."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
