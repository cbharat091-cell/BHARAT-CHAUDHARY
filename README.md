# DR.IPL Gaming Platform - Architecture & Documentation

## 1. Full Website Architecture
- **Frontend:** React (Vite), React Router, Tailwind CSS, Motion (Framer Motion)
- **Backend:** Node.js, Express (REST API)
- **Database:** MongoDB (or Firebase Firestore)
- **Authentication:** JWT / Firebase Auth
- **Real-time:** WebSockets (Socket.io) for live leaderboards and match tracking
- **Payments:** Razorpay / Stripe integration for tournament entry fees and in-game purchases
- **Hosting:** Vercel (Frontend) / Render or AWS (Backend)

## 2. Page-wise UI Layout (Wireframe Style)
- **Home:** Hero (Video Background) -> Featured Games Carousel -> Live Tournaments -> Global Leaderboard Top 3 -> Footer.
- **Games:** Filter Bar (Arcade, Cricket, etc.) -> Grid of Game Cards (Thumbnail, Title, Rating, Play Button).
- **Tournaments:** Tabs (Live, Upcoming, Past) -> Tournament Cards (Prize Pool, Entry Fee, Join Button) -> Bracket View Modal.
- **Leaderboard:** Global/Weekly Toggle -> Table (Rank, Player Avatar, Name, Score, Win Rate).
- **Community:** Forum Categories -> Recent Threads -> Player Profiles -> Badges Showcase.
- **News/Blog:** Featured Article Hero -> Grid of Recent Articles (Thumbnail, Date, Title, Read More).
- **About Us:** Company Story -> Mission/Vision -> Team Grid.
- **Contact:** Contact Form -> Social Links -> FAQ Accordion.
- **Auth:** Split Screen (Left: Branding/Art, Right: Login/Signup Form with Social Auth).
- **Dashboard:** Sidebar Navigation -> Overview (Stats, Earnings) -> Game History -> Settings.

## 3. Component Breakdown
- **Layout:** `Navbar`, `Footer`, `Sidebar` (Dashboard)
- **UI Elements:** `Button`, `Card`, `Input`, `Modal`, `Tabs`, `Carousel`, `Badge`
- **Domain Specific:** `GameCard`, `TournamentCard`, `LeaderboardRow`, `NewsArticleCard`, `PlayerProfileCard`

## 4. Folder Structure
```
/src
  /assets         # Images, videos, fonts
  /components     # Reusable UI components
    /ui           # Base elements (buttons, inputs)
    /layout       # Navbar, Footer
    /domain       # GameCard, TournamentCard
  /pages          # Route components (Home, Games, Tournaments, etc.)
  /lib            # Utility functions (cn, formatters)
  /services       # API calls, Firebase config
  /hooks          # Custom React hooks
  /store          # Global state (Zustand/Redux)
  /types          # TypeScript interfaces
```

## 5. Sample Code Snippets
*(See the generated React application files for comprehensive frontend code)*

**Backend (Express) - Sample Tournament Route:**
```javascript
// routes/tournaments.js
const express = require('express');
const router = express.Router();
const Tournament = require('../models/Tournament');

// Get live tournaments
router.get('/live', async (req, res) => {
  try {
    const tournaments = await Tournament.find({ status: 'live' }).sort({ prizePool: -1 });
    res.json(tournaments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
```

## 6. Database Schema (MongoDB Example)
```javascript
// User Schema
{
  _id: ObjectId,
  username: String,
  email: String,
  passwordHash: String,
  avatarUrl: String,
  stats: { gamesPlayed: Number, wins: Number, totalEarnings: Number },
  badges: [String],
  createdAt: Date
}

// Game Schema
{
  _id: ObjectId,
  title: String,
  category: String, // 'Cricket', 'Arcade'
  description: String,
  thumbnailUrl: String,
  rating: Number,
  playUrl: String
}

// Tournament Schema
{
  _id: ObjectId,
  gameId: ObjectId,
  title: String,
  status: String, // 'upcoming', 'live', 'completed'
  prizePool: Number,
  entryFee: Number,
  participants: [ObjectId], // User IDs
  startTime: Date
}
```

## 7. API Endpoints
- `GET /api/games` - List all games
- `GET /api/games/:id` - Get game details
- `GET /api/tournaments` - List tournaments
- `POST /api/tournaments/:id/join` - Join a tournament
- `GET /api/leaderboard` - Get global rankings
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/users/profile` - Get user profile

## 8. Deployment Guide
1. **Frontend:** Push code to GitHub. Connect repository to Vercel or Netlify. Configure build command (`npm run build`) and output directory (`dist`). Set environment variables (`VITE_API_URL`).
2. **Backend:** Deploy Node.js app to Render, Heroku, or AWS EC2. Set environment variables (`MONGO_URI`, `JWT_SECRET`, `PORT`).
3. **Database:** Use MongoDB Atlas for a managed, scalable database cluster.
4. **CDN:** Serve static assets (game thumbnails, videos) via AWS S3 + CloudFront or Cloudinary for faster load times globally.
