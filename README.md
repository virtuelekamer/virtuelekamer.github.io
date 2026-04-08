This is a demonstration website for the ministry project of Epoch

**VirtueleKamer** is a sophisticated simulation platform designed to facilitate and analyze complex policy discussions between multiple AI agents. By modeling various stakeholders (ministers, provinces, municipalities, and specialists), the system uses Large Language Models (LLMs) and Retrieval-Augmented Generation (RAG) to simulate how different entities reach consensus on spatial planning, housing, and social policy.

Read-only demonstration website [https://virtuelekamer.github.io](https://virtuelekamer.github.io)

Live website [https://virtuelekamer.nl](https://virtuelekamer.nl)

## Key Technical Features

* **Multi-Agent Orchestration**: Simulate dynamic discussions between a configurable set of stakeholder agents (e.g., *Ministerie van VRO*, *VNG*, *Provincie Utrecht*).
* **Production-Ready Backend**: Built on **FastAPI** with fully asynchronous MongoDB integration (`motor`) and thread-safe document processing.
* **Advanced RAG Pipeline**: Integrated Vector Store support (ChromaDB, Google AI) for contextual retrieval during agent discussions.
* **Real-time Event Streaming**: Live updates of agent thoughts, messages, and tool calls delivered via WebSockets to a modern React frontend.
* **Background Task Processing**: Heavy operations like embedding generation and vector store syncing run in background thread pools to keep the UI responsive.
* **Stakeholder Configuration**: Easily define new agents, their expertise, and their specific policy constraints via YAML.


# Credits
Copyright (c) 9 Feb 2026 Ministry of BZK, The Netherlands All rights reserved

Made by Stichting Epoch, TU Delft on behalf of Ministry of BZK

Authors:

Pieter de la Court
Laurens Ledeganck
Aryaman Kusurkar
Maxim Cardenas
Lukasz Kasprzak
Reindert Pelsma

# License
This is prioprietary software, you may only use this website for demonstration purposes

See [LICENSE](LICENSE)