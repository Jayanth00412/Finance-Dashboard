# 📊 ApexFinance - Ultimate Dashboard

ApexFinance is a clean, modern, responsive finance dashboard web application built to track financial activities like cash flow, income, expenses, and actionable AI insights.

---

## ⚙️ TECH STACK

* **React** (Vite setup)
* **Tailwind CSS** (Utility-first styles)
* **Recharts** (Dynamic data visualization)
* **Zustand** (Store state management)
* **LocalStorage** (Persistence)

---

## 🚀 FEATURES

### 1️⃣ Dashboard Overview
* **Summary Cards**: Displays Total Balance, Total Income, and Total Expenses with realistic percentage indicators.
* **Charts**: Custom Recharts implementation featuring balance trends over time and a category breakdown pie chart.

### 2️⃣ Transaction Section
* **Search & Filters**: Instantly filter by Category, Type (Income/Expense), or free text.
* **Sorting**: Instant sorting by Amount or Date.
* **Add/Edit/Delete**: Complete management of your transactions (Admin mode only).

### 3️⃣ Role-Based UI (Frontend)
* Toggle between **Admin** (Full Write Access) and **Viewer** (Read-Only access). The UI adapts dynamically based on roles.

### 4️⃣ Smart Insights Section
* Automatically calculates highest spending categories, monthly comparisons, and actionable saving recommendations.

### 5️⃣ Quality-of-Life Upgrades
* Full **Dark Mode** toggle with persistent storage.
* **CSV Export**: Instantly export your transaction records to spreadsheet format.

---

## 📦 SETUP INSTRUCTIONS

Run the application locally:

1. Extract the downloaded ZIP file.
2. Open the project folder in your terminal.
3. Install all dependencies:
   ```bash
   npm install
   ```
4. Start the local development server:
   ```bash
   npm run dev
   ```
5. Open the link provided in your browser (usually `http://localhost:5173`).

---

## 🎁 HOW TO EXPORT AS ZIP

To share this project, compress the directory into a ZIP folder:
1. Delete the `node_modules/` folder to save file space.
2. Delete the `dist/` folder (if present).
3. Right-click the `finance-dashboard/` folder and choose **Compress** or **Send to ZIP**.
