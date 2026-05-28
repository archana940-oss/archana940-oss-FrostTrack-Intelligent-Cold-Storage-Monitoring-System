# Frost Track ❄️

Frost Track is a highly polished, desktop-centric **Smart Cold Storage Monitoring System** designed with a modern **Bento Grid** layout. It serves cold storage facility operators by providing real-time data visualization, atmospheric humidity tracking, incident/alert logging, and long-term historical records storage.

The system is fully dynamic, starting with a clean landing-page **Dataset Uploader** supporting standard environmental data logs in CSV or JSON formats.

---

## ✨ Features

- **📂 Dynamic Uploader:** Drop a customized CSV/JSON file with cold storage sensor readings, or use the high-fidelity 24-hour built-in sample data generator instantly.
- **🍱 Bento Grid Dashboard:** An overview displaying primary KPIs (Average Thermal status, Humidity, Alert levels, Log density) alongside interactive trend charts and live activity monitors.
- **🌡️ In-Depth Temperature & Humidity Views:** High-precision zoomable area/line charts backed by minimum, maximum, average values, and instant one-click **CSV/Excel export downloads**.
- **⚠️ Incident Monitoring & Alert Policies:** Auto-evaluating system rules mapping out warning (>8°C or >80% RH) and critical threshold crossings (>10°C or >90% RH).
- **🔍 Historical Records Archive:** A tabular view supporting search queries, custom Calendar date-range filters, and export capabilities with robust, built-in client-side pagination.

---

## 🛠️ Tech Stack & Styling Guidelines

- **Framework:** React 19 with Vite & TypeScript
- **Styling:** CSS-in-JS utility-classes using Tailwind CSS and unified `Inter` and `JetBrains Mono` Google Fonts typography
- **Animations:** Fluid staggered and slide-in entry animations powered by `Motion` (`framer-motion`)
- **Charting & Graphics:** Interactive, responsive vector visualizers powered by `Recharts` and `Lucide Icons`

---

## 🚀 Local Setup & Installation

Follow these quick steps to get a local development instance of Frost Track up and running on your machine:

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher) and **npm** installed on your workstation.

### 2. Install Dependencies
Clone or download the project files into your desired workspace directory and run:
```bash
npm install
```

### 3. Start Development Server
Launch the local Hot-Module-Replacement (HMR) enabled development server:
```bash
npm run dev
```
Once started, open your web browser and navigate to the address shown in your terminal (typically `http://localhost:3000` or `http://localhost:5173`).

### 4. Build for Production
To bundle Frost Track into a highly optimized bundle for production deployments:
```bash
npm run build
```
The compiled files will be located inside the `dist/` directory, ready to be hosted on any static hosting environment (Vite/SPA standard static build).

---

## 📄 Dataset File Schema

If you construct or upload your custom data logs, the system accepts **JSON** or **CSV** formats using the following headers and structures:

### CSV Format Example
```csv
Timestamp,Temperature,Humidity
2025-05-07T00:00:00Z,4.2,65.8
2025-05-07T00:15:00Z,4.5,67.1
2025-05-07T00:30:00Z,4.9,69.0
2025-05-07T00:45:00Z,5.2,71.2
```

### JSON Format Example
```json
[
  {
    "id": "REC-01",
    "timestamp": "2025-05-07T00:00:00Z",
    "temperature": 4.2,
    "humidity": 65.8
  },
  {
    "id": "REC-02",
    "timestamp": "2025-05-07T00:15:00Z",
    "temperature": 4.5,
    "humidity": 67.1
  }
]
```
