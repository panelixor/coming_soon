# Coming Soon Site

A coming soon site but it can handle multiple upcoming website with supporting waitlist

### Reviewer ?
- Password :- `hackclub`
- Dashboard Page :- `/auth`

## Prerequisites
- Nodejs Installed

## Installation
```
git clone https://github.com/panelixor/coming_soon.git
cd coming_soon
npm ci
```

### Generating Password
```
bun run hashpwd [password]
```
You will need to put password in next step till then save it!
### Environment Variables
Create `.env` in root directory 
```
DATABASE_URL=
PASSWORD=
JWT_SECRET=
```
### Setting Up Database
```
bunx prisma db update
npx prisma db sign
```
### Running 
- Development
```
npm run dev
```
- Production 
```
npm run build
npm run start
```
Server Address will be `http://localhost:3000/`

## Screenshots
![](https://user-cdn.hackclub-assets.com/01a2b2a9-7a5b-743b-8f05-1aee28fa337c/Screenshot%202026-12-26%20at%207.32.44%E2%80%AFPM.png)