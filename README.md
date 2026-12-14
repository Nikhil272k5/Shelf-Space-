<div align="center">

```
  ____  _          _  __  ____                      
 / ___|| |__   ___| |/ _|/ ___| _ __   __ _  ___ ___ 
 \___ \| '_ \ / _ \ | |_ \___ \| '_ \ / _` |/ __/ _ \
  ___) | | | |  __/ |  _| ___) | |_) | (_| | (_|  __/
 |____/|_| |_|\___|_|_|  |____/| .__/ \__,_|\___\___|
                                |_|                    
```

<!-- Book open/close animation -->
<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&duration=3000&pause=1000&color=F5A623&center=true&vCenter=true&multiline=false&width=600&lines=📚+Welcome+to+ShelfSpace;🛒+Your+Online+Bookstore;✨+Discover+·+Buy+·+Read;🔖+Browse+10%2C000%2B+Titles" alt="Typing SVG" />

<br/>

<!-- Animated book SVG -->
<svg width="200" height="160" viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg">
  <style>
    .cover { animation: flip 3s ease-in-out infinite alternate; transform-origin: 10px 80px; }
    .page1 { animation: flip 3s ease-in-out 0.3s infinite alternate; transform-origin: 10px 80px; }
    .page2 { animation: flip 3s ease-in-out 0.6s infinite alternate; transform-origin: 10px 80px; }
    @keyframes flip {
      0%   { transform: rotateY(0deg); }
      50%  { transform: rotateY(-30deg); }
      100% { transform: rotateY(0deg); }
    }
    .glow { animation: glow 2s ease-in-out infinite alternate; }
    @keyframes glow {
      from { filter: drop-shadow(0 0 4px #F5A623); }
      to   { filter: drop-shadow(0 0 12px #F5A623); }
    }
  </style>
  <!-- Book spine -->
  <rect x="5" y="20" width="18" height="120" rx="3" fill="#8B4513" class="glow"/>
  <!-- Book cover back -->
  <rect x="10" y="22" width="130" height="116" rx="4" fill="#6B2D00"/>
  <!-- Page 2 -->
  <rect x="12" y="24" width="126" height="112" rx="3" fill="#F5F0E8" class="page2"/>
  <!-- Page 1 -->
  <rect x="12" y="24" width="126" height="112" rx="3" fill="#FAF7F0" class="page1"/>
  <!-- Book cover front -->
  <rect x="12" y="24" width="126" height="112" rx="3" fill="#C0392B" class="cover"/>
  <!-- Title text on cover -->
  <text x="75" y="68" font-family="Georgia,serif" font-size="13" font-weight="bold" fill="#FFD700" text-anchor="middle">ShelfSpace</text>
  <text x="75" y="85" font-family="Georgia,serif" font-size="9" fill="#FFE4B5" text-anchor="middle">E-Bookstore</text>
  <!-- Decorative lines on cover -->
  <line x1="25" y1="98" x2="125" y2="98" stroke="#FFD700" stroke-width="1" opacity="0.6"/>
  <line x1="25" y1="104" x2="125" y2="104" stroke="#FFD700" stroke-width="0.5" opacity="0.4"/>
  <!-- Bookmark ribbon -->
  <polygon points="155,20 165,20 165,70 160,65 155,70" fill="#E74C3C"/>
</svg>

<br/><br/>

[![Java](https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/projects/jdk/17/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.3.x-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white)](https://spring.io/projects/spring-boot)
[![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://docs.docker.com/compose/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

<br/>

> **A production-shaped full-stack e-commerce bookstore** — Browse, discover, buy, and track books all from one beautifully crafted platform.

</div>

---

## 📖 Table of Contents

- [✨ Features](#-features)
- [🏗️ Architecture](#️-architecture)
- [🛠️ Tech Stack](#️-tech-stack)
- [🚀 Quick Start](#-quick-start)
- [🌐 URLs & Services](#-urls--services)
- [🔐 Demo Credentials](#-demo-credentials)
- [📁 Project Structure](#-project-structure)
- [📚 Documentation](#-documentation)
- [🧪 Testing](#-testing)
- [🐳 Docker Deployment](#-docker-deployment)
- [🤝 Contributing](#-contributing)

---

## ✨ Features

<div align="center">

| 📚 Catalog | 🛒 Commerce | 👤 Users | 🔧 Admin |
|:----------:|:-----------:|:--------:|:--------:|
| Browse & search books | Shopping cart (guest + logged-in) | JWT authentication | Inventory management |
| Filter by category, author, format | Checkout with coupons | Wishlist management | Book CRUD |
| Language & rating filters | Gift points system | Author follow ("My Writers") | Order management |
| Book detail pages | Multi-payment methods (Card/UPI/Wallet) | Personalised recommendations | Analytics dashboard |
| Author profiles | Order tracking & cancellation | Profile management | User management |

</div>

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────────┐
│                        ShelfSpace Platform                          │
│                                                                     │
│  ┌──────────────┐    HTTP/REST     ┌─────────────────────────────┐  │
│  │   React 18   │ ──────────────► │    Spring Boot 3.3.x        │  │
│  │  TypeScript  │ ◄────────────── │    REST API (:8080)         │  │
│  │  Vite + TW   │    JSON/JWT      │                             │  │
│  │   (:5173)    │                 │  ┌──────────────────────┐   │  │
│  └──────────────┘                 │  │  Domain Modules:     │   │  │
│                                   │  │  • catalog           │   │  │
│  ┌──────────────┐                 │  │  • cart              │   │  │
│  │  Swagger UI  │ ◄─────────────  │  │  • order             │   │  │
│  │  (:8080/     │                 │  │  • payment           │   │  │
│  │  swagger-ui) │                 │  │  • member            │   │  │
│  └──────────────┘                 │  │  • wishlist          │   │  │
│                                   │  │  • recommendation    │   │  │
│                                   │  │  • review            │   │  │
│                                   │  └──────────────────────┘   │  │
│                                   │             │                 │  │
│                                   │             ▼                 │  │
│                                   │  ┌──────────────────────┐   │  │
│                                   │  │   PostgreSQL 16       │   │  │
│                                   │  │   (Flyway migrations) │   │  │
│                                   │  └──────────────────────┘   │  │
│                                   └─────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Backend** | Java 17, Spring Boot 3.3.x | REST API, business logic |
| **Database** | PostgreSQL 16, Flyway | Persistent storage, schema migrations |
| **Frontend** | React 18, TypeScript, Vite | Interactive UI |
| **Styling** | Tailwind CSS 3 | Utility-first CSS |
| **State** | React Query, Context API | Server state & local state |
| **Auth** | Spring Security, JWT | Stateless authentication |
| **HTTP Client** | Axios | API communication |
| **Tests** | JUnit 5, Testcontainers, Vitest, Playwright | Unit, integration, E2E |
| **Infra** | Docker Compose | Local & cloud orchestration |
| **API Docs** | OpenAPI 3 / Swagger UI | Auto-generated documentation |

---

## 🚀 Quick Start

### Prerequisites

- **Java 17+** — [Download](https://adoptium.net/)
- **Node.js 18+** — [Download](https://nodejs.org/)
- **Docker Desktop** *(optional, falls back to H2 if absent)* — [Download](https://www.docker.com/products/docker-desktop/)

### One-command Start

```bash
# 1. Clone the repo
git clone https://github.com/Nikhil272k5/Shelf-Space-.git
cd Shelf-Space-

# 2. Copy environment config
cp .env.example .env

# 3. Start everything
./run.sh          # Linux / macOS
run.bat           # Windows
```

> Both scripts auto-detect your environment:
> - **Docker available** → starts PostgreSQL in a container
> - **Local PostgreSQL** → connects to it directly
> - **Neither** → starts the backend with the embedded H2 profile

### Manual Start (dev)

```bash
# Terminal 1 — Backend
cd backend
./mvnw spring-boot:run -Dspring-boot.run.profiles=local

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev
```

---

## 🌐 URLs & Services

| Service | URL | Description |
|---------|-----|-------------|
| 🖥️ Frontend | [http://localhost:5173](http://localhost:5173) | React application |
| ⚙️ Backend API | [http://localhost:8080](http://localhost:8080) | Spring Boot REST API |
| 📄 Swagger UI | [http://localhost:8080/swagger-ui.html](http://localhost:8080/swagger-ui.html) | Interactive API docs |
| 💚 Health Check | [http://localhost:8080/actuator/health](http://localhost:8080/actuator/health) | Service health status |

---

## 🔐 Demo Credentials

| Email | Password | Role | Notes |
|-------|----------|------|-------|
| `admin@shelfspace.in` | `Admin@123` | `ADMIN` | Full admin panel access |
| `priya@example.com` | `Priya@123` | `CUSTOMER` | 6 orders, 340 gift points |
| `arun@example.com` | `Arun@123` | `CUSTOMER` | 2 orders |
| `newuser@example.com` | `NewUser@123` | `CUSTOMER` | No order history |

> **Test payment card:** `4000 0000 0000 0002` — any future expiry, any CVV (simulates a decline)

---

## 📁 Project Structure

```
shelfspace/
├── 📄 README.md
├── 🐳 docker-compose.yml
├── 🖥️  run.sh / run.bat          ← one-command start scripts
├── 🔒 .env.example
│
├── backend/                       ← Spring Boot application
│   ├── src/main/java/com/bookworm/
│   │   ├── catalog/               ← Book, Author, Category domain
│   │   ├── cart/                  ← Shopping cart (guest + member)
│   │   ├── order/                 ← Order placement & tracking
│   │   ├── payment/               ← Payment simulation
│   │   ├── member/                ← User accounts & profiles
│   │   ├── wishlist/              ← Wishlist management
│   │   ├── recommendation/        ← Personalised recommendations
│   │   ├── review/                ← Book reviews & ratings
│   │   ├── security/              ← JWT auth & Spring Security
│   │   └── shipping/              ← Delivery charges & tracking
│   └── src/main/resources/
│       ├── db/migration/          ← Flyway SQL migrations (V1__..Vn__)
│       └── application.yml        ← App configuration
│
├── frontend/                      ← React + TypeScript application
│   └── src/
│       ├── features/
│       │   ├── auth/              ← Login, Register pages
│       │   ├── home/              ← Homepage, Hero section
│       │   ├── catalogue/         ← Book listing & filters
│       │   ├── product/           ← Book detail page
│       │   ├── cart/              ← Cart sidebar & checkout
│       │   ├── order/             ← Order history & detail
│       │   ├── payment/           ← Payment flow
│       │   └── wishlist/          ← Wishlist page
│       ├── api/                   ← Axios API clients
│       ├── components/            ← Shared UI components
│       ├── context/               ← Auth & Cart context providers
│       └── layouts/               ← Page layout wrappers
│
├── api-spec/                      ← OpenAPI 3 specification
└── docs/                          ← Detailed documentation
    ├── 01-architecture.md
    ├── 02-data-model.md
    ├── 03-api-guide.md
    ├── 04-frontend-guide.md
    ├── 05-local-setup.md
    ├── 06-cloud-deployment.md
    ├── 07-test-plan.md
    ├── 08-demo-script.md
    └── 09-design-system.md
```

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [🏛️ Architecture](docs/01-architecture.md) | System design, component interactions |
| [🗄️ Data Model](docs/02-data-model.md) | Database schema & entity relationships |
| [🔌 API Guide](docs/03-api-guide.md) | REST endpoints reference |
| [⚛️ Frontend Guide](docs/04-frontend-guide.md) | React components & state management |
| [🛠️ Local Setup](docs/05-local-setup.md) | Detailed setup instructions |
| [☁️ Cloud Deployment](docs/06-cloud-deployment.md) | Deployment guide |
| [🧪 Test Plan](docs/07-test-plan.md) | Testing strategy & coverage |
| [🎬 Demo Script](docs/08-demo-script.md) | Step-by-step demo walkthrough |
| [🎨 Design System](docs/09-design-system.md) | UI components & tokens |

---

## 🧪 Testing

```bash
# Backend tests (JUnit 5 + Testcontainers)
cd backend
./mvnw test

# Frontend unit tests (Vitest)
cd frontend
npm run test

# E2E tests (Playwright)
cd frontend
npm run test:e2e
```

| Layer | Framework | Coverage |
|-------|-----------|----------|
| Backend unit | JUnit 5, Mockito | Service & domain logic |
| Backend integration | Testcontainers + PostgreSQL | Full DB round-trips |
| Frontend unit | Vitest + React Testing Library | Components & hooks |
| End-to-end | Playwright | Critical user journeys |

---

## 🐳 Docker Deployment

```bash
# Start the entire stack (db + backend + frontend)
docker compose up --build

# Start in background
docker compose up -d --build

# Stop everything
docker compose down

# Reset database volumes
docker compose down -v
```

### Services in Docker Compose

| Service | Port | Image |
|---------|------|-------|
| `db` | `5432` | `postgres:16-alpine` |
| `backend` | `8080` | Built from `backend/Dockerfile` |
| `frontend` | `5173` / `80` | Built from `frontend/Dockerfile` |

---

## 🤝 Contributing

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/amazing-feature`
3. **Commit** your changes: `git commit -m 'Add amazing feature'`
4. **Push** to the branch: `git push origin feature/amazing-feature`
5. **Open** a Pull Request

---

<div align="center">

**Built with ❤️ by Nikhil Kaparaju**

*ShelfSpace — Where Every Story Finds Its Reader*

<br/>

<!-- Animated footer books -->
<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=14&duration=4000&pause=800&color=888888&center=true&vCenter=true&width=500&lines=📖+Happy+Reading!;🔖+Add+books+to+your+wishlist;🛒+Checkout+with+gift+points;⭐+Leave+a+review+after+reading" alt="Footer typing" />

</div>
