import { CartProvider } from "@/context/CartContext";
import { OrderProvider } from "@/context/OrderContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToastContainer from "@/components/ToastContainer";
import "./globals.css";

export const metadata = {
  title: "Foodpanda | Premium Food Delivery",
  description: "Order from the best restaurants in your city. Fast delivery, fresh food.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <OrderProvider>
            <Navbar />
            <main className="page-content">{children}</main>
            <Footer />
            <ToastContainer />
          </OrderProvider>
        </CartProvider>
      </body>
    </html>
  );
}


