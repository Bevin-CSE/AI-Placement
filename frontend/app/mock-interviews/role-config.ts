export type RoleProfileId =
  | 'software'
  | 'frontend'
  | 'backend'
  | 'java'
  | 'data-engineer'
  | 'data-analyst'
  | 'ai-ml'
  | 'cloud'
  | 'security';

export type InterviewRoundType =
  | 'aptitude'
  | 'coding'
  | 'system'
  | 'technical'
  | 'behavioral'
  | 'communication';

export type RoleQuestion = {
  id: string;
  question: string;
};

export type RoleCodingProblem = {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  starter: string;
  expected: string;
  tests: { input: string; output: string }[];
};

export type PracticeRole = {
  id: string;
  company: string;
  title: string;
  summary: string;
  skills: string[];
  profile: RoleProfileId;
};

export type RoleInterviewProfile = {
  skills: string[];
  rounds: InterviewRoundType[];
  questionCategories: string[];
  codingLanguage: string;
  technicalQuestions: RoleQuestion[];
  systemQuestions: RoleQuestion[];
  codingFocus: string;
  codingProblems?: RoleCodingProblem[];
};

const roleDefinitions: Record<string, Omit<PracticeRole, 'company'>> = {
  'software-engineer': {
    id: 'software-engineer',
    title: 'Software Engineer',
    summary: 'Build reliable software and strengthen core computer science fundamentals.',
    skills: ['Data structures', 'Algorithms', 'OOP', 'Databases'],
    profile: 'software',
  },
  'frontend-engineer': {
    id: 'frontend-engineer',
    title: 'Frontend Engineer',
    summary: 'Practice accessible, performant user interfaces and modern web development.',
    skills: ['JavaScript', 'TypeScript', 'React', 'Accessibility'],
    profile: 'frontend',
  },
  'backend-engineer': {
    id: 'backend-engineer',
    title: 'Backend Engineer',
    summary: 'Design APIs, data models, and dependable server-side services.',
    skills: ['REST APIs', 'Databases', 'Caching', 'System design'],
    profile: 'backend',
  },
  'site-reliability-engineer': {
    id: 'site-reliability-engineer',
    title: 'Site Reliability Engineer',
    summary: 'Explore service reliability, observability, incident response, and automation.',
    skills: ['Linux', 'Monitoring', 'Distributed systems', 'Incident response'],
    profile: 'cloud',
  },
  'data-engineer': {
    id: 'data-engineer',
    title: 'Data Engineer',
    summary: 'Build dependable data pipelines and reason about storage and data quality.',
    skills: ['SQL', 'Python', 'ETL/ELT', 'Data modeling'],
    profile: 'data-engineer',
  },
  'machine-learning-engineer': {
    id: 'machine-learning-engineer',
    title: 'Machine Learning Engineer',
    summary: 'Discuss practical machine-learning workflows, evaluation, and deployment.',
    skills: ['Python', 'Machine learning', 'Statistics', 'Model evaluation'],
    profile: 'ai-ml',
  },
  'sde': {
    id: 'sde',
    title: 'Software Development Engineer (SDE)',
    summary: 'Practice algorithmic problem solving and production-oriented software design.',
    skills: ['Data structures', 'Algorithms', 'OOP', 'Service design'],
    profile: 'software',
  },
  'flipkart-sde': {
    id: 'flipkart-sde',
    title: 'Software Development Engineer',
    summary: 'Practice algorithmic problem solving and production-oriented software design.',
    skills: ['Data structures', 'Algorithms', 'OOP', 'Service design'],
    profile: 'software',
  },
  'cloud-support-associate': {
    id: 'cloud-support-associate',
    title: 'Cloud Support Associate',
    summary: 'Troubleshoot cloud services and explain networking, access, and operations.',
    skills: ['Cloud fundamentals', 'Networking', 'IAM', 'Troubleshooting'],
    profile: 'cloud',
  },
  'software-engineer-ai-ml': {
    id: 'software-engineer-ai-ml',
    title: 'Software Engineer – AI/ML',
    summary: 'Combine software engineering practices with applied machine learning.',
    skills: ['Python', 'Machine learning', 'APIs', 'Model evaluation'],
    profile: 'ai-ml',
  },
  'azure-cloud-engineer': {
    id: 'azure-cloud-engineer',
    title: 'Azure Cloud Engineer',
    summary: 'Practice cloud architecture, identity, operations, and deployment scenarios.',
    skills: ['Azure', 'Networking', 'IAM', 'Monitoring'],
    profile: 'cloud',
  },
  'security-engineer': {
    id: 'security-engineer',
    title: 'Security Engineer',
    summary: 'Reason about defensive security controls, vulnerabilities, and incident handling.',
    skills: ['Network security', 'IAM', 'Threat modeling', 'Incident response'],
    profile: 'security',
  },
  'assistant-system-engineer': {
    id: 'assistant-system-engineer',
    title: 'Assistant System Engineer',
    summary: 'Build a foundation in programming, problem solving, and core CS concepts.',
    skills: ['Programming', 'OOP', 'DBMS', 'Problem solving'],
    profile: 'software',
  },
  'software-developer': {
    id: 'software-developer',
    title: 'Software Developer',
    summary: 'Practice software design, implementation, testing, and core programming.',
    skills: ['Programming', 'Data structures', 'OOP', 'Testing'],
    profile: 'software',
  },
  'java-developer': {
    id: 'java-developer',
    title: 'Java Developer',
    summary: 'Prepare for Java programming, object-oriented design, and backend fundamentals.',
    skills: ['Java', 'OOP', 'Collections', 'Spring and REST'],
    profile: 'java',
  },
  'python-developer': {
    id: 'python-developer',
    title: 'Python Developer',
    summary: 'Practice Python programming, clean APIs, data handling, and testing.',
    skills: ['Python', 'APIs', 'Data structures', 'Testing'],
    profile: 'backend',
  },
  'data-analyst': {
    id: 'data-analyst',
    title: 'Data Analyst',
    summary: 'Work through SQL, statistics, data interpretation, and business questions.',
    skills: ['SQL', 'Excel', 'Statistics', 'Data storytelling'],
    profile: 'data-analyst',
  },
  'systems-engineer': {
    id: 'systems-engineer',
    title: 'Systems Engineer',
    summary: 'Practice software fundamentals, requirements analysis, and troubleshooting.',
    skills: ['Programming', 'OOP', 'DBMS', 'Problem solving'],
    profile: 'software',
  },
  'specialist-programmer': {
    id: 'specialist-programmer',
    title: 'Specialist Programmer',
    summary: 'Focus on algorithms, advanced coding, and software design trade-offs.',
    skills: ['Algorithms', 'Data structures', 'OOP', 'System design'],
    profile: 'software',
  },
  'associate-software-engineer': {
    id: 'associate-software-engineer',
    title: 'Associate Software Engineer',
    summary: 'Practice coding, application fundamentals, and collaborative delivery.',
    skills: ['Programming', 'OOP', 'Databases', 'Testing'],
    profile: 'software',
  },
  'application-developer': {
    id: 'application-developer',
    title: 'Application Developer',
    summary: 'Build and maintain applications with a focus on APIs and user needs.',
    skills: ['Programming', 'APIs', 'Databases', 'Testing'],
    profile: 'backend',
  },
  'cloud-engineer': {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    summary: 'Discuss cloud infrastructure, secure access, monitoring, and deployment.',
    skills: ['Cloud', 'Networking', 'IAM', 'Deployment'],
    profile: 'cloud',
  },
  'project-engineer': {
    id: 'project-engineer',
    title: 'Project Engineer',
    summary: 'Practice software delivery, technical problem solving, and teamwork.',
    skills: ['Programming', 'Problem solving', 'Testing', 'Communication'],
    profile: 'software',
  },
  'programmer-analyst': {
    id: 'programmer-analyst',
    title: 'Programmer Analyst',
    summary: 'Translate requirements into maintainable code and reason through defects.',
    skills: ['Programming', 'SQL', 'Debugging', 'Requirements'],
    profile: 'software',
  },
  'full-stack-developer': {
    id: 'full-stack-developer',
    title: 'Full Stack Developer',
    summary: 'Connect responsive interfaces with APIs, databases, and application logic.',
    skills: ['React', 'JavaScript', 'REST APIs', 'Databases'],
    profile: 'frontend',
  },
  'analyst-technology': {
    id: 'analyst-technology',
    title: 'Analyst – Technology',
    summary: 'Explore technology problem solving, data, and clear stakeholder communication.',
    skills: ['SQL', 'Technology fundamentals', 'Analysis', 'Communication'],
    profile: 'data-analyst',
  },
  'cybersecurity-analyst': {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    summary: 'Practice defensive security analysis, incident response, and risk assessment.',
    skills: ['Network security', 'IAM', 'Logs', 'Incident response'],
    profile: 'security',
  },
};

const companyRoleIds: Record<string, string[]> = {
  Google: ['software-engineer', 'frontend-engineer', 'backend-engineer', 'site-reliability-engineer', 'data-engineer', 'machine-learning-engineer'],
  Amazon: ['sde', 'frontend-engineer', 'backend-engineer', 'cloud-support-associate', 'data-engineer'],
  Microsoft: ['software-engineer', 'software-engineer-ai-ml', 'azure-cloud-engineer', 'data-engineer', 'security-engineer'],
  TCS: ['assistant-system-engineer', 'software-developer', 'java-developer', 'python-developer', 'data-analyst'],
  Infosys: ['systems-engineer', 'specialist-programmer', 'java-developer', 'python-developer', 'data-analyst'],
  Accenture: ['associate-software-engineer', 'application-developer', 'java-developer', 'cloud-engineer', 'data-analyst'],
  Wipro: ['project-engineer', 'java-developer', 'python-developer', 'cloud-engineer', 'data-analyst'],
  Cognizant: ['programmer-analyst', 'java-developer', 'python-developer', 'full-stack-developer', 'data-analyst'],
  Flipkart: ['flipkart-sde', 'frontend-engineer', 'backend-engineer', 'data-engineer'],
  Deloitte: ['analyst-technology', 'software-engineer', 'cloud-engineer', 'data-engineer', 'cybersecurity-analyst'],
};

export const practiceRolesByCompany: Record<string, PracticeRole[]> = Object.fromEntries(
  Object.entries(companyRoleIds).map(([company, ids]) => [
    company,
    ids.map(id => ({ ...roleDefinitions[id], company })),
  ])
);

export const roleInterviewProfiles: Record<RoleProfileId, RoleInterviewProfile> = {
  software: {
    skills: ['Data structures', 'Algorithms', 'OOP', 'DBMS'],
    rounds: ['aptitude', 'coding', 'system', 'technical', 'behavioral', 'communication'],
    questionCategories: ['Algorithms', 'Computer science fundamentals', 'System design', 'Behavioral'],
    codingLanguage: 'JavaScript',
    codingFocus: 'Data structures, algorithms, and problem solving',
    technicalQuestions: [
      { id: 'software-tech-01', question: 'How would you choose between a hash map, tree, and array for a lookup-heavy feature? Explain complexity and trade-offs.' },
      { id: 'software-tech-02', question: 'Explain how object-oriented composition can make a codebase easier to extend than deep inheritance.' },
      { id: 'software-tech-03', question: 'How would you investigate a slow database-backed endpoint from request to query execution?' },
      { id: 'software-tech-04', question: 'Describe a testing strategy for a service that depends on a database and an external API.' },
    ],
    systemQuestions: [],
  },
  frontend: {
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Accessibility'],
    rounds: ['coding', 'technical', 'behavioral', 'communication'],
    questionCategories: ['React and TypeScript', 'Accessibility', 'Browser performance', 'Frontend coding'],
    codingLanguage: 'JavaScript',
    codingFocus: 'UI state, browser behavior, and performant frontend utilities',
    technicalQuestions: [
      { id: 'frontend-tech-01', question: 'In React, how do you decide where state should live when several components need to update from it?' },
      { id: 'frontend-tech-02', question: 'How would you make a searchable list accessible to keyboard and screen-reader users?' },
      { id: 'frontend-tech-03', question: 'Explain how you would diagnose and improve a slow page that renders a large list.' },
      { id: 'frontend-tech-04', question: 'When would you use server rendering, static rendering, or client-side fetching in a Next.js page?' },
      { id: 'frontend-tech-05', question: 'How do TypeScript types help prevent errors when a frontend consumes an evolving API?' },
    ],
    systemQuestions: [],
    codingProblems: [
      { id: 'frontend-code-01', title: 'Accessible Toggle State', difficulty: 'Easy', description: 'Implement a function that toggles a boolean state and returns the correct aria-pressed value for a button.', starter: 'function togglePressed(isPressed) {\n  // Return the next pressed state\n}', expected: 'togglePressed', tests: [{ input: 'false', output: 'true' }, { input: 'true', output: 'false' }] },
      { id: 'frontend-code-02', title: 'Debounced Search', difficulty: 'Medium', description: 'Implement a debounce utility that delays invoking a callback until calls have stopped for the specified wait period.', starter: 'function debounce(callback, wait) {\n  // Return a debounced function\n}', expected: 'debounce', tests: [{ input: 'callback called repeatedly within wait', output: 'callback called once after wait' }] },
      { id: 'frontend-code-03', title: 'Paginated UI Data', difficulty: 'Hard', description: 'Implement a function that combines paginated API results while preserving the original order and removing duplicate item IDs.', starter: 'function mergePages(pages) {\n  // Return unique items in page order\n}', expected: 'mergePages', tests: [{ input: '[[{id:1},{id:2}],[{id:2},{id:3}]]', output: '[{id:1},{id:2},{id:3}]' }] },
    ],
  },
  backend: {
    skills: ['Python or Java', 'REST APIs', 'SQL', 'Authentication', 'Caching'],
    rounds: ['aptitude', 'coding', 'system', 'technical', 'behavioral', 'communication'],
    questionCategories: ['API design', 'Databases', 'Reliability', 'Backend coding', 'System design'],
    codingLanguage: 'Python',
    codingFocus: 'API data handling, validation, and server-side algorithms',
    technicalQuestions: [
      { id: 'backend-tech-01', question: 'How would you design pagination for an API whose records change frequently? Compare offset and cursor approaches.' },
      { id: 'backend-tech-02', question: 'How should an API validate and authorize a request before changing a user-owned resource?' },
      { id: 'backend-tech-03', question: 'What consistency and invalidation problems arise when caching database-backed responses?' },
      { id: 'backend-tech-04', question: 'How would you make a background job safe to retry after a timeout?' },
      { id: 'backend-tech-05', question: 'What database indexes would you consider for a query filtering by user and sorting by creation time?' },
    ],
    systemQuestions: [
      { id: 'backend-system-01', question: 'Design a reliable REST API for accepting and processing user uploads. Cover validation, storage, retries, and access control.' },
      { id: 'backend-system-02', question: 'Design a rate-limited service for a high-volume API. Explain storage, consistency, and failure behavior.' },
      { id: 'backend-system-03', question: 'Design an order-processing backend that handles duplicate requests and downstream service failures.' },
    ],
    codingProblems: [
      { id: 'backend-code-01', title: 'Validate Pagination', difficulty: 'Easy', description: 'Implement a function that validates page and pageSize values and returns a safe offset and limit for an API query.', starter: 'def pagination(page, page_size):\n    # Return offset and limit\n    pass', expected: 'pagination', tests: [{ input: 'page=2, page_size=10', output: 'offset=10, limit=10' }] },
      { id: 'backend-code-02', title: 'Idempotency Key Store', difficulty: 'Medium', description: 'Implement an in-memory operation that records an idempotency key and returns the prior result for a duplicate key.', starter: 'def execute_once(key, result, store):\n    # Return stored result or save and return result\n    pass', expected: 'execute_once', tests: [{ input: 'same key submitted twice', output: 'same result returned; operation stored once' }] },
      { id: 'backend-code-03', title: 'Sliding Window Limiter', difficulty: 'Hard', description: 'Implement a per-client sliding-window request limiter using timestamps and a maximum request count.', starter: 'def allow_request(timestamps, now, window, limit):\n    # Return whether this request is allowed\n    pass', expected: 'allow_request', tests: [{ input: 'timestamps=[1,2], now=3, window=5, limit=2', output: 'false' }] },
    ],
  },
  java: {
    skills: ['Java', 'OOP', 'Collections', 'Exceptions', 'Spring and REST'],
    rounds: ['aptitude', 'coding', 'system', 'technical', 'behavioral', 'communication'],
    questionCategories: ['Java coding', 'Collections and concurrency', 'OOP', 'Spring and REST'],
    codingLanguage: 'Java',
    codingFocus: 'Java collections, object-oriented design, and practical problem solving',
    technicalQuestions: [
      { id: 'java-tech-01', question: 'When would you choose ArrayList, LinkedList, HashMap, or TreeMap in Java? Discuss their typical costs.' },
      { id: 'java-tech-02', question: 'Explain the Java equals and hashCode contract and what can go wrong when it is violated.' },
      { id: 'java-tech-03', question: 'How do checked and unchecked exceptions differ, and how should a REST service handle them?' },
      { id: 'java-tech-04', question: 'What problem do Java threads and executors solve, and how would you avoid sharing mutable state unsafely?' },
      { id: 'java-tech-05', question: 'How does dependency injection help organize a Spring application and its tests?' },
    ],
    systemQuestions: [
      { id: 'java-system-01', question: 'Design a Spring-based service for managing reservations. Explain API boundaries, persistence, transactions, and duplicate requests.' },
    ],
    codingProblems: [
      { id: 'java-code-01', title: 'Count Word Frequencies', difficulty: 'Easy', description: 'In Java, implement a method that returns word frequencies using an appropriate Map. Treat words as case-insensitive.', starter: 'import java.util.*;\n\nclass Solution {\n  Map<String, Integer> countWords(String[] words) {\n    // Implement using Java collections\n  }\n}', expected: 'countWords', tests: [{ input: '["Java","java","API"]', output: '{java=2, api=1}' }] },
      { id: 'java-code-02', title: 'Group Anagrams', difficulty: 'Medium', description: 'In Java, group strings that are anagrams, using collections and a stable canonical key.', starter: 'import java.util.*;\n\nclass Solution {\n  List<List<String>> groupAnagrams(String[] words) {\n    // Implement using Java collections\n  }\n}', expected: 'groupAnagrams', tests: [{ input: '["eat","tea","bat"]', output: '[["eat","tea"],["bat"]]' }] },
      { id: 'java-code-03', title: 'Thread-Safe Bounded Queue', difficulty: 'Hard', description: 'Design and implement a bounded blocking queue in Java with safe producer and consumer behavior.', starter: 'class BoundedQueue<T> {\n  // Implement a thread-safe bounded queue\n}', expected: 'BoundedQueue', tests: [{ input: 'capacity=2; enqueue(1); enqueue(2); dequeue()', output: '1' }] },
    ],
  },
  'data-engineer': {
    skills: ['SQL', 'Python', 'ETL/ELT', 'Data modeling', 'Data quality'],
    rounds: ['aptitude', 'coding', 'system', 'technical', 'behavioral', 'communication'],
    questionCategories: ['SQL', 'Python data processing', 'ETL/ELT', 'Data modeling', 'Pipeline design'],
    codingLanguage: 'Python',
    codingFocus: 'Data transformation, deduplication, and pipeline reliability',
    technicalQuestions: [
      { id: 'dataeng-tech-01', question: 'How would you make a daily ETL pipeline idempotent when source files can be delivered more than once?' },
      { id: 'dataeng-tech-02', question: 'Explain how partitioning and file formats affect analytical query performance and cost.' },
      { id: 'dataeng-tech-03', question: 'How would you detect and handle schema changes in an upstream event stream?' },
      { id: 'dataeng-tech-04', question: 'What checks would you add to distinguish a successful pipeline run from a complete, high-quality dataset?' },
    ],
    systemQuestions: [
      { id: 'dataeng-system-01', question: 'Design a batch pipeline that ingests daily events, removes duplicates, validates records, and publishes trusted analytical tables.' },
      { id: 'dataeng-system-02', question: 'Design a data ingestion system that supports late-arriving events and safe reprocessing.' },
    ],
    codingProblems: [
      { id: 'dataeng-code-01', title: 'Normalize Event Rows', difficulty: 'Easy', description: 'In Python, normalize event dictionaries by trimming string fields and dropping rows without an event_id.', starter: 'def normalize_events(rows):\n    # Return cleaned valid rows\n    pass', expected: 'normalize_events', tests: [{ input: '[{event_id:" e1 ", name:" click "},{name:"view"}]', output: '[{event_id:"e1", name:"click"}]' }] },
      { id: 'dataeng-code-02', title: 'Deduplicate Events', difficulty: 'Medium', description: 'In Python, deduplicate event records by event_id and retain the record with the latest event timestamp.', starter: 'def deduplicate_events(rows):\n    # Keep the latest row per event_id\n    pass', expected: 'deduplicate_events', tests: [{ input: 'two rows for e1 at times 1 and 2', output: 'only the row at time 2' }] },
      { id: 'dataeng-code-03', title: 'Merge Sorted Streams', difficulty: 'Hard', description: 'In Python, merge multiple timestamp-sorted event streams into one sorted stream efficiently.', starter: 'def merge_streams(streams):\n    # Return all events ordered by timestamp\n    pass', expected: 'merge_streams', tests: [{ input: '[[1,4],[2,3]]', output: '[1,2,3,4]' }] },
    ],
  },
  'data-analyst': {
    skills: ['SQL', 'Excel', 'Statistics', 'Data interpretation', 'Communication'],
    rounds: ['aptitude', 'technical', 'behavioral', 'communication'],
    questionCategories: ['SQL', 'Statistics', 'Data interpretation', 'Business cases', 'Communication'],
    codingLanguage: 'SQL',
    codingFocus: 'SQL queries and analytical reasoning',
    technicalQuestions: [
      { id: 'analyst-tech-01', question: 'Given orders and customers tables, how would you find monthly repeat-purchase rates while avoiding duplicate order rows?' },
      { id: 'analyst-tech-02', question: 'A conversion rate drops after a product change. What data would you validate before concluding the change caused it?' },
      { id: 'analyst-tech-03', question: 'Explain the difference between correlation and causation using a business metric example.' },
      { id: 'analyst-tech-04', question: 'How would you explain an uncertain or incomplete analysis to a non-technical stakeholder?' },
      { id: 'analyst-tech-05', question: 'Which chart would you choose to compare a metric over time across several customer segments, and why?' },
    ],
    systemQuestions: [],
  },
  'ai-ml': {
    skills: ['Python', 'Statistics', 'Machine learning', 'Model evaluation', 'Data leakage'],
    rounds: ['aptitude', 'coding', 'system', 'technical', 'behavioral', 'communication'],
    questionCategories: ['Python', 'Model evaluation', 'Statistics', 'ML systems', 'Applied scenarios'],
    codingLanguage: 'Python',
    codingFocus: 'Python data processing and practical model-evaluation logic',
    technicalQuestions: [
      { id: 'aiml-tech-01', question: 'How would you choose an evaluation metric for a highly imbalanced classification problem?' },
      { id: 'aiml-tech-02', question: 'What is data leakage, and how can a train/validation split accidentally introduce it?' },
      { id: 'aiml-tech-03', question: 'A model performs well offline but poorly after deployment. What would you investigate?' },
      { id: 'aiml-tech-04', question: 'Explain the bias-variance trade-off and how it can appear in model validation results.' },
    ],
    systemQuestions: [
      { id: 'aiml-system-01', question: 'Design a safe model-serving workflow for a prediction API. Cover versioning, monitoring, rollback, and data drift.' },
    ],
    codingProblems: [
      { id: 'aiml-code-01', title: 'Classification Metrics', difficulty: 'Easy', description: 'In Python, compute precision and recall from true-positive, false-positive, and false-negative counts, handling zero denominators.', starter: 'def precision_recall(tp, fp, fn):\n    # Return precision and recall\n    pass', expected: 'precision_recall', tests: [{ input: 'tp=8, fp=2, fn=4', output: '(0.8, 0.6667)' }] },
      { id: 'aiml-code-02', title: 'Threshold Predictions', difficulty: 'Medium', description: 'In Python, convert probability scores to binary predictions using a configurable threshold.', starter: 'def threshold_predictions(scores, threshold):\n    # Return 0/1 predictions\n    pass', expected: 'threshold_predictions', tests: [{ input: 'scores=[0.2,0.8], threshold=0.5', output: '[0,1]' }] },
      { id: 'aiml-code-03', title: 'Batch Inference Results', difficulty: 'Hard', description: 'In Python, combine batched prediction results while preserving input order and reporting invalid records separately.', starter: 'def combine_predictions(batches, expected_count):\n    # Return ordered valid results and invalid count\n    pass', expected: 'combine_predictions', tests: [{ input: 'two batches with one invalid result', output: 'ordered results and invalid count=1' }] },
    ],
  },
  cloud: {
    skills: ['Cloud fundamentals', 'Networking', 'IAM', 'Monitoring', 'Deployment'],
    rounds: ['aptitude', 'system', 'technical', 'behavioral', 'communication'],
    questionCategories: ['Cloud architecture', 'Networking', 'IAM', 'Observability', 'Troubleshooting'],
    codingLanguage: 'Python',
    codingFocus: 'Operational automation and cloud troubleshooting scenarios',
    technicalQuestions: [
      { id: 'cloud-tech-01', question: 'A service is reachable inside a private network but not from the internet. How would you troubleshoot the path?' },
      { id: 'cloud-tech-02', question: 'How would you grant a workload access to one storage resource without embedding long-lived credentials?' },
      { id: 'cloud-tech-03', question: 'Which signals would you use to distinguish a dependency outage from resource saturation?' },
      { id: 'cloud-tech-04', question: 'How would you roll out an infrastructure change while keeping recovery straightforward?' },
    ],
    systemQuestions: [
      { id: 'cloud-system-01', question: 'Design a resilient cloud deployment for a public web service. Include network boundaries, identity, monitoring, and recovery.' },
    ],
  },
  security: {
    skills: ['Network security', 'IAM', 'Vulnerability management', 'Incident response', 'Logs'],
    rounds: ['aptitude', 'system', 'technical', 'behavioral', 'communication'],
    questionCategories: ['Defensive security', 'IAM', 'Vulnerability management', 'Incident response', 'Log analysis'],
    codingLanguage: 'Python',
    codingFocus: 'Defensive log analysis and security automation scenarios',
    technicalQuestions: [
      { id: 'security-tech-01', question: 'A user account shows an unusual login followed by privilege changes. What evidence would you gather and what containment steps would you consider?' },
      { id: 'security-tech-02', question: 'How would you prioritize remediation when a scanner reports many vulnerabilities with different exposure and impact?' },
      { id: 'security-tech-03', question: 'What security properties should a least-privilege service identity have, and how would you review it?' },
      { id: 'security-tech-04', question: 'How can logs help distinguish a false positive from an active attempt to exploit a web application?' },
    ],
    systemQuestions: [
      { id: 'security-system-01', question: 'Outline a defensive incident-response workflow for a suspected compromised application credential, from triage through recovery.' },
    ],
  },
};
