# Daily Briefing Web Component

This is the frontend web component for the Daily Briefing ChatGPT app. It provides a rich, interactive user interface that integrates seamlessly with ChatGPT through the `window.openai` API.

## Features

- **Custom Web Component**: Built with Shadow DOM for encapsulation
- **ChatGPT Integration**: Full `window.openai` API support
- **Responsive Design**: Works on all device sizes
- **Real-time Updates**: Dynamic content generation and refresh
- **Error Handling**: Graceful error states and loading indicators
- **Standalone Mode**: Works outside ChatGPT for testing

## Files

- `daily-briefing-component.js` - Main web component implementation
- `app.html` - Demo page with controls and testing features
- `README.md` - This documentation

## Usage

### In ChatGPT (Production)

When embedded in ChatGPT, the component automatically:

1. Detects the ChatGPT environment via `window.openai`
2. Registers tool handlers with ChatGPT
3. Listens for messages from ChatGPT
4. Sends ready notification with capabilities

### Standalone (Development/Testing)

Open `app.html` in a browser to test the component:

```bash
# Simple HTTP server
cd web-component
python3 -m http.server 8020

# Then open: http://localhost:8020/app.html
```

## API Integration

### window.openai Tools

The component registers these tools with ChatGPT:

```javascript
window.openai.tools = {
  generate_daily_briefing: this.handleGenerateBriefing.bind(this),
  get_briefing_template: this.handleGetTemplate.bind(this)
};
```

### Message Handling

```javascript
window.openai.onMessage = this.handleChatGPTMessage.bind(this);
```

Supported message types:
- `generate_briefing` - Generate a new daily briefing
- `refresh` - Refresh current briefing data
- `update_preferences` - Update user preferences

### Ready Notification

```javascript
window.openai.ready({
  type: 'daily-briefing-app',
  capabilities: ['generate_briefing', 'display_briefing', 'refresh_data']
});
```

## Component Structure

### HTML Structure

```html
<daily-briefing-component></daily-briefing-component>
```

### Data Flow

1. ChatGPT sends message to component
2. Component calls MCP server tool
3. Component receives briefing data
4. Component renders the briefing UI
5. User can interact with refresh/update controls

### Sections

The briefing displays four main sections:

1. **Weather** - Current weather conditions and forecast
2. **News** - Top news articles filtered by interests
3. **Calendar** - Today's schedule and events
4. **Recommendations** - Personalized suggestions

## Styling

The component uses Shadow DOM with scoped CSS for:

- Consistent theming
- Responsive design
- Interactive states
- Loading and error states

## Testing Features

The demo page includes:

- **Status Indicator** - Shows ChatGPT connection status
- **Control Panel** - Input fields for location, date, interests
- **Simulation Controls** - Simulate ChatGPT messages for testing
- **Code Examples** - Live code snippets showing API usage

## Error Handling

The component handles:

- Network failures gracefully
- Invalid input parameters
- MCP server unavailability
- Missing ChatGPT environment

## Performance

- Lazy loading of content
- Efficient rendering with Shadow DOM
- Minimal DOM manipulation
- Optimized for iframe embedding

## Browser Compatibility

- Chrome 54+ (Shadow DOM)
- Firefox 63+ (Shadow DOM)
- Safari 10.1+ (Shadow DOM)
- Edge 79+ (Shadow DOM)

## Development

### Component Lifecycle

1. `constructor()` - Initialize properties
2. `connectedCallback()` - Set up ChatGPT integration and render
3. `setupWindowOpenAI()` - Configure ChatGPT API
4. `render()` - Render the UI
5. `disconnectedCallback()` - Clean up resources

### Customization

The component can be customized by:

1. Modifying CSS variables in the shadow DOM
2. Extending the component class
3. Adding new sections or data types
4. Customizing the greeting logic

### Debugging

Enable debug mode by adding to console:

```javascript
localStorage.setItem('daily-briefing-debug', 'true');
```

This will enable verbose logging of all API calls and state changes.

## Integration with MCP Server

The component communicates with the MCP server through:

1. Direct HTTP calls (standalone mode)
2. ChatGPT tool calls (production mode)
3. Simulated responses (development mode)

The MCP server provides:

- Weather data
- News articles
- Calendar events
- Personalized recommendations

## Security

- Input sanitization for all user inputs
- XSS prevention through Shadow DOM
- No direct DOM manipulation
- Secure data handling

## Next Steps

- Add user preference persistence
- Implement real-time data updates
- Add accessibility features
- Integrate with real APIs
- Add animation and transitions
