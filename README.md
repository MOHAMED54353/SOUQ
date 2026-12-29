<div align="center">

# 🛍️ SOUQ

**A calm, modern, multi-category e-commerce experience built with React.**

![React](https://img.shields.io/badge/React-19-788D7A?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-build-788D7A?logo=vite&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-788D7A?logo=bootstrap&logoColor=white)
![React Query](https://img.shields.io/badge/TanStack-Query-788D7A?logo=reactquery&logoColor=white)

</div>

---

## 📸 Screenshots

| Home | Shop |
| :---: | :---: |
| ![Home page](screenshots/home.png) | ![Shop page](screenshots/shop.png) |

| Product Details | Cart |
| :---: | :---: |
| ![Product details page](screenshots/product.png) | ![Cart page](screenshots/cart.png) |

## ✨ Features

**Shopping**
- Home page with hero, categories, featured products, special offers, new arrivals and brands
- Shop with search, filtering by category, brand and price, sorting and pagination
- New Arrivals and Best Sellers listings
- Product details with image gallery and reviews

**Account**
- Sign up, log in and password reset
- Profile management, password change and saved addresses
- Wishlist and order history

**Cart and checkout**
- Add, update, remove and clear cart items
- Cash on delivery or online payment

**Experience**
- Responsive layout
- Loading, empty and error states
- Toast notifications
- Protected account routes and a custom 404 page

## 🧰 Tech Stack

| Area | Tools |
| --- | --- |
| Core | React 19, JavaScript, Vite |
| Routing | React Router DOM |
| Data | TanStack Query, Axios |
| Forms | React Hook Form, Zod |
| UI | Bootstrap 5, custom CSS, Lucide icons, Swiper |
| Feedback | React Toastify |

## 🚀 Getting Started

You need [Node.js](https://nodejs.org/) (a current LTS version) and npm.

```bash
git clone <your-repository-url>
cd <project-folder>
npm install
npm run dev
```

Then open the local address shown in the terminal.

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build locally |

## 📁 Project Structure

```text
src/
├── api/          # API client and services
├── Components/   # Reusable UI components
├── context/      # Authentication context
├── Css/          # Component and page styles
├── hooks/        # Cart and wishlist hooks
├── Layout/       # Shared page layout
├── Pages/        # Application pages
├── App.jsx       # Routes and providers
└── index.css     # Design tokens and global styles
```

## 🎨 Design System

| Token | Color |
| --- | --- |
| Primary (Sage Green) | `#A3B8A5` |
| Secondary (Olive Gray) | `#788D7A` |
| Accent (Soft Peach) | `#EBC6AE` |
| Background (Cream) | `#F8F6EF` |
| Surface (White) | `#FFFFFF` |
| Text (Dark Olive) | `#343C35` |

## 🔌 API

Data comes from the [Route E-commerce API](https://ecommerce.routemisr.com). Product and order data belong to that service.

## 👤 Author

**MEDO**, Frontend Developer