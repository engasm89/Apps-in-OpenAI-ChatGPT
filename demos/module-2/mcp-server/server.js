#!/usr/bin/env node

/**
 * Daily Briefing MCP Server
 * 
 * This server implements the Model Context Protocol (MCP) to provide
 * daily briefing functionality for ChatGPT apps.
 */

const { Server } = require('@modelcontextprotocol/sdk/server/index.js');
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');
const {
  CallToolRequestSchema,
  ErrorCode,
  ListToolsRequestSchema,
  McpError,
} = require('@modelcontextprotocol/sdk/types.js');
const express = require('express');
const cors = require('cors');

class DailyBriefingServer {
  constructor() {
    this.server = new Server(
      {
        name: 'daily-briefing-server',
        version: '1.0.0',
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupToolHandlers();
    this.setupExpressServer();
  }

  setupExpressServer() {
    const app = express();
    app.use(cors());
    app.use(express.json());

    // Health check endpoint
    app.get('/health', (req, res) => {
      res.json({ status: 'healthy', timestamp: new Date().toISOString() });
    });

    // Tool simulation endpoint for testing
    app.post('/tools/daily-briefing', async (req, res) => {
      try {
        const result = await this.generateDailyBriefing(req.body);
        res.json(result);
      } catch (error) {
        res.status(500).json({ error: error.message });
      }
    });

    const PORT = process.env.PORT || 3001;
    app.listen(PORT, () => {
      console.log(`MCP Server running on http://localhost:${PORT}`);
      console.log('Health check: http://localhost:${PORT}/health');
    });
  }

  setupToolHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => {
      return {
        tools: [
          {
            name: 'generate_daily_briefing',
            description: 'Generate a personalized daily briefing with weather, news, and calendar events',
            inputSchema: {
              type: 'object',
              properties: {
                date: {
                  type: 'string',
                  description: 'Date for the briefing (YYYY-MM-DD format, defaults to today)',
                },
                location: {
                  type: 'string',
                  description: 'Location for weather information',
                },
                interests: {
                  type: 'array',
                  items: { type: 'string' },
                  description: 'User interests for news filtering',
                },
              },
              required: [],
            },
          },
          {
            name: 'get_briefing_template',
            description: 'Get the template structure for daily briefing',
            inputSchema: {
              type: 'object',
              properties: {},
            },
          },
        ],
      };
    });

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case 'generate_daily_briefing':
            return await this.handleGenerateDailyBriefing(args);
          
          case 'get_briefing_template':
            return await this.handleGetBriefingTemplate(args);
          
          default:
            throw new McpError(
              ErrorCode.MethodNotFound,
              `Unknown tool: ${name}`
            );
        }
      } catch (error) {
        console.error(`Error executing tool ${name}:`, error);
        throw new McpError(
          ErrorCode.InternalError,
          `Tool execution failed: ${error.message}`
        );
      }
    });
  }

  async handleGenerateDailyBriefing(args) {
    const { date = new Date().toISOString().split('T')[0], location = 'San Francisco', interests = [] } = args;

    const briefing = await this.generateDailyBriefing({ date, location, interests });

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(briefing, null, 2),
        },
      ],
    };
  }

  async handleGetBriefingTemplate(args) {
    const template = {
      structure: {
        header: {
          date: 'YYYY-MM-DD',
          greeting: 'Personalized greeting',
        },
        sections: [
          {
            type: 'weather',
            title: 'Weather',
            content: 'Weather information',
          },
          {
            type: 'news',
            title: 'Top News',
            content: 'Relevant news articles',
          },
          {
            type: 'calendar',
            title: 'Today\'s Schedule',
            content: 'Calendar events',
          },
          {
            type: 'recommendations',
            title: 'Recommendations',
            content: 'Personalized recommendations',
          },
        ],
        footer: {
          generated_at: 'Timestamp',
          source: 'Daily Briefing App',
        },
      },
    };

    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify(template, null, 2),
        },
      ],
    };
  }

  async generateDailyBriefing({ date, location, interests }) {
    // Simulate API calls to external services
    const weather = await this.getWeather(location);
    const news = await this.getNews(interests);
    const calendar = await this.getCalendarEvents(date);
    const recommendations = await this.getRecommendations(interests, weather);

    return {
      date,
      location,
      greeting: this.generateGreeting(),
      sections: {
        weather,
        news,
        calendar,
        recommendations,
      },
      generated_at: new Date().toISOString(),
      source: 'Daily Briefing App',
    };
  }

  generateGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning! Here\'s your daily briefing.';
    if (hour < 17) return 'Good afternoon! Here\'s your daily briefing.';
    return 'Good evening! Here\'s your daily briefing.';
  }

  async getWeather(location) {
    // Simulated weather data
    const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain'];
    const temp = Math.floor(Math.random() * 20) + 60; // 60-80°F
    
    return {
      location,
      temperature: `${temp}°F`,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      humidity: `${Math.floor(Math.random() * 40) + 30}%`,
      wind: `${Math.floor(Math.random() * 15) + 5} mph`,
    };
  }

  async getNews(interests) {
    // Simulated news data
    const headlines = [
      { title: 'Technology Advances in AI', category: 'Technology' },
      { title: 'Global Markets Show Growth', category: 'Business' },
      { title: 'New Climate Initiative Launched', category: 'Environment' },
      { title: 'Healthcare Breakthrough Announced', category: 'Health' },
    ];

    return headlines.filter(article => 
      interests.length === 0 || interests.some(interest => 
        article.category.toLowerCase().includes(interest.toLowerCase())
      )
    ).slice(0, 3);
  }

  async getCalendarEvents(date) {
    // Simulated calendar data
    return [
      { time: '09:00 AM', title: 'Team Standup Meeting', type: 'meeting' },
      { time: '11:00 AM', title: 'Project Review', type: 'review' },
      { time: '02:00 PM', title: 'Client Call', type: 'call' },
      { time: '04:00 PM', title: 'Development Time', type: 'work' },
    ];
  }

  async getRecommendations(interests, weather) {
    const recommendations = [];
    
    if (weather.condition === 'Sunny') {
      recommendations.push('Great weather for a walk during lunch break!');
    }
    
    if (interests.includes('Technology')) {
      recommendations.push('Check out the latest AI developments on tech blogs.');
    }
    
    recommendations.push('Stay hydrated and take regular breaks.');
    
    return recommendations;
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error('Daily Briefing MCP Server running on stdio');
  }
}

// Run server if this file is executed directly
if (require.main === module) {
  const server = new DailyBriefingServer();
  server.run().catch(console.error);
}

module.exports = DailyBriefingServer;
