# MAC React Frontend

React + TypeScript + Vite frontend for the MAC data visualization service.

## Prototype Conversion

This repository has been converted from the original single-file HTML prototype at:

`reference/original/mac_fin.html`

The current migration focuses on:

- React Router route structure by product domain.
- Domain-based component separation under `src/domains`.
- Page entry points under `src/pages`.
- Shared TypeScript types, utilities, constants, and reusable components.
- Tailwind CSS setup using the original MAC color system.

Backend API integration is intentionally left as TODO. Mock state is used for projects, chart gallery data, spreadsheet rows, upload status, editor tabs, dashboard widgets, and Chart Studio settings.

Planned API integration points include:

- `GET /api/projects`
- `POST /api/projects`
- `GET /api/projects/:id`
- `PUT /api/projects/:id`
- `DELETE /api/projects/:id`
- `POST /api/datasets/upload`
- `POST /api/auth/login`
- `POST /api/auth/signup`

## Scripts

```bash
npm run build
```
