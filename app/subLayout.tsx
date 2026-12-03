"use client";

import { useEffect, useState } from "react";
import { Navigation } from "./components/nav";
import { CartProvider } from "./shop/cart";
import FloatingContact from "./components/FloatingContact";

function SubLayout({ children }: { children: React.ReactNode }) {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedTheme = localStorage.getItem("theme");
    setDarkMode(storedTheme === "dark");

    const handleThemeChange = () => {
      const newTheme = localStorage.getItem("theme");
      setDarkMode(newTheme === "dark");
    };

    window.addEventListener("themeChange", handleThemeChange);
    return () => window.removeEventListener("themeChange", handleThemeChange);
  }, []);

  return (
    <CartProvider><div className="main-site" data-site-theme={darkMode ? "dark" : "light"}>
      <Navigation />
      <div id="site-content" tabIndex={-1} className="main-site-content">{children}</div>
      <FloatingContact />
    </div></CartProvider>
  );
}

export default SubLayout;
