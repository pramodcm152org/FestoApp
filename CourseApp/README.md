# CourseApp — Full-Stack Course Management App

A clean minimal course management application is created here using the below libraries and frameworks.
 **React + TypeScript** (frontend) and **.NET 8 Web API** (backend), backed by **SQLite** via Entity Framework Core. Apart from these have made use of AI agents like github co-pilot, claude.AI etc
---

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 18, TypeScript, CRA           |
| Backend  | .NET 8, ASP.NET Core Web API        |
| Database | SQLite + Entity Framework Core 8    |
| Docs     | Swagger / OpenAPI                   |

---

## Project Structure

```
CourseApp/
├── TestFullStack.sln
└── TestFullStack/
    ├── TestFullStack.csproj
    ├── Program.cs
    ├── appsettings.json
    ├── Controllers/
    │   └── CoursesController.cs     # REST API endpoints
    ├── Models/
    │   └── Course.cs                # EF Core entity
    ├── DTOs/
    │   └── CourseDtos.cs            # Request/response shapes
    ├── Data/
    │   └── AppDbContext.cs          # DB context + seed data
    └── wwwroot/                     # React SPA
        ├── package.json
        ├── tsconfig.json
        ├── public/
        │   └── index.html
        └── src/
            ├── index.tsx
            ├── App.tsx
            ├── App.css
            ├── types/index.ts
            ├── services/courseApi.ts
            ├── hooks/useCourses.ts
            └── components/
                ├── CourseCard.tsx
                ├── CourseModal.tsx
                ├── CourseDetailModal.tsx
                └── StatsBar.tsx
```

---

## Features

- **Browse courses** with card grid, image, rating, enrollment count
- **Filter** by category, level, and search by title/instructor
- **Sort** by newest, top rated, most enrolled, price, or A–Z
- **Dashboard stats** — total courses, published, enrolled, average rating
- **Create / Edit courses** via modal form with validation
- **Delete** with confirmation dialog
- **Detail view** modal with full course info
- 6 seed courses pre-loaded on first run

---

## API Endpoints

| Method | Route                    | Description                        |
|--------|--------------------------|------------------------------------|
| GET    | /api/courses             | List all (filterable, sortable)    |
| GET    | /api/courses/{id}        | Get course by ID                   |
| GET    | /api/courses/stats       | Dashboard statistics               |
| GET    | /api/courses/categories  | All distinct category names        |
| POST   | /api/courses             | Create new course                  |
| PUT    | /api/courses/{id}        | Update existing course             |
| DELETE | /api/courses/{id}        | Delete course                      |

Query params for GET /api/courses: `search`, `category`, `level`, `published`, `sortBy`, `sortDir`

Swagger UI available at: **http://localhost:5000/swagger**

---

## Getting Started

### Prerequisites

- [.NET 8 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
- [Node.js 18+](https://nodejs.org/) and npm

---

### 1. Build the Frontend

```bash
cd TestFullStack/wwwroot
npm install
npm run build
```

The compiled output lands in `TestFullStack/wwwroot/build/`, which .NET serves as static files.

---

### 2. Build the Backend

```bash
cd TestFullStack
dotnet build
```

---

### 3. Run the Full Application

```bash
cd TestFullStack
dotnet run
```

Open **http://localhost:5000** in your browser.

The SQLite database (`courses.db`) is created automatically with 6 seed courses on first run.

---

### Development: Run Frontend Separately

```bash
cd TestFullStack/wwwroot
npm start        # http://localhost:3000  (proxies /api/* to :5000)
```

Run the .NET backend in another terminal:

```bash
cd TestFullStack
dotnet run
```

The `"proxy": "http://localhost:5000"` in `package.json` handles CORS during development.
