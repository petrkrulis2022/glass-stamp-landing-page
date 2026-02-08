# Glassstamp Landing Page

Modern, professional startup landing page for Glassstamp - a deepfake prevention technology company.

## Setup Instructions

1. **Install Dependencies**

   ```bash
   npm install
   ```

2. **Run Development Server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) to view the site.

3. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Project Structure

- `app/`: Next.js App Router pages and layout.
- `components/`: Reusable UI components.
  - `VerificationStamp.tsx`: The core animated verification stamp component.
  - `InteractiveDemo.tsx`: Side-by-side comparison tool.
- `public/media/`: Place your assets here.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Theme**: Next-themes (Dark/Light mode)

## Customization

- **Colors**: Edit `tailwind.config.ts` to adjust `primary` (Deep Blue), `accent` (Electric Blue), and `warning` (Red) colors.
- **Content**: Edit text directly in the component files in the `components/` directory.
