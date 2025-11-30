**AOI Creator – Frontend Engineer Assignment (Flowbit.ai)**

A single-page application for visualizing satellite imagery, drawing Areas of Interest (AOIs), and interacting with WMS layers.
Developed as part of the Frontend Engineer Internship Assignment for Flowbit Private Limited.

🚀 **Project Overview**

This application replicates the provided Figma UI and implements:

WMS satellite imagery display

Interactive map (zoom, pan, click-to-add)

Point-based AOI creation

AOI listing + delete actions

Search functionality (geocoding via Nominatim)

WMS layer visibility toggle

Persistent AOIs using LocalStorage

Automated Playwright end-to-end tests

The entire project runs client-side using React, Vite, and Leaflet.

🧰 **Tech Stack**
Category	Technology
Framework	React (TypeScript)
Build Tool	Vite
Styling	Tailwind CSS
Map Library	Leaflet
Satellite Imagery	NRW WMS – wms_nw_dop layer
Search API	Nominatim (OpenStreetMap)
Testing	Playwright
State Handling	React local state + utility modules
Storage	LocalStorage

🗺️ **Map Library Choice**

I selected Leaflet as the mapping engine.

✔ **Why Leaflet?**

Lightweight — small bundle size, fast rendering

Native WMS support — integrates seamlessly with NRW DOP

Ideal for simple geometries — markers, lines, polygons

Flexible UI — does not enforce built-in controls, making Figma matching easier

Strong ecosystem — drawing/editing plugins available if needed



🏗️ **Architecture & Folder Structure**
src/
 ├── components/
 │     DrawingToolbar.tsx        → UI actions for drawing
 │     DrawingTools.tsx          → Logic for adding AOIs
 │     FeatureList.tsx           → Sidebar listing AOIs
 │     LayerPanel.tsx            → WMS layer toggle
 │     Layout.tsx                → Page layout wrapper
 │     Map.tsx                   → Leaflet map + WMS layer
 │     SearchBar.tsx             → Location search
 │     Sidebar.tsx               → Sidebar container
 │
 ├── utils/
 │     geocoding.ts              → Nominatim API helper
 │     geoUtils.ts               → Geometry helper functions
 │     storage.ts                → LocalStorage persistence
 │
 ├── tests/
 │     aoi-creator.spec.ts       → Core Playwright tests
 │
 ├── App.tsx                     → Main application logic
 ├── main.tsx                    → Entry point
 ├── constants.ts                → Static configuration
 ├── types.ts                    → Type definitions
 ├── index.css                   → Tailwind CSS setup

💡 **Why this architecture?**

Components are isolated → Clear boundaries and easier maintenance

Leaflet logic is isolated → Prevents UI coupling to the map engine

Utility modules keep logic reusable and testable

Tests in their own folder → Consistent with Playwright expectations

Single-responsibility design throughout

The structure is simple, scalable, and easy for reviewers to understand.

⚡**Performance Considerations**

Designed with the future requirement of 1000+ points or polygons in mind.

✔ **Implemented**

Layer grouping using Leaflet layer groups

Minimal DOM reflows by updating only changed AOIs

Debounced geocoding to avoid spam requests

Browser caching leveraged for WMS tiles

✔ **Future improvements (if AOIs grow significantly)**

Marker clustering (Leaflet.markercluster)

RBush spatial index for fast geometry queries

WebGL layers via Leaflet.GridLayer.GL

Background workers for heavy GeoJSON operations

The current implementation performs smoothly for typical AOI use cases.

🧪 **Testing Strategy (Playwright)**

Playwright is used to validate the core user flows.

✔ **What I tested**

Application loads successfully

WMS layer renders correctly

Adding a point AOI updates the sidebar

Deleting a point removes it from map + list

Search functionality pans and updates map

These cover the most critical, user-facing interactions.

✔ **If I had more time, I would add tests for:**

Polygon drawing

Error states (e.g., geocoding failure)

Layer visibility persistence

Mobile responsiveness

Keyboard accessibility

Playwright gave solid E2E confidence for core features.

⚖️ Tradeoffs Made

Sufficient for simple AOI persistence.


2. **Leaflet over more advanced engines**

OpenLayers or MapLibre offer more capabilities but slower to implement.
Leaflet allowed quicker prototyping while meeting all requirements.

3. **Local component state instead of Redux/Zustand**

Given the app size, global state would have added unnecessary complexity.

4. **Limited styling customization**

Matching the Figma layout accurately was prioritized over building a design system.

These choices helped keep the codebase focused, clean, and easy to evaluate.

🏭 **Production Readiness**

If expanded into a production application, I would add:

🔒 **Reliability & Security**

Retry logic for WMS & geocoding APIs

Proper error boundaries and fallback UI

🎨 **UX Enhancements**

AOI editing tools (drag, resize, reshape)

Undo/redo history

Multi-layer groupings

⚡ **Performance**

Clustering for large datasets

Lazy loading AOIs

WebGL acceleration

🧹 **Code Quality**

Full ESLint + Prettier configuration

Unit tests for utils

CI/CD pipeline with Playwright checks

⏱️ **Time Spent (Approx.)**
Task	Time

Requirement analysis + Figma review	- 1 hr
Vite + Tailwind + TS setup          -	0.5 hr
Leaflet map + WMS integration	      - 1 hr
AOI drawing features	              - 1.5 hr
Sidebar + AOI list	                - 1 hr
Search/geocoding	                  - 0.5 hr
State + LocalStorage	              - 0.5 hr
Playwright tests	                  - 1 hr
Debugging & polishing	              - 1 hr
README & documentation	            - 0.5 hr
Total	                              ~8 hours

🛠️ **How to Run the Project**
1. Install dependencies
npm install

2. Start development server
npm run dev

3. Run tests
npx playwright test