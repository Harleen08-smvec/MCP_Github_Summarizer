
# MCP GitHub Summarizer

## 📌 Overview
This project is an **MCP (Model Context Protocol) GitHub Summarizer** that fetches the README file of a GitHub repository and provides a summary.

You can run it locally, send a repository URL, and get back a summary of its README contents.

---

## 🚀 Features
- Fetches the `README.md` file directly from any public GitHub repository.
- Returns the first part of the README as a summary.
- Can be extended with AI models (OpenAI / Groq) for better summarization.

---

## 🛠️ Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/your-username/mcp-github.git
   cd mcp-github
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the server:
   ```bash
   npx ts-node github-mcp-server.ts
   ```

---

## 📡 API Usage

- **Endpoint:**  
  `POST http://localhost:3000/summarize-readme`

- **Body (JSON):**
  ```json
  {
    "repoUrl": "https://github.com/nodejs/node"
  }
  ```

- **Example Response:**
  ```json
  {
    "summary": "# Node.js ... (first part of README)"
  }
  ```

---

## 📂 Example
To test with cURL:
```bash
curl -X POST http://localhost:3000/summarize-readme   -H "Content-Type: application/json"   -d "{"repoUrl":"https://github.com/nodejs/node"}"
```

---

## 📌 Future Improvements
- Add AI summarization with OpenAI or Groq.
- Provide more detailed insights about repositories.
- Create a front-end UI for easy interaction.

---

## 📜 License
This project is licensed under the MIT License.
