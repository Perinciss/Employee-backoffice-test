# Employee-backoffice-test (PeopleDesk)

A responsive Employee Management Backoffice web application built with Angular 19 (Standalone Components).

## Environment

- **Node.js:** v22.24.0 (LTS) — compatible with Node.js >= 20.19.0
- **npm:** v10.9.9
- **Angular:** v19.2.x
- **TypeScript:** v5.7.x
- **Styling:** SCSS with CSS custom properties

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm start
   ```

3. Open the application in your browser:
   ```text
   http://localhost:4200
   ```

4. Build for production:
   ```bash
   npm run build
   ```

5. Run unit tests:
   ```bash
   npm test
   ```

## Demo Login Accounts

Authentication is handled client-side using hardcoded accounts with `sessionStorage` persistence and route guards:

| Username | Password | Role |
| --- | --- | --- |
| `admin` | `password123` | HR Administrator |
| `hr.ops` | `hrpassword` | People Operations |

## Features Implemented

1. **Login Page (`/login`)**
   - Required field validation, credential validation against hardcoded accounts, password visibility toggle, and route protection (`authGuard` & `guestGuard`).
2. **Employee List Page (`/employees`)**
   - 105 seeded employee records with realistic names, emails, salaries, groups, and statuses.
   - Multi-parameter search using **AND** semantics (`Name/Username`, `Email`, `Group`, and `Status`).
   - Column sorting (ascending/descending) and configurable page sizes (`10`, `25`, `50`, `100`).
   - Dummy `Edit` (yellow notification) and `Delete` (red notification) actions per row.
   - Responsive table on desktop and stacked card layout on mobile viewports.
3. **Add Employee Page (`/employees/add`)**
   - All fields are mandatory before saving.
   - `birthDate` uses a datetime picker restricted to dates/times not exceeding today.
   - `email` validates standard email format and `basicSalary` validates positive numeric input.
   - `group` uses a custom searchable dropdown (`ControlValueAccessor`) containing 10 group options.
   - `Save` stores the new employee in memory and returns to the list; `Cancel` returns without losing list filters.
4. **Employee Detail Page (`/employees/:username`)**
   - Displays formatted employee details, including `basicSalary` in `Rp. xx.xxx,xx` format via a custom `RupiahPipe`.
   - `OK` button navigates back to the Employee List while preserving the previous search filters, sorting, page, and page size.

## Project Structure

```text
src/
├── environments/                 # Production and development environment configs
├── styles/                       # Shared design tokens and base primitives
└── app/
    ├── data/                     # Static seed data (10 groups, 105 employees)
    ├── models/                   # TypeScript interfaces and types
    ├── services/                 # Auth, employee state/data, and toast notification services
    ├── shared/
    │   ├── components/           # App header, searchable select, toast container
    │   └── pipes/                # RupiahPipe (Rp. xx.xxx,xx)
    ├── utils/
    │   ├── errors/               # Form validation error message helper
    │   ├── guards/               # Functional route guards (authGuard, guestGuard)
    │   ├── transformers/         # Model/view formatting helpers
    │   └── validators/           # Custom form validators
    └── pages/
        ├── login/                # login.routes.ts, login.page.{ts,html,scss}
        ├── employee-list/        # employee-list.routes.ts, employee-list.page.{ts,html,scss}
        ├── employee-add/         # employee-add.routes.ts, employee-add.page.{ts,html,scss}
        └── employee-detail/      # employee-detail.routes.ts, employee-detail.page.{ts,html,scss}
```

## Notes

- In the original specification, `description` was listed as `datetime`; in this implementation it is treated as a mandatory text description (`string`) to match employee profile semantics.
