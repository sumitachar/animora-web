import React, { lazy } from "react";
import { Navigate } from "react-router-dom";

/* =========================================
   LAZY LOADED PAGES (Optimized Pathing)
========================================= */

const HomePage = lazy(() => import("./pages/Public/Home/HomePage.jsx"));
const AboutPage = lazy(() => import("./pages/Public/About/AboutPage.jsx"));
const ContactPage = lazy(() => import("./pages/Public/Contact/ContactPage.jsx"));
const ServicesPage = lazy(() => import("./pages/Public/Services/ServicesPage.jsx")); // Added

const ProductCatalog = lazy(() => import("./pages/Products/ProductCatalog.jsx"));
const FisheryCulture = lazy(() => import("./pages/Products/FisheryCulture.jsx"));
const NurseryHatchery = lazy(() => import("./pages/Products/NurseryHatchery.jsx"));

const BlogListing = lazy(() => import("./pages/Blog/BlogListing.jsx"));
const BlogDetail = lazy(() => import("./pages/Blog/BlogDetail.jsx"));

const InquiryCart = lazy(() => import("./pages/Inquiry/InquiryCart.jsx"));
const NotFoundPage = lazy(() => import("./pages/Errors/NotFoundPage.jsx"));

const ProductDetails = lazy(() => import("./components/product/ProductDetails.jsx")); 

const CartPage = lazy(() => import("./components/product/CartPage.jsx"));

const Checkout = lazy(() => import("./components/product/Checkout.jsx")); 


const routes = [
  { path: "/", element: <HomePage /> },
  { path: "/about-us", element: <AboutPage /> },
  { path: "/contact-sales", element: <ContactPage /> },
  { path: "/services", element: <ServicesPage /> }, // Added
  { path: "/products", element: <ProductCatalog /> },
  { path: "/products/fishery", element: <FisheryCulture /> },
  { path: "/products/nursery-hatchery", element: <NurseryHatchery /> },

  { path: "/blog", element: <BlogListing /> },
  { path: "/blog/:slug", element: <BlogDetail /> },
  { path: "/request-quote", element: <InquiryCart /> },
  { path: "/home", element: <Navigate to="/" replace /> },
  { path: "*", element: <NotFoundPage /> },
  { path: "/product-details/:id", element: <ProductDetails />   },
  { path: "/cart", element: <CartPage />   },
  { path: "/checkout", element: <Checkout />   }
];

export { routes };