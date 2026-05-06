# Installation Guide

This guide walks you through setting up the complete Daily Briefing app development environment.

## Prerequisites

- Node.js 16.0.0 or higher
- npm or yarn package manager
- Git (for cloning repositories)
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Text editor or IDE (VS Code recommended)

## Quick Start

### 1. Clone or Download the Project

```bash
# If using git
git clone <repository-url>
cd demos/module-2

# Or download and extract the files
# Navigate to the demos/module-2 directory
```

### 2. Install MCP Server Dependencies

```bash
cd mcp-server
npm install
cd ..
```

### 3. Start the MCP Server

```bash
cd mcp-server
npm start
```

The server will start on two interfaces:
- **MCP Protocol**: stdio (for ChatGPT integration)
- **HTTP Server**: http://localhost:3001 (for testing)

### 4. Open the Web Component

In a new terminal, start a simple HTTP server for the web component:

```bash
cd web-component
python3 -m http.server 8020

# Or using Node.js
npx http-server -p 8020
```

Then open: http://localhost:8020/app.html

## Detailed Installation

### MCP Server Setup

The MCP server provides the backend functionality for the Daily Briefing app.

#### Dependencies

```bash
cd mcp-server
npm install
```

This installs:
- `@modelcontextprotocol/sdk` - MCP protocol implementation
- `express` - HTTP server for testing
- `cors` - Cross-origin resource sharing

#### Configuration

The server can be configured via environment variables:

```bash
# Server port for HTTP interface
export PORT=3001

# Debug mode
export DEBUG=true

# API keys (when integrating with real services)
export WEATHER_API_KEY=your_weather_api_key
export NEWS_API_KEY=your_news_api_key
```

#### Running the Server

```bash
# Production mode
npm start

# Development mode with debugging
npm run dev

# Test the server
npm test
```

### Web Component Setup

The web component is the frontend that runs in ChatGPT's iframe.

#### Dependencies

The web component has no external dependencies - it's vanilla JavaScript!

#### Local Development

```bash
cd web-component

# Simple HTTP server
python3 -m http.server 8020

# Or using Node.js
npx http-server -p 8020

# Or using PHP (if available)
php -S localhost:8020
```

#### Browser Testing

Open http://localhost:8020/app.html in your browser to test the component.

## Verification

### 1. Check MCP Server Health

```bash
curl http://localhost:3001/health
```

Expected response:
```json
{
  "status": "healthy",
  "timestamp": "2024-01-15T10:00:00.000Z"
}
```

### 2. Test Daily Briefing Generation

```bash
curl -X POST http://localhost:3001/tools/daily-briefing \
  -H "Content-Type: application/json" \
  -d '{"location": "San Francisco", "interests": ["Technology"]}'
```

### 3. Verify Web Component

Open http://localhost:8020/app.html and check:
- Component loads without errors
- Status indicator shows "Standalone Mode"
- Generate Briefing button works
- All sections render correctly

## Development Workflow

### 1. Start MCP Server

```bash
cd mcp-server
npm run dev
```

### 2. Start Web Component Server

```bash
cd web-component
python3 -m http.server 8020
```

### 3. Open Browser

Navigate to http://localhost:8020/app.html

### 4. Test Integration

Use the simulation controls to test ChatGPT integration:
- Click "Simulate: Generate Briefing"
- Click "Simulate: Refresh Data"
- Click "Simulate: Update Preferences"

## Troubleshooting

### Common Issues

#### MCP Server Won't Start

**Problem**: Port already in use
```bash
Error: listen EADDRINUSE :::3001
```

**Solution**: Change port or kill existing process
```bash
# Use different port
PORT=3002 npm start

# Or kill existing process
lsof -ti:3001 | xargs kill -9
```

**Problem**: Node.js version too old
```bash
Error: Node.js version 14.x is not supported
```

**Solution**: Upgrade Node.js
```bash
# Using nvm (recommended)
nvm install 18
nvm use 18

# Or download from nodejs.org
```

#### Web Component Issues

**Problem**: Component not loading
**Solution**: Check browser console for errors, ensure HTTP server is running

**Problem**: CORS errors
**Solution**: Ensure MCP server CORS is configured correctly

**Problem**: Styles not applying
**Solution**: Check Shadow DOM CSS, ensure no syntax errors

### Debug Mode

Enable debug logging:

```bash
# MCP Server
DEBUG=mcp:* npm start

# Web Component
localStorage.setItem('daily-briefing-debug', 'true');
```

### Log Files

- MCP Server logs: Console output
- Web Component logs: Browser DevTools Console
- Network requests: Browser DevTools Network tab

## IDE Setup

### VS Code Extensions (Recommended)

- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Live Server** - Local development server
- **Thunder Client** - API testing
- **GitLens** - Git integration

### Workspace Configuration

Create `.vscode/settings.json`:
```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "liveServer.settings.port": 8020,
  "liveServer.settings.root": "/web-component"
}
```

## Production Deployment

### MCP Server

For production, consider:
- Process manager (PM2)
- Environment variables
- Health checks
- Logging
- Monitoring

### Web Component

For production:
- Minify JavaScript
- Optimize CSS
- Add service worker
- Implement caching
- Use CDN

## Next Steps

After installation:

1. Read the [Developer Mode Guide](developer-mode.md)
2. Follow the [Testing Guide](testing-guide.md)
3. Review the [Speaker Notes](../SPEAKER_NOTES.html)
4. Practice the demo flow

## Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the logs for error messages
3. Verify all prerequisites are met
4. Test each component individually

## Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [MCP Protocol Documentation](https://modelcontextprotocol.io/)
- [Web Components MDN](https://developer.mozilla.org/en-US/docs/Web/Web_Components)
- [ChatGPT Apps SDK](https://openai.com/chatgpt/apps)
