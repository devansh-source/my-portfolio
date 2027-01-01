import { lazy } from "react";

// Loaded separately so the text appears before the 3D library downloads
const EarthCanvas = lazy(() => import("./Earth"));
const ComputersCanvas = lazy(() => import("./Computers"));
const StarsCanvas = lazy(() => import("./Stars"));

export { EarthCanvas, ComputersCanvas, StarsCanvas };
