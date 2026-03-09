# Stories of Lifetime - Project Structure

## 📁 Folder Structure

```
src/
├── components/
│   ├── layout/
│   │   └── Layout.jsx          # Main layout with header & footer
│   ├── timeline/
│   │   └── Timeline.jsx        # Timeline display component
│   └── ui/                     # Reusable UI components
│       ├── button.jsx
│       ├── card.jsx
│       ├── dialog.jsx
│       └── input.jsx
├── context/
│   └── StoriesContext.jsx      # Global state management for stories
├── pages/
│   ├── home/
│   │   ├── HomePage.jsx        # Home page with hero & timeline
│   │   └── NewCardDialog.jsx   # Dialog for adding new stories
│   ├── about/
│   │   └── AboutPage.jsx       # About page
│   └── NotFoundPage.jsx        # 404 page
├── lib/
│   └── utils.js                # Utility functions (cn helper)
├── App.jsx                     # Main app with routing
└── main.jsx                    # Entry point
```

## 🛣️ Routes

- **`/`** - Home page with timeline
- **`/about`** - About page
- **`*`** - 404 Not Found page

## 🎯 Key Components

### Context Provider
The `StoriesContext` manages all the application state:
- Cards/memories data
- Dialog state
- Form data
- Add/delete operations

### Layout
The `Layout` component wraps all pages and provides:
- Sticky header with navigation
- Footer
- Consistent spacing and structure

### Timeline
A reusable component that displays the chronological timeline of memories with:
- Year badges
- Alternating left/right layout
- Pulse animations
- Empty state

## 🚀 Running the App

```bash
npm install
npm run dev
```

## 🏗️ Adding New Routes

1. Create a new page component in `src/pages/`
2. Import it in `App.jsx`
3. Add a new `<Route>` in the router
4. Add navigation link in `Layout.jsx`

Example:
```jsx
// In App.jsx
import { NewPage } from "./pages/NewPage";

// In Routes
<Route path="/new-page" element={<NewPage />} />
```
