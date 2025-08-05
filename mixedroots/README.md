# 🌍 MixedRoots

**Connect with Your Multicultural Community**

MixedRoots is a social platform designed specifically for people with multicultural backgrounds (born to parents from different countries). It helps users find community, share stories, and connect with others who understand the unique experiences of growing up with mixed heritage.

## ✨ Features

### 🏠 **Heritage Profile System**
- Select your parents' countries using interactive flag icons
- Beautiful visual display of your cultural combination
- Optional personal tagline about your multicultural experience
- Location sharing for local discovery

### 📖 **Story Sharing**
- Share brief stories (300 characters) about multicultural experiences
- Organized categories:
  - 😄 Funny Moments
  - 🤔 Cultural Confusion  
  - 🎉 Identity Wins
  - 🎊 Holiday Traditions
- Interactive reactions and supportive comments
- Community-driven "Relatable Moments" section

### 🔍 **Community Discovery**
- Browse profiles of other multicultural individuals
- Filter by similar heritage or location
- Connect with people who share your cultural background
- Privacy controls for personal information

### 💬 **Social Features**
- Direct messaging between connected users
- Real-time reactions on stories
- Comment threads for deeper discussions
- Local community boards (coming soon)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database
- Google OAuth credentials (for authentication)

### Installation

1. **Clone and setup the project:**
   ```bash
   cd mixedroots
   npm install
   ```

2. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `.env.local` with your values:
   ```env
   # Database
   DATABASE_URL="postgresql://username:password@localhost:5432/mixedroots"
   
   # NextAuth.js
   NEXTAUTH_URL="http://localhost:3000"
   NEXTAUTH_SECRET="your-secret-key"
   
   # Google OAuth
   GOOGLE_CLIENT_ID="your-google-client-id"
   GOOGLE_CLIENT_SECRET="your-google-client-secret"
   ```

3. **Set up the database:**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Visit [http://localhost:3000](http://localhost:3000)**

## 🗄️ Database Schema

The app uses Prisma with PostgreSQL and includes these main models:

- **User**: Profile information, location, tagline
- **Heritage**: Cultural background linked to countries
- **Story**: Community posts with categories
- **Connection**: User-to-user relationships
- **Message**: Direct messaging system
- **Reaction & Comment**: Story interactions

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Authentication**: NextAuth.js with Google OAuth
- **Database**: PostgreSQL with Prisma ORM
- **Styling**: Tailwind CSS
- **Icons**: Lucide React + Country Flag Icons
- **UI Components**: Custom components with Tailwind
- **Date Handling**: date-fns
- **Deployment Ready**: Vercel

## 🎨 Design Principles

- **Inclusive**: Celebrates all multicultural backgrounds
- **Visual**: Emphasis on flags, maps, and cultural symbols
- **Mobile-First**: Responsive design that works everywhere
- **Community-Focused**: Features that encourage connection
- **Privacy-Aware**: Users control what they share

## 📱 Key User Flows

### First-Time User Experience
1. **Landing Page**: Learn about MixedRoots
2. **Google Sign-In**: Quick authentication
3. **Heritage Setup**: Select parent countries with flags
4. **Profile Creation**: Add tagline and location
5. **Dashboard**: Discover community and share stories

### Daily Usage
1. **Browse Stories**: See what the community is sharing
2. **React & Comment**: Engage with relatable content  
3. **Share Experience**: Post your own multicultural story
4. **Discover People**: Find others with similar backgrounds
5. **Connect**: Start conversations with community members

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production
- Update `NEXTAUTH_URL` to your domain
- Use production database URL
- Ensure OAuth redirect URLs include your domain

## 🤝 Contributing

MixedRoots is built to serve the multicultural community. Contributions that improve accessibility, add cultural sensitivity, or enhance the user experience are especially welcome.

### Development Setup
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

**Built with ❤️ for the multicultural community**

*Celebrating the beauty of mixed heritage and helping people find their tribe.*
