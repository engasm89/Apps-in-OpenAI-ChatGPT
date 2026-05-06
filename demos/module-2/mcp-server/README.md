# Daily Briefing MCP Server

This is the Model Context Protocol (MCP) server that powers the Daily Briefing ChatGPT app. It provides the backend functionality for generating personalized daily briefings with weather, news, calendar events, and recommendations.

## Features

- **Weather Information**: Simulated weather data for any location
- **News Filtering**: Personalized news based on user interests
- **Calendar Integration**: Daily schedule and events
- **Smart Recommendations**: Context-aware suggestions based on weather and interests
- **MCP Protocol**: Full compliance with Model Context Protocol standards
- **Express Server**: HTTP endpoints for testing and development

## Installation

```bash
cd mcp-server
npm install
```

## Usage

### Running as MCP Server (for ChatGPT)

```bash
npm start
```

### Running with Debug Mode

```bash
npm run dev
```

### HTTP Server for Testing

The server also runs an Express HTTP server on port 3001 for testing:

```bash
# Health check
curl http://localhost:3001/health

# Test daily briefing generation
curl -X POST http://localhost:3001/tools/daily-briefing \
  -H "Content-Type: application/json" \
  -d '{"location": "San Francisco", "interests": ["Technology", "Business"]}'
```

## API Endpoints

### GET /health
Returns server health status.

### POST /tools/daily-briefing
Generates a daily briefing.

**Request Body:**
```json
{
  "date": "2024-01-15",
  "location": "San Francisco",
  "interests": ["Technology", "Business"]
}
```

**Response:**
```json
{
  "date": "2024-01-15",
  "location": "San Francisco",
  "greeting": "Good morning! Here's your daily briefing to start the day right.",
  "sections": {
    "weather": {
      "location": "San Francisco",
      "temperature": "72°F",
      "condition": "Sunny",
      "humidity": "45%",
      "wind": "10 mph"
    },
    "news": [...],
    "calendar": [...],
    "recommendations": [...]
  },
  "generated_at": "2024-01-15T10:00:00.000Z",
  "source": "Daily Briefing App"
}
```

## MCP Tools

### generate_daily_briefing
Generates a complete daily briefing with all sections.

**Parameters:**
- `date` (optional): Date for briefing in YYYY-MM-DD format
- `location` (optional): Location for weather information
- `interests` (optional): Array of interest categories for news filtering

### get_briefing_template
Returns the template structure for daily briefings.

## Development

### File Structure

```
mcp-server/
  package.json          # Dependencies and scripts
  server.js             # Main MCP server implementation
  tools/
    daily-briefing.js   # Core briefing logic
  README.md             # This file
```

### Testing

```bash
# Test the tool directly
node -e "
const DailyBriefingTool = require('./tools/daily-briefing');
const tool = new DailyBriefingTool();
tool.generate({location: 'San Francisco', interests: ['Technology']}).then(console.log);
"
```

### Integration with ChatGPT

1. Ensure Developer Mode is enabled in ChatGPT
2. Start the MCP server: `npm start`
3. Register the server with ChatGPT Apps SDK
4. Use the tools in your ChatGPT app

## Error Handling

The server includes comprehensive error handling:
- Input validation for all parameters
- Graceful degradation for external API failures
- Detailed error messages for debugging
- Logging for monitoring and troubleshooting

## Security

- Input sanitization for all user inputs
- Rate limiting considerations (implement as needed)
- No sensitive data storage
- Compliance with OpenAI usage policies

## Next Steps

- Integrate with real weather APIs (OpenWeatherMap, etc.)
- Connect to actual calendar services (Google Calendar, Outlook)
- Implement real news aggregation (NewsAPI, RSS feeds)
- Add user preference storage and personalization
- Implement caching for performance optimization
