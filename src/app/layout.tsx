import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
export const metadata: Metadata = { title: "Chef OS — Culinary Operating System", description: "Recipes, meal planning, meal prep, cookbooks and culinary business operations." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body><div className="shell"><header className="nav"><Link href="/" className="brand">Chef OS</Link><nav className="navlinks" aria-label="Main"><Link href="/app">Home</Link><Link href="/app/recipes">Recipes</Link><Link href="/app/meal-plans">Meal plans</Link><Link href="/app/meal-prep">Meal prep</Link><Link href="/app/cookbooks">Cookbooks</Link><Link href="/chef">Chef business</Link><Link href="/kitchen">Kitchen</Link></nav></header><main>{children}</main><footer className="footer">Chef OS · Development scaffold · No real accounts, transactions or food-safety determinations.</footer></div></body></html>; }
