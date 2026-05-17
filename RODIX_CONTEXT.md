# RODIX CONTEXT 🚀

## Project Overview: RodixCloud
**RodixCloud** is a premium, highly interactive theme builder for e-commerce, built with **Next.js**, **React**, and **Tailwind CSS**. It follows a "Canva-like" inline editing philosophy where users can modify their storefront in real-time with pixel-perfect precision.

---

## 🏗 Architecture
The editor is divided into three main zones:
1.  **Left Sidebar (The Navigator)**: Handles page selection and section management. Users can reorder sections via Drag-and-Drop (DND) using `@dnd-kit`.
2.  **Center Canvas (The Iframe)**: A live preview of the storefront rendered in an isolated iframe. This ensures CSS encapsulation and a true-to-life preview.
3.  **Right Sidebar (The Inspector)**: A contextual settings panel that dynamically switches based on the currently selected section or field.

---

## 🌉 Communication Bridge (The "PostMessage" Protocol)
The Builder (Parent) and the Storefront (Iframe) communicate via `window.postMessage`.

### From Iframe to Parent:
- `SECTION_SELECTED_FROM_IFRAME`: Triggers when a user clicks a section in the preview.
- `FIELD_SELECTED`: Focuses a specific setting in the right sidebar when clicking an `EditableText` element.
- `UPDATE_SETTING`: Sends raw data updates for specific section settings.
- `INCREMENT_SPACING` / `INCREMENT_FIELD_OFFSET`: Used by the D-Pad to nudge elements or adjust padding.
- `MOVE_SECTION`: Reorders sections from within the canvas.

### From Parent to Iframe:
- `SECTIONS_UPDATE`: Broadcasts the entire current page state whenever any change occurs.
- `SELECTED_SECTION_UPDATE`: Tells the iframe which section to highlight with an outline.
- `VIEW_MODE_UPDATE`: Toggles between `edit` (interactive) and `preview` (live navigation) modes.

---

## 🧠 State Management: `useEditorStore` (Zustand)
The core state resides in `theme/stores/useEditorStore.ts`, persisted in `localStorage` as `rodix-theme-draft`.

### Key State Structure:
- `activeDevice`: `'desktop'` | `'mobile'`.
- `currentPage`: The current route being edited (e.g., `/`, `/cart`).
- `pages`: A `Record<string, EditorSection[]>` containing all sections and their settings for each page.

### 📱 Responsive State Architecture
The store is designed to handle device-specific configurations independently.
- **Padding/Spacing**: Managed as objects containing both `desktop` and `mobile` values.
- **Media**: Sections like the `Hero` support different `MediaType` (Image/Video) and `MediaUrl` for desktop vs mobile to optimize performance and layout.
- **Actions**: Store actions (like `incrementSectionPadding`) automatically detect the `activeDevice` to apply changes to the correct viewport setting.

---

## ✨ Key Interactive Components (Inline Editing)

### 1. `EditableText`
A wrapper around `contentEditable` that allows users to type directly on the storefront.
- **Behavior**: On click, it tells the parent to select the section/field. On blur, it sends an `UPDATE_SETTING` message with the new text.

### 2. Floating D-Pad (`SectionDPad.tsx`)
A powerful, floating controller that appears inside the iframe when a section or field is active.
- **Positioning**: Users can drag the D-Pad anywhere on the canvas.
- **Spacing**: Adjusts section padding (Top/Bottom/Left/Right) with pixel nudges.
- **Text Controls**: Provides inline formatting (Bold, Italic, Underline) and Alignment (Left, Center, Right) for text fields.
- **Color Picker**: Direct inline color modification for the active field.

---

## 🛠 Tech Stack Summary
- **Framework**: Next.js 15 (App Router).
- **Styling**: Tailwind CSS + Framer Motion (Animations).
- **State**: Zustand (Persist Middleware).
- **Icons**: Lucide React.
- **Persistence**: LocalStorage (Drafts) -> In-memory published state (Simulated).
