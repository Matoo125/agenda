export const formats = ['All', 'Knowledge', 'Signal', 'Case', 'Tool', 'Essay', 'Q&A'] as const;
export const collections = ['General', 'AI for Human Flourishing', 'Deeply Human Summit'] as const;
export type Note = {
  slug: string; type: Exclude<typeof formats[number], 'All'>; theme: string; sector: string; audience: string;
  title: string; summary: string; why: string; body: string; question: string;
  sourceTitle: string; sourceUrl: string; related: string[]; accent: string;
  status: 'draft' | 'review' | 'published'; date: string; collection: string; download?: string;
};
export const seedNotes: Note[] = [
  {
    slug: 'ai-and-human-agency', type: 'Signal', theme: 'AI & society', sector: 'Technology', audience: 'Designers & innovators',
    title: 'What would AI look like if human agency came first?',
    summary: 'A flourishing lens starts with the capacities, choices and relationships a technology makes possible.',
    why: 'A design brief can make room for human judgement before a tool becomes embedded in everyday life.',
    body: 'UNESCO’s Recommendation on the Ethics of Artificial Intelligence places human dignity, oversight and the living world within the same ethical frame. It gives organisations a useful starting point for asking what responsible AI is for.\n\nOur interpretation: a flourishing approach should consider whether a person can understand a recommendation, challenge it and act without it. Efficiency is one outcome; the ability to learn and exercise judgement deserves attention too.\n\nTry this in a product conversation. Describe a task before and after AI is introduced. Identify which human capabilities are strengthened, which may diminish, and whose experience has been left out. Invite the people doing that task to revise the design brief.',
    question: 'After six months of using this tool, what should people be more capable of doing?',
    sourceTitle: 'UNESCO · Recommendation on the Ethics of AI', sourceUrl: 'https://www.unesco.org/en/artificial-intelligence/recommendation-ethics',
    related: ['flourishing-conversation-guide', 'learning-for-possibility'], accent: 'coral', status: 'published', date: '2026-09-07', collection: 'AI for Human Flourishing',
  },
  {
    slug: 'measuring-a-flourishing-life', type: 'Knowledge', theme: 'Flourishing science', sector: 'Research & policy', audience: 'Leaders & practitioners',
    title: 'A fuller picture of what it means to do well',
    summary: 'The Global Flourishing Study invites a wider conversation about progress, purpose and the conditions of a good life.',
    why: 'What an institution pays attention to shapes the questions it asks and the decisions it makes.',
    body: 'The Global Flourishing Study follows more than 200,000 people across 22 countries, with five years of planned data collection. Led in collaboration by Harvard, Baylor, Gallup and the Center for Open Science, it considers wellbeing alongside social, economic, health and life-course factors.\n\nOur reading: the value for practitioners begins with a broader question set. Alongside performance, ask about meaning, relationships and the conditions that allow people to contribute. A measure is a starting point for listening, rather than a complete account of a life.\n\nUse the research to inform a conversation with your community. Keep cultural context visible and distinguish an observed association from evidence that a particular intervention caused an improvement.',
    question: 'What matters to the people in your organisation that your current definition of success cannot see?',
    sourceTitle: 'Human Flourishing Program at Harvard · Global Flourishing Study', sourceUrl: 'https://hfh.fas.harvard.edu/global-flourishing-study',
    related: ['flourishing-conversation-guide', 'what-flourishing-means'], accent: 'sage', status: 'published', date: '2026-09-07', collection: 'General',
  },
  {
    slug: 'learning-for-possibility', type: 'Knowledge', theme: 'Agency & learning', sector: 'Education', audience: 'Educators & learners',
    title: 'Learning to find a direction of your own',
    summary: 'The OECD Learning Compass offers a useful way to think about agency, responsibility and shared wellbeing.',
    why: 'An educational experience can help people participate in shaping a future, as well as prepare for it.',
    body: 'The OECD Learning Compass 2030 describes an aspirational framework for education, bringing student agency and wellbeing together with knowledge, skills, attitudes and values. Its compass metaphor asks how learners can navigate unfamiliar situations and find a responsible direction.\n\nOur interpretation: agency needs opportunities to practise. Give learners a consequential question, room to make choices and a way to reflect on what happens. The environment matters as much as the individual’s confidence.\n\nFor a learning designer, a useful first move is to review who sets the questions, who can change the process and whose definition of a good outcome counts. Invite learners into that review. The framework is an orientation for local design, rather than evidence that a specific programme has worked.',
    question: 'Where could learners make a real decision, with support to understand its consequences?',
    sourceTitle: 'OECD · Learning Compass 2030', sourceUrl: 'https://www.oecd.org/en/data/tools/oecd-learning-compass-2030.html',
    related: ['ai-and-human-agency', 'hip-academy'], accent: 'ochre', status: 'published', date: '2026-09-07', collection: 'General',
  },
  {
    slug: 'flourishing-conversation-guide', type: 'Tool', theme: 'Flourishing in practice', sector: 'Work & organisations', audience: 'Leaders & practitioners',
    title: 'Six questions to open a flourishing conversation',
    summary: 'A 30-minute guide for turning a broad ambition into a shared question and a small next step.',
    why: 'A shared definition becomes useful when people can connect it to an experience, a decision and a possible action.',
    body: 'Bring together three to eight people whose perspectives differ. Leave space for lived experience and disagreement. Ask one person to capture the language participants actually use.\n\n1. Meaning · What would doing well look and feel like here, for the people involved?\n\n2. Conditions · What helps that happen, and what gets in the way?\n\n3. Voice · Who is affected by our decisions but missing from this conversation?\n\n4. Possibility · Which capability, relationship or overlooked resource could open a new path?\n\n5. Experiment · What is one small, reversible step we could take together?\n\n6. Learning · What would we notice, and when will we come back to listen?\n\nSpend five minutes on each question. End with a named next step and a time to revisit it. This is an original Agenda:Flourishing conversation resource, not a validated assessment or scoring instrument.',
    question: 'Which question would change the next meeting you are part of?',
    sourceTitle: '', sourceUrl: '', related: ['measuring-a-flourishing-life', 'ai-and-human-agency'], accent: 'violet', status: 'published', date: '2026-09-07', collection: 'General', download: '/resources/flourishing-conversation-guide.html',
  },
  {
    slug: 'hip-academy', type: 'Case', theme: 'Learning by design', sector: 'Education', audience: 'Educators & learners',
    title: 'Hip Academy: learning through places and people',
    summary: 'A founder-led practice connecting experiential learning, life design and human flourishing.',
    why: 'A learning journey can bring unfamiliar perspectives into contact and help people see new ways to contribute.',
    body: 'Hip Academy describes an approach to experiential learning that connects human flourishing, design and personal contribution. Its work brings educators together with people who shape places and experiences, including architects and location specialists.\n\nThe case opens a practical design question: what happens when the setting, the participants and their encounters are treated as part of the curriculum? For Agenda:Flourishing, it is an example of the connective role that an ecosystem architect can play.\n\nThis is a founder-linked practice profile based on Hip Academy’s own account. It is not an independent evaluation of programme outcomes. The next useful evidence would be participants’ accounts of what changed, alongside the conditions that supported or limited that change.',
    question: 'Which place or person outside your usual field could change a learning experience you are designing?',
    sourceTitle: 'Hip Academy · Human impact pathways', sourceUrl: 'https://hip.academy/',
    related: ['learning-for-possibility', 'flourishing-conversation-guide'], accent: 'moss', status: 'published', date: '2026-09-07', collection: 'General',
  },
  {
    slug: 'what-flourishing-means', type: 'Q&A', theme: 'Human possibility', sector: 'Communities & culture', audience: 'Everyone',
    title: 'What does flourishing mean in my context?',
    summary: 'Start with the lives people want to be able to lead, and the conditions that make those lives possible.',
    why: 'A question becomes easier to act on when it belongs to a real group of people in a particular place.',
    body: 'There is no single short answer that does justice to every life, organisation or community. On this platform, flourishing is a way of asking how people and the living world can do well together. It connects personal possibility with the relationships and systems that support it.\n\nBegin close to experience. Ask what gives people a sense of purpose, belonging and capacity to act. Then look outward: whose work, care, resources or ecosystems make that possible? Where do the costs land?\n\nMake your first definition provisional. Use it to guide one conversation or experiment, then revise it with the people affected. That is how a broad agenda can become a useful practice.',
    question: 'Who needs to help define what doing well means here?',
    sourceTitle: '', sourceUrl: '', related: ['flourishing-conversation-guide', 'measuring-a-flourishing-life'], accent: 'blue', status: 'published', date: '2026-09-07', collection: 'General',
  },
];
export const practices = [
  { title: 'Ecosystem opportunity mapping', text: 'Reveal missing voices, overlooked assets and unexpected relationships.', outputs: 'An ecosystem map, a diagnosis of the gaps, a shortlist of unexpected partners and the next conversations to have.' },
  { title: 'Flourishing strategy', text: 'Translate flourishing into principles, priorities and practical pathways.', outputs: 'A definition that belongs to your context, decision criteria, opportunity areas and a strategic pathway.' },
  { title: 'Collaborative journey design', text: 'Give people a structure through which to imagine, learn and act together.', outputs: 'A journey architecture with participants, shared questions, experiences, partner roles and learning loops.' },
  { title: 'Ecosystem convening', text: 'Bring the right people around a question worth working on together.', outputs: 'Stakeholder curation, gathering design, facilitation, sense-making and a synthesis of the opportunities.' },
  { title: 'Capability building', text: 'Equip educators, leaders and practitioners to apply flourishing in everyday work.', outputs: 'Learning experiences, train-the-trainer programmes and practical frameworks for agency, engagement and impact.' },
  { title: 'Pilots & prototypes', text: 'Frame an experiment and connect the partners who can build and test it.', outputs: 'A pilot brief, a learning question, specialist partner roles and a process for gathering and interpreting evidence.' },
];
export const steps = [
  ['Listen', 'Begin with ambitions, constraints and lived experience.'],
  ['Reveal', 'Make patterns, gaps and overlooked assets visible.'],
  ['Reimagine', 'Open up different perspectives and possible futures.'],
  ['Design', 'Give the shared question a structure and a pathway.'],
  ['Connect', 'Bring unexpected people and disciplines together.'],
  ['Steward', 'Sustain trust, purpose and learning as partners act.'],
];
