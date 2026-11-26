# SkillBridge – Frontend

**SkillBridge** is a freelance project marketplace designed to bring clients and skilled freelancers together. Clients can publish project opportunities, review proposals, and choose professionals to work with. Freelancers can discover opportunities and submit proposals for projects that match their skills.

## Live Demo

- **Live application:** https://skillbridge-client-theta.vercel.app/
- **Backend API:** https://skillbridge-server-opal.vercel.app/
- **Frontend repository:** https://github.com/mufassir-mahmud/skillbridge-client
- **Backend repository:** https://github.com/mufassir-mahmud/skillbridge-server

## Project Overview

SkillBridge provides a shared workspace for the project hiring process:

1. Clients publish projects with descriptions, categories, skills, and budgets.
2. Freelancers explore available projects.
3. Freelancers submit proposals for suitable projects.
4. Clients review proposals and select a freelancer.
5. Both sides can follow the project workflow through the platform.

The goal is to make finding work and hiring talent more organized and accessible.

## Key Features

- **Project discovery:** Browse project opportunities and explore project details.
- **Project search:** Search for projects using titles, skills, or keywords.
- **Category discovery:** Explore popular project categories such as Web Development, UI/UX Design, AI & Data, and Marketing.
- **Client and freelancer workflows:** Separate experiences for users with different platform roles.
- **Project publishing:** Clients can describe project requirements and budgets.
- **Proposal workflow:** Freelancers can submit proposals and clients can review bids.
- **Responsive interface:** A modern interface designed for different screen sizes.
- **Theme support:** Light and dark theme support.
- **Authentication:** User authentication is implemented with Better Auth.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework and application routing |
| React 19 | UI development |
| Tailwind CSS 4 | Styling |
| HeroUI | UI components |
| Better Auth | Authentication |
| MongoDB | Database integration |
| next-themes | Theme management |
| Lucide React | Icons |
| Vercel | Deployment |

## Getting Started

### Prerequisites

- Node.js (LTS recommended)
- npm
- Git
- MongoDB configuration for the authentication/database integration

### 1. Clone the repository

```bash
git clone https://github.com/mufassir-mahmud/skillbridge-client.git
cd skillbridge-client
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root.

Add the environment variables required by your local configuration, including the Better Auth and MongoDB settings and the backend API base URL.

Example template (use the exact variable names expected by your source code):

```env
# Better Auth
BETTER_AUTH_SECRET=your_secret_key
BETTER_AUTH_URL=http://localhost:3000

# MongoDB
MONGODB_URI=your_mongodb_connection_string

# Backend API
NEXT_PUBLIC_API_URL=http://localhost:5000
```

**Important:** These names are a setup template, not a guarantee of the exact names used in every source file. Check the project's auth configuration and API helper files, then use the exact variable names referenced there. Never commit `.env.local`.

### 4. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

### 5. Create a production build

```bash
npm run build
npm run start
```

### 6. Run lint checks

```bash
npm run lint
```

## Backend Integration

The frontend communicates with the SkillBridge backend API.

- **Production API:** https://skillbridge-server-opal.vercel.app/
- **Local API:** http://localhost:5000

The backend currently exposes user and project endpoints, including:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/user` | Retrieve users |
| GET | `/api/user/:id` | Retrieve a user |
| GET | `/api/projects` | Retrieve and filter projects |
| GET | `/api/projects/:id` | Retrieve a project |
| POST | `/api/projects` | Create a project |

Project listing supports optional `clientId`, `category`, and `status` query parameters.

## Deployment

The frontend is deployed on Vercel:

https://skillbridge-client-theta.vercel.app/

To deploy your own copy:

1. Import the frontend repository into Vercel.
2. Configure the environment variables required by the application.
3. Set the production backend API URL.
4. Deploy the project.
5. Make sure the backend CORS configuration allows requests from the frontend domain.

## Project Structure

This project uses the Next.js App Router. The main application code is organized under `src/`.

A typical structure for the current project:

```text
skillbridge-client/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   └── lib/
├── .gitignore
├── next.config.mjs
├── package.json
└── README.md
```

The exact folders and files may change as the application grows.

## Future Improvements

- Expand proposal and project status management.
- Add richer project communication and collaboration tools.
- Improve validation and error handling across forms.
- Add automated tests for important user flows.
- Document all environment variables and API contracts in one place.

## Related Project

SkillBridge backend: https://github.com/mufassir-mahmud/skillbridge-server

## Author

**Mufassir Mahmud**

GitHub: https://github.com/mufassir-mahmud
