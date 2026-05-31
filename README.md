# WebMind — AI Visual Intelligence Engine

**Decode any website's visual DNA with a swarm of six specialized AI agents.**

WebMind is a luxury-premium web application that analyzes any website URL and generates a comprehensive **Design Bible** covering design language, technology stack, motion systems, UX patterns, and emotional tone. The platform features multi-language support (Portuguese & English), an elegant dark theme with gold/steel-blue metallic accents, and dual-mode outputs (AI Mode for prompts/code, Dev Human Mode for tutorials).

---

## 🎯 Core Features

### 1. **URL Analysis Engine**
- Paste any website URL to trigger instant visual intelligence analysis
- Real HTML inspection detects frameworks, libraries, and infrastructure
- AI-powered design language extraction with emotional tone detection

### 2. **Six-Agent Swarm Architecture**
Each agent specializes in one dimension of visual intelligence:

- **Visual Auditor** — Reads palette, typography, mood, and emotional tone
- **Tech Detective** — Detects React, Next.js, GSAP, Three.js, Framer Motion, WebGL, and hosting stack
- **Motion Analyst** — Analyzes parallax, glassmorphism, scroll animations, and easing types
- **Pattern Recognizer** — Maps UX patterns, layout grids, and navigation structures
- **Bible Composer** — Synthesizes all agents into a narrative Design Bible with a three-line pitch
- **Mode Generator** — Produces AI Mode (ready-to-paste prompts/code) and Dev Human Mode (VS Code tutorials)

### 3. **Design Bible Output**
Automatically generated document with five canonical sections:
- **Colors** — Palette with visual swatches and hex values
- **Typography** — Font families, sizes, weights, line heights, letter spacing, with specimen display
- **Motion System** — Overall rhythm, primary easing, effects list, and timeline visualization
- **UX Patterns** — Navigation style, layout grid, key interaction patterns
- **Emotional Tone** — Design mood, personality, and brand intent

### 4. **Dual Output Modes**
- **AI Mode** — Auto-generated prompts and code snippets for design systems, components, and animations
- **Dev Human Mode** — Step-by-step VS Code tutorial with commented code and explanations

### 5. **Analysis History Dashboard**
- View all past analyses with site thumbnails
- Filter by status (completed, failed, processing, pending)
- Quick access to revisit and compare past analyses

### 6. **Shareable Reports**
- Generate unique URLs for each analysis result
- Public sharing without authentication required
- Embedded Design Bible with all sections visible

### 7. **Multi-Language Support**
- Portuguese (PT-BR) and English (EN)
- Language selector in navbar
- All UI text, Design Bible sections, and analysis results translated

### 8. **Luxury Premium Design**
- Elegant dark theme with gold (#C9A35B) and steel-blue (#2C3E50) metallic accents
- Cormorant Garamond serif typography for headers, Inter sans-serif for body
- Glass-morphism surfaces, subtle grid backgrounds, and smooth animations
- Responsive mobile-first design

---

## 🏗️ Architecture

### Tech Stack
- **Frontend** — React 19 + Tailwind CSS 4 + Framer Motion
- **Backend** — Express.js + tRPC 11 + Node.js
- **Database** — TiDB (MySQL-compatible) with Drizzle ORM
- **Authentication** — Manus OAuth 2.0
- **LLM** — Integrated Forge API for structured analysis
- **Storage** — S3-compatible object storage for screenshots and assets

### Project Structure
```
webmind/
├── client/
│   ├── src/
│   │   ├── pages/          # Page components (Home, Analysis, History, Share, Agents)
│   │   ├── components/     # Reusable UI (Logo, LanguageSwitcher, AgentSwarmFeed, etc.)
│   │   ├── contexts/       # React contexts (ThemeContext, LanguageContext)
│   │   ├── i18n/           # Translations (PT-BR + EN)
│   │   ├── lib/            # tRPC client, utilities
│   │   ├── index.css       # Global styles with luxury palette
│   │   └── App.tsx         # Main app with routing
│   ├── index.html          # HTML template with Google Fonts
│   └── public/             # Static assets (favicon, robots.txt)
├── server/
│   ├── agents/             # Six-agent swarm implementation
│   │   ├── visualAuditor.ts
│   │   ├── techDetective.ts
│   │   ├── motionAnalyst.ts
│   │   ├── patternRecognizer.ts
│   │   ├── bibleComposer.ts
│   │   ├── modeGenerator.ts
│   │   ├── orchestrator.ts  # Runs all agents in sequence
│   │   ├── llmHelper.ts     # LLM integration for structured responses
│   │   └── types.ts         # Agent types and interfaces
│   ├── siteInspector.ts    # Real HTML/script detection
│   ├── db.ts               # Database query helpers
│   ├── routers.ts          # tRPC procedures (analyze, getAnalysis, listAnalyses, createShareToken, etc.)
│   ├── storage.ts          # S3 storage helpers
│   └── _core/              # Framework infrastructure (OAuth, context, LLM, etc.)
├── drizzle/
│   ├── schema.ts           # Database tables (users, analyses, share_tokens)
│   └── migrations/         # Auto-generated SQL migrations
├── shared/                 # Shared types and constants
└── package.json            # Dependencies and scripts
```

### Database Schema
- **users** — User accounts with OAuth integration
- **analyses** — Analysis results with all Design Bible sections, agent reports, narrative, and pitch
- **share_tokens** — Unique tokens for public shareable links

---

## 🚀 Getting Started

### Prerequisites
- Node.js 22.13.0+
- pnpm 10.4.1+
- MySQL/TiDB database (provided by Manus)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/GabrielJaccoud/webmind.git
   cd webmind
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file with:
   ```
   DATABASE_URL=mysql://...
   JWT_SECRET=...
   VITE_APP_ID=...
   OAUTH_SERVER_URL=https://api.manus.im
   VITE_OAUTH_PORTAL_URL=https://manus.im
   BUILT_IN_FORGE_API_URL=https://forge.manus.ai
   BUILT_IN_FORGE_API_KEY=...
   VITE_FRONTEND_FORGE_API_KEY=...
   ```

4. **Run database migrations**
   ```bash
   pnpm drizzle-kit generate
   pnpm drizzle-kit migrate
   ```

5. **Start development server**
   ```bash
   pnpm dev
   ```
   Open http://localhost:3000 in your browser.

### Build for Production
```bash
pnpm build
pnpm start
```

---

## 📖 Usage

### Analyzing a Website
1. Visit the WebMind homepage
2. Paste a website URL (e.g., `https://apple.com`)
3. Click **Analyze**
4. Watch the six agents work in real-time via the live-feed UI
5. View the complete Design Bible with all five sections

### Switching Languages
- Click the **PT** or **EN** button in the navbar
- All UI text and analysis results update instantly
- Language preference is saved to localStorage

### Sharing an Analysis
1. On the analysis result page, click **Share**
2. A unique URL is generated and copied to clipboard
3. Share the link — anyone can view the Design Bible without authentication

### Viewing History
- Click **History** in the navbar
- See all past analyses with status badges
- Click any analysis to view or re-download the Design Bible

---

## 🧪 Testing

Run the full test suite:
```bash
pnpm test
```

Tests cover:
- Analysis router and tRPC procedures
- Share token generation and validation
- Agent swarm orchestration
- Multi-agent flow integration

---

## 🎨 Design System

### Color Palette
- **Gold (Primary)** — `#C9A35B` — Luxury accent, CTAs, highlights
- **Steel-Blue (Secondary)** — `#2C3E50` — Depth, contrast, secondary elements
- **Obsidian (Dark)** — `#0a0a0a` — Background, text
- **Ivory (Light)** — `#f5f5f5` — Foreground text, accents

### Typography
- **Display Font** — Cormorant Garamond (serif) — Headlines, hero text
- **Body Font** — Inter (sans-serif) — Body text, UI labels
- **Monospace** — JetBrains Mono — Code snippets, technical details

### Components
- **Glass Surfaces** — Semi-transparent backgrounds with blur effect
- **Metallic Gradients** — Gold and steel-blue gradient accents
- **Smooth Animations** — 180–300ms easing with cubic-bezier curves
- **Responsive Grid** — Mobile-first, scales to 1400px max-width

---

## 📝 API Reference

### tRPC Procedures

#### `analysis.create`
Create a new analysis for a URL.
```typescript
input: { url: string }
output: { id: string; status: "pending" | "processing" }
```

#### `analysis.analyze`
Trigger full analysis with agent swarm.
```typescript
input: { url: string }
output: { analysis: Analysis; agentReports: AgentReport[] }
```

#### `analysis.getAnalysis`
Fetch a completed analysis by ID.
```typescript
input: { id: string }
output: Analysis
```

#### `analysis.list`
Fetch all analyses for the current user.
```typescript
output: Analysis[]
```

#### `analysis.createShareToken`
Generate a shareable link for an analysis.
```typescript
input: { analysisId: string }
output: { token: string; url: string }
```

#### `analysis.getAnalysisByToken`
Fetch an analysis via public share token (no auth required).
```typescript
input: { token: string }
output: Analysis
```

---

## 🔧 Development

### Adding a New Agent
1. Create a new file in `server/agents/` (e.g., `newAgent.ts`)
2. Implement the agent interface with `name`, `description`, and `run()` method
3. Export from `server/agents/index.ts`
4. Add to orchestrator in `server/agents/orchestrator.ts`
5. Update translations in `client/src/i18n/translations.ts`

### Extending the Design Bible
1. Add new sections to the `Analysis` type in `drizzle/schema.ts`
2. Update agent outputs to populate the new sections
3. Add UI components in `client/src/pages/AnalysisPage.tsx`
4. Translate section names and descriptions

### Customizing the Theme
Edit `client/src/index.css` to modify:
- CSS variables (colors, spacing, shadows)
- Font families and sizes
- Animation timings and easing curves
- Responsive breakpoints

---

## 📄 License

MIT License — See LICENSE file for details.

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

See CONTRIBUTING.md for detailed guidelines.

---

## 📞 Support

For issues, questions, or feature requests, please open an issue on GitHub or contact the development team.

---

**Built with ❤️ by Gabriel Jaccoud**

**WebMind — Where visual intelligence meets elegant design.**
