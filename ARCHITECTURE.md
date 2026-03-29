# BHARAT CHAUDHARY - Fantasy Sports Platform Architecture

## 1. Complete System Architecture Diagram
```text
[ Client Devices (Web/Mobile App) ]
        |
        v (HTTPS / WSS)
[ Load Balancer / API Gateway (AWS ALB / Nginx) ]
        |
        +---> [ Frontend Hosting (Vercel/CDN) ] --> Serves Next.js/React App
        |
        +---> [ Auth Service (JWT/OTP) ] --> Handles Login/Signup/KYC
        |
        +---> [ Core API Service (Node.js/Express) ]
        |       |--> Match Management
        |       |--> Team Creation Engine
        |       |--> Contest & Leaderboard Logic
        |       |--> Wallet & Transactions
        |
        +---> [ Real-Time Engine (Socket.io/Redis) ] --> Live Scores, Rank Updates
        |
        +---> [ 3rd Party Integrations ]
                |--> Sports API (Entity Sports / Sportradar) -> Live Match Data
                |--> Payment Gateway (Razorpay/Stripe/UPI) -> Add/Withdraw Funds
                |--> SMS/Email Gateway (Twilio/AWS SES) -> OTPs, Alerts

[ Databases ]
  |--> Primary DB (PostgreSQL/MongoDB) -> Users, Contests, Teams, Transactions
  |--> Cache (Redis) -> Live Leaderboards, Session Data, Match Stats
```

## 2. Page-wise UI/UX Wireframe Explanation
- **Home Page:** 
  - *Hero:* Dynamic banner showing the biggest live/upcoming match with a clear "Create Team" CTA.
  - *Matches Carousel:* Horizontal scroll of upcoming matches (Team A vs Team B, Time Left, Prize Pool).
  - *Trust Badges:* "100% Secure", "Instant Withdrawals", "Govt Approved".
- **Matches Page:** Tabs for Live, Upcoming, and Completed. Each card shows team flags, names, and countdown timers.
- **Create Team (Core Engine):** 
  - *Top Bar:* Match info, 100 Credits max, 11 Players max.
  - *Role Tabs:* WK, BAT, AR, BOWL.
  - *List:* Player face, name, team, points, credit cost, and a (+) button.
  - *Next Step:* Captain (2x points) and Vice-Captain (1.5x points) selection.
- **Contests Page:** Categorized lists (Mega Contests, Head-to-Head, Winner Takes All). Shows Entry Fee, Prize Pool, Spots Left (progress bar).
- **Wallet:** Balance breakdown (Unutilized, Winnings, Bonus). Big "Add Cash" and "Withdraw" buttons. Transaction history list.
- **Leaderboard (Live Match):** Real-time ranking of users in a specific contest. Shows User Team Name, Points, and Rank.

## 3. Component Hierarchy (Frontend)
```text
App
 âââ Layout
 â   âââ Navbar (Logo, Links, Wallet Balance, Profile Dropdown)
 â   âââ Footer (Links, Legal, App Download)
 â   âââ Page Content (Outlet)
 âââ Home
 â   âââ HeroBanner
 â   âââ MatchCarousel -> MatchCard
 â   âââ HowToPlaySteps
 âââ Matches
 â   âââ Tabs (Live, Upcoming, Completed)
 â   âââ MatchList -> MatchCard
 âââ CreateTeam
 â   âââ TeamProgressHeader (Credits, Player Count)
 â   âââ RoleTabs
 â   âââ PlayerList -> PlayerRow
 â   âââ CaptainSelectionModal
 âââ Contests
 â   âââ ContestCategory -> ContestCard (Prize, Entry, Progress)
 âââ Wallet
     âââ BalanceCard
     âââ PaymentModal
     âââ TransactionHistory
```

## 4. Database Schema (MongoDB Example)
```javascript
// User
{
  _id: ObjectId,
  phone: String,
  email: String,
  name: String,
  kycStatus: Enum('PENDING', 'VERIFIED', 'REJECTED'),
  wallet: { unutilized: Number, winnings: Number, bonus: Number },
  createdAt: Date
}

// Match
{
  _id: ObjectId,
  apiMatchId: String, // ID from 3rd party sports API
  teamA: { name: String, shortName: String, logo: String },
  teamB: { name: String, shortName: String, logo: String },
  startTime: Date,
  status: Enum('UPCOMING', 'LIVE', 'COMPLETED'),
  players: [{ playerId: ObjectId, name: String, role: String, credits: Number }]
}

// FantasyTeam
{
  _id: ObjectId,
  userId: ObjectId,
  matchId: ObjectId,
  players: [ObjectId], // Exactly 11
  captainId: ObjectId,
  viceCaptainId: ObjectId,
  totalPoints: Number
}

// Contest
{
  _id: ObjectId,
  matchId: ObjectId,
  name: String,
  entryFee: Number,
  prizePool: Number,
  totalSpots: Number,
  filledSpots: Number,
  prizeDistribution: [{ rank: String, prize: Number }]
}

// Transaction
{
  _id: ObjectId,
  userId: ObjectId,
  amount: Number,
  type: Enum('DEPOSIT', 'WITHDRAWAL', 'CONTEST_JOIN', 'WINNING'),
  status: Enum('SUCCESS', 'PENDING', 'FAILED'),
  timestamp: Date
}
```

## 5. API Design (REST Endpoints)
- **Auth:**
  - `POST /api/auth/send-otp`
  - `POST /api/auth/verify-otp`
- **Matches:**
  - `GET /api/matches?status=upcoming`
  - `GET /api/matches/:id/players`
- **Teams:**
  - `POST /api/teams` (Create a fantasy team)
  - `GET /api/teams/user/:matchId` (Get user's team for a match)
- **Contests:**
  - `GET /api/contests/match/:matchId`
  - `POST /api/contests/:id/join` (Deducts wallet balance, assigns team)
- **Wallet:**
  - `GET /api/wallet/balance`
  - `POST /api/wallet/add-funds` (Initializes Razorpay order)
  - `POST /api/wallet/withdraw`

## 6. Real-time System Design
- **Technology:** Socket.io + Redis Pub/Sub.
- **Flow:**
  1. 3rd Party Sports API sends a webhook on every ball/event.
  2. Node.js worker receives webhook, calculates fantasy points for players.
  3. Worker updates `FantasyTeam.totalPoints` in DB.
  4. Worker publishes event to Redis: `MATCH_UPDATE_{matchId}`.
  5. Socket.io servers subscribed to Redis broadcast the new points and leaderboard ranks to all connected clients viewing that match.

## 7. Folder Structure (Monorepo approach)
```text
/bharat-chaudhary-fantasy
  /frontend (Next.js / React)
    /src
      /components
      /pages
      /hooks
      /services (API clients)
      /store (Zustand/Redux for Wallet & Team state)
  /backend (Node.js / Express)
    /src
      /controllers
      /models
      /routes
      /services (Point calculation, Payment gateway)
      /sockets (Real-time handlers)
  /admin-panel (React)
```

## 8. Sample Production-Level Code Snippet (Point Calculation Engine)
```javascript
// backend/src/services/PointEngine.js
class PointEngine {
  static calculateBattingPoints(runs, balls, fours, sixes, isDismissed) {
    let points = runs; // 1 point per run
    points += fours * 1; // Bonus for boundary
    points += sixes * 2; // Bonus for six
    
    // Milestones
    if (runs >= 100) points += 16;
    else if (runs >= 50) points += 8;
    else if (runs >= 30) points += 4;

    // Strike Rate (if balls >= 10)
    if (balls >= 10) {
      const sr = (runs / balls) * 100;
      if (sr > 170) points += 6;
      else if (sr <= 50 && isDismissed) points -= 6;
    }
    return points;
  }

  static async updateTeamPoints(matchId, playerStats) {
    // 1. Calculate points for each player based on stats
    // 2. Fetch all FantasyTeams for matchId
    // 3. Update totalPoints (apply 2x for Captain, 1.5x for VC)
    // 4. Bulk write to DB
    // 5. Trigger WebSocket update
  }
}
```

## 9. Deployment Strategy (CI/CD)
- **Version Control:** GitHub.
- **CI/CD Pipeline:** GitHub Actions.
  - *On Push to `main`:* Run ESLint, Jest unit tests.
  - *Build:* Build Next.js frontend and Node.js backend Docker images.
  - *Deploy Frontend:* Vercel (automatic deployments on push).
  - *Deploy Backend:* AWS ECS (Fargate) or Render. Auto-scaling enabled based on CPU usage (crucial for match days).
  - *Database:* MongoDB Atlas (Dedicated Cluster).

## 10. Admin Panel Structure
- **Dashboard:** Real-time active users, total deposits today, total contest entries.
- **Match Management:** Import matches from API, set match status (Live, Delayed, Abandoned).
- **Contest Management:** Create mega contests, set prize distributions, cancel unfilled contests.
- **User Management:** View user profiles, approve KYC documents, block suspicious accounts.
- **Financials:** Approve withdrawal requests, view platform commission (rake) reports.
