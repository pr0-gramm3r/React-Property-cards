# 🏡 Property Listings App

A clean, responsive real estate listings app built with **React** and **Vite**, showcasing property cards with images, titles, and descriptions.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens the app at `http://localhost:5173` with hot module replacement.

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## 🗂️ Project Structure

```
research/
├── public/
├── src/
│   ├── components/
│   │   ├── card.jsx       # Property card component
│   │   └── head.jsx       # Page header component
│   ├── App.jsx            # Root component with property data
│   └── main.jsx
├── package.json
└── vite.config.js
```

---

## 🧩 Components

### `<Head />`
Renders the page header/navigation.

### `<Card />`
Displays a single property listing. Accepts the following props:

| Prop  | Type     | Description                  |
|-------|----------|------------------------------|
| `id`  | `number` | Unique property identifier   |
| `src` | `string` | Image URL                    |
| `name`| `string` | Property title               |
| `det` | `string` | Property description         |

---

## 🏘️ Property Data

The app currently renders **12 property listings** defined in `App.jsx`, including:

- Luxury Beach Villa
- Elevated Privacy Bungalow
- Coastal Cul-de-Sac Home
- Modern Glass Villa
- Hillside Retreat
- Downtown Penthouse
- Riverside Cottage
- Desert Hacienda
- Garden Townhouse
- Lakefront Estate
- Suburban Family Home
- Colonial Heritage Home

Images are sourced from [Unsplash](https://unsplash.com/).

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| [React 19](https://react.dev/) | UI framework |
| [Vite 8](https://vitejs.dev/) | Build tool & dev server |
| [ESLint](https://eslint.org/) | Code linting |

---

## 📄 License

Private project — not for distribution.
