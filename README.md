# Product Management Dashboard

This project is a frontend assignment solution built with **React** and **Vite**. It provides a responsive interface for managing a list of products with features like viewing toggles, real-time search, pagination, and in-memory CRUD operations.

## 🚀 Features

### 1. Product Display
*   **Dual Views**: Switch between **List View** (Table) and **Card View** (Grid) using a toggle button.
*   **Responsive Design**: The grid layout adapts automatically to different screen sizes.

### 2. Search Functionality
*   **Real-time Search**: Filter products by name instantly.
*   **Debounce**: Implemented a **500ms debounce** optimization to reduce unnecessary re-renders and processing during typing.

### 3. Product Management (CRUD)
*   **Add Product**: Create new products with fields for Name, Price, Category, Stock, and Description.
*   **Edit Product**: Update existing product details.
*   **Validation**: 
    *   Required fields: Name, Price, Category.
    *   Numeric validation: Price (positive), Stock (non-negative).
    *   Visual error messages for invalid inputs.
*   **In-Memory Storage**: Data persists in the application state (resets on page reload as per requirements).

### 4. Pagination
*   Displays products in pages of 10 items.
*   Navigation controls for Next/Previous pages.
*   Smartly handles pagination resets when searching.

## 🛠️ Tech Stack

*   **Frontend Library**: React (v19)
*   **Build Tool**: Vite
*   **Styling**: Plain CSS (Custom responsive styles, dark mode support)
*   **State Management**: React `useState`, `useMemo`

## 📂 Project Structure

```
src/
├── components/
│   ├── ProductForm.jsx   # Modal form for Add/Edit
│   └── ProductList.jsx   # Handles both List and Grid views
├── App.jsx               # Main controller (State, Handlers, Layout)
├── App.css               # Application styles
└── main.jsx              # Entry point
```

## 📦 Installation & Setup

1.  **Clone the repository** (if applicable) or download the source.

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Run the development server**:
    ```bash
    npm run dev
    ```

4.  **Open in Browser**:
    Visit `http://localhost:5173` to view the application.

## 📝 Assignment Requirements Met

*   [x] Product List Display (List/Card View Toggle)
*   [x] Search Functionality (Real-time with Debounce)
*   [x] Add and Edit Product (Form with Validation)
*   [x] In-memory storage (No backend)
*   [x] Pagination
*   [x] Responsive & User-friendly UI

---
*Created for Frontend Assignment*
