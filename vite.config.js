import { defineConfig } from "vite";
import { resolve } from "path";

export default defineConfig({
  root: "src",
  base: "./",
  build: {
    target: "es2022",
    outDir: "../dist",
    rollupOptions: {
      input: {
        main: resolve(__dirname, "src/index.html"),
        signup: resolve(__dirname, "src/signup.html"),
        confirm: resolve(__dirname, "src/confirm.html"),
        login: resolve(__dirname, "src/login.html"),
        home: resolve(__dirname, "src/home.html"),
        product: resolve(__dirname, "src/product.html"),
        cart: resolve(__dirname, "src/cart.html"),
        checkout: resolve(__dirname, "src/checkout.html"),
        orders: resolve(__dirname, "src/orders.html"),
        profile: resolve(__dirname, "src/profile.html"),
        adminDashboard: resolve(__dirname, "src/admin/dashboard.html"),
        adminProducts: resolve(__dirname, "src/admin/products.html"),
        adminInventory: resolve(__dirname, "src/admin/inventory.html"),
        adminOrders: resolve(__dirname, "src/admin/orders.html"),
        orderConfirmation: resolve(__dirname, "src/order-confirmation.html"),
        notFound: resolve(__dirname, "src/404.html")
      }
    }
  }
});
