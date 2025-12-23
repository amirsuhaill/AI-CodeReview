# 🏗️ AI Code Reviewer - System Architecture

## Table of Contents
1. [High-Level Architecture](#high-level-architecture)
2. [Request-Response Flow](#request-response-flow)
3. [Component Architecture](#component-architecture)
4. [Backend MVC Pattern](#backend-mvc-pattern)
5. [Security Architecture](#security-architecture)
6. [Data Flow Diagram](#data-flow-diagram)
7. [Frontend State Management](#frontend-state-management)
8. [Deployment Architecture](#deployment-architecture)
9. [CSS Design System](#css-design-system)
10. [AI System Architecture](#ai-system-architecture)

---

## 1. High-Level Architecture

```mermaid
graph TB
    subgraph "Client Layer"
        Browser["🌐 Web Browser"]
        HTML["📄 index.html<br/>(Structure)"]
        CSS["🎨 style.css<br/>(Design System)"]
        JS["⚡ script.js<br/>(Logic & API)"]
    end
    
    subgraph "Server Layer"
        Express["🚀 Express.js Server<br/>(Port 3000)"]
        Router["🛣️ Routes<br/>(ai.routes.js)"]
        Controller["🎮 Controller<br/>(ai.controller.js)"]
        Service["⚙️ Service<br/>(ai.service.js)"]
    end
    
    subgraph "External Services"
        Gemini["🤖 Google Gemini AI<br/>(2.5 Flash Model)"]
    end
    
    subgraph "Configuration"
        ENV["🔐 Environment<br/>(.env)"]
    end
    
    Browser --> HTML
    Browser --> CSS
    Browser --> JS
    
    JS -->|"POST /ai/response"| Express
    Express --> Router
    Router --> Controller
    Controller --> Service
    Service -->|"API Call"| Gemini
    
    ENV -.->|"API Key"| Service
    
    Gemini -->|"AI Response"| Service
    Service --> Controller
    Controller --> Router
    Router --> Express
    Express -->|"JSON/Text"| JS
    JS --> Browser
    
    style Browser fill:#06b6d4,stroke:#0891b2,color:#fff
    style Express fill:#a855f7,stroke:#9333ea,color:#fff
    style Gemini fill:#ec4899,stroke:#db2777,color:#fff
    style ENV fill:#10b981,stroke:#059669,color:#fff
```

---

## 2. Request-Response Flow

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant Frontend as Frontend (script.js)
    participant Express as Express Server
    participant Router as ai.routes.js
    participant Controller as ai.controller.js
    participant Service as ai.service.js
    participant Gemini as Google Gemini AI
    
    User->>Browser: Paste code & click "Review Code"
    Browser->>Frontend: Click event triggered
    
    Frontend->>Frontend: Validate input (min 10 chars)
    Frontend->>Frontend: Show loading state
    
    Frontend->>Express: POST /ai/response<br/>{prompt: code}
    
    Express->>Router: Route to /ai/response
    Router->>Controller: getResponse(req, res)
    
    Controller->>Controller: Extract prompt from body
    Controller->>Controller: Validate prompt exists
    
    Controller->>Service: aiService(prompt)
    
    Service->>Service: Initialize GoogleGenAI
    Service->>Service: Build system instruction
    Service->>Gemini: generateContent(model, prompt)
    
    Note over Gemini: AI analyzes code for:<br/>- Quality<br/>- Performance<br/>- Security<br/>- Best Practices
    
    Gemini-->>Service: AI-generated review text
    Service-->>Controller: Return review text
    Controller-->>Router: Send response
    Router-->>Express: HTTP 200 + text
    Express-->>Frontend: Review text
    
    Frontend->>Frontend: Hide loading state
    Frontend->>Frontend: Format markdown content
    Frontend->>Frontend: Display results
    Frontend->>Browser: Update UI with review
    Browser->>User: Show formatted review
    
    Note over User,Browser: User can copy results<br/>or submit new code
```

---

## 3. Component Architecture

```mermaid
graph LR
    subgraph "Frontend Components"
        Header["📌 Header Component<br/>- Logo<br/>- Title<br/>- Tagline"]
        
        Input["📝 Input Section<br/>- Code Textarea<br/>- Character Counter<br/>- Clear Button<br/>- Submit Button"]
        
        Loading["⏳ Loading State<br/>- Spinner Animation<br/>- Loading Text<br/>- Status Message"]
        
        Results["📊 Results Section<br/>- Formatted Review<br/>- Copy Button<br/>- Markdown Parser"]
        
        Error["❌ Error State<br/>- Error Icon<br/>- Error Message<br/>- Retry Button"]
        
        Toast["🔔 Toast Notification<br/>- Success Messages<br/>- Auto-dismiss"]
        
        Footer["📄 Footer<br/>- Credits<br/>- Attribution"]
    end
    
    subgraph "State Management"
        States["Application States<br/>- isLoading<br/>- currentReview<br/>- errorState"]
    end
    
    Input --> States
    States --> Loading
    States --> Results
    States --> Error
    States --> Toast
    
    style Header fill:#06b6d4,stroke:#0891b2,color:#fff
    style Input fill:#a855f7,stroke:#9333ea,color:#fff
    style Results fill:#10b981,stroke:#059669,color:#fff
    style States fill:#f59e0b,stroke:#d97706,color:#fff
```

---

## 4. Backend MVC Pattern

```mermaid
graph TB
    subgraph "Entry Point"
        Server["server.js<br/>Port 3000"]
    end
    
    subgraph "Application Layer"
        App["app.js<br/>- Express Config<br/>- CORS Middleware<br/>- JSON Parser"]
    end
    
    subgraph "Routes Layer"
        Routes["ai.routes.js<br/>POST /ai/response"]
    end
    
    subgraph "Controller Layer"
        Controller["ai.controller.js<br/>- getResponse()<br/>- Request Validation<br/>- Error Handling"]
    end
    
    subgraph "Service Layer"
        Service["ai.service.js<br/>- aiService()<br/>- Gemini Integration<br/>- System Instructions<br/>- Prompt Engineering"]
    end
    
    subgraph "External API"
        API["Google Gemini API<br/>Model: gemini-2.5-flash"]
    end
    
    subgraph "Configuration"
        ENV[".env<br/>GEMINI_API_KEY<br/>PORT"]
    end
    
    Server --> App
    App --> Routes
    Routes --> Controller
    Controller --> Service
    Service --> API
    
    ENV -.->|"Environment Variables"| Service
    ENV -.->|"Port Config"| Server
    
    API -.->|"AI Response"| Service
    Service -.->|"Formatted Response"| Controller
    Controller -.->|"HTTP Response"| Routes
    Routes -.->|"JSON/Text"| App
    
    style Server fill:#ec4899,stroke:#db2777,color:#fff
    style App fill:#a855f7,stroke:#9333ea,color:#fff
    style Routes fill:#06b6d4,stroke:#0891b2,color:#fff
    style Controller fill:#10b981,stroke:#059669,color:#fff
    style Service fill:#f59e0b,stroke:#d97706,color:#fff
    style API fill:#ef4444,stroke:#dc2626,color:#fff
```

---

## 5. Security Architecture

```mermaid
graph TB
    subgraph "Client Security"
        XSS["🛡️ XSS Prevention<br/>- HTML Escaping<br/>- escapeHtml() function<br/>- Safe DOM manipulation"]
        
        Input_Val["✅ Input Validation<br/>- Min length check<br/>- Empty input prevention<br/>- Client-side validation"]
    end
    
    subgraph "Network Security"
        CORS["🌐 CORS Middleware<br/>- Access-Control-Allow-Origin<br/>- Method restrictions<br/>- Header validation"]
        
        HTTPS["🔒 HTTPS Ready<br/>- Secure transmission<br/>- Production deployment"]
    end
    
    subgraph "API Security"
        ENV_Sec["🔐 Environment Variables<br/>- API key in .env<br/>- Not in source code<br/>- .gitignore protection"]
        
        Rate["⏱️ Rate Limiting Ready<br/>- Future implementation<br/>- API quota management"]
    end
    
    subgraph "Error Security"
        Error_Handle["🚨 Error Handling<br/>- No sensitive data leak<br/>- Generic error messages<br/>- Proper status codes"]
    end
    
    Client["Client Request"] --> Input_Val
    Input_Val --> CORS
    CORS --> ENV_Sec
    ENV_Sec --> API["Gemini API"]
    API --> Error_Handle
    Error_Handle --> XSS
    XSS --> Display["Display to User"]
    
    style XSS fill:#10b981,stroke:#059669,color:#fff
    style CORS fill:#06b6d4,stroke:#0891b2,color:#fff
    style ENV_Sec fill:#a855f7,stroke:#9333ea,color:#fff
    style Error_Handle fill:#f59e0b,stroke:#d97706,color:#fff
```

---

## 6. Data Flow Diagram

```mermaid
flowchart TD
    Start([User Opens App]) --> Display[Display Input Form]
    Display --> Input{User Enters Code}
    
    Input -->|"Empty/Too Short"| Validate[Show Validation Toast]
    Validate --> Input
    
    Input -->|"Valid Code"| Submit[Click Review Button]
    Submit --> Loading[Show Loading State]
    
    Loading --> API_Call[Send POST to /ai/response]
    
    API_Call --> Backend{Backend Processing}
    
    Backend -->|"Success"| Parse[Parse AI Response]
    Backend -->|"Network Error"| NetError[Show Connection Error]
    Backend -->|"Server Error"| SrvError[Show Server Error]
    
    Parse --> Format[Format Markdown]
    Format --> Render[Render Results]
    Render --> Display_Results[Show Results Section]
    
    Display_Results --> User_Action{User Action}
    
    User_Action -->|"Copy Results"| Copy[Copy to Clipboard]
    User_Action -->|"Clear Code"| Clear[Clear Input]
    User_Action -->|"New Review"| Input
    
    Copy --> Toast_Copy[Show Success Toast]
    Clear --> Toast_Clear[Show Clear Toast]
    
    NetError --> Retry{Retry?}
    SrvError --> Retry
    
    Retry -->|"Yes"| Input
    Retry -->|"No"| End([End])
    
    Toast_Copy --> End
    Toast_Clear --> Input
    Display_Results --> End
    
    style Start fill:#10b981,stroke:#059669,color:#fff
    style Loading fill:#f59e0b,stroke:#d97706,color:#fff
    style Display_Results fill:#06b6d4,stroke:#0891b2,color:#fff
    style NetError fill:#ef4444,stroke:#dc2626,color:#fff
    style SrvError fill:#ef4444,stroke:#dc2626,color:#fff
    style End fill:#a855f7,stroke:#9333ea,color:#fff
```

---

## 7. Frontend State Management

```mermaid
stateDiagram-v2
    [*] --> Idle: Page Load
    
    Idle --> Validating: User Clicks Review
    
    Validating --> Idle: Invalid Input (Toast)
    Validating --> Loading: Valid Input
    
    Loading --> Results: API Success
    Loading --> Error: API Failure
    
    Results --> Idle: Clear Code
    Results --> Idle: New Review
    Results --> Results: Copy Results (Toast)
    
    Error --> Idle: Retry
    Error --> Idle: Clear
    
    note right of Idle
        State Variables:
        - isLoading: false
        - currentReview: ''
        - All sections hidden
    end note
    
    note right of Loading
        State Variables:
        - isLoading: true
        - reviewBtn.disabled: true
        - loadingState visible
    end note
    
    note right of Results
        State Variables:
        - isLoading: false
        - currentReview: populated
        - resultsSection visible
    end note
    
    note right of Error
        State Variables:
        - isLoading: false
        - errorState visible
        - Error message displayed
    end note
```

---

## 8. Deployment Architecture

```mermaid
graph TB
    subgraph "Development Environment"
        Dev_FE["Frontend<br/>Local File System<br/>or Python Server"]
        Dev_BE["Backend<br/>localhost:3000<br/>nodemon"]
    end
    
    subgraph "Production Environment"
        Prod_FE["Frontend<br/>Static Hosting<br/>(Netlify/Vercel/GitHub Pages)"]
        Prod_BE["Backend<br/>Cloud Platform<br/>(Render/Heroku/Railway)"]
    end
    
    subgraph "External Services"
        Gemini_API["Google Gemini API<br/>Cloud Service"]
    end
    
    subgraph "Version Control"
        Git["Git Repository<br/>GitHub"]
    end
    
    Dev_FE -.->|"Development"| Git
    Dev_BE -.->|"Development"| Git
    
    Git -->|"Deploy"| Prod_FE
    Git -->|"Deploy"| Prod_BE
    
    Dev_BE -->|"API Calls"| Gemini_API
    Prod_BE -->|"API Calls"| Gemini_API
    
    Users["👥 Users"] --> Prod_FE
    Prod_FE -->|"API Requests"| Prod_BE
    
    style Dev_FE fill:#a855f7,stroke:#9333ea,color:#fff
    style Dev_BE fill:#a855f7,stroke:#9333ea,color:#fff
    style Prod_FE fill:#10b981,stroke:#059669,color:#fff
    style Prod_BE fill:#10b981,stroke:#059669,color:#fff
    style Gemini_API fill:#ec4899,stroke:#db2777,color:#fff
    style Git fill:#f59e0b,stroke:#d97706,color:#fff
```

---

## 9. CSS Design System Architecture

```mermaid
graph TB
    subgraph "Design Tokens (CSS Variables)"
        Colors["🎨 Colors<br/>- Primary/Secondary/Tertiary<br/>- Accent (Cyan/Purple/Pink)<br/>- Text (Primary/Secondary/Tertiary)<br/>- Status (Success/Error/Warning)"]
        
        Typography["📝 Typography<br/>- Font Family (Inter)<br/>- Font Sizes (xs to 4xl)<br/>- Line Heights<br/>- Font Weights"]
        
        Spacing["📏 Spacing<br/>- xs, sm, md, lg, xl, 2xl, 3xl<br/>- Consistent padding/margin"]
        
        Effects["✨ Effects<br/>- Gradients (Primary/Secondary)<br/>- Shadows (sm to xl + glow)<br/>- Border Radius (sm to 2xl)<br/>- Transitions (fast/base/slow)"]
    end
    
    subgraph "Component Styles"
        Glass["💎 Glass Card<br/>- Backdrop blur<br/>- Semi-transparent bg<br/>- Border glow on hover"]
        
        Buttons["🔘 Buttons<br/>- Primary (gradient)<br/>- Secondary (subtle)<br/>- Icon-only<br/>- Hover effects"]
        
        Forms["📋 Forms<br/>- Code input<br/>- Focus states<br/>- Character counter"]
        
        States_UI["🔄 UI States<br/>- Loading spinner<br/>- Error display<br/>- Success toast"]
    end
    
    subgraph "Layout System"
        Container["📦 Container<br/>- Max-width: 1200px<br/>- Responsive padding<br/>- Flexbox layout"]
        
        Responsive["📱 Responsive<br/>- Mobile: <480px<br/>- Tablet: <768px<br/>- Desktop: >768px"]
    end
    
    subgraph "Animations"
        Keyframes["🎬 Keyframes<br/>- fadeIn/fadeInUp/fadeInDown<br/>- spin, rotate, pulse<br/>- slideInRight"]
    end
    
    Colors --> Glass
    Colors --> Buttons
    Typography --> Forms
    Spacing --> Container
    Effects --> Glass
    Effects --> Buttons
    Effects --> States_UI
    
    Glass --> Responsive
    Buttons --> Responsive
    Forms --> Responsive
    Container --> Responsive
    
    Keyframes --> States_UI
    Keyframes --> Glass
    
    style Colors fill:#ec4899,stroke:#db2777,color:#fff
    style Typography fill:#a855f7,stroke:#9333ea,color:#fff
    style Glass fill:#06b6d4,stroke:#0891b2,color:#fff
    style Responsive fill:#10b981,stroke:#059669,color:#fff
```

---

## 10. AI System Architecture

```mermaid
graph TB
    subgraph "Input Processing"
        User_Code["User Code Input"] --> Validation["Input Validation<br/>- Length check<br/>- Empty check"]
    end
    
    subgraph "Prompt Engineering"
        Validation --> System_Inst["System Instructions<br/>- Role: Senior Developer (7+ years)<br/>- Focus Areas:<br/>  • Code Quality<br/>  • Best Practices<br/>  • Performance<br/>  • Security<br/>  • Scalability"]
        
        System_Inst --> Prompt_Build["Prompt Construction<br/>- System instruction<br/>- User code<br/>- Context"]
    end
    
    subgraph "AI Processing"
        Prompt_Build --> Gemini["Google Gemini 2.5 Flash<br/>- Model selection<br/>- Content generation<br/>- Response streaming"]
        
        Gemini --> Analysis["AI Analysis<br/>- Code review<br/>- Issue detection<br/>- Suggestions<br/>- Best practices"]
    end
    
    subgraph "Response Processing"
        Analysis --> Format_AI["AI Response Format<br/>- Markdown syntax<br/>- Code blocks<br/>- Headers & lists<br/>- Examples"]
        
        Format_AI --> Parse["Frontend Parser<br/>- Regex transformation<br/>- HTML conversion<br/>- XSS prevention"]
        
        Parse --> Display["Display to User<br/>- Formatted HTML<br/>- Syntax highlighting<br/>- Copy functionality"]
    end
    
    style User_Code fill:#a855f7,stroke:#9333ea,color:#fff
    style System_Inst fill:#06b6d4,stroke:#0891b2,color:#fff
    style Gemini fill:#ec4899,stroke:#db2777,color:#fff
    style Display fill:#10b981,stroke:#059669,color:#fff
```

---

## 11. File Structure Architecture

```
ai-code-reviewer/
│
├── 📁 frontend/                    # Client-side application
│   ├── 📄 index.html              # Main HTML structure (130 lines)
│   ├── 🎨 style.css               # Design system (690 lines)
│   └── ⚡ script.js               # Application logic (325 lines)
│
├── 📁 backend/                     # Server-side application
│   ├── 📁 src/
│   │   ├── 📁 routes/
│   │   │   └── ai.routes.js       # API route definitions
│   │   ├── 📁 controller/
│   │   │   └── ai.controller.js   # Request handlers
│   │   ├── 📁 services/
│   │   │   └── ai.service.js      # Gemini AI integration (97 lines)
│   │   └── app.js                 # Express configuration
│   │
│   ├── server.js                   # Server entry point
│   ├── package.json                # Dependencies
│   ├── .env                        # Environment variables (gitignored)
│   └── .env.example                # Environment template
│
├── 📄 README.md                    # Documentation (224 lines)
├── 📄 .gitignore                   # Git exclusions
└── 📁 .git/                        # Version control
```

---

## 12. Technology Stack Diagram

```mermaid
graph LR
    subgraph "Frontend Stack"
        HTML5["HTML5<br/>Semantic Markup"]
        CSS3["CSS3<br/>Custom Properties<br/>Glassmorphism"]
        JS["JavaScript ES6+<br/>Async/Await<br/>Fetch API"]
        Fonts["Google Fonts<br/>Inter"]
    end
    
    subgraph "Backend Stack"
        Node["Node.js<br/>Runtime"]
        Express["Express.js 5.2.1<br/>Web Framework"]
        GenAI["@google/genai 1.34.0<br/>AI SDK"]
        DotEnv["dotenv 17.2.3<br/>Config"]
    end
    
    subgraph "External APIs"
        Gemini["Google Gemini API<br/>2.5 Flash Model"]
    end
    
    subgraph "Tools & Practices"
        Git_Tool["Git<br/>Version Control"]
        NPM["npm<br/>Package Manager"]
        REST["RESTful API<br/>Architecture"]
    end
    
    HTML5 --> JS
    CSS3 --> JS
    Fonts --> CSS3
    
    Node --> Express
    Express --> GenAI
    DotEnv --> Express
    
    GenAI --> Gemini
    
    JS -.->|"HTTP"| Express
    
    Git_Tool -.-> HTML5
    Git_Tool -.-> Node
    NPM -.-> Node
    REST -.-> Express
    
    style HTML5 fill:#e34c26,stroke:#c13b1a,color:#fff
    style CSS3 fill:#264de4,stroke:#1a3bb5,color:#fff
    style JS fill:#f7df1e,stroke:#c8b012,color:#000
    style Node fill:#339933,stroke:#267326,color:#fff
    style Express fill:#000000,stroke:#333333,color:#fff
    style Gemini fill:#ec4899,stroke:#db2777,color:#fff
```

---

## 13. Responsive Design Architecture

```mermaid
graph TB
    subgraph "Mobile First Approach"
        Base["Base Styles<br/>Default: Mobile<br/><480px"]
    end
    
    subgraph "Breakpoints"
        Tablet["Tablet Styles<br/>@media (max-width: 768px)<br/>- Adjusted padding<br/>- Smaller fonts<br/>- Compact layouts"]
        
        Desktop["Desktop Styles<br/>>768px<br/>- Full features<br/>- Larger spacing<br/>- Enhanced animations"]
    end
    
    subgraph "Adaptive Components"
        Header_R["Header<br/>- Logo: 36px → 48px<br/>- Title: 2xl → 4xl"]
        
        Input_R["Input Section<br/>- Height: 200px → 300px<br/>- Font: xs → sm"]
        
        Cards_R["Glass Cards<br/>- Padding: md → 2xl<br/>- Border radius adaptive"]
        
        Toast_R["Toast Notifications<br/>- Full width mobile<br/>- Fixed position desktop"]
    end
    
    Base --> Tablet
    Tablet --> Desktop
    
    Base --> Header_R
    Base --> Input_R
    Base --> Cards_R
    Base --> Toast_R
    
    Tablet --> Header_R
    Tablet --> Input_R
    Tablet --> Cards_R
    Tablet --> Toast_R
    
    Desktop --> Header_R
    Desktop --> Input_R
    Desktop --> Cards_R
    Desktop --> Toast_R
    
    style Base fill:#a855f7,stroke:#9333ea,color:#fff
    style Tablet fill:#06b6d4,stroke:#0891b2,color:#fff
    style Desktop fill:#10b981,stroke:#059669,color:#fff
```

---

## 14. Performance Optimization Architecture

```mermaid
graph TB
    subgraph "Frontend Optimizations"
        Vanilla["Vanilla JavaScript<br/>- No framework overhead<br/>- Smaller bundle size<br/>- Faster load time"]
        
        CSS_Perf["CSS Animations<br/>- GPU accelerated<br/>- Better than JS animations<br/>- Smooth 60fps"]
        
        DOM["Efficient DOM<br/>- Minimal reflows<br/>- Batch updates<br/>- Event delegation"]
    end
    
    subgraph "Network Optimizations"
        Async["Async/Await<br/>- Non-blocking<br/>- Proper error handling<br/>- Clean code"]
        
        Fetch["Fetch API<br/>- Modern HTTP client<br/>- Promise-based<br/>- Lightweight"]
    end
    
    subgraph "Backend Optimizations"
        Express_Perf["Express Middleware<br/>- Efficient routing<br/>- JSON parsing<br/>- CORS handling"]
        
        Service_Layer["Service Layer<br/>- Single responsibility<br/>- Reusable logic<br/>- Easy testing"]
    end
    
    subgraph "Future Optimizations"
        Cache["Caching Strategy<br/>- LocalStorage<br/>- Review history<br/>- API response cache"]
        
        Lazy["Code Splitting<br/>- Lazy loading<br/>- Dynamic imports<br/>- Route-based chunks"]
        
        CDN["CDN Delivery<br/>- Static assets<br/>- Global distribution<br/>- Edge caching"]
    end
    
    Vanilla --> DOM
    CSS_Perf --> DOM
    DOM --> Async
    Async --> Fetch
    Fetch --> Express_Perf
    Express_Perf --> Service_Layer
    
    Service_Layer -.->|"Future"| Cache
    DOM -.->|"Future"| Lazy
    Fetch -.->|"Future"| CDN
    
    style Vanilla fill:#10b981,stroke:#059669,color:#fff
    style CSS_Perf fill:#06b6d4,stroke:#0891b2,color:#fff
    style Express_Perf fill:#a855f7,stroke:#9333ea,color:#fff
    style Cache fill:#f59e0b,stroke:#d97706,color:#fff
```

---

## 15. Error Handling Architecture

```mermaid
graph TB
    subgraph "Frontend Error Handling"
        Input_Err["Input Validation<br/>- Empty check<br/>- Length check<br/>- Toast notification"]
        
        Network_Err["Network Errors<br/>- Connection failure<br/>- Timeout<br/>- Show error state"]
        
        Parse_Err["Parsing Errors<br/>- JSON parse failure<br/>- Fallback to text<br/>- Graceful degradation"]
    end
    
    subgraph "Backend Error Handling"
        Req_Err["Request Validation<br/>- Missing prompt<br/>- 400 Bad Request<br/>- Error message"]
        
        API_Err["API Errors<br/>- Gemini API failure<br/>- Try-catch blocks<br/>- 500 Server Error"]
        
        Gen_Err["General Errors<br/>- Unexpected errors<br/>- Console logging<br/>- Generic message"]
    end
    
    subgraph "User Feedback"
        Toast_Err["Toast Messages<br/>- Quick feedback<br/>- Auto-dismiss<br/>- Non-blocking"]
        
        Error_State["Error State UI<br/>- Error icon<br/>- Descriptive message<br/>- Retry button"]
        
        Console_Log["Console Logging<br/>- Debug info<br/>- Stack traces<br/>- Development aid"]
    end
    
    Input_Err --> Toast_Err
    Network_Err --> Error_State
    Parse_Err --> Error_State
    
    Req_Err --> Error_State
    API_Err --> Error_State
    Gen_Err --> Console_Log
    
    Error_State --> Retry["Retry Mechanism"]
    Retry --> Input_Err
    
    style Input_Err fill:#f59e0b,stroke:#d97706,color:#fff
    style Network_Err fill:#ef4444,stroke:#dc2626,color:#fff
    style API_Err fill:#ef4444,stroke:#dc2626,color:#fff
    style Toast_Err fill:#10b981,stroke:#059669,color:#fff
    style Error_State fill:#ec4899,stroke:#db2777,color:#fff
```

---

## 16. Dependency Management

```mermaid
graph TB
    subgraph "Backend Dependencies"
        Express_Dep["express@5.2.1<br/>Web framework"]
        GenAI_Dep["@google/genai@1.34.0<br/>AI SDK"]
        DotEnv_Dep["dotenv@17.2.3<br/>Environment config"]
    end
    
    subgraph "Frontend Dependencies"
        Fonts_Dep["Google Fonts (Inter)<br/>CDN hosted"]
        No_Deps["No npm dependencies<br/>Vanilla JavaScript"]
    end
    
    subgraph "Development Dependencies"
        Nodemon["nodemon (optional)<br/>Auto-restart server"]
        Git_Dep["Git<br/>Version control"]
    end
    
    subgraph "Package Management"
        NPM_Pkg["package.json<br/>- Dependencies<br/>- Scripts<br/>- Metadata"]
        
        Lock["package-lock.json<br/>- Exact versions<br/>- Dependency tree"]
    end
    
    Express_Dep --> NPM_Pkg
    GenAI_Dep --> NPM_Pkg
    DotEnv_Dep --> NPM_Pkg
    
    NPM_Pkg --> Lock
    
    Nodemon -.->|"Dev only"| NPM_Pkg
    
    style Express_Dep fill:#000000,stroke:#333333,color:#fff
    style GenAI_Dep fill:#ec4899,stroke:#db2777,color:#fff
    style No_Deps fill:#10b981,stroke:#059669,color:#fff
    style NPM_Pkg fill:#cb3837,stroke:#a62d26,color:#fff
```

---

## 17. Future Enhancement Architecture

```mermaid
graph TB
    subgraph "Planned Features"
        Syntax["Syntax Highlighting<br/>- Prism.js / Highlight.js<br/>- Multiple languages<br/>- Theme support"]
        
        History["Review History<br/>- LocalStorage<br/>- Past reviews<br/>- Export functionality"]
        
        Auth["User Authentication<br/>- Login/Signup<br/>- User profiles<br/>- Saved preferences"]
        
        Multi_Lang["Multi-Language Support<br/>- Auto-detection<br/>- Language-specific rules<br/>- i18n"]
    end
    
    subgraph "Integration Features"
        GitHub_Int["GitHub Integration<br/>- PR reviews<br/>- Commit analysis<br/>- OAuth"]
        
        GitLab_Int["GitLab Integration<br/>- MR reviews<br/>- Pipeline integration"]
        
        Export["Export Options<br/>- PDF export<br/>- Markdown download<br/>- Share links"]
    end
    
    subgraph "UI Enhancements"
        Theme["Theme Toggle<br/>- Dark/Light mode<br/>- Custom themes<br/>- User preference"]
        
        Diff["Code Diff View<br/>- Before/After<br/>- Inline suggestions<br/>- Accept/Reject"]
        
        Collab["Collaboration<br/>- Real-time sharing<br/>- Comments<br/>- Team reviews"]
    end
    
    Syntax --> History
    History --> Auth
    Auth --> Multi_Lang
    
    Multi_Lang --> GitHub_Int
    GitHub_Int --> GitLab_Int
    GitLab_Int --> Export
    
    Export --> Theme
    Theme --> Diff
    Diff --> Collab
    
    style Syntax fill:#a855f7,stroke:#9333ea,color:#fff
    style Auth fill:#06b6d4,stroke:#0891b2,color:#fff
    style GitHub_Int fill:#10b981,stroke:#059669,color:#fff
    style Theme fill:#ec4899,stroke:#db2777,color:#fff
```

---

## Key Architectural Decisions

### ✅ **Why Vanilla JavaScript?**
- **Performance**: No framework overhead, faster load times
- **Simplicity**: Straightforward application doesn't need complex state management
- **Learning**: Better understanding of core JavaScript concepts
- **Size**: Smaller bundle size for better performance

### ✅ **Why MVC Pattern?**
- **Separation of Concerns**: Clear boundaries between layers
- **Maintainability**: Easy to update individual components
- **Scalability**: Can add features without refactoring
- **Testability**: Each layer can be tested independently

### ✅ **Why Express.js?**
- **Minimalist**: Lightweight and flexible
- **Middleware**: Easy to add CORS, JSON parsing, etc.
- **Routing**: Clean and intuitive route definitions
- **Community**: Large ecosystem and support

### ✅ **Why Google Gemini?**
- **Advanced AI**: State-of-the-art language model
- **Cost-Effective**: Competitive pricing
- **Performance**: Fast response times
- **Flexibility**: Customizable system instructions

---

## Architecture Metrics

| Metric | Value |
|--------|-------|
| **Total Lines of Code** | 1,200+ |
| **Frontend Files** | 3 (HTML, CSS, JS) |
| **Backend Files** | 6 (routes, controllers, services, config) |
| **API Endpoints** | 1 (POST /ai/response) |
| **CSS Variables** | 40+ design tokens |
| **JavaScript Functions** | 15+ modular functions |
| **Responsive Breakpoints** | 2 (768px, 480px) |
| **External Dependencies** | 3 (express, genai, dotenv) |
| **Security Layers** | 4 (CORS, XSS, ENV, Validation) |

---

## Architectural Principles Applied

1. **Separation of Concerns** - Frontend/Backend, MVC layers
2. **DRY (Don't Repeat Yourself)** - Reusable functions and CSS variables
3. **KISS (Keep It Simple, Stupid)** - Vanilla JS, minimal dependencies
4. **SOLID Principles** - Single responsibility in services/controllers
5. **Mobile-First Design** - Responsive from ground up
6. **Progressive Enhancement** - Works without JavaScript (HTML structure)
7. **Graceful Degradation** - Error handling at every level
8. **Security by Design** - XSS prevention, CORS, environment variables

---

## Conclusion

This architecture demonstrates:
- ✅ **Full-stack competency** with clear separation of concerns
- ✅ **Modern design patterns** (MVC, REST, responsive design)
- ✅ **Security awareness** (CORS, XSS prevention, env variables)
- ✅ **Performance optimization** (vanilla JS, CSS animations)
- ✅ **Scalability** (modular structure, service layer)
- ✅ **Professional practices** (documentation, version control, error handling)

The system is designed to be **maintainable**, **scalable**, and **production-ready** while showcasing best practices in modern web development.
