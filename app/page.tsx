"use client";
import About from "./about/page";
import Hero from "./hero/page";
// import { ThemeProvider } from "next-themes";
import Projects from "./projects/page";
import { ThemeProvider } from "./themes/page";



export default function Home() {
  return (
    <>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <Hero />
      <About />
      <Projects />
    </ThemeProvider>
    </>  
  )
}