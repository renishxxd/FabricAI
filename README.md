# FabricAI – AI-Powered Fabric Defect Detection & Quality Analysis

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.4.6-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.19-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Ollama](https://img.shields.io/badge/Ollama-Local_AI-FFFFFF?logo=ollama&logoColor=black)](https://ollama.ai/)
[![Model](https://img.shields.io/badge/Model-Qwen3--VL:2B-blueviolet)](https://ollama.com/library/qwen3-vl)

An intelligent, local-first web application for automated textile quality inspection. **FabricAI** integrates vision-language intelligence (`qwen3-vl:2b` via Ollama) directly into the browser to detect, classify, locate, and explain fabric defects in real time — with zero third-party cloud dependency and 100% local data privacy.

---

## Table of Contents

1. [Overview](#1-overview)
2. [Key Features](#2-key-features)
3. [Tech Stack](#3-tech-stack)
4. [System Architecture](#4-system-architecture)
5. [Project Folder Structure](#5-project-folder-structure)
6. [Prerequisites](#6-prerequisites)
7. [Installation Guide](#7-installation-guide)
8. [Ollama Configuration & Setup](#8-ollama-configuration--setup)
9. [How to Use](#9-how-to-use)
10. [Supported Image Formats](#10-supported-image-formats)
11. [AI Output Schema](#11-ai-output-schema)
12. [Testing & Verification](#12-testing--verification)
13. [Troubleshooting & FAQ](#13-troubleshooting--faq)
14. [Hardware Considerations](#14-hardware-considerations)
15. [Known Limitations](#15-known-limitations)
16. [Future Enhancements](#16-future-enhancements)
17. [Contributing](#17-contributing)
18. [Author & Repository](#18-author--repository)
19. [License](#19-license)

---

## 1. Overview

Textile manufacturing quality control traditionally relies on manual visual inspection, which is labor-intensive, fatigue-prone, and inconsistent across shift cycles.

**FabricAI** provides an edge-oriented, privacy-preserving alternative. By running the lightweight **Qwen3-VL 2B** multimodal model locally through **Ollama**, FabricAI inspects uploaded fabric photographs, detects surface irregularities (such as holes, oil stains, yarn breaks, uneven weaving, and snags), and outputs a structured diagnostic assessment detailing visual observations and severity levels.

Because all processing occurs entirely on the local machine:
- **Zero Cloud Costs**: Operates independently of commercial AI API subscriptions.
- **Strict Data Privacy**: Proprietary weave patterns and production imagery never leave your local environment.
- **Offline Capable**: Analysis functions without external internet connectivity once the model is pulled locally.

---

## 2. Key Features

- **Local Vision-Language Inference**: Powered by Alibaba's `qwen3-vl:2b` model via Ollama's local REST API.
- **Real-Time Health Monitoring**: Live status indicator in the application header checking Ollama connectivity, model availability, and active status.
- **Strict Deterministic Parsing**: Rigid schema validation engine (`src/utils/responseParser.js`) that enforces key constraints, eliminates markdown noise, and guards against malformed payloads.
- **Increased Token Budgeting**: Configured with `options.num_predict: 2048` to allocate headroom for Qwen3-VL's internal reasoning tokens alongside the final JSON payload.
- **Interactive Defect Presentation**: Individual cards displaying defect title, severity badge (`Low`, `Medium`, `High`), approximate location, and concise visual observations.
- **Session-Based Inspection History**: Recent inspections are stored in browser `sessionStorage`, persisting across page navigation and refreshes during the active browser session.
- **Modern Responsive Interface**: Clean UI built with Tailwind CSS, Lucide icons, drag-and-drop file upload, and real-time image preview.

---

## 3. Tech Stack

| Layer | Package / Technology | Version (Resolved) | Role |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | `react` / `react-dom` | `18.3.1` | Single-page application UI and reactive state |
| **Bundler & Build Tool** | `vite` | `6.4.6` (declared `^6.0.3`) | Fast dev server (HMR) and optimized ES module bundling |
| **Babel/React Plugin** | `@vitejs/plugin-react` | `4.7.0` (declared `^4.3.4`) | Fast Refresh and JSX transformation |
| **Styling** | `tailwindcss` | `3.4.19` (declared `^3.4.16`) | Utility-first styling |
| **CSS Processing** | `postcss` / `autoprefixer` | `8.4.49` / `10.4.20` | CSS parsing and vendor prefixing |
| **Icons** | `lucide-react` | `1.81.0` (declared `^1.16.0`) | Clean SVG interface icons |
| **Local AI Engine** | Ollama | v0.1.30+ | Local model runtime exposing REST endpoints on port `11434` |
| **Vision Model** | `qwen3-vl:2b` | 2B parameters | Multimodal vision-language model |

---

## 4. System Architecture

```mermaid
flowchart TD
    subgraph Browser Client [FabricAI Frontend - http://localhost:5173]
        UI[User Uploads Image] --> Base64[Convert Image to Pure Base64]
        Base64 --> PromptEng[Build Strict System & User Prompt]
        PromptEng --> Service[ollamaService.js - /api/chat]
        Service --> Parser[responseParser.js - JSON Extraction & Schema Guard]
        Parser --> ResultsUI[AnalysisResults.jsx - Render Defect Cards]
        Parser --> SessionStore[Save to sessionStorage]
    end

    subgraph Local Server [Ollama Engine - http://localhost:11434]
        Service -- HTTP POST with CORS --> OllamaAPI[/api/chat]
        OllamaAPI --> Model[qwen3-vl:2b Vision-Language Model]
        Model --> Infer[Visual Processing & Reasoning Tokens]
        Infer --> JSONStream[Structured JSON Response]
        JSONStream --> Service
    end
```

### Flow Breakdown
1. **Image Ingestion**: The operator uploads a fabric photograph (JPEG, PNG, WEBP). The file is converted in-browser to a pure Base64 byte array without uploading to any remote server.
2. **Prompt Assembly**: The prompt builder wraps the image with concise instructions requiring observation-grounded findings and a strict 3-key JSON structure.
3. **Local Inference**: `ollamaService.js` sends an HTTP POST request to `http://localhost:11434/api/chat` with `format: "json"` and `options.num_predict: 2048`.
4. **Validation Guard**: `responseParser.js` strips markdown fences, enforces exactly the 3 required top-level keys, bounds defects to a maximum of 3 items, validates severity enums, and discards unexpected fields.
5. **Presentation**: `AnalysisResults.jsx` displays the verified diagnostic card, defect list, or a clean empty-state confirmation when no defects are detected.

---

## 5. Project Folder Structure

```text
FabricAI/
├── public/                     # Static assets and favicon
├── src/
│   ├── assets/                 # Icons and illustration assets
│   ├── components/
│   │   ├── Header.jsx          # Top bar with live Ollama connection status & refresh button
│   │   ├── Sidebar.jsx         # Left navigation bar (Dashboard, New Inspection, Results, About)
│   │   ├── ImagePreview.jsx    # Image preview container with zoom and clear actions
│   │   ├── ImageUploader.jsx   # Drag-and-drop & file picker dropzone
│   │   └── LoadingState.jsx    # Animated analysis progress indicator
│   ├── pages/
│   │   ├── Dashboard.jsx       # Overview, system status metrics, and recent scans table
│   │   ├── NewInspection.jsx   # Upload workflow, base64 conversion, analysis trigger
│   │   ├── AnalysisResults.jsx # Clean defect report, overall condition, and defect cards
│   │   └── About.jsx           # Technical specifications, model information, and workflow details
│   ├── prompts/
│   │   └── fabricAnalysisPrompt.js # Minimal 3-key JSON system and user prompts
│   ├── services/
│   │   └── ollamaService.js    # Ollama API client (/api/chat, /api/tags health check)
│   ├── utils/
│   │   └── responseParser.js   # JSON extraction, schema guard, and defect validator
│   ├── App.jsx                 # State coordination, page routing, and sessionStorage management
│   ├── main.jsx                # React root entry point
│   └── index.css               # Tailwind CSS directives
├── index.html                  # HTML entry point
├── package.json                # Project dependencies and npm scripts
├── package-lock.json           # Locked dependency tree
├── postcss.config.js           # PostCSS configuration
├── tailwind.config.js          # Tailwind theme and content configuration
├── vite.config.js              # Vite bundler configuration
├── .gitignore                  # Git ignore rules
└── README.md                   # Project documentation
```

---

## 6. Prerequisites

Ensure your system meets the following prerequisites before running FabricAI:

- **Operating System**: Windows 10/11, macOS (Apple Silicon or Intel), or Linux (Ubuntu 20.04+)
- **Node.js**: v18.0.0 or higher (v20+ LTS recommended)
- **Package Manager**: `npm` (v9+)
- **Ollama**: v0.1.30 or higher ([Download Ollama](https://ollama.ai/download))
- **Git**: Installed and configured on your system

---

## 7. Installation Guide

Follow these steps to set up and run FabricAI locally:

### Step 1: Clone the Repository
```bash
git clone https://github.com/renishxxd/FabricAI.git
cd FabricAI
```
*(Note: If working from an existing local copy, navigate directly into the project directory).*

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Start the Development Server
```bash
npm run dev
```
The application will be accessible at:
```text
http://localhost:5173
```

---

## 8. Ollama Configuration & Setup

FabricAI communicates with Ollama directly from the client browser. Because browser security enforces CORS (Cross-Origin Resource Sharing), Ollama must be configured to permit requests from the Vite dev server origin (`http://localhost:5173`).

### 1. Download and Install Ollama
Download and install the official package from [https://ollama.ai/download](https://ollama.ai/download).

### 2. Pull the Vision Model
In your terminal, pull the required multimodal model:
```bash
ollama pull qwen3-vl:2b
```

### 3. Configure CORS Origin

> [!IMPORTANT]
> To maintain proper local security, configure `OLLAMA_ORIGINS` to allow only your specific frontend origin (`http://localhost:5173`) rather than using an unrestricted wildcard (`*`).

#### Windows Setup (Handling Background Ollama Service)
On Windows, Ollama typically runs as a background tray application at startup. If Ollama is already running in the background, executing `ollama serve` in a new shell will report an address conflict (`bind: address already in use`) or fail to apply new environment variables to the active tray process.

**To configure properly on Windows:**
1. Right-click the **Ollama icon** in the Windows Taskbar Notification Area (System Tray) and select **Quit Ollama**.
2. Set the `OLLAMA_ORIGINS` environment variable for your user account via PowerShell:
   ```powershell
   [System.Environment]::SetEnvironmentVariable('OLLAMA_ORIGINS', 'http://localhost:5173', 'User')
   ```
   *(Alternatively: Open Windows Start > Search **Environment Variables** > Add User Variable with Name `OLLAMA_ORIGINS` and Value `http://localhost:5173`)*.
3. Restart Ollama from the Windows Start Menu or Desktop shortcut. The background tray process will now load with the origin setting applied.

*For running Ollama manually in a foreground PowerShell session instead of the tray app:*
```powershell
# Ensure Ollama tray app is exited first
$env:OLLAMA_ORIGINS = "http://localhost:5173"
ollama serve
```

#### macOS / Linux Setup
```bash
# Terminal foreground run:
OLLAMA_ORIGINS="http://localhost:5173" ollama serve
```
*For Linux systemd service:* Add `Environment="OLLAMA_ORIGINS=http://localhost:5173"` under `[Service]` in `/etc/systemd/system/ollama.service`, then run `sudo systemctl daemon-reload && sudo systemctl restart ollama`.

### 4. Verify Connection
Verify that Ollama responds and reports the model:
```bash
curl http://localhost:11434/api/tags
```
The returned JSON should include `qwen3-vl:2b`.

---

## 9. How to Use

1. **Verify Connection**: Check the top header in FabricAI. The status indicator will turn **Green** ("Connected") with model confirmation once Ollama is detected on port `11434`.
2. **Navigate to Inspection**: Select **New Inspection** from the sidebar or click **Start New Inspection** on the Dashboard.
3. **Upload Fabric Image**: Drag and drop a fabric sample image into the dropzone, or click **Browse Files**.
4. **Inspect Preview**: Review the preview image to ensure proper focus, alignment, and visibility of fabric texture.
5. **Run Analysis**: Click **Analyze Fabric**.
6. **Interpret Results**:
   - **Overall Condition**: Displays `Good`, `Defective`, or `Uncertain`.
   - **Inspection Summary**: A single sentence summarizing the overall fabric assessment.
   - **Detected Defects**: Individual cards listing defect title, approximate location, visible evidence, and severity rating (`Low`, `Medium`, `High`).
   - If no defects are found, a clear confirmation banner ("No visible defects detected") is shown.
7. **Session History**: Return to the **Dashboard** to view recent scans recorded in the active browser session.

---

## 10. Supported Image Formats

| Format | Extension | Recommended Usage |
| :--- | :--- | :--- |
| **JPEG / JPG** | `.jpg`, `.jpeg` | Standard production floor captures, digital camera images |
| **PNG** | `.png` | Lossless captures, macro photography, high-resolution scans |
| **WebP** | `.webp` | Modern compressed web formats and mobile device captures |

> **Inspection Tips:**
> - Ensure consistent, diffused lighting across the fabric sample to avoid harsh shadows and glare.
> - High-contrast macro photography yields clearer visual evidence than distant or blurred shots.
> - Recommended image resolution: between 800x800 and 2048x2048 pixels.

---

## 11. AI Output Schema

FabricAI enforces a deterministic 3-key JSON schema. All model responses are validated against this structure:

### JSON Structure
```json
{
  "overall_condition": "Good / Defective / Uncertain",
  "inspection_summary": "One concise sentence summarizing the assessment.",
  "defects_detected": [
    {
      "defect_name": "Short defect name",
      "location": "Approximate location (e.g. Center, Top-Left, Weft direction)",
      "visual_evidence": "Concrete visible observation explaining the finding",
      "severity": "Low / Medium / High"
    }
  ]
}
```

### Validation Constraints
- **Top-Level Keys**: Must contain strictly `overall_condition`, `inspection_summary`, and `defects_detected`. Any extraneous fields are rejected.
- **Defects Array**: Bounded to a maximum of 3 defect objects to prevent infinite generation loops.
- **Defect Keys**: Each defect object must contain exactly `defect_name`, `location`, `visual_evidence`, and `severity`.
- **Severity Enum**: Strictly validated against `Low`, `Medium`, or `High`.
- **Clean State**: If no defects are present, `defects_detected` must be `[]` and `overall_condition` should be `Good`.

### Example Output (Defective Sample)
```json
{
  "overall_condition": "Defective",
  "inspection_summary": "Fabric sample displays localized discoloration and a broken surface yarn.",
  "defects_detected": [
    {
      "defect_name": "Oil Stain",
      "location": "Center-right quadrant",
      "visual_evidence": "Dark circular stain contrasting against the light woven fabric base",
      "severity": "Medium"
    },
    {
      "defect_name": "Yarn Snag",
      "location": "Upper left edge",
      "visual_evidence": "Protruding loose yarn loop interrupting the regular weave pattern",
      "severity": "Low"
    }
  ]
}
```

---

## 12. Testing & Verification

### Build Verification
Verify that the production build compiles with zero errors:
```bash
npm run build
```

### Parser Integrity Check
Run a quick Node.js test to ensure the schema validator and parser initialize properly:
```bash
node -e "import('./src/utils/responseParser.js').then(() => console.log('Response parser loaded successfully.'));"
```

---

## 13. Troubleshooting & FAQ

### Q1: The header indicates "Ollama: Disconnected".
- **Cause**: Ollama is not active on `http://localhost:11434`, or browser CORS headers are missing.
- **Fix**: Follow the steps in [Section 8](#8-ollama-configuration--setup) to set `OLLAMA_ORIGINS="http://localhost:5173"`. If Ollama is running in the Windows system tray, quit the tray process and restart it after setting the environment variable.

### Q2: Error "Model output was truncated. Please retry with a shorter response."
- **Explanation**: Vision-language models (such as Qwen3-VL) emit chain-of-thought (thinking) tokens before emitting the final JSON structure. If the combined token count exceeds the generation limit, the response cuts off mid-JSON (`done_reason: length`).
- **Fix**: FabricAI sets `options.num_predict: 2048` in `src/services/ollamaService.js` to provide increased token headroom for both reasoning and JSON generation. Note that this increases the token budget but does not strictly guarantee completion if the model generates an unusually verbose chain of thought.

### Q3: Model not found error: `model 'qwen3-vl:2b' not found`.
- **Fix**: Download the model weights to your local Ollama instance:
  ```bash
  ollama pull qwen3-vl:2b
  ```
  Verify with `ollama list`.

### Q4: Port 5173 is already in use.
- **Fix**: Start the Vite development server on an alternate port:
  ```bash
  npm run dev -- --port 5174
  ```
  *(Remember to update `OLLAMA_ORIGINS` to match the new port if changed).*

---

## 14. Hardware Considerations

Inference latency for local vision-language models depends directly on the host hardware:

| Configuration | Typical Performance Profile | Notes |
| :--- | :--- | :--- |
| **Dedicated GPU** (NVIDIA RTX 3060+ / 4GB+ VRAM) | Faster token generation | Model weights fit in VRAM; offloaded visual processing |
| **Apple Silicon** (M1 / M2 / M3 Unified Memory) | Consistent, efficient inference | Unified memory architecture efficiently shares weights |
| **CPU Only** (Intel Core i5/i7, AMD Ryzen) | Slower generation times | Functional for evaluation, but latency per image will be higher |

> **Memory Footprint:** Running `qwen3-vl:2b` typically requires ~2.5 GB of memory (RAM or VRAM) during active inference.

---

## 15. Known Limitations

- **Small Vision Model (2B)**: `qwen3-vl:2b` offers a balanced tradeoff between download size and multimodal understanding. However, highly subtle microscopic defects (such as minor thread misalignment or slight color variations) may not always be detected compared to larger 7B+ parameter models.
- **Single-Image Processing**: The application evaluates one image per inspection. Batch queue processing is planned for future iterations.
- **Temporary Session Storage**: Inspection history is stored in browser `sessionStorage`, which resets when the browser tab or window is closed.

---

## 16. Future Enhancements

- [ ] **Interactive Defect Bounding Boxes**: Visual coordinate overlay highlighting defect regions directly on the image preview.
- [ ] **PDF Quality Certificate Export**: One-click generation of printable inspection summaries for manufacturing compliance.
- [ ] **Batch Inspection Queue**: Multi-image upload and sequential automated evaluation.
- [ ] **Model Selection Toggle**: UI configuration allowing users with high-VRAM hardware to switch to larger models (e.g. `qwen2.5-vl:7b`).

---

## 17. Contributing

Contributions, feedback, and issue reports are welcome!

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/MyFeature`).
3. Commit your changes (`git commit -m 'Add MyFeature'`).
4. Push to your branch (`git push origin feature/MyFeature`).
5. Open a Pull Request.

---

## 18. Author & Repository

- **Author**: **Renish S**
- **GitHub Profile**: [@renishxxd](https://github.com/renishxxd)
- **Repository**: [https://github.com/renishxxd/FabricAI](https://github.com/renishxxd/FabricAI) *(Designated repository target for publication)*

---

## 19. License

License terms to be specified upon official repository publication. This repository currently does not include a formal open-source license and is maintained for development and evaluation purposes.
