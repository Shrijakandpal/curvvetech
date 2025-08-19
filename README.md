# Curvvtech

## Project Setup

```bash
git clone https://github.com/Shrijakandpal/curvvetech.git
cd cuvvet
npm install
npm run dev
```

## API Documentation
You can test all APIs using this [Postman collection](https://security-geologist-42219285-6580033.postman.co/workspace/Personal-Workspace~4f60b775-7983-4a40-b7b2-7ad278ef8172/collection/47080720-8007fb8b-a4f6-419a-b5c6-f8b2171edcaa?action=share&creator=47080720).

- Authentication:
  POST /api/auth/register
  POST /api/auth/login

- Devices:
  POST /api/devices
  GET /api/devices

- Data & Analytics:
  POST /devices/:id/logs
  GET /devices/:id/usage?range=24h


## Assumptions 
- Authentication is required – Users must be logged in to access device or analytics endpoints.

- Device logs format – Device logs sent to /devices/:id/logs are assumed to be in JSON format with fields like usage and status.

- Valid device ID – Any request that references a device must use a valid device ID that exists in the database.

- Server configuration – The server is running on localhost:5000.

- Time ranges – For usage analytics endpoints, query parameters like ?range=24h assume standard time units (hours/days) and valid numeric ranges.

- No duplicate devices – Each device added is assumed to have a unique name or ID to avoid conflicts.

- Error handling – Assumes that the server returns proper error messages if inputs are invalid or a device/user is not found.
