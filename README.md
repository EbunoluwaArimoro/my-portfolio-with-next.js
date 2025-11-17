# My Portfolio

A modern, responsive portfolio website built with **Next.js**, **React**, and **Tailwind CSS**. This project showcases my projects, skills, and provides a way to get in touch.

## 🚀 Features

- **Responsive Design**: Mobile-friendly layout that works on all devices
- **Modern Stack**: Built with Next.js 16, React 19, and Tailwind CSS
- **Project Showcase**: Display your projects with images and descriptions
- **About Page**: Share your background and skills
- **Contact Form**: Easy way for visitors to reach out
- **SEO Optimized**: Includes meta tags and proper head management
- **Type Safe**: Full TypeScript support with ESLint configuration

## 📋 Pages

- **Home** (`/`): Hero section introducing yourself
- **About** (`/about`): Your background, skills, and profile picture
- **Projects** (`/projects`): Showcase your portfolio projects
- **Contact** (`/contact`): Contact information and email link

## 🛠️ Tech Stack

- **Framework**: [Next.js 16.0.3](https://nextjs.org/)
- **UI Library**: [React 19.2.0](https://react.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Language**: [TypeScript 5](https://www.typescriptlang.org/)
- **Linting**: [ESLint 9](https://eslint.org/)

## 📦 Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd my-portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Set up your content:
   - Update [components/Navbar.js](components/Navbar.js) with your name
   - Update [components/Footer.js](components/Footer.js) with your name and year
   - Update [pages/index.js](pages/index.js) with your introduction
   - Update [pages/about.js](pages/about.js) with your background
   - Update [pages/contact.js](pages/contact.js) with your email
   - Add your projects to [data/projects.js](data/projects.js)
   - Add images to the `public/` folder

## 🚀 Getting Started

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see your portfolio.

### Production Build

Build for production:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

## 📁 Project Structure

```
├── components/          # React components
│   ├── Layout.js       # Main layout wrapper
│   ├── Navbar.js       # Navigation bar
│   ├── Footer.js       # Footer component
│   └── ProjectCard.js  # Project card component
├── pages/              # Next.js pages
│   ├── index.js        # Home page
│   ├── about.js        # About page
│   ├── projects.js     # Projects page
│   ├── contact.js      # Contact page
│   └── _app.js         # App wrapper
├── data/               # Data files
│   └── projects.js     # Project data
├── styles/             # CSS modules
│   ├── globals.css     # Global styles
│   ├── Home.module.css # Home page styles
│   ├── Navbar.module.css
│   ├── Footer.module.css
│   ├── Layout.module.css
│   └── ProjectCard.module.css
└── public/             # Static assets
    ├── profile-pic.jpg # Your profile picture
    ├── project1.jpg    # Project image 1
    └── project2.jpg    # Project image 2
```

## 🎨 Customization

### Update Your Profile

1. **Navbar & Footer**: Edit [components/Navbar.js](components/Navbar.js) and [components/Footer.js](components/Footer.js)
2. **Home Page**: Customize [pages/index.js](pages/index.js)
3. **About Page**: Update [pages/about.js](pages/about.js) with your bio and add your profile picture to `public/`
4. **Projects**: Add your projects to [data/projects.js](data/projects.js)
5. **Contact**: Update email in [pages/contact.js](pages/contact.js)

### Add Project Images

Place your project images in the `public/` folder and reference them in [data/projects.js](data/projects.js).

### Styling

- Global styles: [styles/globals.css](styles/globals.css)
- Module-specific styles: Each component has a corresponding CSS module in [styles/](styles/)

## 📝 Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint checks

## 🔧 Configuration Files

- [next.config.ts](next.config.ts) - Next.js configuration
- [tsconfig.json](tsconfig.json) - TypeScript configuration
- [eslint.config.mjs](eslint.config.mjs) - ESLint rules
- [postcss.config.mjs](postcss.config.mjs) - PostCSS configuration

## 📸 Before You Deploy

Make sure to:

- [ ] Add your profile picture (`public/profile-pic.jpg`)
- [ ] Add project images to `public/` folder
- [ ] Update all placeholder text with your information
- [ ] Update social links and project links
- [ ] Update meta descriptions in page head tags
- [ ] Add proper email in contact page

## 🚀 Deployment

This project can be deployed to [Vercel](https://vercel.com/) (recommended for Next.js) or any other hosting platform:

### Vercel

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com/)
3. Click "New Project" and select your repository
4. Follow the setup wizard

## 📄 License

This project is open source and available under the MIT License.

## 💡 Tips

- Use high-quality images for your projects
- Keep descriptions concise and impactful
- Update your projects regularly
- Consider adding social media links
- Test responsiveness on mobile devices

---

**Built with ❤️ using Next.js**
