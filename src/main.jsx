// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import { ClerkProvider } from '@clerk/clerk-react'
// import { DataProvider } from './context/DataContext.jsx'
// import { CartProvider } from './context/CartContext.jsx'
// import { ToastContainer } from 'react-toastify'
// import ScrollToTop from 'react-scroll-to-top'

// // Import your Publishable Key
// const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

// if (!PUBLISHABLE_KEY) {
//   throw new Error("Missing Publishable Key")
// }

// createRoot(document.getElementById('root')).render(
//   // <StrictMode>
//   <DataProvider>
//     <CartProvider>
//       <ClerkProvider publishableKey={PUBLISHABLE_KEY} afterSignOutUrl="/">
//         <App />
//         <ScrollToTop color='white' smooth style={{backgroundColor:'#fa2d37', display:'flex', alignItems:'center', justifyContent:'center'}}/>
//         <ToastContainer
//           position="bottom-right"
//           autoClose={5000}
//           hideProgressBar={false}
//           newestOnTop={false}
//           closeOnClick={false}
//           rtl={false}
//           pauseOnFocusLoss
//           draggable
//           pauseOnHover
//           theme="light"
//         />
//       </ClerkProvider>
//     </CartProvider>
//   </DataProvider>
//   // </StrictMode>,
// )
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { DataProvider } from "./context/DataContext.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import { ToastContainer } from "react-toastify";
import ScrollToTop from "react-scroll-to-top";

// Clerk
import { ClerkProvider } from "@clerk/clerk-react";
import { BrowserRouter } from "react-router-dom";

// Get Clerk key from env
const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

createRoot(document.getElementById("root")).render(
  <StrictMode>
  <ClerkProvider publishableKey={clerkPubKey}>
    <DataProvider>
      <CartProvider>
        <App />
        <ScrollToTop
          color="white"
          smooth
          style={{
            backgroundColor: "#fa2d37",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        />
        <ToastContainer
          position="bottom-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </CartProvider>
    </DataProvider>
  </ClerkProvider>
</StrictMode>
);
