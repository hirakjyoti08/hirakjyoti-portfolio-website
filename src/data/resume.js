import { certifications, education, experience } from './experience';

export const resumeData = {
  personal: {
    name: 'Hirakjyoti Talukdar',
    title: 'M.Tech in Computer Science and Engineering at NIT Delhi',
    email: 'work.hirakk@gmail.com',
    location: 'New Delhi, India',
    github: 'https://github.com/hirakjyoti08',
    linkedin: 'https://www.linkedin.com/in/hirakjyoti-talukdar/',
  },
  experience,
  education: education.filter(course => course.focus === 'Computer Science and Engineering'),
  certifications,
  skills: {
    'Programming languages': ['Python', 'C', 'C++', 'SQL'],
    'Data & systems': ['FAISS', 'ETL pipelines', 'Data modeling', 'Distributed systems', 'Git', 'Docker', 'SQLite', 'Flower'],
    'Machine learning & AI': ['RAG', 'Embeddings', 'NLP', 'Transformers', 'PyTorch', 'TensorFlow', 'Scikit-learn', 'CNNs', 'Model optimization'],
    'Generative AI': ['LLMs', 'Prompt engineering', 'Function calling', 'LLM APIs', 'Retrieval', 'Semantic search'],
  },
  research: {
    title: 'Physically-Constrained Optical Flow and Attention-Weighted Spatial Aggregation for Vision-Based Traffic Congestion Detection',
    venue: 'Accepted at CVIP 2026 · NIT Calicut',
    summary: 'Combined physically constrained optical flow with vehicle detection to estimate speed. Weighted vehicles by type and used attention to score congestion in each lane.',
    results: 'Across 100 UA-DETRAC sequences, the method reduced mean absolute error by 65.2% with correct tracking and 89.7% during tracking failures. Coverage increased by 11.35%.',
  },
  projects: [
    {
      id: 7,
      name: 'Sentinel',
      description: 'Built an AI assistant that turns natural language requests into system operations using 12 tools. Added real-time telemetry, permission checks, confirmation prompts, undo and a SQLite audit log.',
      tech: ['Python', 'LLM APIs', 'Function calling', 'Textual', 'SQLite'],
    },
    {
      id: 1,
      name: 'ShiftBase',
      description: 'Built an ETL pipeline that converts SQL data into MongoDB and Cassandra records. Used a shared JSON format to compare how embedding and referencing related data affected performance and scalability.',
      tech: ['Cassandra', 'MongoDB', 'MySQL', 'PySpark'],
    },
    {
      id: 2,
      name: 'Xtract',
      description: 'Built a research paper recommender using SPECTER2 embeddings and FAISS similarity search. Streamed 2.8 million arXiv records and sampled 200,000 papers for experiments.',
      tech: ['Python', 'NLP', 'Transformers', 'FAISS', 'React'],
    },
  ],
  achievements: [
    'Led website development and social media outreach for the college tech festival.',
    'Won an intra-college AI hackathon.',
    'Earned a 10 in Design and Analysis of Algorithms, Automata Theory, Computer Networks, NLP and Advanced Algorithms during my bachelor’s degree.',
  ],
};
