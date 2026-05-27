# ⚡ VibeSplit - Intelligent Gratuity

VibeSplit is a high-vibe, socially conscious tip calculator designed for modern social settings. It eliminates the friction of splitting bills with friends by using AI to handle the heavy lifting.

## ✨ Features

- **Intelligent Receipt Scanning**: Snap a photo of your bill and let GenAI (Gemini) automatically extract the subtotal and line items.
- **Vibe-Based Gratuity**: Choose from preset "vibe" levels or set a custom tip percentage.
- **Ethical Assistant**: Real-time recommendations for fair wage support based on social hub standards.
- **Seamless Splitting**: Instantly calculate per-person shares for the whole squad.
- **One-Tap Sharing**: Quickly share the bill summary with your group via the native share sheet or clipboard.
- **Neon-Glass UI**: A sleek, dark-mode interface built with Tailwind CSS and Shadcn UI.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15+](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Generative AI**: [Genkit](https://github.com/firebase/genkit) with [Google Gemini](https://ai.google.dev/)
- **Animations**: Tailwind Animate & CSS Keyframes

## 🚀 Getting Started

### Prerequisites

- Node.js installed
- A Google Gemini API key (set as `GOOGLE_GENAI_API_KEY` in your `.env` file)

### Installation

1. Clone or download the source code.
2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the development server:
```bash
npm run dev
```
Open [http://localhost:9002](http://localhost:9002) in your browser.

### Genkit Development

To explore or debug the GenAI flows with the Genkit UI:
```bash
npm run genkit:dev
```

## 📤 Pushing to GitHub

To host this code on your own GitHub account:

1. Initialize git locally:
   ```bash
   git init
   ```
2. Stage and commit files:
   ```bash
   git add .
   git commit -m "Initial commit"
   ```
3. Create a repo on [GitHub](https://github.com/new).
4. Link and push:
   ```bash
   git remote add origin <your-repo-url>
   git branch -M main
   git push -u origin main
   ```

## 📁 Project Structure

- `src/app`: Next.js App Router pages and layouts.
- `src/ai`: Genkit flow definitions and configurations for AI logic.
- `src/components`: Reusable UI components (Shadcn) and VibeSplit-specific logic.
- `src/hooks`: Custom React hooks for shared functionality.
- `src/lib`: Utility functions and static asset data.
