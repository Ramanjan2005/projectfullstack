# ForumApp Frontend

A modern, responsive React frontend for a forum application built with Vite, TailwindCSS, and React Router. The UI/UX is inspired by Reddit and Threads, featuring a clean, intuitive design with glassmorphism effects.

## 🚀 Features

- **Authentication Flow**: Login and registration with JWT token management
- **Topic Selection**: Personalized onboarding for new users
- **Curated Feed**: Personalized home feed based on user interests
- **Post Management**: Create, view, and interact with posts
- **Voting System**: Upvote/downvote posts and replies
- **Reply System**: Nested replies and discussions
- **Trending Posts**: View the most popular posts
- **Category Filtering**: Browse posts by category
- **Responsive Design**: Mobile-first design with TailwindCSS
- **Real-time Notifications**: Toast notifications for user feedback

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **TailwindCSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **React Toastify** - Toast notifications
- **Lucide React** - Icon library

## 📦 Installation

1. **Navigate to the frontend directory:**
   ```bash
   cd cicd_frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## 🔧 Configuration

The application is configured to proxy API requests to the backend server running on `http://localhost:8080`. This is configured in `vite.config.js`:

```javascript
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
    }
  }
}
```

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── LoadingSpinner.jsx
│   ├── Navbar.jsx
│   └── PostCard.jsx
├── contexts/           # React Context providers
│   └── AuthContext.jsx
├── hooks/              # Custom React hooks
│   └── useApi.js
├── pages/              # Page components
│   ├── LandingPage.jsx
│   ├── TopicSelection.jsx
│   ├── Home.jsx
│   ├── PostDetail.jsx
│   ├── CreatePost.jsx
│   ├── Trending.jsx
│   └── Categories.jsx
├── App.jsx             # Main app component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## 🎨 Design System

### Colors
- **Primary**: Blue (#3b82f6)
- **Background**: Light gray (#f9fafb)
- **Cards**: White with glassmorphism effect
- **Text**: Dark gray (#111827)

### Components
- **Glass Cards**: Semi-transparent cards with backdrop blur
- **Buttons**: Consistent styling with hover effects
- **Forms**: Clean input fields with focus states
- **Icons**: Lucide React icon library

## 🔐 Authentication

The app uses JWT tokens for authentication. User data and tokens are stored in localStorage. The authentication context provides:

- `login(email, password)` - User login
- `register(username, email, password)` - User registration
- `logout()` - User logout
- `updateUserTopics(topicIds)` - Update user's selected topics

## 📱 Responsive Design

The application is fully responsive with:
- Mobile-first approach
- Hamburger menu for mobile navigation
- Responsive grid layouts
- Touch-friendly buttons and interactions

## 🚀 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🔌 API Integration

The frontend integrates with the following backend endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Posts
- `GET /api/posts/feed/{userId}` - Get curated feed
- `GET /api/posts/trending` - Get trending posts
- `GET /api/posts/{id}` - Get post details
- `POST /api/posts` - Create new post
- `POST /api/posts/{id}/vote` - Vote on post
- `GET /api/posts/{id}/replies` - Get post replies
- `POST /api/posts/{id}/replies` - Create reply

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/posts/category/{categoryId}` - Get posts by category

### Users
- `POST /api/users/{id}/topics` - Update user topics

## 🎯 Key Features

### Landing Page (`/`)
- Clean authentication forms
- Toggle between login and register
- Form validation and error handling
- Responsive design

### Topic Selection (`/select-topics`)
- Grid of selectable topic cards
- Progress indicator (5 topics required)
- Skip option for later selection

### Home Feed (`/home`)
- Personalized post feed
- Category filtering
- Post voting functionality
- Floating action button for new posts

### Post Detail (`/posts/:id`)
- Full post content display
- Voting system
- Reply form and replies list
- Real-time updates

### Create Post (`/create-post`)
- Rich post creation form
- Category selection
- Character count and validation
- Tips for better posts

### Trending (`/trending`)
- Most popular posts
- Statistics and metrics
- Trending badges

### Categories (`/categories`)
- Category grid with descriptions
- Post counts and activity
- Direct navigation to filtered feeds

## 🎨 Styling

The application uses TailwindCSS with custom configurations:

- **Custom colors** for primary theme
- **Glassmorphism effects** for modern UI
- **Smooth animations** and transitions
- **Consistent spacing** and typography
- **Dark/light mode ready** (easily extensible)

## 🔧 Development

### Adding New Pages
1. Create component in `src/pages/`
2. Add route in `src/App.jsx`
3. Update navigation in `src/components/Navbar.jsx`

### Adding New Components
1. Create component in `src/components/`
2. Export and import where needed
3. Follow existing naming conventions

### API Integration
1. Use `useApi` hook for GET requests
2. Use `useApiCall` hook for POST/PUT/DELETE
3. Handle loading and error states
4. Show toast notifications for user feedback

## 🚀 Deployment

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **The build files will be in the `dist/` directory**

3. **Deploy the `dist/` directory to your hosting service**

## 🤝 Contributing

1. Follow the existing code structure
2. Use TypeScript for better type safety (optional)
3. Write clean, readable code
4. Test on multiple devices and browsers
5. Follow the established design patterns

## 📄 License

This project is part of a CI/CD demonstration project.
