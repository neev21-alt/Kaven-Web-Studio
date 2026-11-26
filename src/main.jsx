import React from "react";
import { createRoot } from "react-dom/client";
import Index from "./pages/Index.jsx";
import Pricing from "./pages/Pricing.jsx";
import "./style.css";

const path = window.location.pathname.replace(/\/+$/, "") || "/";
const Page = path === "/pricing" ? Pricing : Index;

createRoot(document.getElementById("root")).render(<Page />);
