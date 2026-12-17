import {
  Rocket, AlertTriangle, Moon, BrainCircuit, GitCompare, Zap, Factory, ShoppingCart, Building2, Users, Clapperboard, FileText, Network,
  LayoutTemplate, Webhook, Sparkles, Database, GitBranch, Send, Bug, CheckCircle2, Store, Search, MessagesSquare, Route, TrendingUp,
  Bot, GraduationCap, CalendarDays, Flag, Gamepad2,
} from 'lucide-react';
import type { SlideDef } from './types';
import { Slide01, Slide02, Slide03 } from './ch1';
import { Slide04, Slide05, Slide06, Slide07 } from './ch2';
import { Slide08, Slide09, Slide10 } from './ch3a';
import { Slide11, Slide12, Slide13 } from './ch3b';
import { Slide14, Slide15, Slide16, Slide17, Slide18, Slide19, Slide20, Slide21 } from './ch4';
import { Slide22, Slide23, Slide24, Slide25 } from './ch5';
import { Slide26, Slide27, Slide28, Slide29 } from './ch6';
import { Slide30, SlideBonus } from './ch7';

export const slides: SlideDef[] = [
  /* ===== CHAPTER 01 ===== */
  {
    id: 1, chapter: 1, title: "The Future Doesn't Wait", icon: Rocket, layout: 'hero', Component: Slide01, steps: 5,
    hook: 'একটা সময় Computer ব্যবহার করতে জানা ছিল Skill। তারপর Internet। এখন AI-কে দিয়ে কাজ করাতে জানেন তো?',
    stepLabels: ['Computer era', 'Internet era', 'AI neural network', 'Intelligent workflow', "THE FUTURE DOESN'T WAIT"],
    question: 'আগামী ৫ বছরে আপনি শুধু Technology ব্যবহার করবেন, নাকি Technology দিয়ে অন্যদের কাজ করিয়ে নেবেন?',
    notes: [
      'স্বাগত জানান। প্রশ্নটি ধীরে পড়ুন — Audience-কে ভাবতে দিন।',
      'প্রতিটি Era দেখিয়ে বলুন: প্রতিবার যারা আগে শিখেছে, তারাই এগিয়ে গেছে।',
      'Workflow দৃশ্যে বলুন: আজ আমরা শুধু AI ব্যবহার নয়, AI দিয়ে কাজ করানো শিখব।',
      'শেষ Headline-এ একটু থামুন, তারপর প্রশ্ন।',
    ],
  },
  {
    id: 2, chapter: 1, title: 'The Hidden Problem Nobody Talks About', icon: AlertTriangle, Component: Slide02, steps: 4,
    hook: 'একজন Business Owner-এর সবচেয়ে বড় সমস্যা কি Customer, নাকি Customer সামলানোর System?',
    stepLabels: ['একটি Order এলো', 'Manual task 1–3', 'Manual task 4–6', 'Overload / chaos'],
    question: 'একটি Order সম্পন্ন করতে ছয়টি Manual Step লাগলে, একটি Intelligent System কি এই কাজগুলো করতে পারবে?',
    notes: [
      'একটি F-commerce Business-এর গল্প বলুন — Audience-এর অনেকেই এমন Page চেনেন।',
      'প্রতিটি Task-এ জিজ্ঞেস করুন: “এটা কে করে? কতক্ষণ লাগে?”',
      'Chaos ধাপে Stress Meter দেখান: সমস্যা Customer নয়, Process।',
    ],
  },
  {
    id: 3, chapter: 1, title: 'Imagine a Business Without Manual Work', icon: Moon, Component: Slide03, steps: 7,
    hook: 'আপনি ঘুমাচ্ছেন, কিন্তু আপনার Business-এর কাজ থেমে নেই!',
    stepLabels: ['Customer message', 'AI responds', 'Product info', 'Order processed', 'Inventory updated', 'Delivery notified', 'Customer updated'],
    question: 'এটা কি Science Fiction, নাকি এখনই সম্ভব?',
    notes: [
      'আগের Slide-এর সেই একই Business — এবার Automated।',
      'প্রতিটি ধাপ ধীরে দেখান; বলুন এগুলো আজকের Tool দিয়েই সম্ভব।',
      'সতর্ক করুন: জটিল ক্ষেত্রে মানুষ এখনো দরকার — System সাহায্য করে, প্রতিস্থাপন নয়।',
    ],
  },
  /* ===== CHAPTER 02 ===== */
  {
    id: 4, chapter: 2, title: 'What Exactly Is AI Automation?', icon: BrainCircuit, Component: Slide04, steps: 4,
    hook: 'AI কি শুধু প্রশ্নের উত্তর দেয়, নাকি পুরো Business-এর কাজেও সাহায্য করতে পারে?',
    stepLabels: ['AI Brain', 'Automation', 'AI Agent', 'How they combine'],
    question: 'AI Brain-এর সঙ্গে হাজারটা Digital Tool Connect করতে পারলে আপনি কী তৈরি করতে পারবেন?',
    notes: [
      'AI Brain = বোঝা। উদাহরণ: “ভাই, Blue টা কি L size-এ আছে?” — AI বোঝে এটা Stock প্রশ্ন।',
      'Automation = করা। Sheet-এ লেখা, Message পাঠানো।',
      'Agent = লক্ষ্য দেখে Tool বেছে নেয়। কিন্তু Guardrail ও Human Oversight জরুরি।',
    ],
  },
  {
    id: 5, chapter: 2, title: 'Automation vs AI Automation vs AI Agent', icon: GitCompare, Component: Slide05, steps: 4,
    hook: 'সব Automation কি AI? সব AI কি Automation?',
    stepLabels: ['Traditional automation', 'AI automation', 'AI agent', 'Key insight'],
    question: 'কোন Technology দিয়ে পরিস্থিতি বুঝে পরবর্তী পদক্ষেপ নেওয়া সম্ভব?',
    notes: [
      'Traditional: নিয়ম নির্দিষ্ট, ফল নির্দিষ্ট — সস্তা ও নির্ভরযোগ্য।',
      'AI Automation: অগোছালো Text বুঝে সঠিক পথে পাঠায়।',
      'Agent: লক্ষ্য দেওয়া হয়; সংবেদনশীল কাজে Human Approval রাখুন।',
      'মূল বার্তা: সবকিছুতে AI লাগবে না — সমস্যা অনুযায়ী Tool।',
    ],
  },
  {
    id: 6, chapter: 2, title: 'The Secret Behind Every Automation', icon: Zap, Component: Slide06, steps: 5,
    hook: 'একটি Automation আসলে কীভাবে শুরু হয়?',
    stepLabels: ['Trigger: form submitted', 'Input: data', 'Processing: AI lead score', 'Action: notify sales', 'Data flows end to end'],
    question: 'আপনার নিজের Workflow তৈরি করতে হলে প্রথম Node-এ কী বসাবেন?',
    notes: [
      'এই ৪টি শব্দ মনে রাখতে বলুন: Trigger → Input → Processing → Action।',
      'Lead Form উদাহরণ: Café Owner Online Ordering চান।',
      'শেষ ধাপে Data Packet দেখিয়ে বলুন: প্রতিটি Automation এই একই কাঠামো।',
    ],
  },
  {
    id: 7, chapter: 2, title: 'Where Can We Automate?', icon: Factory, Component: Slide07, steps: 3,
    hook: 'শুধু Technology Company নয়, প্রায় প্রতিটি Industry-তে Automation-এর সুযোগ রয়েছে!',
    stepLabels: ['Industries 1–4', 'Industries 5–8', 'Example detail (Real Estate)'],
    question: 'আপনার পরিচিত কোন Business-এ সবচেয়ে বেশি Manual Process রয়েছে?',
    notes: [
      'Audience-কে জিজ্ঞেস করুন কোন Card খুলবেন — Click করে Detail দেখান।',
      'Healthcare-এ বলুন: শুধু Admin কাজ; Medical সিদ্ধান্ত ডাক্তারের।',
      'প্রতিটি Industry-তে Problem → Automation → Benefit কাঠামোটি ধরিয়ে দিন।',
    ],
  },
  /* ===== CHAPTER 03 ===== */
  {
    id: 8, chapter: 3, title: 'Project 01: AI-Powered E-commerce', icon: ShoppingCart, Component: Slide08, steps: 8,
    hook: 'একটি Customer Message থেকে পুরো Order Process Automated হতে পারে!',
    stepLabels: ['AI understands budget', 'Product DB search', 'Recommendation', 'Customer confirms', 'Order info', 'Inventory check', 'Payment link', 'Delivery notified'],
    question: 'আপনি যদি এই Business-এর Owner হতেন, আর কোন কাজটি Automate করতেন?',
    notes: [
      'Message-টি জোরে পড়ুন — বাস্তব Customer-এর ভাষা।',
      'বলুন AI নিজে দাম বানায় না — Database থেকে আসল Product আনে।',
      'Payment Link Demo মাত্র; বাস্তবে Payment Gateway Integration লাগে।',
    ],
  },
  {
    id: 9, chapter: 3, title: 'Project 02: AI Real Estate Assistant', icon: Building2, Component: Slide09, steps: 7,
    hook: '৮০ লাখ টাকার মধ্যে ঢাকায় একটি Flat খুঁজছি। এখন System কী করবে?',
    stepLabels: ['Lead arrives', 'AI extracts', 'Database search', 'Matching properties', 'Customer selects', 'Appointment', 'Agent notified'],
    question: 'প্রতিদিন ৫০টি Lead এলে এই System একজন Real Estate Agent-এর কতটা কাজ সহজ করতে পারে?',
    notes: [
      'এই Project-টিই আমরা Chapter 4-এ নিজেরা Build করব — মনে রাখতে বলুন।',
      'Map-এ দেখান: Lake View বাজেটের বাইরে, তাই বাদ।',
      'Agent এখন শুধু Qualified Lead-এর সাথে কথা বলেন।',
    ],
  },
  {
    id: 10, chapter: 3, title: 'Project 03: AI Recruitment', icon: Users, Component: Slide10, steps: 7,
    hook: 'একটি Job Post-এ ৫০০টি CV এলে কীভাবে Screening হবে?',
    stepLabels: ['Resume submitted', 'Text extracted', 'Skills identified', 'Compared with job', 'Organized for HR', 'Interview slots', 'Saved'],
    question: 'কোন কাজটি AI করবে আর কোন সিদ্ধান্তটি HR নিজে নেবেন?',
    notes: [
      'জোর দিন: AI Screening-এ সাহায্য করে, Hiring সিদ্ধান্ত মানুষের।',
      'Bias-এর ঝুঁকি নিয়ে এক লাইন বলুন — Score অন্ধভাবে বিশ্বাস নয়।',
      'Candidate নিজে Interview Slot বেছে নেন — Back-and-forth Email কমে।',
    ],
  },
  {
    id: 11, chapter: 3, title: 'Project 04: AI Content Production Factory', icon: Clapperboard, Component: Slide11, steps: 9,
    hook: 'একটি YouTube Video থেকে ২০টি Content Asset তৈরি করা সম্ভব?',
    stepLabels: ['Video URL', 'Transcript', 'Main ideas', 'Facebook posts', 'LinkedIn posts', 'Short scripts', 'Thumbnail concepts', 'Human approval', 'Schedule & publish'],
    question: 'আপনি একজন Content Creator হলে প্রতিদিন কত সময় বাঁচাতে চাইতেন?',
    notes: [
      'Counter দেখান: ১টি Video → ২০টি Asset।',
      'Human Approval ধাপটি গুরুত্বপূর্ণ — Brand Voice ও Fact-check।',
      'Creator, Agency ও Coach — সবার জন্য এটি জনপ্রিয় Service।',
    ],
  },
  {
    id: 12, chapter: 3, title: 'Project 05: AI Document Intelligence', icon: FileText, Component: Slide12, steps: 7,
    hook: '১০০টি Invoice-এর Data Entry কি মানুষকেই করতে হবে?',
    stepLabels: ['Invoice uploaded', 'OCR', 'AI fields', 'Duplicate check', 'Category', 'Accounting updated', 'Suspicious → approval'],
    question: 'আপনার আশেপাশে কোন Document-based কাজটি Automate করা সম্ভব?',
    notes: [
      'OCR = ছবি থেকে Text; AI = সেই Text থেকে অর্থপূর্ণ Field।',
      'Duplicate Invoice ধরা পড়লে টাকা বাঁচে — বাস্তব উদাহরণ দিন।',
      'সন্দেহজনক Record মানুষের Approval-এ যায় — Control থাকে।',
    ],
  },
  {
    id: 13, chapter: 3, title: 'One Business, One Intelligent Ecosystem', icon: Network, Component: Slide13, steps: 4,
    hook: 'পাঁচটি Automation একসঙ্গে Connect করলে কী হতে পারে?',
    stepLabels: ['Customer, Sales, Inventory', 'Marketing, Finance, Reporting', 'Systems talk to each other', 'One order, many updates'],
    question: 'আপনি কি শুধু একটি Chatbot বানাতে চান, নাকি একটি Intelligent Business System?',
    notes: [
      'আলাদা Automation → একসাথে Ecosystem। Data একবার ঢোকে, সব জায়গায় পৌঁছায়।',
      'এক Order-এর গল্প ধরে ধাপগুলো বলুন।',
      'এখান থেকে Chapter 4-এ যাওয়ার আগে বলুন: “চলুন এবার নিজেরা বানাই!”',
    ],
  },
  /* ===== CHAPTER 04 ===== */
  {
    id: 14, chapter: 4, title: 'From Idea to Workflow', icon: LayoutTemplate, layout: 'workspace', Component: Slide14, steps: 4,
    hook: 'এতক্ষণ Automation দেখলাম। এবার নিজে তৈরি করার সময়!',
    stepLabels: ['Empty canvas', 'Node library', 'Search', 'Suggested nodes'],
    question: 'আপনার প্রথম Automation-এর Trigger কী হবে?',
    notes: [
      'এটি n8n-inspired Simulation — কোনো আসল API বা Credential নেই, তাই Internet ছাড়াও চলে।',
      'বাম: Library · মাঝে: Canvas · ডান: Configuration · নিচে: Execution।',
      'Audience চাইলে যেকোনো সময় নিজে Click/Drag করে দেখাতে পারেন।',
    ],
  },
  {
    id: 15, chapter: 4, title: 'Step 01: Choose Your Trigger', icon: Webhook, layout: 'workspace', Component: Slide15, steps: 8,
    hook: 'একটি Automation-কে কাজ শুরু করতে বলবেন কীভাবে?',
    stepLabels: ['Open library', 'Search Webhook', 'Result', 'Add', 'Select node', 'Config panel', 'URL fields', 'Test trigger → sample JSON'],
    question: 'আপনার Business-এ কোন Event ঘটলে Automation শুরু হবে?',
    notes: [
      'Webhook = একটি ঠিকানা; Website Form সেখানে Data পাঠায়।',
      'Test URL বনাম Production URL: Test-এ আমরা পরীক্ষা করি, Production-এ আসল Customer।',
      'Test Trigger-এ Rahim-এর Sample Lead দেখান — পুরো Workshop-এ এই Data-ই চলবে।',
    ],
  },
  {
    id: 16, chapter: 4, title: 'Step 02: Connect Your AI Brain', icon: Sparkles, layout: 'workspace', Component: Slide16, steps: 10,
    hook: 'এবার System-কে বুদ্ধিমান করি!',
    stepLabels: ['Open library', 'Search AI Model', 'Select', 'Drag to canvas', 'Connect', 'Model', 'System prompt', 'Input mapping', 'Structured output', 'AI processing'],
    question: 'AI-কে কী নির্দেশনা দিলে সে Customer-এর প্রয়োজন বুঝতে পারবে?',
    notes: [
      'System Prompt = AI-এর Job Description। স্পষ্ট নির্দেশনা = ভালো ফল।',
      'Structured Output কেন দরকার: পরের Node-গুলো নির্দিষ্ট Field (budget, location) চায়।',
      'Output-এ দেখান: intent, budget, location — অগোছালো Text থেকে গোছানো Data।',
    ],
  },
  {
    id: 17, chapter: 4, title: 'Step 03: Connect Business Knowledge', icon: Database, layout: 'workspace', Component: Slide17, steps: 5,
    hook: 'AI আপনার Business-এর সব তথ্য জানে না। তাহলে তাকে তথ্য দেবেন কীভাবে?',
    stepLabels: ['Add database node', 'Connect AI → DB', 'Query', 'Matching data returned', 'Data inspector'],
    question: 'আপনার নিজের Business Database থাকলে AI-কে দিয়ে আর কী কী কাজ করাতে পারবেন?',
    notes: [
      'AI নিজে থেকে Property-র দাম জানে না — অনুমান করলে ভুল (Hallucination) হতে পারে।',
      'Database = Verified Business Knowledge। Green Villa বাজেটে ও পছন্দের এলাকায়।',
      'Lake View বাজেটের বাইরে বলে বাদ পড়েছে — Table-এ দেখান।',
    ],
  },
  {
    id: 18, chapter: 4, title: 'Step 04: Add Logic & Decision Making', icon: GitBranch, layout: 'workspace', Component: Slide18, steps: 8,
    hook: 'সব Customer-এর জন্য কি একই Action নেওয়া উচিত?',
    stepLabels: ['Add IF node', 'Connect', 'Value to check', 'Condition', 'Branch: affordable', 'Branch: mid-range', 'Branch: premium', 'Test run'],
    question: 'আপনার Business-এ কোন পরিস্থিতিতে আলাদা আলাদা Decision নেওয়া প্রয়োজন?',
    notes: [
      'IF/Switch = Workflow-এর মোড়। Budget অনুযায়ী আলাদা Team বা Message।',
      'Test Run-এ দেখান: ৮০ লাখ → Mid-range পথ সবুজ, বাকিগুলো ঝাপসা।',
      'চাইলে Configuration-এ Value বদলে আবার Execute করে দেখান।',
    ],
  },
  {
    id: 19, chapter: 4, title: 'Step 05: Connect Real-World Actions', icon: Send, layout: 'workspace', Component: Slide19, steps: 6,
    hook: 'AI শুধু উত্তর দিলেই কাজ শেষ নয়। এবার তাকে বাস্তবে কাজ করাতে হবে!',
    stepLabels: ['Google Calendar', 'WhatsApp', 'CRM', 'Run all three', 'Calendar output', 'WhatsApp output'],
    question: 'আপনি AI-কে Calendar, WhatsApp ও Database-এর Access দিলে আর কী কাজ করাতে চাইবেন?',
    notes: [
      'একটি Branch থেকে একাধিক Action — Parallel কাজ।',
      'Message Template-এ {{ $json.name }} — Data থেকে নাম বসে যায়।',
      'সব Output Simulated — আসল Message পাঠানো হচ্ছে না।',
    ],
  },
  {
    id: 20, chapter: 4, title: 'Step 06: Test, Debug & Deploy', icon: Bug, layout: 'workspace', Component: Slide20, steps: 10,
    hook: 'Workflow তৈরি করলেই কি কাজ শেষ?',
    stepLabels: ['Click Execute', 'Trigger active', 'Input enters AI', 'DB returns', 'IF selects branch', 'Actions execute', 'Final output', 'Error demo', 'Retry', 'Activate'],
    question: 'আপনার Automation মাঝরাতে কাজ বন্ধ করলে কীভাবে বুঝবেন এবং ঠিক করবেন?',
    notes: [
      'Execution Log ও History দেখান — প্রতিটি Node-এর Input/Output Click করে দেখা যায়।',
      'Error Demo: Token Expire — বাস্তবে সবচেয়ে সাধারণ সমস্যা।',
      'Production-এ Error Alert, Retry ও Monitoring রাখা Professional কাজের অংশ।',
    ],
  },
  {
    id: 21, chapter: 4, title: 'Your First Intelligent System', icon: CheckCircle2, layout: 'workspace', Component: Slide21, steps: 3,
    hook: 'আপনি শুধু Workflow দেখেননি। একটি Business Process তৈরি করার পদ্ধতি শিখেছেন!',
    stepLabels: ['Complete workflow', 'Run end to end', 'Final output'],
    question: 'আপনি আজ থেকেই এমন System তৈরি করতে পারলে আপনার প্রথম Project কোনটি হবে?',
    notes: [
      'পুরো পথটি আবার বলুন: Form → AI → Database → Decision → Calendar → WhatsApp → CRM।',
      'এই পদ্ধতি যেকোনো Industry-তে প্রয়োগ করা যায় — শুধু Node বদলায়।',
      'হাততালির জন্য একটু থামুন 🙂',
    ],
  },
  /* ===== CHAPTER 05 ===== */
  {
    id: 22, chapter: 5, title: 'Who Needs an Automation Expert?', icon: Store, Component: Slide22, steps: 5,
    hook: 'অনেক Business Owner জানেনই না তাদের সমস্যা Automation দিয়ে সমাধান করা সম্ভব!',
    stepLabels: ['Restaurant', 'E-commerce', 'Real Estate', 'Education', 'Your opportunity'],
    question: 'আপনার আশেপাশে এমন কতজন Business Owner আছেন?',
    notes: [
      'Client-রা “Automation” Search করেন না — তারা নিজের সমস্যার কথা বলেন।',
      'প্রতিটি Business-এর Daily Problem পড়ুন, Audience-কে মাথা নাড়তে দেখবেন।',
    ],
  },
  {
    id: 23, chapter: 5, title: 'Where Do You Find Clients?', icon: Search, Component: Slide23, steps: 6,
    hook: 'Client আপনাকে খুঁজবে, নাকি আপনাকেই Client খুঁজতে হবে?',
    stepLabels: ['Upwork & Fiverr', 'LinkedIn', 'Facebook communities', 'Direct outreach', 'Agency & referral', 'Search keywords'],
    question: 'আপনি আগামীকাল থেকেই Client খোঁজা শুরু করলে প্রথমে কোন Industry বেছে নেবেন?',
    notes: [
      'যেকোনো Channel Card-এ Click করে বিস্তারিত দেখানো যায়।',
      'শুরুতে একটি Industry বেছে নিন — Niche হলে Message স্পষ্ট হয়।',
      'কোনো Channel-এ নিশ্চিত Client-এর প্রতিশ্রুতি নেই — ধারাবাহিকতা জরুরি।',
    ],
  },
  {
    id: 24, chapter: 5, title: "Don't Sell Automation. Sell Solutions.", icon: MessagesSquare, Component: Slide24, steps: 5,
    hook: 'Client কি n8n কিনতে চায়, নাকি নিজের Business-এর সমস্যার সমাধান চায়?',
    stepLabels: ['Wrong pitch', 'Client confused', 'Better pitch', 'Client interested', 'Formula'],
    question: 'আপনি Client-এর জায়গায় থাকলে কোন Freelancer-কে Hire করতেন?',
    notes: [
      'দুটি Pitch জোরে পড়ুন — পার্থক্যটা Audience নিজেই ধরবে।',
      'সূত্র: Problem → Solution → Result। Tool-এর নাম পরে।',
    ],
  },
  {
    id: 25, chapter: 5, title: 'What Does a Real Project Look Like?', icon: Route, Component: Slide25, steps: 7,
    hook: 'একজন Client Project দিলেন। এরপর কীভাবে কাজ করবেন?',
    stepLabels: ['Discovery', 'Process mapping', 'Development', 'Testing & QA', 'Deployment & handover', 'Maintenance', 'Long-term partner'],
    question: 'আপনি কি শুধু Automation বানাবেন, নাকি Client-এর দীর্ঘমেয়াদি Technology Partner হবেন?',
    notes: [
      'Discovery-তে বেশি সময় দিন — ভুল সমস্যা সমাধান করা সবচেয়ে ব্যয়বহুল।',
      'Documentation ও Training ছাড়া Handover অসম্পূর্ণ।',
      'Maintenance = বিশ্বাস ও চলমান সম্পর্ক।',
    ],
  },
  /* ===== CHAPTER 06 ===== */
  {
    id: 26, chapter: 6, title: 'Is AI Automation in Demand?', icon: TrendingUp, Component: Slide26, steps: 6,
    hook: 'এটা কি শুধু Future-এর Skill, নাকি এখনই Market-এ এর চাহিদা রয়েছে?',
    stepLabels: ['AI integration +178%', 'AI chatbot +71%', 'AI skills overall +109%', 'WEF: 86% employers', 'WEF: AI & big data skill', 'AI agents + caveat'],
    question: 'আপনি শুধু AI Tool ব্যবহার করবেন, নাকি Business-কে AI ব্যবহার করতে সাহায্য করবেন?',
    notes: [
      'প্রতিটি সংখ্যার Source, বছর ও কী মাপা হয়েছে — তা পড়ে শোনান।',
      'Upwork সংখ্যা: Platform-এ US Hiring-এর চাহিদা বৃদ্ধি (Jan–Dec 2025); সারা বিশ্বের Market নয়।',
      'WEF: Employer Survey-ভিত্তিক Outlook — ভবিষ্যদ্বাণী নয়, প্রত্যাশা।',
      'স্পষ্ট বলুন: চাহিদা মানে নিশ্চিত আয় নয়।',
    ],
  },
  {
    id: 27, chapter: 6, title: 'The Future Opportunities', icon: Bot, Component: Slide27, steps: 5,
    hook: 'আজ আপনি একটি Workflow তৈরি করছেন। আগামীকাল একটি AI Workforce তৈরি করতে পারেন!',
    stepLabels: ['One workflow', 'Network of agents', 'Opportunities 1–2', 'Opportunities 3–4', 'Opportunities 5–6'],
    question: 'আপনি কি একটি AI Agent বানাবেন, নাকি একাধিক Agent-এর একটি Ecosystem তৈরি করবেন?',
    notes: [
      'একটি Workflow থেকে শুরু, Skill বাড়লে Multi-Agent System।',
      'Orchestrator ও Human Oversight — জটিল System-এ Control জরুরি।',
    ],
  },
  {
    id: 28, chapter: 6, title: 'Is AI Automation Difficult to Learn?', icon: GraduationCap, Component: Slide28, steps: 5,
    hook: 'Coding জানেন না? তাহলে কি AI Automation শিখতে পারবেন না?',
    stepLabels: ['Level 1', 'Level 2', 'Level 3', 'Level 4', 'Coding message'],
    question: 'আপনি কি Coding না জানার কারণে একটি নতুন Skill শেখা থেকে নিজেকে আটকে রাখবেন?',
    notes: [
      'Level 1 থেকেই কাজের জিনিস বানানো যায় — আজকের Demo-র মতো।',
      'সৎভাবে বলুন: Advanced কাজে JSON, API, Logic জানা অনেক সাহায্য করে।',
    ],
  },
  {
    id: 29, chapter: 6, title: 'Your 30-Day Challenge', icon: CalendarDays, Component: Slide29, steps: 5,
    hook: 'আগামী ৩০ দিনে আপনি নিজের হাতে কী তৈরি করতে পারবেন?',
    stepLabels: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Day 30 goal'],
    question: '৩০ দিন পর নিজের হাতে তৈরি কোন Project-টি দেখাতে চাইবেন?',
    notes: [
      'প্রতিদিন ১–২ ঘণ্টা — ধারাবাহিকতাই মূল।',
      'Week 3-এর Project-গুলো Portfolio-তে Demo Video সহ রাখুন।',
    ],
  },
  /* ===== CHAPTER 07 ===== */
  {
    id: 30, chapter: 7, title: 'The Choice Is Yours', icon: Flag, layout: 'hero', Component: Slide30, steps: 6,
    hook: 'আপনার সামনে এখন দুটি রাস্তা।',
    stepLabels: ['Path A: manual', 'Path B: intelligent', 'AI is not just a tool', 'Not just a trend', 'A new way of working', 'Final headline'],
    question: 'আপনি কি পরিবর্তনের জন্য অপেক্ষা করবেন, নাকি পরিবর্তনের অংশ হবেন?',
    notes: [
      'ধীরে, নাটকীয়ভাবে প্রতিটি লাইন Reveal করুন।',
      'শেষ Headline-এর পর কয়েক সেকেন্ড চুপ থাকুন, তারপর প্রশ্ন।',
      'ধন্যবাদ জানিয়ে Q&A বা Bonus Activity-তে যান (Overview → Bonus)।',
    ],
  },
  /* ===== BONUS ===== */
  {
    id: 31, chapter: 0, bonus: true, title: 'Can You Find the Automation Opportunity?', icon: Gamepad2, Component: SlideBonus, steps: 1,
    hook: 'এই Business-এ কোন কাজটি Automate করা যায়? খুঁজে বের করুন!',
    stepLabels: ['Pick a business (then use on-screen buttons)'],
    question: 'আজকের Activity থেকে কোন Automation Idea-টি আপনি সবার আগে বাস্তবে চেষ্টা করবেন?',
    notes: [
      'একটি Business বেছে নিন। Problem দেখান, তারপর Audience-কে জিজ্ঞেস করুন।',
      'উত্তরগুলো Input Box-এ লিখে যোগ করুন — উত্তর আগে থেকে Reveal হবে না।',
      'Solution ও ছোট Workflow দেখিয়ে Audience-এর Idea-র সাথে তুলনা করুন।',
    ],
  },
];

/** Index of the last slide in the linear presentation (the bonus slide sits after it). */
export const LAST_LINEAR = slides.findIndex((s) => s.bonus) - 1;
