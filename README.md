# FOSHE Frontend

Factor of Safety, Health & Environment (FOSHE) - Frontend Application

## 🚀 Live Demo

This application is deployed on Vercel: [Your Vercel URL will be here]

## 📋 Description

FOSHE Frontend is a modern React application for a safety consulting company. It provides a comprehensive platform for workplace safety services, training programs, and resources.

## ✨ Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Built with Tailwind CSS for a professional appearance
- **Multi-Page Application**: Complete website with routing using React Router
- **Contact Forms**: Integrated contact and collaboration forms
- **Resource Center**: Blog posts and downloadable safety resources
- **Event Management**: Upcoming and past events with registration
- **Case Studies**: Client success stories and testimonials
- **Privacy Policy**: Complete legal documentation

## 🛠 Tech Stack

- **React 18.2.0** - Frontend framework
- **React Router DOM 6.30.1** - Client-side routing
- **Tailwind CSS 3.3.0** - Utility-first CSS framework
- **Axios 1.4.0** - HTTP client for API calls
- **FontAwesome** - Icons (via CDN)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/FOSHEfrontend.git
cd FOSHEfrontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env.local
```

4. Update environment variables in `.env.local`:
```
REACT_APP_API_URL=http://localhost:5000
```

5. Start the development server:
```bash
npm start
```

The application will open at `http://localhost:3000`

## 🚀 Deployment

### Deploy to Vercel

1. **Install Vercel CLI** (optional):
```bash
npm i -g vercel
```

2. **Deploy using Vercel CLI**:
```bash
vercel
```

3. **Or deploy via GitHub**:
   - Connect your GitHub repository to Vercel
   - Vercel will automatically deploy on every push to main branch

### Environment Variables for Production

Set these in your Vercel dashboard:

- `REACT_APP_API_URL`: Your backend API URL
- `REACT_APP_APP_NAME`: FOSHE
- `REACT_APP_VERSION`: 1.0.0

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header
│   ├── Footer.js          # Site footer
│   ├── Hero.js            # Hero section
│   ├── Introduction.js    # Company introduction
│   └── Services.js        # Services grid
├── pages/
│   ├── Home.js           # Landing page
│   ├── About.js          # About company
│   ├── Services.js       # Services overview
│   ├── ServiceDetail.js  # Individual service details
│   ├── Resources.js      # Blog and resources
│   ├── Events.js         # Events and webinars
│   ├── CaseStudies.js    # Success stories
│   ├── Collaborate.js    # Partnership opportunities
│   ├── Contact.js        # Contact form
│   └── PrivacyPolicy.js  # Privacy policy
├── logo/                 # Company logo assets
├── App.js               # Main app component
└── index.js             # Entry point
```

## 🎨 Design System

- **Primary Colors**: Blue gradient (blue-900 to blue-700)
- **Typography**: System fonts with Tailwind CSS classes
- **Components**: Consistent card-based layouts
- **Icons**: FontAwesome for consistent iconography
- **Responsive**: Mobile-first design approach

## 📱 Pages

1. **Home** - Landing page with hero, services overview, and company introduction
2. **About** - Company story, mission, and team information
3. **Services** - Detailed service offerings and capabilities
4. **Resources** - Blog posts, whitepapers, and downloadable resources
5. **Events** - Upcoming webinars, training sessions, and past events
6. **Case Studies** - Client success stories and industry testimonials
7. **Collaborate** - Partnership opportunities and career information
8. **Contact** - Multi-channel contact system with forms
9. **Privacy Policy** - Complete legal documentation

## 🔧 Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (not recommended)

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is proprietary software for FOSHE (Factor of Safety, Health & Environment).

## 🤝 Contributing

This is a private project. For internal development:

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## 📞 Support

For technical support or questions:
- Email: tech@foshe.com
- Phone: +1 (555) 123-4567

---

**Built with ❤️ by the FOSHE Development Team**
