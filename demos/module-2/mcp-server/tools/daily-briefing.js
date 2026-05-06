/**
 * Daily Briefing Tool Implementation
 * 
 * This module contains the core logic for generating daily briefings
 * that can be used by the MCP server and web component.
 */

class DailyBriefingTool {
  constructor() {
    this.name = 'generate_daily_briefing';
    this.description = 'Generate a personalized daily briefing with weather, news, and calendar events';
  }

  /**
   * Generate a complete daily briefing
   * @param {Object} params - Briefing parameters
   * @param {string} params.date - Date for briefing (YYYY-MM-DD)
   * @param {string} params.location - Location for weather
   * @param {Array<string>} params.interests - User interests for news filtering
   * @returns {Object} Complete daily briefing
   */
  async generate(params = {}) {
    const { 
      date = new Date().toISOString().split('T')[0], 
      location = 'San Francisco', 
      interests = [] 
    } = params;

    console.log(`Generating daily briefing for ${date} in ${location}`);

    try {
      const [weather, news, calendar, recommendations] = await Promise.all([
        this.getWeather(location),
        this.getNews(interests),
        this.getCalendarEvents(date),
        this.getRecommendations(interests, location)
      ]);

      const briefing = {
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

      console.log('Daily briefing generated successfully');
      return briefing;
    } catch (error) {
      console.error('Error generating daily briefing:', error);
      throw new Error(`Failed to generate daily briefing: ${error.message}`);
    }
  }

  /**
   * Get weather information for a location
   * @param {string} location - Location name
   * @returns {Object} Weather data
   */
  async getWeather(location) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Simulated weather data - in production, this would call a real weather API
    const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Clear'];
    const temp = Math.floor(Math.random() * 25) + 55; // 55-80°F
    const humidity = Math.floor(Math.random() * 40) + 30; // 30-70%
    const windSpeed = Math.floor(Math.random() * 20) + 5; // 5-25 mph

    return {
      location,
      temperature: `${temp}°F`,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      humidity: `${humidity}%`,
      wind: `${windSpeed} mph`,
      icon: this.getWeatherIcon(conditions[Math.floor(Math.random() * conditions.length)]),
    };
  }

  /**
   * Get news articles based on interests
   * @param {Array<string>} interests - User interests
   * @returns {Array<Object>} News articles
   */
  async getNews(interests) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    const allArticles = [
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
      },
      { 
        title: 'Healthcare Innovation Shows Promise', 
        category: 'Health',
        summary: 'New medical treatment demonstrates positive results in clinical trials.',
        url: '#',
        published_at: new Date().toISOString()
      },
      { 
        title: 'Education Reform Advances in Multiple Countries', 
        category: 'Education',
        summary: 'Educational systems worldwide implement innovative teaching methods.',
        url: '#',
        published_at: new Date().toISOString()
      },
    ];

    // Filter by interests if specified
    let filteredArticles = allArticles;
    if (interests.length > 0) {
      filteredArticles = allArticles.filter(article => 
        interests.some(interest => 
          article.category.toLowerCase().includes(interest.toLowerCase()) ||
          article.title.toLowerCase().includes(interest.toLowerCase())
        )
      );
    }

    // Return top 3 articles
    return filteredArticles.slice(0, 3);
  }

  /**
   * Get calendar events for a specific date
   * @param {string} date - Date (YYYY-MM-DD)
   * @returns {Array<Object>} Calendar events
   */
  async getCalendarEvents(date) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200));

    // Simulated calendar data - in production, this would integrate with calendar APIs
    const events = [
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
        time: '12:00 PM', 
        title: 'Lunch Break', 
        type: 'personal',
        duration: '1 hour',
        attendees: ['Self']
      },
      { 
        time: '02:00 PM', 
        title: 'Client Presentation', 
        type: 'call',
        duration: '45 min',
        attendees: ['Client', 'Sales Team']
      },
      { 
        time: '03:30 PM', 
        title: 'Development Work', 
        type: 'work',
        duration: '2 hours',
        attendees: ['Self']
      },
    ];

    return events;
  }

  /**
   * Get personalized recommendations
   * @param {Array<string>} interests - User interests
   * @param {string} location - User location
   * @returns {Array<string>} Recommendations
   */
  async getRecommendations(interests, location) {
    const recommendations = [];

    // Weather-based recommendations
    const weather = await this.getWeather(location);
    if (weather.condition === 'Sunny' || weather.condition === 'Clear') {
      recommendations.push('Perfect weather for a walk during lunch break!');
    } else if (weather.condition === 'Rain' || weather.condition === 'Light Rain') {
      recommendations.push('Don\'t forget your umbrella today!');
    }

    // Interest-based recommendations
    if (interests.includes('Technology')) {
      recommendations.push('Check out the latest tech news and AI developments.');
    }
    
    if (interests.includes('Health') || interests.includes('Fitness')) {
      recommendations.push('Remember to stay hydrated and take regular stretch breaks.');
    }

    if (interests.includes('Business')) {
      recommendations.push('Review your quarterly goals and progress this afternoon.');
    }

    // General recommendations
    recommendations.push('Take a few deep breaths before important meetings.');
    recommendations.push('End the day by planning tomorrow\'s priorities.');

    return recommendations.slice(0, 4); // Return top 4 recommendations
  }

  /**
   * Generate personalized greeting based on time of day
   * @returns {string} Greeting message
   */
  generateGreeting() {
    const hour = new Date().getHours();
    
    if (hour < 6) {
      return 'Working late? Here\'s your daily briefing to keep you going.';
    } else if (hour < 12) {
      return 'Good morning! Here\'s your daily briefing to start the day right.';
    } else if (hour < 17) {
      return 'Good afternoon! Here\'s your daily briefing for the rest of the day.';
    } else if (hour < 22) {
      return 'Good evening! Here\'s your daily briefing to wrap up the day.';
    } else {
      return 'Night owl? Here\'s your daily briefing.';
    }
  }

  /**
   * Get weather icon based on condition
   * @param {string} condition - Weather condition
   * @returns {string} Weather icon emoji
   */
  getWeatherIcon(condition) {
    const icons = {
      'Sunny': ' sunny',
      'Partly Cloudy': ' partly_cloudy',
      'Cloudy': ' cloudy',
      'Light Rain': ' light_rain',
      'Clear': ' clear',
      'Rain': ' rain',
    };
    
    return icons[condition] || ' weather';
  }

  /**
   * Validate input parameters
   * @param {Object} params - Input parameters
   * @returns {boolean} True if valid
   * @throws {Error} If invalid
   */
  validateParams(params) {
    if (params.date && !this.isValidDate(params.date)) {
      throw new Error('Invalid date format. Use YYYY-MM-DD.');
    }
    
    if (params.interests && !Array.isArray(params.interests)) {
      throw new Error('Interests must be an array of strings.');
    }
    
    return true;
  }

  /**
   * Check if date string is valid
   * @param {string} dateString - Date string to validate
   * @returns {boolean} True if valid
   */
  isValidDate(dateString) {
    const regex = /^\d{4}-\d{2}-\d{2}$/;
    if (!regex.test(dateString)) return false;
    
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  }
}

module.exports = DailyBriefingTool;
