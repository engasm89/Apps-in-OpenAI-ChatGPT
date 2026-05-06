#!/usr/bin/env node

const fs = require("fs").promises;
const path = require("path");
const express = require("express");
const cors = require("cors");
const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError
} = require("@modelcontextprotocol/sdk/types.js");

const HTTP_PORT = Number(process.env.PORT || 8787);
const evidenceDir = path.resolve(__dirname, "../evidence");
const traceFile = path.join(evidenceDir, "tool-trace.json");

class TodoStore {
  constructor() {
    this.todos = [];
    this.nextId = 1;
  }

  add(title) {
    if (!title || typeof title !== "string" || !title.trim()) {
      throw new Error("title is required");
    }
    const todo = {
      id: String(this.nextId++),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null
    };
    this.todos.push(todo);
    return todo;
  }

  list(filter = "all") {
    if (filter === "open") {
      return this.todos.filter((t) => !t.completed);
    }
    if (filter === "completed") {
      return this.todos.filter((t) => t.completed);
    }
    return [...this.todos];
  }

  complete(id) {
    const todo = this.todos.find((t) => t.id === String(id));
    if (!todo) {
      throw new Error(`todo ${id} not found`);
    }
    todo.completed = true;
    todo.completedAt = new Date().toISOString();
    return todo;
  }

  remove(id) {
    const idx = this.todos.findIndex((t) => t.id === String(id));
    if (idx === -1) {
      throw new Error(`todo ${id} not found`);
    }
    const [removed] = this.todos.splice(idx, 1);
    return removed;
  }
}

class Demo21TodoServer {
  constructor() {
    this.store = new TodoStore();
    this.mcpServer = new Server(
      { name: "demo21-todo-mcp", version: "1.0.0" },
      { capabilities: { tools: {} } }
    );
    this.setupMcpHandlers();
    this.setupApiServer();
  }

  async appendTrace(entry) {
    await fs.mkdir(evidenceDir, { recursive: true });
    let traces = [];
    try {
      traces = JSON.parse(await fs.readFile(traceFile, "utf8"));
      if (!Array.isArray(traces)) traces = [];
    } catch {
      traces = [];
    }
    traces.push(entry);
    await fs.writeFile(traceFile, JSON.stringify(traces, null, 2));
  }

  toolSpecs() {
    return [
      {
        name: "add_todo",
        description: "Add a new todo item",
        inputSchema: {
          type: "object",
          properties: { title: { type: "string", description: "Todo title" } },
          required: ["title"]
        }
      },
      {
        name: "list_todos",
        description: "List todos by filter",
        inputSchema: {
          type: "object",
          properties: {
            filter: {
              type: "string",
              enum: ["all", "open", "completed"],
              description: "Filter result set"
            }
          },
          required: []
        }
      },
      {
        name: "complete_todo",
        description: "Mark one todo as complete",
        inputSchema: {
          type: "object",
          properties: { id: { type: "string", description: "Todo id" } },
          required: ["id"]
        }
      },
      {
        name: "delete_todo",
        description: "Delete one todo by id",
        inputSchema: {
          type: "object",
          properties: { id: { type: "string", description: "Todo id" } },
          required: ["id"]
        }
      }
    ];
  }

  async executeTool(name, args = {}) {
    let result;
    switch (name) {
      case "add_todo":
        result = { todo: this.store.add(args.title), count: this.store.list("all").length };
        break;
      case "list_todos":
        result = { todos: this.store.list(args.filter || "all"), filter: args.filter || "all" };
        break;
      case "complete_todo":
        result = { todo: this.store.complete(args.id), count: this.store.list("all").length };
        break;
      case "delete_todo":
        result = { removed: this.store.remove(args.id), count: this.store.list("all").length };
        break;
      default:
        throw new McpError(ErrorCode.MethodNotFound, `Unknown tool: ${name}`);
    }

    const response = {
      content: [{ type: "text", text: `${name} executed successfully` }],
      structuredContent: {
        ok: true,
        tool: name,
        data: result,
        timestamp: new Date().toISOString(),
        source: "demo2.1-local-mcp"
      }
    };

    await this.appendTrace({
      timestamp: new Date().toISOString(),
      request: { tool: name, arguments: args },
      response: response.structuredContent
    });

    return response;
  }

  setupMcpHandlers() {
    this.mcpServer.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: this.toolSpecs()
    }));

    this.mcpServer.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;
      try {
        return await this.executeTool(name, args || {});
      } catch (error) {
        if (error instanceof McpError) {
          throw error;
        }
        throw new McpError(ErrorCode.InternalError, error.message);
      }
    });
  }

  setupApiServer() {
    const app = express();
    app.use(cors());
    app.use(express.json());

    app.get("/", (_req, res) => {
      res.send("Demo2.1 Todo MCP server");
    });

    app.get("/health", (_req, res) => {
      res.json({
        status: "healthy",
        service: "demo2.1-todo-mcp",
        mcpTransport: "stdio",
        apiBase: `http://localhost:${HTTP_PORT}`
      });
    });

    app.get("/api/tools", (_req, res) => {
      res.json({ tools: this.toolSpecs() });
    });

    app.post("/api/tools/:name", async (req, res) => {
      try {
        const payload = req.body && typeof req.body === "object" ? req.body : {};
        const args = payload.arguments && typeof payload.arguments === "object"
          ? payload.arguments
          : payload;
        const result = await this.executeTool(req.params.name, args);
        res.json(result);
      } catch (error) {
        res.status(400).json({ ok: false, error: error.message });
      }
    });

    app.get("/api/todos", (req, res) => {
      res.json({ todos: this.store.list(req.query.filter || "all") });
    });

    app.listen(HTTP_PORT, () => {
      console.error(`[demo2.1] HTTP server ready on http://localhost:${HTTP_PORT}`);
      console.error("[demo2.1] For MCP Inspector, connect with stdio and command: node server.js");
    });
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.mcpServer.connect(transport);
    console.error("[demo2.1] MCP stdio server connected");
  }
}

if (require.main === module) {
  const server = new Demo21TodoServer();
  server.run().catch((error) => {
    console.error(error);
    process.exit(1);
  });
}

module.exports = Demo21TodoServer;
