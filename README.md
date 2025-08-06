# Nria Legal Service - Professional Legal Services Website

A modern, single-page website for Nria Legal Service, a comprehensive legal service provider in Nigeria. Built with Next.js 14, TypeScript, Tailwind CSS, and shadcn/ui.

## 🚀 Features

- **Modern Design**: Clean, professional design with Nigerian cultural context
- **Responsive**: Fully responsive across all device sizes
- **Performance Optimized**: Fast loading with optimized images and code
- **SEO Optimized**: Meta tags, structured data, and local SEO for Nigeria
- **Accessibility**: WCAG 2.1 AA compliant
- **Contact Forms**: Validated contact forms with React Hook Form and Zod
- **Smooth Navigation**: Single-page application with smooth scrolling

## 🛠️ Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## 📋 Sections

1. **Navigation**: Fixed navigation with smooth scrolling
2. **Hero Section**: Main value proposition and call-to-action
3. **Services**: Comprehensive legal services showcase
4. **About**: Company information and mission
5. **Testimonials**: Client success stories and reviews
6. **Contact**: Contact form and business information
7. **Resources**: Legal guides and educational materials
8. **Footer**: Quick links, social media, and certifications

## 🎨 Design System

### Color Palette
- **Primary**: Deep Blue (#1E3A8A) - Trust and professionalism
- **Secondary**: Gold/Amber (#F59E0B) - Excellence and success
- **Accent**: Green (#10B981) - CTAs and success states
- **Neutral**: Gray scale for text and backgrounds

### Typography
- **Primary Font**: Inter
- **Headings**: Bold weights (600-700)
- **Body Text**: Regular weight (400)
- **Line Height**: 1.6 for readability

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nria-legal
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
src/
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main homepage
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── navigation.tsx       # Navigation component
│   ├── hero.tsx            # Hero section
│   ├── services.tsx        # Services showcase
│   ├── testimonials.tsx    # Client testimonials
│   ├── contact-form.tsx    # Contact form
│   └── footer.tsx          # Footer component
└── lib/
    └── utils.ts            # Utility functions
```

## 🎯 Key Features

### Services Offered
- **Legal Counseling**: Expert legal advice and consultation
- **Business Registration**: CAC registration, business names, NGOs
- **Intellectual Property**: Trademarks, copyrights, patents
- **Professional Licensing**: Business and professional licenses
- **Legal Templates**: Customizable, legally vetted documents
- **Legal Education**: Online courses and webinars
- **Digital Resources**: PDF guides and e-books

### Contact Features
- **Contact Form**: Validated form with service selection
- **WhatsApp Integration**: Direct messaging capability
- **Business Information**: Address, phone, email, hours
- **Trust Indicators**: Certifications and credentials

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for environment-specific configuration:

```env
NEXT_PUBLIC_SITE_URL=https://nrialegal.com
NEXT_PUBLIC_GOOGLE_ANALYTICS_ID=your-ga-id
```

### SEO Configuration

Update the metadata in `src/app/layout.tsx` with your specific information:

- Site URL
- Google Analytics ID
- Social media links
- Contact information

## 📱 Performance

- **Page Load Speed**: < 3 seconds on 3G connection
- **Lighthouse Score**: 90+ for Performance, Accessibility, Best Practices, SEO
- **Core Web Vitals**: Meets Google's recommended thresholds
- **Mobile Responsiveness**: Fully responsive across all device sizes

## 🔒 Security

- **SSL Certificate**: HTTPS implementation
- **Form Validation**: Input sanitization and validation
- **CSRF Protection**: Built-in Next.js protection
- **Rate Limiting**: Form submission protection

## 📈 Analytics

The application is prepared for:
- Google Analytics 4
- Conversion tracking
- User behavior analysis
- Performance monitoring

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main branch

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- DigitalOcean App Platform
- Railway

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support or questions about the Nria Legal Service website, please contact:

- **Email**: info@nrialegal.com
- **Phone**: +234 801 234 5678
- **Address**: 123 Legal Street, Victoria Island, Lagos, Nigeria

## 🎉 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)

---

**Nria Legal Service** - Professional legal services in Nigeria
