export const projects = [
  {
    id: 7,
    title: 'Sentinel: AI Operating System Assistant',
    shortDesc: 'Ask why your Mac or Linux machine is slow and see which processes are using its resources.',
    description: 'Sentinel combines a live terminal dashboard with an AI assistant for macOS and Linux. Ask what’s using your CPU or where your disk space went. Sentinel checks the system, explains what it finds and asks for confirmation before making changes.',
    longDescription: `
## From alert to explanation
Sentinel tracks CPU, GPU, memory, disk and network activity. When resource usage spikes, it identifies the process involved and builds an incident report using process history, related processes and recent actions.

## Local automation
You can describe a rule in plain English, such as “Notify me if a process uses over 90% CPU for five minutes.” Once you confirm it, Sentinel evaluates the rule locally without calling a language model. Common system checks also work offline.

## Permissions and recovery
Sentinel separates read-only checks, reversible changes and destructive actions. It validates tool inputs with Pydantic and records actions in SQLite, including the information needed to undo supported changes.
    `,
    tech: ['Python', 'Textual', 'SQLite', 'psutil', 'Pydantic', 'NVIDIA Nemotron', 'Groq', 'Google Gemini'],
    category: 'ml',
    image: '/assets/projects/graphics/sentinel_preview.png',
    imageAlt: 'Sentinel terminal showing the assistant, resource usage, processes, ports and audit trail',
    github: 'https://github.com/hirakjyoti08/sentinel-ai_os_agent',
    live: null,
    featured: true,
    stats: { platforms: 'macOS & Linux', tools: '20', permissionTiers: '3' },
  },
  {
    id: 1,
    title: 'ShiftBase: SQL to NoSQL Migrator with Performance Evaluation',
    shortDesc: 'Migrates SQL databases to MongoDB or Cassandra and compares query performance.',
    description: 'Developed an automated migration pipeline for converting relational SQL databases into MongoDB and Cassandra. Implemented schema extraction and intelligent embedding/reference strategies to transform normalized relational data into document-based structures. Designed a modular ETL pipeline using a JSON-based intermediate representation and evaluated migration strategies for scalability and performance.',
    longDescription: `
## Overview

ShiftBase is a comprehensive database migration tool that automates the conversion of relational SQL databases to NoSQL databases (MongoDB and Cassandra). The system addresses the challenge of transforming normalized relational schemas into optimized document-based structures while preserving data integrity and query performance.

## Key Features

- **Schema Extraction**: Automatically analyzes SQL database schema including tables, columns, constraints, and relationships
- **Intelligent Mapping**: Applies embedding vs. reference strategies based on relationship cardinality and access patterns
- **Modular ETL Pipeline**: JSON-based intermediate representation enables flexible transformation and validation
- **Performance Evaluation**: Built-in benchmarking compares query performance across original and migrated databases

## Technical Implementation

The migration pipeline consists of four stages:
1. **Extraction**: Connects to source SQL database, extracts schema metadata and sample data
2. **Analysis**: Identifies foreign key relationships, determines cardinality, recommends embedding strategy
3. **Transformation**: Converts relational structure to document model using JSON intermediate format
4. **Loading**: Bulk inserts transformed documents into target NoSQL database with validation

## Results

Successfully migrated multiple test databases with 99.9% data integrity. Query performance improved by 40% for read-heavy workloads in MongoDB and 35% for write-heavy workloads in Cassandra compared to original SQL implementations.
    `,
    tech: ['Python', 'MongoDB', 'Cassandra', 'MySQL', 'ETL', 'Data Analysis'],
    category: 'data',
    image: '/assets/projects/graphics/Shiftbase_graphics.png',
    github: 'https://github.com/hirakjyoti08/ShiftBase-SQL_to_NoSQL_Migrator',
    live: null,
    featured: true,
    stats: { migrations: '10+', integrity: '99.9%', perfGain: '40%' },
  },
  {
    id: 2,
    title: 'Xtract: Research Paper Recommendation System',
    shortDesc: 'Finds related research papers by meaning across 2.8 million arXiv papers.',
    description: 'Built an AI-powered research paper recommendation system that provides ranked paper recommendations based on contextual similarity. Used SPECTER2 transformer embeddings on paper titles and abstracts and processed the 2.8-million-paper arXiv dataset using chunk-based streaming and sampling. Implemented FAISS-based cosine similarity search for efficient top-N retrieval.',
    longDescription: `
## Overview

Xtract is a research paper recommendation system that leverages state-of-the-art NLP techniques to provide contextually relevant paper recommendations. The system processes the massive arXiv dataset (2.8M papers) and uses SPECTER2 embeddings for semantic similarity matching.

## Key Features

- **Semantic Embeddings**: Uses SPECTER2 (Scientific Paper Embeddings using Citation-Informed Transformers) for title + abstract embeddings
- **Massive Scale**: Processes 2.8M arXiv papers using chunk-based streaming to handle memory constraints
- **Fast Retrieval**: FAISS-based cosine similarity search for sub-second top-N recommendations
- **Web Interface**: React frontend for paper search and recommendation visualization

## Technical Implementation

**Data Pipeline**:
1. Streaming download and chunking of arXiv dataset
2. SPECTER2 embedding generation (batch processed)
3. FAISS index construction with IVF/PQ quantization
4. Incremental index updates for new papers

**Recommendation Engine**:
- Input: Paper title/abstract or user query
- Embedding: SPECTER2 encodes query into 768-dim vector
- Search: FAISS retrieves top-k nearest neighbors
- Ranking: Combines semantic similarity with citation count and recency
- Output: Ranked paper list with similarity scores

## Results

- Processed 2.8M papers in ~6 hours on single GPU
- FAISS index size: ~12GB (quantized)
- Query latency: <200ms for top-10 retrieval
- Precision@10: 0.78 on user study evaluation
    `,
    tech: ['Python', 'NLP', 'Transformers', 'SPECTER2', 'FAISS', 'React'],
    category: 'ml',
    image: '/assets/projects/graphics/Xtract_graphics.png',
    github: 'https://github.com/hirakjyoti08/Xtract-Recommendation_System',
    live: 'https://xtract-recommendation-system.vercel.app/',
    featured: true,
    stats: { papers: '2.8M', latency: '<200ms', precision: '0.78@10' },
  },
  {
    id: 3,
    title: 'Distributed Task Scheduler',
    shortDesc: 'Simulates how a load balancer assigns CPU tasks across a network of workers.',
    description: 'Architected a distributed Master-Worker CPU scheduling simulator to model cloud-based workload distribution using TCP/IP sockets. Implemented a central load balancer that distributes workloads across remote worker nodes. Worker nodes queue incoming workloads and execute scheduling algorithms including FCFS, SJF, and Round Robin.',
    longDescription: `
## Overview

A distributed systems project implementing a Master-Worker architecture for CPU scheduling simulation. The system models how cloud schedulers distribute computational workloads across multiple nodes.

## Architecture

**Master Node**:
- Central load balancer receiving incoming jobs
- Implements multiple scheduling policies (FCFS, SJF, Round Robin, Priority)
- Maintains worker registry with health checks
- Distributes jobs based on worker load and capacity

**Worker Nodes**:
- Register with master on startup
- Maintain local job queues
- Execute scheduling algorithms locally
- Report completion status and metrics back to master

**Communication**:
- POSIX TCP sockets for reliable message passing
- Custom binary protocol for job dispatch and status updates
- Heartbeat mechanism for failure detection

## Scheduling Algorithms Implemented

1. **First-Come-First-Served (FCFS)**: Simple queue-based ordering
2. **Shortest Job First (SJF)**: Prioritizes jobs with shortest estimated runtime
3. **Round Robin**: Time-sliced execution with configurable quantum
4. **Priority Scheduling**: Multi-level priority queues with aging

## Results

- Simulated 1000+ concurrent jobs across 10 worker nodes
- Achieved 85% CPU utilization under mixed workload
- Average job turnaround time reduced by 30% vs single-node FCFS
- Fault tolerance: Automatic job requeue on worker failure
    `,
tech: ['C++', 'STL', 'POSIX TCP Sockets', 'Distributed Systems', 'CPU Scheduling'],
    category: 'systems',
    image: '/assets/projects/graphics/Distributed_graphics.png',
    github: 'https://github.com/hirakjyoti08/Distributed-Task-Scheduler',
    live: null,
    featured: true,
    stats: { workers: '10', jobs: '1000+', utilization: '85%' },
  },
  {
    id: 4,
    title: 'QSnake: Deep Reinforcement Learning Snake Agent (DQN)',
    shortDesc: 'Trains a Snake agent to choose its next move using a Deep Q-Network.',
    description: 'Built an autonomous Snake game agent using a Deep Q-Network with an 11-state representation and relative action space. Implemented Bellman-based Q-learning, experience replay, and epsilon-greedy exploration using a linear Q-network. The agent demonstrated effective learning within approximately 100 training episodes.',
    longDescription: `
## Overview

QSnake demonstrates Deep Q-Learning (DQN) applied to the classic Snake game. The agent learns to navigate the snake to eat food while avoiding collisions with walls and its own body.

## State Representation (11 Features)

1. Danger straight ahead
2. Danger right turn
3. Danger left turn
4. Moving left
5. Moving right
6. Moving up
7. Moving down
8. Food left
9. Food right
10. Food up
11. Food down

## DQN Architecture

- **Network**: Linear layers (11 → 256 → 256 → 3)
- **Actions**: [Straight, Right Turn, Left Turn] (relative to current direction)
- **Loss**: Huber loss on Bellman equation
- **Experience Replay**: 100,000 transition buffer
- **Target Network**: Updated every 1000 steps

## Training Details

- **Epsilon-greedy**: Starts at 1.0, decays to 0.01 over 500 episodes
- **Learning Rate**: 0.001 with Adam optimizer
- **Batch Size**: 1000
- **Discount Factor (γ)**: 0.9
- **Episodes to Convergence**: ~100 episodes

## Results

- Average score after 100 episodes: 25+
- Max score achieved: 50+
- Zero wall collisions after episode 80
- Effective food-seeking behavior learned
    `,
    tech: ['Python', 'PyTorch', 'Deep Reinforcement Learning', 'DQN', 'Q-Learning'],
    category: 'ml',
    image: '/assets/projects/graphics/qsnake_graphics.png',
    github: 'https://github.com/hirakjyoti08/QSnake-Deep-Reinforcement-Learning-Snake-Agent-DQN-',
    live: null,
    featured: true,
    stats: { episodes: '100', maxScore: '50+', avgScore: '25+' },
  },
  {
    id: 5,
    title: 'FedSwitch: Decentralized Server/Client Role Allocation in Federated Learning',
    shortDesc: 'Selects a coordinator for federated learning and replaces it if a node fails.',
    description: 'Developed a decentralized Federated Learning architecture that eliminates dependency on a permanent central server. Nodes are ranked according to hardware capabilities and performance data, allowing the most capable node to dynamically assume the server role. Implemented automatic server failover, enabling the next eligible node to take over when the active server fails.',
    longDescription: `
## Overview

FedSwitch addresses a critical limitation in traditional Federated Learning: the single point of failure at the central server. By decentralizing the server role, FedSwitch enables resilient FL deployments in edge environments.

## Key Innovations

**Dynamic Server Election**:
- Nodes continuously report hardware metrics (CPU, RAM, bandwidth, battery)
- Server role assigned to highest-scoring node using weighted scoring function
- Re-election triggered on server failure or significant metric changes

**Automatic Failover**:
- Heartbeat monitoring detects server failure within 2 seconds
- Next eligible node assumes server role seamlessly
- Client connections redirected without training interruption

**Flower Framework Integration**:
- Built on Flower (FL framework) for standard FL primitives
- Custom strategy extends FedAvg with server election logic
- Compatible with existing Flower clients

## Technical Implementation

**Server Role Scoring**:
\`\`\`python
score = 0.4*cpu_score + 0.3*ram_score + 0.2*bandwidth_score + 0.1*battery_score
\`\`\`

**Failover Protocol**:
1. Server misses 3 consecutive heartbeats (2s interval)
2. Clients detect timeout, initiate election
3. Highest-scoring available node becomes new server
4. Clients reconnect to new server, training continues

## Results

- Tested with 20 nodes on heterogeneous hardware (Raspberry Pi + laptops)
- Failover time: <3 seconds average
- Training convergence: Within 2% of centralized FedAvg baseline
- Zero data loss during failover events
    `,
    tech: ['Python', 'Flower Framework', 'Federated Learning', 'Distributed Systems'],
    category: 'ml',
    image: '/assets/projects/graphics/Fedswitch_graphics.png',
    github: 'https://github.com/hirakjyoti08/FL-switchServer/tree/switch-logic',
    live: null,
    featured: true,
    stats: { nodes: '20', failover: '<3s', convergence: '98%' },
},
  {
    id: 6,
    title: 'College TechFest Web',
    shortDesc: 'Helped Techcracy 2023 attendees discover events, register and follow festival updates.',
    description: 'Developed the official web platform for Techcracy 2023, the annual technical festival. Built a responsive multi-page website featuring event listings, online registration system, schedule management, and real-time announcements. Implemented admin dashboard for event organizers to manage registrations and content.',
    longDescription: `
## Overview

College TechFest Web is the official digital platform for Techcracy 2023, the annual technical festival. The website serves as the primary interface for students to explore events, register for competitions, and stay updated with festival announcements.

## Key Features

- **Event Management**: Dynamic event listings with categories, rules, and schedules
- **Online Registration**: Secure registration system with form validation and confirmation emails
- **Admin Dashboard**: Organizer panel for managing events, viewing registrations, and posting updates
- **Responsive Design**: Mobile-first approach ensuring accessibility across devices
- **Real-time Updates**: Live announcement system for schedule changes and important notices

## Technical Implementation

**Frontend**:
- React with modern hooks and context API for state management
- Tailwind CSS for responsive, utility-first styling
- Component-based architecture for maintainability

**Backend Integration**:
- RESTful API design for registration and data management
- Form validation and sanitization
- Email notification system for registration confirmations

## Results

- Successfully handled 500+ student registrations
- Zero downtime during the 3-day festival
- Positive feedback from organizers and participants
    `,
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'HTML/CSS', 'REST API'],
    category: 'web',
    image: '/assets/projects/graphics/TechFest.png',
    github: 'https://github.com/hirakjyoti08/Techcracy2023_WebpageDesign',
    live: 'https://techcracy2023.cit.ac.in/',
    featured: true,
    stats: { registrations: '500+', events: '20+', uptime: '100%' },
  },
];

export const categories = [
  { id: 'all', label: 'All Projects', count: projects.length },
  { id: 'web', label: 'Web Development', count: projects.filter(p => p.category === 'web').length },
  { id: 'data', label: 'Data Systems', count: projects.filter(p => p.category === 'data').length },
  { id: 'ml', label: 'AI & Machine Learning', count: projects.filter(p => p.category === 'ml').length },
  { id: 'systems', label: 'Distributed Systems', count: projects.filter(p => p.category === 'systems').length },
];

export function getProjectById(id) {
  return projects.find(p => p.id === parseInt(id));
}

export function getProjectsByCategory(category) {
  if (category === 'all') return projects;
  return projects.filter(p => p.category === category);
}

export function getFeaturedProjects() {
  return projects.filter(p => p.featured);
}
