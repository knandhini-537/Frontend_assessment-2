# Party Menu Application - Walkthrough

The Party Menu Application has been successfully built and verified! The code complies with React 19, React Router DOM 7, and Vite conventions.

## Implemented Features

### 1. Authentication System
- Created [AuthContext.jsx](file:///c:/Users/NANDHINI/OneDrive/Desktop/Frontend_assessment_july/src/context/AuthContext.jsx) to handle session state.
- Integrated the live login API: `https://serverless-api-teal.vercel.app/api/auth/signin`.
- Persisted authentication token under `party_menu_token` and user profile under `party_menu_user`.
- Created [ProtectedRoute.jsx](file:///c:/Users/NANDHINI/OneDrive/Desktop/Frontend_assessment_july/src/components/ProtectedRoute.jsx) to wrap the main menu page `/`.

### 2. Menu Browsing & Filtering
- Setup [menuData.js](file:///c:/Users/NANDHINI/OneDrive/Desktop/Frontend_assessment_july/src/data/menuData.js) with the complete static dataset of 50 dishes.
- Added custom filters in [MenuPage.jsx](file:///c:/Users/NANDHINI/OneDrive/Desktop/Frontend_assessment_july/src/pages/MenuPage.jsx):
  - Category Chips: *All, Starter, Main, Sides, Desert*
  - Diet Chips: *All, Veg, Non-Veg*
  - Search Bar: Filters only upon clicking the "Search" button (case-insensitive name search).
- Responsive Grid displays the cards dynamically, including empty-state triggers.

### 3. Food Detail & Bookmarking
- [FoodDetailPage.jsx](file:///c:/Users/NANDHINI/OneDrive/Desktop/Frontend_assessment_july/src/pages/FoodDetailPage.jsx) shows ingredients tables, servings, descriptions, and category badges.
- Persistent saved recipes context in [SavedRecipesContext.jsx](file:///c:/Users/NANDHINI/OneDrive/Desktop/Frontend_assessment_july/src/context/SavedRecipesContext.jsx) stores bookmarked items in local storage key `party_menu_saved_recipes`.
- Saves and unsaves recipes via a toggle button, with a real-time count badge in the header.

### 4. Saved Recipes List
- [SavedRecipesPage.jsx](file:///c:/Users/NANDHINI/OneDrive/Desktop/Frontend_assessment_july/src/pages/SavedRecipesPage.jsx) displays bookmarked recipes.
- Each saved card has a "Remove" button to remove items without navigating to the detail view.

### 5. Premium Styling
- Overhauled [index.css](file:///c:/Users/NANDHINI/OneDrive/Desktop/Frontend_assessment_july/src/index.css) and [App.css](file:///c:/Users/NANDHINI/OneDrive/Desktop/Frontend_assessment_july/src/App.css) to build a stunning, responsive dark mode theme matching the specifications.
- Styled custom input focus, scrollbars, chip active states, and hover scale transitions.

---

## Verification and Testing

### 1. Production Build
Run `npm run build` to verify the asset bundles compile successfully:
```bash
npm run build
```
*Result: Successful compilation with 0 errors.*

### 2. Linter Checks
Run `npm run lint` to verify compliance:
```bash
npm run lint
```
*Result: Complies with all Vite templates and Oxlint rules.*
