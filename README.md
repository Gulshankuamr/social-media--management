# Social Studio – Social Media Management Admin

A modern, modular social media management dashboard built with **React 19, Vite 7, and Tailwind CSS v4**. It provides a centralized interface for managing social accounts, creating and scheduling posts, organizing media assets, and monitoring publishing activities.

## Key Features

- **Authentication:** Sign in / Sign up with form validation and session management.
- **Dashboard:** Overview of social media activities and analytics.
- **Post Management:** Create, edit, and manage social media posts.
- **Content Scheduling:** Calendar-based scheduling and post management.
- **Social Accounts:** Connect and manage social media accounts.
- **Media Library:** Centralized media asset management.
- **Publishing Status:** Track post publishing status across platforms.
- **User Management:** Manage application users.
- **Activity Logs:** Monitor user activities and publishing events.
- **Theme Customization:** Light/Dark mode with multiple accent themes.
- **API Integration:** Mock data support with configurable real backend integration.

## Tech Stack

| Category | Technology |
|---|---|
| Frontend | React 19, Vite 7 |
| Styling | Tailwind CSS v4 |
| Routing | React Router v7 |
| State Management | TanStack Query v5, Context API |
| API Integration | Axios, REST APIs |
| Forms & Validation | React Hook Form, Zod |
| UI & Animations | Motion, React Icons |
| Notifications | React Hot Toast |

## Project Architecture

The application follows a feature-based modular architecture to maintain separation of concerns, code reusability, and scalability.

```text
src/
├── app/             # Global providers and configuration
├── auth/            # Authentication and session handling
├── components/      # Shared application components
├── context/         # Global theme context
├── layouts/         # Authentication and dashboard layouts
├── modules/         # Feature-based application modules
│   ├── Dashboard/
│   ├── Posts/
│   ├── Calendar/
│   ├── Media/
│   ├── SocialAccounts/
│   ├── Status/
│   ├── Users/
│   ├── Logs/
│   └── UiKit/
├── routes/          # Application routing
├── services/        # API client configuration
├── shared/          # Reusable UI components
└── utils/           # Utility functions
```

Each feature module maintains its own pages, services, queries, and forms wherever required.

## Getting Started

**Requirements:** Node.js 22.12+ or 24.x

```bash
# Clone repository
git clone https://github.com/Gulshankuamr/social-media--management.git

# Navigate to project
cd social-media-admin

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

For Windows CMD:

```bash
copy .env.example .env
```

## Environment Configuration

Configure the `.env` file:

```env
VITE_USE_MOCK=true
VITE_API_URL=http://localhost:5000/api
```

- `VITE_USE_MOCK=true` – Run using mock data.
- `VITE_USE_MOCK=false` – Enable real backend API integration.

Restart the development server after changing environment variables.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Generate production build |
| `npm run preview` | Preview production build |

## Deployment

The project is configured for deployment on **Vercel** with SPA routing support.

1. Import the GitHub repository into Vercel.
2. Configure the required environment variables.
3. Deploy the application.

## Development Roadmap

- Pagination across list views
- Advanced post scheduling and cancellation
- Role-Based Access Control (RBAC)
- Platform-specific post customization
- Google Drive media integration
- Real-time updates using WebSockets / Socket.IO
- Live dashboard analytics integration

---

**Repository:** [social-media--management](https://github.com/Gulshankuamr/social-media--management)

**Development Branch:** `gulshan_dev`