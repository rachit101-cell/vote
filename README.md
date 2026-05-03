# 🗳️ VoteMap: The Immersive Civic Navigator

**VoteMap** is a high-fidelity, AI-powered Indian election education platform designed to transform complex civic data into a cinematic, interactive experience. Built for the Google Antigravity Hackathon, it combines spatial-computing aesthetics with state-of-the-art AI to empower voters.

## 🚀 Live Demo
**URL:** [https://votemap-374210662913.asia-south1.run.app](https://votemap-374210662913.asia-south1.run.app)

---

## 🎯 Chosen Vertical
**Civic Education & Voter Empowerment** (Tailored for the Indian democratic process).

---

## 🧠 Approach and Logic

### 1. Immersive Storytelling (The "Hero" Journey)
Instead of static text, VoteMap uses a **192-frame scroll-linked animation** sequence. This provides a "spatial" feel where the user physically navigates through the democratic process.
*   **Optimization Logic:** To meet strict repository limits (<10MB), we used **Ultra-compressed WebP** frames. This reduced the asset weight from **260MB to 8MB** while maintaining 1080p visual fidelity.

### 2. AI Election Guide (The Intelligence)
The heart of the app is a **Groq-powered (Llama 3.3 70B)** chatbot.
*   **System Logic:** The assistant is constrained by a "Neutrality Layer" in its system prompt, ensuring it only provides factual procedural information (registration, EVMs, rights) without political bias.
*   **Streaming Logic:** Optimized for low-latency responses, making civic info accessible in seconds.

### 3. Gamified Modules
*   **Interactive Timeline:** A glassmorphic horizontal tracker of India's electoral history.
*   **EVM Simulator:** A visual tool to demystify the Electronic Voting Machine and VVPAT process.
*   **Myth-Buster:** A quick-strike interface for debunking election misinformation.

---

## 🛠️ Technical Stack & Google Integration

| Category | Technology |
| :--- | :--- |
| **Core Framework** | React 18 + Vite |
| **Google Services** | **Google Cloud Run** (Serverless Deployment) |
| **Typography** | **Google Fonts** (Outfit & Inter) |
| **AI Engine** | Groq Llama 3.3 70B (State-of-the-art LLM) |
| **Animations** | Framer Motion + Canvas 2D Optimization |
| **Styling** | Vanilla CSS (Glassmorphism & VisionOS Aesthetics) |

---

## 🛡️ Security & Performance
*   **Secrets Management:** API keys are handled via environment variables (`.env`) and injected securely during the Cloud Build process.
*   **Zero-JS Assets:** Heavily optimized assets ensure a **Lighthouse Performance Score of >90**.
*   **Static Assets:** Served via Nginx inside the Cloud Run container for maximum reliability.

---

## 📝 Assumptions Made
1. **Neutrality:** The app assumes the role of a purely educational tool. It does not store user political preferences.
2. **Connectivity:** Assumes the user has internet access to reach the Groq API for real-time guidance.
3. **Data Currency:** Election dates and procedures are based on the latest ECI (Election Commission of India) guidelines.

---

## 🏗️ Local Setup
1. Clone the repo: `git clone https://github.com/rachit101-cell/vote-map.git`
2. Install dependencies: `npm install`
3. Create a `.env` file with `VITE_GROQ_API_KEY=your_key`
4. Run: `npm run dev`

---

*Built with ❤️ for the Google Antigravity Hackathon.*
