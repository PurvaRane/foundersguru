# Founders Guru 🚀

Founders Guru is a premium AI-powered academy and strategic advisor designed specifically for Indian entrepreneurs. It helps you build, scale, and manage your venture with precision using Google's Gemini 1.5 models.

## ✨ Features

- **Strategic AI Advisor**: Real-time business consulting with voice support.
- **Co-Founder AI**: Collaborative partner for brainstorming and execution.
- **Startup Tools**: Idea Generator, Market Research, Pitch Deck Assistant, and more.
- **Venture Pulse**: Health diagnostics for your scaling venture.
- **Strategic Guardrail**: Risk assessment and mitigation protocols.
- **Brand & Ad Studio**: Visual identity and marketing asset generation.

## 🚀 How to Run

### Prerequisites

- Node.js (v18 or higher)
- A Google Gemini API Key

### Setup

1. **Clone/Download** the repository.
2. **Install Dependencies**:
   ```bash
   npm install
   ```
3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory (or update the existing one):
   ```env
   VITE_GEMINI_API_KEY=your_gemini_api_key_here
   ```
   _Note: You can get an API key from the [Google AI Studio](https://aistudio.google.com/)._

### Development

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

### Build

To create a production-ready build:

```bash
npm run build
```

## 🛠 Technology Stack

- **Core**: React 19, Vite 6, TypeScript 5.8
- **Styling**: Tailwind CSS (Custom Theme)
- **AI Engine**: Google Gemini 1.5 Flash & Pro via `@google/genai`
- **Routing**: React Router 7

## 🇮🇳 Built for the Indian Ecosystem

Tailored insights, regional business news, and localized legal/compliance checklists covering 25+ industries and all Indian States/UTs.
