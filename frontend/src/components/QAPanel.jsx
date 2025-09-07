function QAPanel({ mockData }) {
  const [question, setQuestion] = React.useState('');
  const [answer, setAnswer] = React.useState('');
  
  const suggestedQuestions = [
    "What parameters are required for /portfolio/user?",
    "What checks are needed for transactions over 5000?",
    "Do we need to mask userId in logs?"
  ];

  const handleQuestionClick = (suggestedQuestion) => {
    setQuestion(suggestedQuestion);
    setAnswer('');
  };

  const analyzeQuestion = (question) => {
    const q = question.toLowerCase();
    
    // Portfolio/user endpoint questions
    if (q.includes('portfolio') || q.includes('/portfolio') || q.includes('userid')) {
      return "**GET /portfolio/user/{userId}**\n\n" +
        "• **Parameters**: userId (path parameter, string, required)\n" +
        "• **Compliance**: \n" +
        "  - KYC required (RULE-001) per MAS regulations\n" +
        "  - PII masking in logs (RULE-003) - userId must be masked\n" +
        "• **Response**: Returns portfolio positions and NAV\n" +
        "• **Example**: `curl -X GET https://api.ifast.com/portfolio/user/USR-123`";
    }
    
    // Transaction questions
    if (q.includes('transaction') || q.includes('/transactions')) {
      if (q.includes('5000') || q.includes('over') || q.includes('above') || q.includes('amount') || q.includes('8000')) {
        return "**POST /transactions - High Value Transactions**\n\n" +
          "• **AML Screening Required**: Transactions over SGD 5,000 trigger AML screening (RULE-002)\n" +
          "• **Parameters**: transactionAmount (number), currency (string), timestamp (string)\n" +
          "• **Compliance**:\n" +
          "  - AML screening for amounts > SGD 5,000\n" +
          "  - PII masking in logs (RULE-003)\n" +
          "• **Example**: Amount 8,000 SGD → AML screening + PII masking applies";
      } else {
        return "**POST /transactions**\n\n" +
          "• **Parameters**: transactionAmount (number), currency (string), timestamp (string)\n" +
          "• **Compliance**: \n" +
          "  - AML screening if transactionAmount > SGD 5,000 (RULE-002)\n" +
          "  - PII masking in logs (RULE-003)\n" +
          "• **Response**: Returns transaction ID and status\n" +
          "• **Example**: `curl -X POST https://api.ifast.com/transactions -d '{\"transactionAmount\":6500,\"currency\":\"SGD\"}'`";
      }
    }
    
    // KYC specific questions
    if (q.includes('kyc')) {
      return "**KYC Requirements (RULE-001)**\n\n" +
        "• **Applies to**: /portfolio/user/{userId} endpoint\n" +
        "• **Requirement**: KYC verification required per MAS regulations\n" +
        "• **Implementation**: Validate user KYC status before portfolio access\n" +
        "• **Related**: Also requires PII masking in logs (RULE-003)";
    }
    
    // AML specific questions
    if (q.includes('aml') || q.includes('screening')) {
      return "**AML Screening (RULE-002)**\n\n" +
        "• **Applies to**: /transactions endpoint\n" +
        "• **Trigger**: Transaction amounts > SGD 5,000\n" +
        "• **Requirement**: AML screening must be performed\n" +
        "• **Implementation**: Validate transaction amount and trigger screening workflow\n" +
        "• **Related**: Also requires PII masking (RULE-003)";
    }
    
    // PII/logging questions
    if (q.includes('pii') || q.includes('mask') || q.includes('log') || q.includes('userid')) {
      return "**PII Masking in Logs (RULE-003)**\n\n" +
        "• **Applies to**: Both /portfolio/user/{userId} and /transactions endpoints\n" +
        "• **Requirement**: Mask PII data (especially userId) in application logs\n" +
        "• **Implementation**: \n" +
        "  - Replace userId with masked version (e.g., USR-123 → USR-***)\n" +
        "  - Apply to both request and response logging\n" +
        "• **Compliance**: Required for data privacy protection";
    }
    
    // Drift monitoring questions
    if (q.includes('drift') || q.includes('monitor')) {
      return "**Drift Monitor Feature**\n\n" +
        "• **Purpose**: Detects documentation gaps when endpoints evolve\n" +
        "• **Detection**: Identifies new fields missing compliance notes\n" +
        "• **Example**: If transactionAmount field added without AML annotation\n" +
        "• **Action**: Provides suggested fixes and alerts for compliance gaps\n" +
        "• **Benefit**: Reduces documentation drift by 50%";
    }
    
    // Impact/metrics questions
    if (q.includes('impact') || q.includes('benefit') || q.includes('saving') || q.includes('metric')) {
      return "**AutoDoc Wizard Impact Metrics**\n\n" +
        "• **Time Savings**: 5× faster documentation generation\n" +
        "• **Drift Reduction**: 50% fewer documentation drifts\n" +
        "• **Risk Savings**: ~$50,000 in compliance risk reduction\n" +
        "• **Automation**: Automated compliance annotation and drift detection";
    }
    
    // Default fallback
    return "**AutoDoc Wizard Overview**\n\n" +
      "• **GET /portfolio/user/{userId}** → KYC required (RULE-001) + PII masking (RULE-003)\n" +
      "• **POST /transactions** → AML screening if amount > SGD 5,000 (RULE-002) + PII masking (RULE-003)\n" +
      "• **Drift Monitor** → Detects doc/code mismatches and suggests compliance fixes\n" +
      "• **Compliance Rules**: KYC, AML, PII masking automatically tracked\n" +
      "• **Benefits**: 5× faster docs, 50% drift reduction, $50K risk savings";
  };

  const handleAsk = () => {
    if (!question.trim()) {
      setAnswer('**Hint**: Try asking something like "/portfolio/user requires KYC?" or "What checks for transactions over 5000?"');
      return;
    }

    const result = analyzeQuestion(question);
    setAnswer(result);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleAsk();
    }
  };

  return React.createElement('div', { className: 'qa-panel' },
    React.createElement('div', { className: 'qa-header' },
      React.createElement('h3', null, '💬 Q&A (Ask the Docs)')
    ),
    
    React.createElement('div', { className: 'qa-input-section' },
      React.createElement('input', {
        type: 'text',
        value: question,
        onChange: (e) => setQuestion(e.target.value),
        onKeyPress: handleKeyPress,
        placeholder: 'e.g., What is required for /portfolio/user? What checks for transactions over 5000?',
        className: 'qa-input'
      }),
      React.createElement('button', {
        onClick: handleAsk,
        className: 'qa-ask-btn'
      }, 'Ask')
    ),

    React.createElement('div', { className: 'qa-suggestions' },
      React.createElement('p', { className: 'qa-suggestions-label' }, 'Quick questions:'),
      React.createElement('div', { className: 'qa-chips' },
        ...suggestedQuestions.map((q, i) =>
          React.createElement('button', {
            key: i,
            onClick: () => handleQuestionClick(q),
            className: 'qa-chip'
          }, q)
        )
      )
    ),

    answer && React.createElement('div', { className: 'qa-answer' },
      React.createElement('div', {
        dangerouslySetInnerHTML: {
          __html: answer
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/`(.*?)`/g, '<code>$1</code>')
            .replace(/\n/g, '<br>')
        }
      })
    )
  );
}

window.QAPanel = QAPanel;
