# Student Dashboard Prototype

A high-fidelity, interactive, and responsive dark-themed dashboard prototype built using Next.js, Framer Motion, Tailwind CSS, and Supabase.

---

## Architectural Choices

* **Visual Theme & Dark Mode**: A premium, modern dark aesthetic (`#020205` deep black base) combined with subtle, high-performance visual elements (e.g. radial meshes, neon/gradient stroke highlights on icons, and fine grain textures). 
* **Responsive Bento Layout**: Built with CSS Grid and flex wrappers. The layout scales from mobile devices up to ultra-wide displays with strict layout constraints to ensure symmetry:
  * Content width is capped at `max-w-5xl` with symmetrical lateral gutters.
  * Active courses align horizontally via a responsive horizontal scrollbar on small screens (`flex-row overflow-x-auto`) to reduce scrolling exhaustion, transitioning to a full row on desktop.
* **collapsible Drawer Sidebar**: An immersive, spring-based slide-out panel that functions identically across all screen form factors. Hovering on desktop or touching the edge handle on mobile slides out the panel, with a backdrop blur overlay that closes the drawer upon tapping outside.
* **Micro-Animations (Framer Motion)**: Utilizes spring physics for layout transitions (like the active menu item indicator moving via `layoutId`), cards scaling on hover, and staggering entrance lists to create a fast, organic, and premium feel.

---

## Server vs. Client Component Split

To maximize performance, SEO, and initial page load speed, the application cleanly divides rendering responsibility between Server Components and Client Components:

### 1. Server Components
* **Layout and Root Pages (`layout.tsx`, `page.tsx`)**: Fetch data directly on the server.
* **Data Fetching (`CourseList`)**: Feeds records from Supabase directly inside a Server Component. This keeps database connections and API keys fully server-side, preventing client-side credentials exposure.
* **Initial Suspense Skeleton (`loading.tsx`)**: Next.js streams the skeleton instantly while database queries resolve, resulting in low First Contentful Paint (FCP) times and zero layout shifts.

### 2. Client Components
* **Interactive Elements (`"use client"`)**: Sidebar, modals (Profile, Settings), and individual cards.
* **Component-Level States**: Handles states like whether the sidebar drawer is open/closed, current active navigation tabs, interactive modal toggles, and cell-hover tooltips on the activity calendar.
* **Animations**: All Framer Motion effects are processed on the client side once the bundle resolves.

---

## Key Challenges & Solutions

### 1. OneDrive Hot-Module Reloading (HMR) Latency
* **Issue**: Editing files on Windows within OneDrive folders caused Next.js HMR to freeze or fail to pick up dynamic updates because OneDrive prevents standard Node.js file system watchers from firing change events.
* **Solution**: Integrated `cross-env` to set `WATCHPACK_POLLING=true` in `package.json` scripts, forcing webpack/Turbopack to actively poll for file updates, allowing hot-reloads to happen instantly.

### 2. Rendering Gradients on SVG Strokes (Lucide Icons)
* **Issue**: Applying CSS gradients to individual Lucide React component borders directly doesn't render properly because icons use SVGs without predefined gradients.
* **Solution**: Defined custom linear gradient vectors inside a hidden, global SVG layout wrapper (`layout.tsx`). The icons reference these gradients by targeting their ID selectors (e.g., `stroke="url(#grad-blue)"`), enabling full multi-colored gradients on icon outlines.

### 3. Dynamic Type-Safe Icon Resolution
* **Issue**: Dynamically loading a variety of database-returned icon identifiers (like "Code" or "Layers") into icons without loading the entire, heavy Lucide package (which slows bundle sizes) while satisfying strict TypeScript compiler types.
* **Solution**: Created a tree-shakeable lookup dictionary mapping string names to specific imports, typed to a generic `React.ComponentType<any>` class, satisfying type checkers and maintaining clean, minimal bundle footprints.
