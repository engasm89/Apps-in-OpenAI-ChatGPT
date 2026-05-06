/**
 * Daily Briefing Web Component
 * 
 * This custom element renders the daily briefing UI and integrates
 * with ChatGPT through the window.openai API.
 */

class DailyBriefingComponent extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.briefingData = null;
    this.isLoading = false;
    this.error = null;
  }

  connectedCallback() {
    this.render();
    this.setupWindowOpenAI();
    this.loadStyles();
  }

  /**
   * Set up window.openai API integration
   */
  setupWindowOpenAI() {
    // Check if window.openai is available (ChatGPT environment)
    if (typeof window.openai !== 'undefined') {
      console.log('ChatGPT environment detected');
      
      // Set up tool call handlers
      window.openai.tools = {
        generate_daily_briefing: this.handleGenerateBriefing.bind(this),
        get_briefing_template: this.handleGetTemplate.bind(this)
      };

      // Listen for messages from ChatGPT
      window.openai.onMessage = this.handleChatGPTMessage.bind(this);
      
      // Notify ChatGPT that the component is ready
      window.openai.ready({
        type: 'daily-briefing-app',
        capabilities: ['generate_briefing', 'display_briefing', 'refresh_data']
      });
    } else {
      console.log('Running in standalone mode (not in ChatGPT)');
      // Load sample data for standalone testing
      this.loadSampleData();
    }
  }

  /**
   * Handle tool calls from ChatGPT
   */
  async handleGenerateBriefing(params) {
    this.setLoading(true);
    this.error = null;

    try {
      // In ChatGPT environment, this would call the MCP server
      // For demo purposes, we'll simulate the call
      const briefing = await this.callMCPTool('generate_daily_briefing', params);
      this.briefingData = briefing;
      this.render();
      
      return {
        success: true,
        data: briefing
      };
    } catch (error) {
      this.error = error.message;
      this.render();
      
      return {
        success: false,
        error: error.message
      };
    } finally {
      this.setLoading(false);
    }
  }

  /**
   * Handle template request from ChatGPT
   */
  async handleGetTemplate() {
    const template = {
      structure: {
        header: { date: 'string', greeting: 'string' },
        sections: {
          weather: 'object',
          news: 'array',
          calendar: 'array',
          recommendations: 'array'
        },
        footer: { generated_at: 'string', source: 'string' }
      }
    };

    return {
      success: true,
      data: template
    };
  }

  /**
   * Handle messages from ChatGPT
   */
  handleChatGPTMessage(message) {
    console.log('Message from ChatGPT:', message);
    
    switch (message.type) {
      case 'generate_briefing':
        this.handleGenerateBriefing(message.params);
        break;
      case 'refresh':
        this.refreshBriefing();
        break;
      case 'update_preferences':
        this.updatePreferences(message.params);
        break;
      default:
        console.log('Unknown message type:', message.type);
    }
  }

  /**
   * Call MCP server tool (simulated for demo)
   */
  async callMCPTool(toolName, params) {
    // Simulate API call to MCP server
    // In real implementation, this would use the actual MCP protocol
    await new Promise(resolve => setTimeout(resolve, 1000));

    if (toolName === 'generate_daily_briefing') {
      return this.generateSampleBriefing(params);
    }
    
    throw new Error(`Unknown tool: ${toolName}`);
  }

  /**
   * Generate sample briefing data
   */
  generateSampleBriefing(params = {}) {
    const { 
      date = new Date().toISOString().split('T')[0], 
      location = 'San Francisco', 
      interests = [] 
    } = params;

    return {
      date,
      location,
      greeting: this.generateGreeting(),
      sections: {
        weather: {
          location,
          temperature: '72°F',
          condition: 'Sunny',
          humidity: '45%',
          wind: '10 mph',
          icon: 'sunny'
        },
        news: [
          {
            title: 'Major Breakthrough in AI Technology Announced',
            category: 'Technology',
            summary: 'Researchers achieve significant milestone in artificial intelligence capabilities.',
            url: '#',
            published_at: new Date().toISOString()
          },
          {
            title: 'Global Markets Show Strong Performance',
            category: 'Business',
            summary: 'Stock markets worldwide demonstrate positive growth trends.',
            url: '#',
            published_at: new Date().toISOString()
          },
          {
            title: 'New Climate Protection Initiative Launched',
            category: 'Environment',
            summary: 'International coalition announces ambitious environmental protection program.',
            url: '#',
            published_at: new Date().toISOString()
          }
        ],
        calendar: [
          {
            time: '09:00 AM',
            title: 'Daily Team Standup',
            type: 'meeting',
            duration: '15 min',
            attendees: ['Team']
          },
          {
            time: '10:30 AM',
            title: 'Project Review Meeting',
            type: 'meeting',
            duration: '1 hour',
            attendees: ['Project Team', 'Stakeholders']
          },
          {
            time: '02:00 PM',
            title: 'Client Presentation',
            type: 'call',
            duration: '45 min',
            attendees: ['Client', 'Sales Team']
          }
        ],
        recommendations: [
          'Perfect weather for a walk during lunch break!',
          'Check out the latest tech news and AI developments.',
          'Remember to stay hydrated and take regular stretch breaks.',
          'Take a few deep breaths before important meetings.'
        ]
      },
      generated_at: new Date().toISOString(),
      source: 'Daily Briefing App'
    };
  }

  /**
   * Load sample data for standalone testing
   */
  loadSampleData() {
    this.briefingData = this.generateSampleBriefing();
    this.render();
  }

  /**
   * Generate greeting based on time
   */
  generateGreeting() {
    const hour = new Date().getHours();
    
    if (hour < 12) {
      return 'Good morning! Here\'s your daily briefing to start the day right.';
    } else if (hour < 17) {
      return 'Good afternoon! Here\'s your daily briefing for the rest of the day.';
    } else {
      return 'Good evening! Here\'s your daily briefing to wrap up the day.';
    }
  }

  /**
   * Set loading state
   */
  setLoading(isLoading) {
    this.isLoading = isLoading;
    this.render();
  }

  /**
   * Refresh briefing data
   */
  async refreshBriefing() {
    if (this.briefingData) {
      await this.handleGenerateBriefing({
        date: this.briefingData.date,
        location: this.briefingData.location,
        interests: []
      });
    }
  }

  /**
   * Update user preferences
   */
  updatePreferences(preferences) {
    console.log('Preferences updated:', preferences);
    // In real implementation, this would save preferences and regenerate briefing
  }

  /**
   * Load component styles
   */
  loadStyles() {
    const style = document.createElement('style');
    style.textContent = `
      :host {
        display: block;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        color: #1a1a1a;
        line-height: 1.6;
        background: #ffffff;
        border-radius: 12px;
        overflow: hidden;
      }

      .container {
        max-width: 800px;
        margin: 0 auto;
        padding: 24px;
      }

      .header {
        text-align: center;
        margin-bottom: 32px;
        padding-bottom: 20px;
        border-bottom: 1px solid #e5e5e5;
      }

      .greeting {
        font-size: 24px;
        font-weight: 600;
        color: #2c3e50;
        margin-bottom: 8px;
      }

      .date-location {
        font-size: 14px;
        color: #7f8c8d;
      }

      .sections {
        display: grid;
        gap: 24px;
      }

      .section {
        background: #f8f9fa;
        border-radius: 8px;
        padding: 20px;
        border-left: 4px solid #3498db;
      }

      .section-title {
        font-size: 18px;
        font-weight: 600;
        color: #2c3e50;
        margin-bottom: 16px;
        display: flex;
        align-items: center;
        gap: 8px;
      }

      .section-icon {
        font-size: 20px;
      }

      .weather-info {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
        gap: 12px;
      }

      .weather-item {
        text-align: center;
        padding: 12px;
        background: white;
        border-radius: 6px;
      }

      .weather-value {
        font-size: 18px;
        font-weight: 600;
        color: #2c3e50;
      }

      .weather-label {
        font-size: 12px;
        color: #7f8c8d;
        margin-top: 4px;
      }

      .news-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .news-item {
        background: white;
        padding: 16px;
        border-radius: 6px;
        border-left: 3px solid #3498db;
      }

      .news-title {
        font-weight: 600;
        color: #2c3e50;
        margin-bottom: 4px;
      }

      .news-summary {
        font-size: 14px;
        color: #5a6c7d;
        line-height: 1.5;
      }

      .news-category {
        display: inline-block;
        font-size: 11px;
        background: #e3f2fd;
        color: #1976d2;
        padding: 2px 8px;
        border-radius: 12px;
        margin-top: 8px;
      }

      .calendar-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .calendar-item {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 12px;
        background: white;
        border-radius: 6px;
      }

      .calendar-time {
        font-size: 14px;
        font-weight: 600;
        color: #2c3e50;
        min-width: 80px;
      }

      .calendar-details {
        flex: 1;
      }

      .calendar-title {
        font-weight: 500;
        color: #2c3e50;
      }

      .calendar-meta {
        font-size: 12px;
        color: #7f8c8d;
      }

      .recommendations-list {
        display: grid;
        gap: 8px;
      }

      .recommendation-item {
        display: flex;
        align-items: flex-start;
        gap: 12px;
        padding: 12px;
        background: white;
        border-radius: 6px;
      }

      .recommendation-bullet {
        color: #3498db;
        font-size: 18px;
        margin-top: 2px;
      }

      .recommendation-text {
        font-size: 14px;
        color: #2c3e50;
        line-height: 1.5;
      }

      .footer {
        margin-top: 32px;
        padding-top: 20px;
        border-top: 1px solid #e5e5e5;
        text-align: center;
        font-size: 12px;
        color: #7f8c8d;
      }

      .loading {
        text-align: center;
        padding: 40px;
        color: #7f8c8d;
      }

      .error {
        background: #fee;
        color: #c33;
        padding: 16px;
        border-radius: 6px;
        border-left: 4px solid #c33;
      }

      .refresh-button {
        background: #3498db;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 14px;
        margin-top: 16px;
      }

      .refresh-button:hover {
        background: #2980b9;
      }

      .refresh-button:disabled {
        background: #bdc3c7;
        cursor: not-allowed;
      }
    `;
    this.shadowRoot.appendChild(style);
  }

  /**
   * Render the component
   */
  render() {
    this.shadowRoot.innerHTML = '';

    this.loadStyles();

    const container = document.createElement('div');
    container.className = 'container';

    if (this.isLoading) {
      container.innerHTML = `
        <div class="loading">
          <div>Generating your daily briefing...</div>
        </div>
      `;
    } else if (this.error) {
      container.innerHTML = `
        <div class="error">
          <strong>Error:</strong> ${this.error}
        </div>
      `;
    } else if (this.briefingData) {
      container.innerHTML = this.renderBriefing(this.briefingData);
    } else {
      container.innerHTML = `
        <div class="loading">
          <div>Loading daily briefing...</div>
        </div>
      `;
    }

    this.shadowRoot.appendChild(container);
  }

  /**
   * Render briefing content
   */
  renderBriefing(data) {
    return `
      <div class="header">
        <div class="greeting">${data.greeting}</div>
        <div class="date-location">${data.date} · ${data.location}</div>
      </div>

      <div class="sections">
        ${this.renderWeatherSection(data.sections.weather)}
        ${this.renderNewsSection(data.sections.news)}
        ${this.renderCalendarSection(data.sections.calendar)}
        ${this.renderRecommendationsSection(data.sections.recommendations)}
      </div>

      <div class="footer">
        Generated at ${new Date(data.generated_at).toLocaleString()} · ${data.source}
        <br>
        <button class="refresh-button" onclick="this.parentElement.getRootNode().host.refreshBriefing()">
          Refresh
        </button>
      </div>
    `;
  }

  /**
   * Render weather section
   */
  renderWeatherSection(weather) {
    return `
      <div class="section">
        <div class="section-title">
          <span class="section-icon"> ${this.getWeatherIcon(weather.condition)}</span>
          Weather in ${weather.location}
        </div>
        <div class="weather-info">
          <div class="weather-item">
            <div class="weather-value">${weather.temperature}</div>
            <div class="weather-label">Temperature</div>
          </div>
          <div class="weather-item">
            <div class="weather-value">${weather.condition}</div>
            <div class="weather-label">Condition</div>
          </div>
          <div class="weather-item">
            <div class="weather-value">${weather.humidity}</div>
            <div class="weather-label">Humidity</div>
          </div>
          <div class="weather-item">
            <div class="weather-value">${weather.wind}</div>
            <div class="weather-label">Wind</div>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Render news section
   */
  renderNewsSection(news) {
    return `
      <div class="section">
        <div class="section-title">
          <span class="section-icon"> newspaper</span>
          Top News
        </div>
        <div class="news-list">
          ${news.map(article => `
            <div class="news-item">
              <div class="news-title">${article.title}</div>
              <div class="news-summary">${article.summary}</div>
              <span class="news-category">${article.category}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /**
   * Render calendar section
   */
  renderCalendarSection(calendar) {
    return `
      <div class="section">
        <div class="section-title">
          <span class="section-icon"> calendar_today</span>
          Today's Schedule
        </div>
        <div class="calendar-list">
          ${calendar.map(event => `
            <div class="calendar-item">
              <div class="calendar-time">${event.time}</div>
              <div class="calendar-details">
                <div class="calendar-title">${event.title}</div>
                <div class="calendar-meta">${event.duration} · ${event.attendees.join(', ')}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /**
   * Render recommendations section
   */
  renderRecommendationsSection(recommendations) {
    return `
      <div class="section">
        <div class="section-title">
          <span class="section-icon"> lightbulb</span>
          Recommendations
        </div>
        <div class="recommendations-list">
          ${recommendations.map(rec => `
            <div class="recommendation-item">
              <div class="recommendation-bullet">bulb</div>
              <div class="recommendation-text">${rec}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /**
   * Get weather icon
   */
  getWeatherIcon(condition) {
    const icons = {
      'Sunny': 'sunny',
      'Partly Cloudy': 'partly_cloudy',
      'Cloudy': 'cloudy',
      'Light Rain': 'light_rain',
      'Clear': 'clear',
      'Rain': 'rain',
    };
    
    return icons[condition] || 'weather';
  }
}

// Register the custom element
customElements.define('daily-briefing-component', DailyBriefingComponent);

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DailyBriefingComponent;
}
