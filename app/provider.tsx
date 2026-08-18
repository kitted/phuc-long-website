"use client";
import { CartProvider } from "./context/cartContext";
import CartDrawer from "./components/cartDrawer";
import { CustomerSessionProvider } from "./context/customerSessionContext";
// import "react-toastify/dist/ReactToastify.css";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <CustomerSessionProvider>
      <CartProvider>
        {children}
        <CartDrawer />
      </CartProvider>
    </CustomerSessionProvider>
  );
}
