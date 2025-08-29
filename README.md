# 🎬 Swott Take Home Assignment

A modern web application built with Next.js that implements Google OAuth authentication and collects user movie preferences with an engaging onboarding experience.

## ✨ Features

- 🔐 **Google OAuth Authentication** - Secure sign-in with Google accounts
- 🎭 **Movie Preference Collection** - Beautiful onboarding form for first-time users
- 🎬 **Interactive Dashboard** - Personalized user experience with movie facts
- 📱 **Responsive Design** - Modern UI that works on all devices
- 🚀 **Next.js 14** - Built with the latest Next.js features and App Router
- 🎨 **Tailwind CSS** - Beautiful, responsive styling with utility classes
- 🔒 **NextAuth.js** - Robust authentication and session management

## 🏗️ Project Structure

```
swott-take-home-project/
├── swott_frontend/                 # Next.js frontend application
│   ├── src/
│   │   ├── app/                    # App Router pages
│   │   │   ├── api/               # API routes
│   │   │   │   └── auth/         # NextAuth authentication
│   │   │   ├── dashboard/         # User dashboard page
│   │   │   ├── globals.css        # Global styles
│   │   │   ├── layout.tsx         # Root layout
│   │   │   └── page.tsx           # Home page
│   │   └── components/            # React components
│   │       ├── FavoriteMovieForm.tsx
│   │       ├── MovieFact.tsx
│   │       └── Providers.tsx
│   ├── public/                     # Static assets
│   │   └── scowtt-logo.png        # Swott logo
│   ├── .env.local                  # Environment variables
│   ├── next.config.ts              # Next.js configuration
│   ├── package.json                # Dependencies
│   └── tailwind.config.js          # Tailwind CSS configuration
└── swott_backend/                  # Backend directory (for future use)
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0 or later
- **npm** or **yarn** package manager
- **Google Cloud Console** account for OAuth setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd swott-take-home-project
```

### 2. Install Dependencies

```bash
cd swott_frontend
npm install
```

### 3. Set Up Google OAuth

1. **Go to** [Google Cloud Console](https://console.cloud.google.com/)
2. **Create a new project** or select an existing one
3. **Enable the Google+ API** (or Google Identity API)
4. **Go to** **APIs & Services** → **Credentials**
5. **Create OAuth 2.0 Client ID**:
   - Application type: **Web application**
   - Authorized redirect URIs: `http://localhost:3001/api/auth/callback/google`
6. **Copy the Client ID and Client Secret**

### 4. Configure Environment Variables

Create a `.env.local` file in the `swott_frontend` directory:

```bash
# Google OAuth
GOOGLE_CLIENT_ID=your_google_client_id_here
GOOGLE_CLIENT_SECRET=your_google_client_secret_here

# NextAuth
NEXTAUTH_URL=http://localhost:3001
NEXTAUTH_SECRET=your_random_secret_here
```

**Note**: Replace `your_random_secret_here` with a secure random string. You can generate one using:
```bash
openssl rand -base64 32
```

### 5. Run the Development Server

```bash
npm run dev
```

Your application will be available at [http://localhost:3001](http://localhost:3001)

## 🎯 How It Works

### Authentication Flow

1. **User visits** the home page
2. **Clicks "Continue with Google"** button
3. **Redirected to Google** OAuth consent screen
4. **User signs in** with their Google account
5. **Google redirects back** to the application
6. **NextAuth processes** the authentication
7. **User is redirected** to the dashboard

### Onboarding Flow

1. **First-time users** see a movie preference form
2. **User enters** their favorite movie
3. **Form submits** and stores the preference
4. **User sees** the main dashboard with their movie preference
5. **AI-generated facts** about their chosen movie

### Dashboard Features

- **User Profile**: Display Google account information
- **Movie Preference**: Show user's favorite movie
- **Interactive Elements**: Beautiful cards and animations
- **Responsive Design**: Works on all screen sizes

## 🛠️ Development

### Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint

# Type checking
npm run type-check
```

### Key Technologies

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **NextAuth.js** - Authentication for Next.js
- **Google OAuth** - Third-party authentication

### Component Architecture

- **`FavoriteMovieForm`** - Collects user movie preferences
- **`MovieFact`** - Displays AI-generated movie facts
- **`Providers`** - NextAuth session provider wrapper
- **`Dashboard`** - Main user interface after authentication

## 🔧 Configuration

### Next.js Configuration

The `next.config.ts` file is configured to allow Google profile images:

```typescript
images: {
  remotePatterns: [
    {
      protocol: 'https',
      hostname: 'lh3.googleusercontent.com',
      port: '',
      pathname: '/**',
    },
    // ... more Google image domains
  ],
}
```

### Tailwind CSS

Custom color scheme and responsive design utilities are configured in `tailwind.config.js`.

## 🚨 Troubleshooting

### Common Issues

#### 1. Google OAuth Redirect URI Mismatch

**Error**: `Error 400: redirect_uri_mismatch`

**Solution**: Ensure the redirect URI in Google Cloud Console exactly matches:
```
http://localhost:3001/api/auth/callback/google
```

#### 2. NextAuth Session Errors

**Error**: `Cannot convert undefined or null to object`

**Solution**: Check that all environment variables are properly set in `.env.local`

#### 3. Image Loading Issues

**Error**: `hostname not configured under images`

**Solution**: The Next.js config already includes Google image domains. Restart the dev server after changes.

#### 4. Port Conflicts

**Issue**: App not starting on expected port

**Solution**: Check if port 3001 is available, or update the port in your dev script and environment variables.

### Debug Mode

NextAuth is configured with debug mode enabled. Check your terminal for detailed authentication logs.

## 🔒 Security Features

- **HTTPS Only** - All external requests use secure protocols
- **Environment Variables** - Sensitive data stored securely
- **NextAuth.js** - Industry-standard authentication library
- **Input Validation** - Form inputs are properly validated
- **Session Management** - Secure session handling

## 🚀 Deployment

### Production Build

```bash
npm run build
npm start
```

### Environment Variables for Production

Update your production environment variables:
```bash
NEXTAUTH_URL=https://yourdomain.com
GOOGLE_CLIENT_ID=your_production_client_id
GOOGLE_CLIENT_SECRET=your_production_client_secret
NEXTAUTH_SECRET=your_production_secret
```

### Google Cloud Console Production Settings

Add your production domain to authorized redirect URIs:
```
https://yourdomain.com/api/auth/callback/google
```

## 📱 Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is part of the Swott Take Home Assignment. All rights reserved.

## 🆘 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Review the console logs for error messages
3. Ensure all environment variables are correctly set
4. Verify Google Cloud Console configuration

## 🎉 Success!

Once everything is set up correctly, you should be able to:

1. **Visit** `http://localhost:3001`
2. **Sign in** with your Google account
3. **Enter** your favorite movie
4. **See** your personalized dashboard
5. **Enjoy** the interactive movie facts!

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
