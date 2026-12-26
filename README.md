FieldGuard — Disease Identifier Tool
A web application for quickly identifying common crop diseases by selecting the crop, affected plant part, and visible symptoms. It provides clear same-day actions, safe treatment suggestions, and next-season prevention steps alongside browsable field references.

Features
Check Sick Crop (Identifier Tool): Interactive three-step workflow (crop, plant part, visible sign) with live diagnosis updates, temperature windows, match confidence (Likely Match / Possible Match), and action cards.

Plant Diseases Guide: Searchable catalog filterable by risk level (Spreads Fast, High Risk, Medium Risk) with a detailed guide modal and one-click jump into the identifier.

All Crops Directory: Overview of supported crops showing primary watch diseases, temperature risk windows, inspection tips, and quick-check buttons.

How to Prevent: Interactive daily and seasonal hygiene checklist with stage filters, progress tracking, and browser localStorage persistence.

Ask an Expert: Crop helpline reference (1800-425-3910), expandable FAQs, and a local field note builder saved in localStorage.

Supported Crops & Diseases
Crop	Primary Disease	Temperature Window	Risk Level
Tomato	Late Blight	15°C–22°C	Spreads Fast
Rice	Rice Blast	24°C–28°C	High Risk
Wheat	Wheat Rust	12°C–20°C	High Risk
Maize	Maize Blight	18°C–27°C	Medium Risk
Banana	Banana Wilt	Keep Separate	Spreads Fast
Soybean	Soybean Rust	20°C–29°C	High Risk
Tech Stack
React 19 + TypeScript

Vite

Tailwind CSS v4

Lucide React icons

Typography: Newsreader, Lato, and Red Hat Mono (Google Fonts)

Local Development
Install dependencies:

Bash
npm install
Start the development server:

Bash
npm run dev
Build for production:

Bash
npm run build
Type-check the project:

Bash
npm run lint
Project Structure
Text
├── index.html                  # Entry HTML, meta tags, and Google Fonts
├── src/
│   ├── App.tsx                 # Main layout shell, navigation, and view state
│   ├── index.css               # Tailwind v4 theme tokens and motion styles
│   ├── assets/images/          # Generated crop disease photographs
│   ├── data/fieldData.ts       # Crops, diseases, plant parts, prevention & FAQ data
│   └── components/
│       ├── DiseaseImage.tsx    # Image component with botanical fallback
│       ├── IdentifierView.tsx  # Three-step disease identifier workspace
│       ├── DiseaseGuideView.tsx# Searchable disease guide and detail modal
│       ├── CropsView.tsx       # Crop directory view
│       ├── PreventionView.tsx  # Persistent prevention checklist
│       └── ExpertView.tsx      # Helpline, FAQs, and local field notes
└── package.json
Notes
All prevention checklist progress and saved field notes are stored locally in your browser (localStorage).

Disease guidance is intended for quick field awareness; consult a local agricultural advisor for severe or spreading outbreaks.
