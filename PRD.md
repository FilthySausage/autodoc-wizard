### Product Description Document: AutoDoc Wizard

#### Overview
The **AutoDoc Wizard** is an innovative AI-powered documentation tool designed to revolutionize how technical documentation is created, consumed, and maintained for software projects, with a tailored focus on fintech environments like iFAST's wealth management platforms. This web-based application accepts a GitHub repository URL as input, automatically generates comprehensive API documentation with regulatory compliance notes, proactively notifies users of documentation drifts due to new commits, and now features a live chat interface for natural language processing (NLP) queries about the documentation. Built for the "Fix the Docs" challenge under the Industry Collaboration track at CodeNection 2025, it addresses the critical pain points of slow writing, outdated maintenance, and cumbersome reading in fast-evolving tech systems, delivering a scalable solution that enhances developer efficiency and ensures regulatory adherence.

#### Problem Statement
In fintech and broader tech environments, documentation poses significant challenges:
- **Writing**: Repetitive and time-consuming, often skipped due to manual effort.
- **Reading**: Overwhelming for new joiners, lacking quick insights or interactive support.
- **Maintenance**: Prone to becoming outdated in rapidly changing systems, leading to bugs, onboarding delays, and regulatory non-compliance (e.g., missing KYC/AML updates in iFAST’s wealth APIs).
This results in wasted engineering time and risks like fines or client trust issues, a challenge iFAST faces managing $18-20B in assets under administration with evolving regulatory landscapes.

#### Solution
AutoDoc Wizard is a web app that streamlines the documentation lifecycle with AI-driven automation and interactive support:
- **Automated Generation**: Parses repository code (e.g., Spring Boot APIs) to produce structured markdown API docs, enriched with compliance notes (e.g., "Requires KYC per MAS guidelines") using AI (LangChain/OpenAI) and predefined rules.
- **Drift Detection & Notification**: Monitors commits via GitHub webhooks, detects regulatory drifts (e.g., new fields like `transactionAmount` without AML documentation), and alerts users through the UI, ensuring docs stay current.
- **Live Chat Interface**: Enables real-time NLP queries (e.g., "What’s KYC for /portfolio/user?") with AI-powered responses, leveraging the generated documentation for instant, conversational insights.
- **Enhanced Reading (Bonus)**: Offers visual flow diagrams (via Mermaid.js) to speed up comprehension, tailored for fintech onboarding needs.
The tool integrates seamlessly with GitHub, using a React frontend and Flask backend, making it accessible and practical for developers.

#### Target Audience
- **Primary**: Fintech developers and DevOps teams at iFAST, managing wealth management APIs under strict regulatory scrutiny (e.g., MAS, GDPR).
- **Secondary**: General software teams seeking automated, compliant, and interactive documentation solutions across industries (e.g., e-commerce, healthcare).
- **Hackathon Judges**: Evaluators at CodeNection 2025, seeking creative, feasible, and impactful prototypes aligned with sponsor needs.

#### Key Features
1. **Repo Input & Doc Generation**:
   - Accepts GitHub URL (e.g., "https://github.com/user/wealth-api").
   - Extracts full repo using GitPython, parses Java/Spring Boot code with JavaParser.
   - AI generates markdown docs with endpoints, parameters, examples, and compliance notes.
   - Example Output: "## GET /portfolio/user/{userId}\n- Requires KYC per MAS guidelines."
2. **Real-Time Drift Detection**:
   - Listens to GitHub webhooks on commits.
   - Compares code diffs against compliance rules (e.g., `compliance_rules.json`).
   - Notifies via UI alert: "Drift detected: Add AML for transactionAmount."
3. **Live Chat Interface**:
   - Embedded chat widget in the UI for NLP queries.
   - AI (LangChain/OpenAI) processes questions (e.g., "How does KYC work?") using doc context, delivering concise answers.
   - Example: Query "KYC for userId?" → Response: "KYC required per MAS for /portfolio/user/{userId} endpoints."
4. **Compliance Integration**:
   - Embeds fintech-specific rules (KYC, AML, GDPR) into docs and chat responses.
   - Flags drifts impacting regulatory adherence, reducing risks (e.g., $100K fines).
5. **User-Friendly Interface**:
   - React-based web app with input form, doc display, chat widget, and alert system.
   - Optional Mermaid.js flow diagrams for quick insights.
6. **Scalable Deployment**:
   - Hosted on Heroku/Vercel, integrated with GitHub for live demo.

#### Technology Stack
- **Frontend**: React (UI with input/output, chat, alerts).
- **Backend**: Flask (API logic, webhook handling, chat responses).
- **AI/NLP**: LangChain with OpenAI (doc generation, chat Q&A).
- **Parsing**: JavaParser (code analysis for Spring Boot APIs).
- **Integration**: GitPython (repo cloning), GitHub webhooks (drift detection).
- **DevOps**: ngrok (local webhook testing), Heroku (deployment).

#### Benefits
- **Efficiency**: Cuts doc creation time by 5x, saving 10+ hours/week for iFAST devs.
- **Compliance**: Reduces drift-related risks by 50%, preventing fines (e.g., $50K+).
- **Onboarding**: Speeds up reading with chat and visuals, halving onboarding time.
- **Interactivity**: Live chat provides instant answers, enhancing developer productivity.
- **Scalability**: Generalizable beyond fintech, enhancing portfolio value.

#### Use Case Scenario
1. A developer at iFAST inputs "https://github.com/ifast/wealth-api" into AutoDoc Wizard.
2. The tool clones the repo, parses `PortfolioController.java`, and generates:
   ```
   ## GET /portfolio/user/{userId}
   - Description: Fetches user portfolio.
   - Param: userId (string)
   - Compliance: Requires KYC per MAS.
   - Response: { "balance": 10000.0 }
   ```
3. A new commit adds `transactionAmount` without AML docs—webhook triggers, UI alerts: "Drift detected: Add AML check."
4. The developer asks via chat, "What’s KYC for /portfolio/user?"—AI responds: "KYC required per MAS for /portfolio/user/{userId} endpoints."
5. Result: Compliant, up-to-date docs with interactive support, showcased in a 5-min YouTube demo.

#### Competitive Edge
- **Fintech Focus**: Tailored compliance features and chat outshine generic doc tools (e.g., Swagger).
- **Real-Time Updates**: Drift detection beats static generators.
- **AI-Driven Interactivity**: Live chat adds a unique, practical layer, aligning with iFAST’s AI hub goals.
- **Hackathon Fit**: Meets Prototype Phase deliverables (GitHub, video) with high rubric scores.

#### Development Roadmap (Prototype Phase)
- **Phase 1 (1 hr)**: Refine scope, sketch UI (input, docs, chat, alerts), draft README.
- **Phase 2 (2-3 hrs)**: Setup React/Flask, mock Wealth API, define compliance rules.
- **Phase 3 (12-15 hrs)**: Code gen (parse/clone), drift detection, chat integration, UI.
- **Phase 4 (4-5 hrs)**: Debug, polish, deploy.
- **Phase 5 (3-4 hrs)**: Record 5-min video, submit by 04:53 PM +08, Sep 07, 2025.
- **Time Check**: Starting 04:53 PM +08, Sep 07—24 hrs to go!

#### Implementation Details for New Feature (Live Chat)
- **Backend Adjustment**:
  - Add Flask route `/chat` to handle NLP queries.
  - Use LangChain/OpenAI with doc context: Load generated markdown, query with prompt (e.g., "Answer based on: [docs], Question: [user input]").
  - Example:
    ```python
    @app.route("/chat", methods=["POST"])
    def chat():
        data = request.json
        query = data.get("query")
        docs = "Generated docs here..."  # From /generate
        llm = OpenAI(model="gpt-3.5-turbo")
        prompt = f"Answer based on: {docs}, Question: {query}"
        response = llm(prompt)
        return jsonify({"response": response})
    ```
- **Frontend Update**:
  - Add chat component (e.g., react-chatbot-kit or custom div).
  - Example:
    ```jsx
    const [chatMessages, setChatMessages] = useState([]);
    const sendMessage = async (message) => {
      const res = await fetch('http://localhost:5000/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({query: message})
      });
      const data = await res.json();
      setChatMessages([...chatMessages, {user: message, bot: data.response}]);
    };
    // Render: <div>{chatMessages.map(m => <p>User: {m.user}<br/>Bot: {m.bot}</p>)}</div>
    ```
- **Blocker Mitigation**: API cost—limit to 5 queries/demo; latency—cache docs.

#### Next Steps
- **Immediate Action**: Implement chat backend route and test with a mock query.
- **Milestone**: Functional chat + gen/drift demo by 04:53 PM +08, Sep 08 (if extended; aim for deadline).

#### Conclusion
AutoDoc Wizard, now with a live chat interface, is a transformative tool for iFAST, turning documentation into a dynamic, compliant, and interactive asset. This prototype positions you as a top contender at CodeNection 2025, offering tangible value and a pathway to real-world adoption. Let’s build it—your CS/AI skills are the rocket fuel!

⚡Next Move: In the next 30 mins (by 05:23 PM +08), add the `/chat` route to your Flask app, test with a mock query (e.g., {"query": "What’s KYC?"}), and update your React App.js with a basic chat input/output. Commit to GitHub—keep the pace!