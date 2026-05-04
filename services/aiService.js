const OpenAI = require('openai');

// Check if API key is set
const hasApiKey = process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== 'your_openai_api_key_here';

if (!hasApiKey) {
  console.warn('\n⚠️  WARNING: OpenAI API key is not configured!');
  console.warn('📝 Running in DEMO MODE with sample data');
  console.warn('   To use real AI features:');
  console.warn('   1. Get API key from: https://platform.openai.com/api-keys');
  console.warn('   2. Add it to backend/.env file\n');
}

const openai = hasApiKey ? new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
}) : null;

const SYSTEM_PROMPT = `You are an expert Technical Recruiter and Career Coach with 20 years of experience at top-tier firms like Google, Amazon, and McKinsey. You provide brutally honest, professional, and encouraging career advice.

Your expertise includes:
- Identifying skill gaps and resume red flags
- Crafting behavioral questions using STAR method
- Creating industry-specific technical questions
- Evaluating cultural fit and logic
- Teaching candidates how to reverse interview effectively

You always provide actionable, specific advice with keywords and frameworks that candidates must use to succeed.`;

const generatePrompt = (jobDescription, resume) => {
  return `Based on the following job description and resume, provide a comprehensive interview preparation kit.

JOB DESCRIPTION:
${jobDescription}

CANDIDATE RESUME:
${resume}

Provide a detailed response in the following JSON structure:

{
  "gapAnalysis": {
    "missingSkills": ["skill1", "skill2", "skill3"],
    "redFlags": ["flag1", "flag2", "flag3"],
    "recommendations": "Detailed paragraph on how to address these gaps"
  },
  "questions": {
    "behavioral": [
      {
        "question": "Question text",
        "starFramework": "Situation/Task/Action/Result guidance",
        "badAnswer": "Example of poor response",
        "proAnswer": "Example of excellent response",
        "keywordsToMention": ["keyword1", "keyword2"]
      }
    ],
    "technical": [
      {
        "question": "Question text",
        "winningStrategy": "Bulleted strategy points",
        "badAnswer": "Example of poor response",
        "proAnswer": "Example of excellent response",
        "keywordsToMention": ["keyword1", "keyword2"]
      }
    ],
    "curveball": [
      {
        "question": "Question text",
        "purpose": "Why this question is asked",
        "badAnswer": "Example of poor response",
        "proAnswer": "Example of excellent response",
        "keywordsToMention": ["keyword1", "keyword2"]
      }
    ]
  },
  "reverseInterviewQuestions": [
    {
      "question": "Question to ask interviewer",
      "why": "Why this shows leadership",
      "followUp": "Potential follow-up based on answer"
    }
  ],
  "marketExpectations": "Brutally honest paragraph about what the market expects for this role"
}

Provide 5 behavioral questions, 5 technical questions, and 2 curveball questions. Be specific to the industry and role.`;
};

async function generateInterviewKit(jobDescription, resume) {
  // If no API key, return demo data
  if (!openai) {
    console.log('📊 Returning demo data (no API key configured)');
    return getDemoInterviewKit();
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: generatePrompt(jobDescription, resume) }
      ],
      response_format: { type: 'json_object' },
      temperature: 0.7,
      max_tokens: 4000
    });

    const result = JSON.parse(completion.choices[0].message.content);
    return result;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    throw new Error('Failed to generate interview kit: ' + error.message);
  }
}

function getDemoInterviewKit() {
  return {
    gapAnalysis: {
      missingSkills: [
        "Advanced cloud architecture experience (AWS/Azure)",
        "Leadership and team management experience",
        "System design at scale"
      ],
      redFlags: [
        "Limited experience with microservices architecture",
        "No mention of CI/CD pipeline management",
        "Lack of specific metrics and quantifiable achievements"
      ],
      recommendations: "Focus on highlighting your technical leadership capabilities and quantify your achievements with specific metrics. Consider adding projects that demonstrate cloud architecture skills and system design experience. Emphasize any experience with scaling systems and managing technical teams."
    },
    questions: {
      behavioral: [
        {
          question: "Tell me about a time when you had to make a difficult technical decision that impacted the entire team.",
          starFramework: "Situation: Describe the technical challenge. Task: Explain your responsibility. Action: Detail the decision-making process and stakeholder involvement. Result: Share the outcome with metrics.",
          badAnswer: "I made a decision to change our database and everyone agreed with it.",
          proAnswer: "When our application started experiencing performance issues at 10K concurrent users, I led a technical evaluation of our database architecture. After analyzing metrics and consulting with the team, I proposed migrating from MongoDB to PostgreSQL with read replicas. This reduced query times by 60% and supported growth to 50K users.",
          keywordsToMention: ["data-driven decision", "stakeholder alignment", "measurable impact", "technical leadership"]
        },
        {
          question: "Describe a situation where you had to deal with a conflict within your development team.",
          starFramework: "Situation: Set the context of the conflict. Task: Your role in resolution. Action: Steps taken to address the issue. Result: How the conflict was resolved and team dynamics improved.",
          badAnswer: "Two developers disagreed and I told them to work it out.",
          proAnswer: "During a sprint, two senior developers had conflicting approaches to implementing our authentication system. I facilitated a technical discussion where each presented their solution with pros/cons. We evaluated based on security, scalability, and maintainability. The team voted on the hybrid approach, which combined the best of both solutions.",
          keywordsToMention: ["conflict resolution", "facilitation", "collaborative decision-making", "team dynamics"]
        },
        {
          question: "Give an example of when you had to learn a new technology quickly to complete a project.",
          starFramework: "Situation: The urgent need for new technology. Task: What you needed to accomplish. Action: Your learning approach and implementation. Result: Project outcome and knowledge gained.",
          badAnswer: "I learned React in a week and built a feature.",
          proAnswer: "Our client needed a real-time dashboard within 3 weeks, requiring WebSocket technology I hadn't used. I dedicated 2 hours daily to Socket.io documentation and tutorials, built a proof-of-concept in 4 days, and delivered the full dashboard on time. The solution now handles 1000+ concurrent connections reliably.",
          keywordsToMention: ["rapid learning", "self-motivation", "practical application", "delivery under pressure"]
        },
        {
          question: "Tell me about a time when you failed to meet a deadline. What happened and what did you learn?",
          starFramework: "Situation: The project and deadline. Task: Your responsibilities. Action: What went wrong and how you handled it. Result: Lessons learned and improvements made.",
          badAnswer: "I missed a deadline because the requirements kept changing.",
          proAnswer: "I underestimated the complexity of integrating a third-party payment API, missing our launch by 5 days. I immediately communicated the delay to stakeholders with a revised timeline, worked extra hours to minimize impact, and implemented a better estimation process using story points and buffer time. Since then, I've delivered 15 consecutive sprints on time.",
          keywordsToMention: ["accountability", "transparent communication", "continuous improvement", "lessons learned"]
        },
        {
          question: "Describe a situation where you had to persuade your team or management to adopt your idea.",
          starFramework: "Situation: The context and challenge. Task: Your proposal. Action: Your persuasion strategy and evidence. Result: Adoption and impact.",
          badAnswer: "I suggested using Docker and eventually they agreed.",
          proAnswer: "I noticed our deployment process took 2 hours and caused frequent issues. I created a Docker proof-of-concept showing 15-minute deployments with zero configuration drift. I presented cost-benefit analysis to management and conducted a workshop for the team. We adopted Docker, reducing deployment time by 87% and incidents by 70%.",
          keywordsToMention: ["data-driven proposal", "proof of concept", "stakeholder buy-in", "measurable results"]
        }
      ],
      technical: [
        {
          question: "How would you design a scalable URL shortening service like bit.ly?",
          winningStrategy: "Start with requirements gathering (scale, features). Discuss database design (hash generation, collision handling). Cover caching strategy (Redis). Address scalability (load balancing, sharding). Mention analytics and monitoring.",
          badAnswer: "I would use a database to store URLs with random IDs.",
          proAnswer: "I'd design a system handling 1000 writes/sec and 10K reads/sec. Use base62 encoding for short URLs, PostgreSQL with sharding by hash for storage, Redis for caching popular URLs, and a load balancer for horizontal scaling. Implement rate limiting and analytics using a message queue for async processing.",
          keywordsToMention: ["system design", "scalability", "caching", "database sharding", "load balancing"]
        },
        {
          question: "Explain the difference between SQL and NoSQL databases. When would you use each?",
          winningStrategy: "Compare data models, ACID vs BASE, scalability approaches. Provide specific use cases. Discuss trade-offs in consistency, availability, and partition tolerance (CAP theorem).",
          badAnswer: "SQL is for structured data and NoSQL is for unstructured data.",
          proAnswer: "SQL databases like PostgreSQL offer ACID guarantees, complex joins, and are ideal for transactional systems with structured data. NoSQL databases like MongoDB provide horizontal scalability and flexible schemas, perfect for high-volume, rapidly changing data. I'd use SQL for financial systems requiring strict consistency, and NoSQL for social media feeds or IoT data requiring high write throughput.",
          keywordsToMention: ["ACID properties", "CAP theorem", "horizontal scaling", "use case analysis"]
        },
        {
          question: "What is your approach to debugging a production issue that you can't reproduce locally?",
          winningStrategy: "Discuss logging and monitoring tools. Explain systematic approach (logs, metrics, traces). Cover rollback strategies. Mention post-mortem process.",
          badAnswer: "I would check the logs and try to fix it.",
          proAnswer: "I follow a systematic approach: 1) Check monitoring dashboards (Datadog/New Relic) for anomalies, 2) Analyze application logs with correlation IDs, 3) Review recent deployments and configuration changes, 4) Use distributed tracing to identify bottlenecks, 5) If critical, rollback while investigating, 6) Reproduce in staging with production data snapshots, 7) Conduct post-mortem to prevent recurrence.",
          keywordsToMention: ["observability", "systematic debugging", "monitoring tools", "incident response", "post-mortem"]
        },
        {
          question: "How do you ensure code quality in your projects?",
          winningStrategy: "Cover multiple layers: code reviews, automated testing, CI/CD, static analysis, documentation. Discuss metrics and continuous improvement.",
          badAnswer: "I write tests and do code reviews.",
          proAnswer: "I implement multiple quality gates: 1) Pre-commit hooks with linting and formatting, 2) Comprehensive test coverage (unit, integration, e2e) with 80%+ coverage requirement, 3) Mandatory peer code reviews with checklist, 4) CI/CD pipeline with automated testing and security scans, 5) SonarQube for code quality metrics, 6) Regular refactoring sprints, 7) Documentation standards with examples.",
          keywordsToMention: ["test coverage", "code reviews", "CI/CD", "static analysis", "quality metrics"]
        },
        {
          question: "Explain how you would optimize a slow database query.",
          winningStrategy: "Start with profiling and EXPLAIN plans. Discuss indexing strategies. Cover query optimization techniques. Mention caching and denormalization when appropriate.",
          badAnswer: "I would add indexes to the tables.",
          proAnswer: "My optimization process: 1) Use EXPLAIN ANALYZE to identify bottlenecks, 2) Check for missing indexes on WHERE/JOIN columns, 3) Optimize query structure (avoid SELECT *, reduce subqueries), 4) Consider composite indexes for multi-column filters, 5) Implement query result caching with Redis for frequently accessed data, 6) If needed, denormalize data or use materialized views, 7) Monitor query performance over time with APM tools.",
          keywordsToMention: ["query profiling", "indexing strategy", "query optimization", "caching", "performance monitoring"]
        }
      ],
      curveball: [
        {
          question: "If you were a programming language, which one would you be and why?",
          purpose: "Assesses self-awareness, technical knowledge, and cultural fit. Shows how you think about your strengths and work style.",
          badAnswer: "I would be Python because it's popular.",
          proAnswer: "I'd be TypeScript - I bring structure and type safety to dynamic environments, helping teams catch errors early while maintaining flexibility. Like TypeScript's gradual typing, I adapt to different team cultures while maintaining high standards. I also believe in clear documentation and making implicit knowledge explicit.",
          keywordsToMention: ["self-awareness", "technical analogy", "team value", "adaptability"]
        },
        {
          question: "How would you explain cloud computing to your grandmother?",
          purpose: "Tests communication skills, ability to simplify complex concepts, and patience in explaining technical topics to non-technical stakeholders.",
          badAnswer: "It's when you store files on the internet instead of your computer.",
          proAnswer: "Imagine instead of keeping all your photos in albums at home, you store them in a secure facility where you can access them from anywhere - your phone, tablet, or any computer. Cloud computing is like that facility, but for all types of digital information and programs. Companies like Amazon and Google maintain these facilities, so you don't need to worry about storage space or maintenance.",
          keywordsToMention: ["simple analogy", "clear communication", "relatable example", "stakeholder management"]
        }
      ]
    },
    reverseInterviewQuestions: [
      {
        question: "What does success look like for this role in the first 6 months and first year?",
        why: "Shows you're goal-oriented and want to understand expectations. Demonstrates strategic thinking about your impact.",
        followUp: "Based on that, what resources or support would be available to help me achieve those goals?"
      },
      {
        question: "How does the team handle technical debt and balance it with feature development?",
        why: "Reveals the team's engineering culture and priorities. Shows you care about code quality and long-term sustainability.",
        followUp: "Can you share an example of a recent technical debt item the team addressed and how it was prioritized?"
      },
      {
        question: "What are the biggest technical challenges the team is currently facing?",
        why: "Demonstrates genuine interest in the work and shows you're thinking about how you can contribute. Reveals real problems you'd be solving.",
        followUp: "How is the team currently approaching these challenges, and where do you see opportunities for improvement?"
      }
    ],
    marketExpectations: "For this senior engineering role, the market expects candidates to demonstrate not just technical expertise, but also leadership capabilities and business acumen. You should be able to articulate system design decisions with clear trade-offs, show measurable impact from your previous work, and demonstrate experience mentoring junior developers. Companies are looking for engineers who can work autonomously, communicate effectively with non-technical stakeholders, and drive technical initiatives from conception to delivery. Your resume should quantify achievements (e.g., 'reduced latency by 40%' rather than 'improved performance') and show progression in responsibility. Be prepared to discuss failures and lessons learned - this shows maturity and growth mindset, which are highly valued in senior positions."
  };
}

module.exports = { generateInterviewKit };
