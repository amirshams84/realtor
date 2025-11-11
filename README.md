# The Abbas Team - Real Estate Website

A modern, production-ready real estate website built with Next.js 14, TypeScript, and Tailwind CSS.

## 🚀 Features

- ✅ **Next.js 14** with App Router
- ✅ **TypeScript** for type safety
- ✅ **Tailwind CSS** for modern styling
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **SEO Optimized** - Metadata on all pages
- ✅ **Error Boundaries** - Graceful error handling
- ✅ **Contact Form** - With validation
- ✅ **Property Listings** - Featured and Sold properties
- ✅ **Home Search** - Advanced property search interface
- ✅ **Team Page** - Meet the team
- ✅ **Testimonials** - Client testimonials carousel
- ✅ **Buyer's Guide** - Step-by-step buying guide
- ✅ **Seller's Guide** - Step-by-step selling guide
- ✅ **Investor's Guide** - Rental property guide
- ✅ **Tools** - Mortgage and rental calculators
- ✅ **AWS Ready** - Deployment configuration included

## 📋 Prerequisites

- **Node.js** 18 or higher
- **npm** or **yarn** package manager

## 🛠️ Installation

1. **Clone the repository:**
```bash
git clone <repository-url>
cd Realtor
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Visit [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
Realtor/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   └── contact/       # Contact form endpoint
│   ├── buyers/            # Buyer's guide page
│   ├── contact/           # Contact page
│   ├── home-search/       # Property search page
│   ├── investors/         # Investor's guide page
│   ├── properties/        # Properties listing page
│   ├── sellers/           # Seller's guide page
│   ├── team/              # Meet the team page
│   ├── testimonials/      # Testimonials page
│   ├── tools/             # Calculator tools page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── Navbar.tsx         # Navigation bar
│   ├── Hero.tsx           # Hero section
│   ├── Gallery.tsx        # Services gallery
│   ├── Team.tsx           # Team section
│   ├── Testimonials.tsx   # Testimonials carousel
│   ├── Footer.tsx         # Footer
│   ├── CTA.tsx           # Call-to-action component
│   ├── ErrorBoundary.tsx # Error boundary
│   └── RightSidePanel.tsx # Side panel
├── public/               # Static assets
│   ├── images/           # Image assets
│   └── sold-properties.json # Property data
├── scripts/              # Utility scripts
│   └── scrape-zillow.js # Zillow scraper
├── amplify.yml           # AWS Amplify config
├── Dockerfile            # Docker configuration
└── next.config.js        # Next.js configuration
```

## 🏗️ Building for Production

```bash
npm run build
npm start
```

## 🚀 Deployment

### AWS Amplify (Recommended)

See [AWS_DEPLOYMENT_GUIDE.md](./AWS_DEPLOYMENT_GUIDE.md) for detailed deployment instructions.

**Quick Start:**
1. Push code to GitHub
2. Connect repository to AWS Amplify
3. Deploy automatically

### Docker

1. **Build the Docker image:**
```bash
docker build -t realtor-app .
```

2. **Run the container:**
```bash
docker run -p 3000:3000 realtor-app
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run scrape-zillow` - Scrape Zillow properties

## 🎨 Styling

- **Framework:** Tailwind CSS
- **Font:** Inter (default)
- **Design:** Modern, clean, professional
- **Responsive:** Mobile-first design

## 📄 Pages

- **Home** (`/`) - Hero, services, team, testimonials
- **Properties** (`/properties`) - Featured and sold listings
- **Home Search** (`/home-search`) - Property search interface
- **Buyer's Guide** (`/buyers`) - Step-by-step buying guide
- **Seller's Guide** (`/sellers`) - Step-by-step selling guide
- **Investor's Guide** (`/investors`) - Rental property guide
- **Meet the Team** (`/team`) - Team member profiles
- **Testimonials** (`/testimonials`) - Client testimonials
- **Tools** (`/tools`) - Mortgage and rental calculators
- **Contact** (`/contact`) - Contact form

## 🔧 Configuration

### Environment Variables

Currently, no environment variables are required. The application works out of the box.

**Optional (for future enhancements):**
- Email service API keys (for contact form)
- Analytics keys
- Third-party service credentials

### Next.js Configuration

- Image optimization enabled
- Remote image domains configured
- React strict mode enabled

## 🐛 Troubleshooting

### Build Errors
- Ensure Node.js 18+ is installed
- Run `npm install` to ensure all dependencies are installed
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

### Image Loading Issues
- Verify image paths in `public/` directory
- Check `next.config.js` for remote image domains
- Ensure images are properly optimized

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)
- [AWS Amplify Documentation](https://docs.aws.amazon.com/amplify/)

## 📞 Support

For questions or issues, please contact the development team.

## 📜 License

Private project - All rights reserved.
