# TripMate_AI_Agent

# ✈️ TripMate AI Agent

### Your Intelligent AI-Powered Travel Planning Assistant

TripMate AI Agent is an intelligent, AI-powered travel planning application designed to simplify the travel planning process. It uses a multi-agent architecture powered by LangGraph to understand user requirements, coordinate specialized agents, and generate personalized travel plans.

Instead of manually searching for flights, hotels, and destinations, users can interact with an AI travel assistant that helps organize their entire journey through a conversational interface.

---

## 🚀 Project Overview

Planning a trip often requires searching across multiple platforms for flights, accommodations, destinations, and travel itineraries.

TripMate solves this problem using an AI-driven multi-agent system where different specialized agents collaborate to handle different stages of travel planning.

The system uses an intelligent routing mechanism to determine which agent should handle a particular task and manages the workflow through conditional edges in LangGraph.

### 🎯 Key Objectives

- Automate travel planning using AI agents.
- Provide flight-related information.
- Assist users with hotel searches.
- Generate personalized travel itineraries.
- Maintain conversational context using PostgreSQL.
- Coordinate multiple specialized agents through LangGraph.
- Provide a scalable backend using FastAPI.

---

## 🏗️ System Architecture

TripMate follows a multi-agent architecture orchestrated using LangGraph.

### Agent Workflow

```text
             User Input
                 |
                 v
          Router Agent
                 |
        Conditional Routing
                 |
        +--------+--------+
        |        |        |
        v        v        v
     Flight    Hotel   Itinerary
     Agent     Agent     Agent
        |        |        |
        +--------+--------+
                 |
                 v
          Response Agent
                 |
                 v
           Final Response
                 |
                 v
               User
```

### Specialized Agents

| Agent | Responsibility |
|---|---|
| Router Agent | Understands user requests and determines the appropriate workflow. |
| Flight Agent | Handles flight-related queries and flight information. |
| Hotel Agent | Handles hotel-related travel requirements. |
| Itinerary Agent | Generates structured travel itineraries. |
| Response Agent | Combines agent outputs into a meaningful response. |

---

## ⚙️ Technology Stack

### Backend Development
- Python
- FastAPI
- Pydantic

### AI & Multi-Agent Framework
- LangChain
- LangGraph
- Mistral LLM

### Database & Memory
- PostgreSQL
- Persistent conversational memory
- `trip_memory` database configuration

### External APIs & Tools
- AviationStack API – Flight information.
- Tavily API – Web search and information retrieval.
- airportsdata – Airport information.
- pycountry – Country-related information.

### Development Tools
- Git
- GitHub
- VS Code
- Python Virtual Environment

---

## ✨ Core Features

### 1. Multi-Agent Architecture
Uses multiple specialized AI agents to divide complex travel-planning tasks into smaller, manageable operations.

### 2. Intelligent Routing
LangGraph-based conditional routing determines which agent should process the user's request.

### 3. Flight Information
Integrates AviationStack to retrieve flight-related information.

### 4. Hotel Planning
Provides hotel-related assistance based on user travel requirements.

### 5. AI-Powered Itinerary Generation
Generates organized travel itineraries based on user preferences and travel requirements.

### 6. Conversational Memory
Uses PostgreSQL to maintain conversational information and support context-aware interactions.

### 7. REST API Backend
FastAPI provides API endpoints for communication between the application and its AI workflow.

---

## 📂 Project Structure

```text
TripMate_AI_Agent/
│
├── agent/
│   ├── router.py
│   ├── flight_agent.py
│   ├── hotel_agent.py
│   ├── itinerary_agent.py
│   └── response_agent.py
│
├── graph/
│   ├── graph.py
│   └── state.py
│
├── database/
│   └── memory.py
│
├── tools/
│   ├── flight_tools.py
│   ├── search_tools.py
│   └── hotel_tools.py
│
├── api/
│   └── main.py
│
├── .env.example
├── .gitignore
├── requirements.txt
└── README.md
```

*Note: The structure above illustrates the logical organization of the project. Adjust filenames and directories to match your actual repository.*

---

## 🛠️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/Ankan3579/TripMate_AI_Agent.git
```

```bash
cd TripMate_AI_Agent
```

### 2. Create a Virtual Environment

```bash
python -m venv .venv
```

Activate the environment:

**Windows:**

```bash
.venv\Scripts\activate
```

**Linux / macOS:**

```bash
source .venv/bin/activate
```

### 3. Install Dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

```env
MISTRAL_API_KEY=your_mistral_api_key

TAVILY_API_KEY=your_tavily_api_key

AVIATIONSTACK_API_KEY=your_aviationstack_api_key

DATABASE_URL=your_postgresql_connection_string
```

Replace the placeholder values with your actual API keys and database credentials.

**Important:** Never upload your `.env` file or expose API keys on GitHub.

### 5. Run the Application

Start the FastAPI server:

```bash
uvicorn api.main:app --reload
```

Access the API documentation:

```text
http://127.0.0.1:8000/docs
```

---

## 🔄 How It Works

1. The user provides travel requirements through the application.
2. The Router Agent analyzes the user's request.
3. LangGraph determines the appropriate execution path.
4. The Flight Agent, Hotel Agent, or Itinerary Agent handles the relevant task.
5. External APIs and search tools provide supporting information.
6. PostgreSQL maintains conversational memory.
7. The Response Agent generates the final response.
8. The result is returned to the user through the backend API.

---

## 🔮 Future Enhancements

The project can be extended with the following capabilities:

- [ ] React / Next.js frontend.
- [ ] Advanced personalized travel recommendations.
- [ ] Integration with additional flight and hotel booking APIs.
- [ ] Real-time booking capabilities.
- [ ] Vector database integration using pgvector.
- [ ] Enhanced conversational memory.
- [ ] Input and output guardrails for safer AI interactions.
- [ ] LangSmith integration for agent monitoring and debugging.
- [ ] User authentication and personalized travel profiles.

---

## 🧠 What I Learned

Building TripMate helped me explore and implement several important concepts in modern AI engineering:

- Multi-Agent System Design.
- Agent Orchestration using LangGraph.
- Conditional Edges and Workflow Routing.
- LLM Integration using LangChain.
- REST API Development using FastAPI.
- External API Integration.
- PostgreSQL-based Conversational Memory.
- State Management in AI Workflows.
- Building modular and scalable AI applications.

---

## 👨‍💻 Developer

**Ankan Paramanik**

AI Product Engineer | AI & Machine Learning Enthusiast | Full Stack Developer

- GitHub: [@Ankan3579](https://github.com/Ankan3579)
- 

---

## ⭐ Support

If you find this project interesting, consider giving the repository a star ⭐.

Your support motivates me to build more AI-powered applications!

---

**Built with ❤️ using Python, LangGraph, FastAPI, and AI.**

** Next thing that i will add security like guardrails , authentication , fallback mechanism and add more feature so  I will improve more and more , stay tuned.
