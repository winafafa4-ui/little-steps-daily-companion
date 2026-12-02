import { createRoot } from "react-dom/client";
import { RouterProvider } from "@tanstack/react-router";
import { getRouter } from "../src/router";
import "../src/styles.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The Android app root is missing.");
}

createRoot(rootElement).render(<RouterProvider router={getRouter()} />);