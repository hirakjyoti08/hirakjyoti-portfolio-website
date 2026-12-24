// The order of each step matches the layers in the architecture view.
export const stories = {
  7: {
    color: '#38daba', category: 'AI system assistant',
    intro: 'Meet your Mac or Linux terminal assistant. Ask what’s slowing you down and see exactly where your resources go.',
    demo: 'Balance the load', guide: 'Drag a process onto the CPU or tap its name to start or stop it. Check the console to see the effect on memory and disk space.',
    steps: [
      ['Assistant', 'Ask a question', 'The terminal accepts plain English. The assistant selects a system tool and checks its inputs with Pydantic.'],
      ['Telemetry', 'Inspect the system', 'Local tools read resource usage and process history to explain which program caused a spike.'],
      ['Approval', 'Confirm changes', 'Sentinel asks for permission before making changes. SQLite keeps an audit trail and recovery data for reversible operations.'],
    ],
  },
  1: {
    color: '#62aeff', category: 'Database migration',
    intro: 'Move relational data into MongoDB or Cassandra. Follow the records from SQL tables to their new home.',
    demo: 'Move the data', guide: 'Choose a target and migrate a sample customer with two orders. Compare how each database stores the same relationship.',
    steps: [
      ['SQL schema', 'Read the schema', 'ShiftBase extracts tables, columns and foreign keys to identify how the source records fit together.'],
      ['Mapping', 'Reshape the records', 'Relationship counts and query patterns guide which records to embed or reference in an intermediate JSON model.'],
      ['NoSQL', 'Load and compare', 'The pipeline writes batches to the target, validates the result and benchmarks queries against the source.'],
    ],
  },
  2: {
    color: '#b194ff', category: 'Semantic search',
    intro: 'Discover research by meaning. Xtract uses scientific text embeddings to connect related papers across 2.8 million arXiv records.',
    demo: 'Explore a topic', guide: 'Choose a topic or select a point in the constellation. This small, illustrative index shows how related ideas cluster together.',
    steps: [
      ['Papers', 'Read in batches', 'Streaming titles and abstracts in smaller batches keeps the full arXiv collection out of memory.'],
      ['Embeddings', 'Encode meaning', 'SPECTER2 turns each title and abstract into a vector of 768 numbers so related concepts sit close together.'],
      ['Neighbors', 'Find close matches', 'FAISS searches the vector index for similar papers, then the recommendation engine ranks the candidates.'],
    ],
  },
  3: {
    color: '#37d4db', category: 'Distributed systems',
    intro: 'Watch a load balancer send work across a network. Each worker schedules its own queue of CPU tasks.',
    demo: 'Dispatch jobs', guide: 'Send nine sample jobs to three workers. Change the scheduling policy to compare the order of execution in each queue.',
    steps: [
      ['Dispatcher', 'Accept jobs', 'The master receives jobs over TCP and checks which workers are connected and ready.'],
      ['Workers', 'Balance the load', 'The master accounts for capacity and current load when it distributes tasks across the network.'],
      ['Queues', 'Run local queues', 'Each worker schedules its jobs locally and reports completions. If a worker fails, unfinished tasks return to the queue.'],
    ],
  },
  4: {
    color: '#4fc4ff', category: 'Reinforcement learning',
    intro: 'Can a neural network learn to play Snake? QSnake learns when to turn, chase food and avoid its own tail.',
    demo: 'Take the controls', guide: 'Use the arrow keys or tap a direction to play. Auto play follows a simple pathfinding rule. The project’s trained DQN runs in Python.',
    steps: [
      ['Vision', 'Observe the board', 'Eleven inputs describe nearby danger, the current direction and where the food is relative to the head.'],
      ['Network', 'Score each move', 'A neural network with two hidden layers estimates the future reward of going straight, turning left or turning right.'],
      ['Reward', 'Learn from play', 'The agent stores transitions and replays batches of experience to update its predictions after every round.'],
    ],
  },
  5: {
    color: '#9398ff', category: 'Federated learning',
    intro: 'Keep federated learning running when the coordinator goes offline. Watch the network elect a replacement.',
    demo: 'Test a failure', guide: 'Take the coordinator offline or toggle any node. The highest-scoring available device takes over in this sample network.',
    steps: [
      ['Clients', 'Score devices', 'Each device reports CPU, memory, bandwidth and battery capacity. A weighted score estimates its suitability to coordinate training.'],
      ['Election', 'Choose a coordinator', 'The highest-scoring available device aggregates local model updates while the others continue as clients.'],
      ['Failover', 'Reconnect clients', 'Missed heartbeats trigger another election. Clients redirect their updates to the new coordinator.'],
    ],
  },
  6: {
    color: '#ffab77', category: 'Festival platform',
    intro: 'Explore Techcracy 2023, a three-day college festival. Discover competitions, plan a schedule and register from any device.',
    demo: 'Plan a festival day', guide: 'Explore a sample festival schedule and save events to a personal lineup. This preview keeps your choices here and submits no registrations.',
    steps: [
      ['Events', 'Discover events', 'The responsive React interface groups events by category and displays rules, times and locations.'],
      ['Registration', 'Reserve a place', 'The registration form validates entries and sends them to the festival API for confirmation.'],
      ['Updates', 'Follow changes', 'Organizers manage sign-ups through a dashboard and publish schedule changes for attendees.'],
    ],
  },
};
