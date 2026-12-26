import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"JoNetwork — Discover what's happening in Jordan",description:"Explore verified upcoming events across Jordan. Find live music, culture, workshops and more by city. A SamerTall project."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:`try{var m=localStorage.getItem('jo-theme');document.documentElement.dataset.theme=m||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch{}`}}/></head><body>{children}</body></html>}
