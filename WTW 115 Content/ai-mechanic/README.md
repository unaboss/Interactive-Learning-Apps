# 🤖 AI Mechanic — "Understand My Computer" Agent

An intelligent, local-first AI agent that acts as a mechanic for your PC. It understands your hardware, monitors your system, manages Docker containers, advises on AI models, and diagnoses issues — all running 100% locally with no data leaving your machine.

## 🧠 What It Does

| Capability | Description |
|---|---|
| 🖥️ **Hardware Intelligence** | Reads CPU, RAM, disk, GPU, temperatures, battery, network |
| 🐳 **Docker Management** | Lists containers, images, volumes; stops/restarts containers; checks logs |
| 🤖 **AI Tooling Expert** | Checks what Ollama models you can run, suggests the best model for your hardware |
| 🔍 **Issue Diagnosis** | Identifies bottlenecks, high resource usage, misconfigurations |
| 💡 **Recommendations** | Suggests upgrades, model choices, Docker best practices, performance fixes |

## 🛠️ Tech Stack

- **Python 3.9+** — Core language
- **LangChain + Ollama** — AI agent framework with local LLMs
- **psutil** — Cross-platform system monitoring
- **docker-py** — Docker Engine API
- **Ollama** — Run LLMs locally (llama3, mistral, etc.)

## 📦 Installation

### 1. Clone & Setup

```bash
cd ai-mechanic
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 2. Install Ollama (if not already)

```bash
# macOS/Linux
curl -fsSL https://ollama.com/install.sh | sh

# Windows: Download from https://ollama.com/download
```

### 3. Pull a local LLM

```bash
ollama pull llama3.2
# Or: ollama pull mistral
# Or: ollama pull gemma:2b
```

### 4. Run the AI Mechanic

```bash
python ai_mechanic.py
```

## 🎮 Usage

Start the agent and ask it anything about your computer:

```
🛠️  AI Mechanic — Your Personal PC Expert
     Type "exit" to quit
     Type "diagnose" for a full system health check
     Type "docker" to see Docker status
     Type "models" to check what AI models you can run
     Type "recommend" to get upgrade suggestions

You: Why is my computer so slow?
```

### Example Queries

- "What's using all my RAM?"
- "Why is my CPU running so hot?"
- "List all my Docker containers and their status"
- "Which AI model should I use for coding with 8GB VRAM?"
- "Diagnose my system" (runs full health check)
- "Stop all Docker containers"
- "How do I free up disk space?"
- "Is my GPU good enough for running Llama 3?"

## 🏗️ Architecture

```
User Query
    ↓
┌─────────────────────────────┐
│      AI Mechanic Agent       │
│   (LangChain ReAct Agent)    │
└─────────────────────────────┘
    ↓
┌────────────────────────────────────────────────────────┐
│                      Tools                              │
├─────────────────┬─────────────────┬────────────────────┤
│  System Tools   │  Docker Tools   │  AI/Ollama Tools   │
│  ┌───────────┐  │  ┌───────────┐  │  ┌──────────────┐  │
│  │ CPU Info  │  │  │ Containers│  │  │ Models List  │  │
│  │ RAM Info  │  │  │ Images    │  │  │ Model Recs   │  │
│  │ Disk Info │  │  │ Stop/Rest │  │  │ Hardware Fit │  │
│  │ GPU Info  │  │  │ Logs      │  │  │ VRAM Check   │  │
│  │ Sensors   │  │  │ Stats     │  │  │              │  │
│  │ Processes │  │  │           │  │  │              │  │
│  └───────────┘  │  └───────────┘  │  └──────────────┘  │
└─────────────────┴─────────────────┴────────────────────┘
    ↓
┌─────────────────────────────────────┐
│         Local LLM (via Ollama)       │
│    llama3.2 / mistral / gemma        │
└─────────────────────────────────────┘
```

## 🔧 Extending

Add new tools in `tools/`:

```python
# tools/my_tool.py
from langchain.tools import tool

@tool
def my_custom_tool(query: str) -> str:
    """Description of what this tool does"""
    return result
```

Registered in `ai_mechanic.py` under the `tools` list.

## 📁 Project Structure

```
ai-mechanic/
├── ai_mechanic.py          # Main agent entry point
├── requirements.txt        # Python dependencies
├── config.py               # Configuration (model, settings)
├── tools/
│   ├── __init__.py
│   ├── system_tools.py     # CPU, RAM, disk, GPU, sensors
│   ├── docker_tools.py     # Docker management
│   └── ollama_tools.py     # AI model analysis & recommendations
├── prompts.py              # Agent system prompts
└── README.md               # This file
```

## 🔒 Privacy

Everything runs **100% locally**. No data is sent to the cloud. All system information stays on your machine, processed entirely through your local Ollama instance.

## 📋 Requirements

- Python 3.9+
- Ollama (with at least one model pulled)
- Docker (optional — for Docker features)
- NVIDIA GPU (optional — for GPU monitoring)
