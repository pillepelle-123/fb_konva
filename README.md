# Flipbook Creator

A Next.js application for creating interactive flipbooks with canvas-based layouts, built with TypeScript, Tailwind CSS, and Supabase.

## Features

- 🔐 **Authentication** - Email/password login with Supabase
- 📚 **Book Management** - Create, organize, and share flipbooks
- 👥 **Collaboration** - Invite friends as editors
- 🎨 **Canvas Drawing** - Sketch-style shapes with RoughJS
- 📱 **Responsive Design** - Works on desktop and mobile
- 🎭 **Custom Fonts** - Handwriting-style fonts (Indie Flower, Patrick Hand)

## Tech Stack

- **Frontend**: Next.js 15, TypeScript, Tailwind CSS
- **UI Components**: shadcn/ui, Lucide React
- **Canvas**: React Konva, RoughJS
- **Backend**: Supabase (PostgreSQL + Auth)
- **Fonts**: Google Fonts (Indie Flower, Patrick Hand)

## Project Structure

```
fb_konva/
├── frontend/          # Next.js frontend application
│   ├── src/
│   │   ├── app/       # App router pages
│   │   ├── components/ # React components
│   │   └── lib/       # Utilities and configurations
├── backend/           # Database and server files
│   ├── migrations/    # SQL migration files
│   └── types/         # TypeScript type definitions
└── package.json       # Root package.json for scripts
```

## Setup Instructions

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 2. Database Setup

Create PostgreSQL database:
```bash
psql -h localhost -p 5433 -U postgres -c "CREATE DATABASE fb_konva;"
```

Run migrations:
```bash
psql -h localhost -p 5433 -U postgres -d fb_konva -f backend/migrations/001_initial_schema.sql
```

### 3. Supabase Configuration

1. Go to [supabase.com](https://supabase.com) and create a new project
2. Choose "Link to existing database" and connect to your PostgreSQL:
   - Host: `localhost`
   - Port: `5433`
   - Database: `fb_konva`
   - Username: `postgres`
   - Password: [your postgres password]

3. Get your credentials from Settings > API:
   - Project URL
   - Anon public key

4. Update `frontend/.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

### 4. Run the Application

```bash
# Start both frontend and backend
npm run dev

# Or run individually
npm run dev:frontend  # Frontend only
npm run dev:backend   # Backend only (when implemented)
```

The application will be available at `http://localhost:3000`

## Database Schema

### Tables

- **users** - User accounts (id, email, role)
- **books** - Flipbook projects (id, title, orientation, theme, owner_id)
- **pages** - Individual book pages (id, book_id, user_id, order_index)
- **questions** - Page prompts (id, book_id, text, order_index, is_global)
- **answers** - User responses (id, page_id, question_id, text)
- **media** - Images and sketches (id, page_id, file_url, type, position, dimensions)

All tables include `created_at` and `updated_at` timestamps with automatic triggers.

## Development

### Available Scripts

- `npm run dev` - Start both frontend and backend
- `npm run dev:frontend` - Start frontend only
- `npm run dev:backend` - Start backend only

### Adding New Components

Use shadcn/ui CLI to add components:
```bash
cd frontend
npx shadcn@latest add [component-name]
```

### Database Migrations

Create new migration files in `backend/migrations/` and run:
```bash
psql -h localhost -p 5433 -U postgres -d fb_konva -f backend/migrations/[migration-file].sql
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details