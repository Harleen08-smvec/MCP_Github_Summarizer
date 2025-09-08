import express from "express";
import bodyParser from "body-parser";
import axios from "axios";

const app = express();
app.use(bodyParser.json());

// Endpoint: Summarize README
app.post("/summarize-readme", async (req, res) => {
  try {
    const { repoUrl } = req.body;

    if (!repoUrl) {
      return res.status(400).json({ error: "repoUrl is required" });
    }

    // Construct the raw README URL
    const readmeUrl = `${repoUrl}/raw/HEAD/README.md`;
    const response = await axios.get(readmeUrl);
    const readme = response.data;

    // For now: return first 500 characters
    const summary = readme.substring(0, 500);

    res.json({ summary });
  } catch (err: any) {
    console.error("Error fetching README:", err.message);
    res.status(500).json({ error: "Something went wrong while fetching README" });
  }
});
app.get("/", (req, res) => {
  res.send("✅ Server is alive!");
});

// Start the server
app.listen(3000, () => {
  console.log("🚀 MCP GitHub server running at http://localhost:3000");
});
