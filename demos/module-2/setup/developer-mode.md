# Developer Mode Setup Guide

This guide explains how to enable and use Developer Mode in ChatGPT for building and testing ChatGPT apps.

## What is Developer Mode?

Developer Mode is a special ChatGPT feature that allows you to:
- Build and test custom apps
- Use the ChatGPT Apps SDK
- Integrate with Model Context Protocol (MCP) servers
- Debug and iterate on app functionality

## Enabling Developer Mode

### Prerequisites

- ChatGPT Plus subscription
- Access to ChatGPT with Developer Mode (may require waitlist)
- MCP server running (see [Installation Guide](installation.md))

### Step 1: Access ChatGPT

1. Go to [chat.openai.com](https://chat.openai.com)
2. Log in with your OpenAI account
3. Ensure you have ChatGPT Plus subscription

### Step 2: Enable Developer Mode

1. Click on your profile icon in the bottom left
2. Select "Settings" from the menu
3. Look for "Developer Mode" or "Beta Features"
4. Toggle "Developer Mode" to enable

**Note**: Developer Mode may not be available to all users initially. You may need to join a waitlist.

### Step 3: Verify Developer Mode

Once enabled, you should see:
- "Developer Mode" indicator in the interface
- Additional options in the chat interface
- Ability to mention apps and tools

## Using Developer Mode

### Starting a Developer Session

1. Start a new chat in ChatGPT
2. Ensure Developer Mode is active (check for indicator)
3. You can now use app development features

### Registering MCP Servers

To connect your MCP server:

1. Start your MCP server locally:
   ```bash
   cd mcp-server
   npm start
   ```

2. In ChatGPT, register the server:
   ```
   /register_mcp_server http://localhost:3001
   ```

3. Verify registration:
   ```
   /list_mcp_servers
   ```

### Building Apps in ChatGPT

#### Method 1: Natural Language

Simply describe the app you want to build:

```
Build a daily briefing app that shows weather, news, calendar events, and personalized recommendations. Use the MCP server at localhost:3001 for data.
```

#### Method 2: Direct Tool Invocation

```
Use the generate_daily_briefing tool with location "San Francisco" and interests ["Technology", "Business"]
```

#### Method 3: App Registration

```
/register_app daily-briefing-app
```

## Developer Mode Features

### App Discovery

- Apps are automatically discovered based on context
- Natural language triggers app invocation
- Context-aware suggestions

### Tool Integration

- Direct access to MCP server tools
- Real-time data fetching
- Interactive responses

### Debugging Tools

- Request/response logging
- Error tracking
- Performance monitoring

### Iteration Support

- Hot reload functionality
- Live updates
- Version management

## ChatGPT Apps SDK Integration

### window.openai API

When your app runs in ChatGPT, it gets access to the `window.openai` API:

```javascript
// Check if running in ChatGPT
if (typeof window.openai !== 'undefined') {
    // Register tools
    window.openai.tools = {
        generate_daily_briefing: handleGenerateBriefing
    };
    
    // Listen for messages
    window.openai.onMessage = handleMessage;
    
    // Notify readiness
    window.openai.ready({
        type: 'daily-briefing-app',
        capabilities: ['generate_briefing', 'display_briefing']
    });
}
```

### Iframe Context

Your app runs in a secure iframe with:
- Limited DOM access
- Controlled network access
- Security restrictions

## Testing Your App

### Local Testing Workflow

1. **Start MCP Server**
   ```bash
   cd mcp-server
   npm start
   ```

2. **Enable Developer Mode** in ChatGPT

3. **Register MCP Server**
   ```
   /register_mcp_server http://localhost:3001
   ```

4. **Test App Invocation**
   ```
   Create a daily briefing for San Francisco with technology interests
   ```

5. **Verify Response**
   - Check app rendering
   - Verify data accuracy
   - Test interactive elements

### Debugging in Developer Mode

#### Enable Debug Logging

```
/set_debug_mode true
```

#### View Request Logs

```
/show_request_logs
```

#### Check MCP Server Status

```
/check_mcp_server localhost:3001
```

#### Test Individual Tools

```
/test_tool generate_daily_briefing {"location": "San Francisco"}
```

## Common Developer Mode Issues

### MCP Server Connection Issues

**Problem**: "Unable to connect to MCP server"

**Solutions**:
1. Verify server is running: `curl http://localhost:3001/health`
2. Check CORS configuration
3. Ensure correct port and URL
4. Verify firewall settings

**Problem**: "Tool not found"

**Solutions**:
1. Check server registration: `/list_mcp_servers`
2. Verify tool names match exactly
3. Check server logs for errors
4. Restart MCP server

### App Rendering Issues

**Problem**: App doesn't render in ChatGPT

**Solutions**:
1. Check iframe security policies
2. Verify JavaScript syntax
3. Test component in standalone mode
4. Check browser console for errors

**Problem**: window.openai not available

**Solutions**:
1. Ensure Developer Mode is enabled
2. Check app registration
3. Verify iframe context
4. Test with simulation mode

## Best Practices

### Development Workflow

1. **Local Development First**
   - Test components standalone
   - Verify MCP server functionality
   - Use browser DevTools for debugging

2. **Gradual Integration**
   - Start with simple tools
   - Add complexity incrementally
   - Test each integration step

3. **Error Handling**
   - Implement graceful fallbacks
   - Provide user feedback
   - Log errors for debugging

### Code Organization

```
project/
  mcp-server/          # Backend logic
  web-component/       # Frontend component
  setup/              # Configuration guides
  inspector/          # Testing tools
```

### Security Considerations

- Validate all inputs
- Sanitize user data
- Implement rate limiting
- Follow OpenAI usage policies

## Advanced Features

### Custom App Registration

```javascript
// Advanced app configuration
window.openai.ready({
    type: 'daily-briefing-app',
    version: '1.0.0',
    capabilities: [
        'generate_briefing',
        'display_briefing',
        'refresh_data',
        'user_preferences'
    ],
    metadata: {
        name: 'Daily Briefing',
        description: 'Personalized daily briefing with weather, news, and calendar',
        author: 'Your Name',
        permissions: ['location', 'calendar']
    }
});
```

### Real-time Updates

```javascript
// Handle real-time data updates
window.openai.onRealTimeUpdate = (update) => {
    if (update.type === 'weather_change') {
        refreshWeatherData();
    }
};
```

### User Preferences

```javascript
// Store and retrieve user preferences
window.openai.setPreferences({
    location: 'San Francisco',
    interests: ['Technology', 'Business'],
    refresh_interval: 300000 // 5 minutes
});
```

## Troubleshooting Checklist

Before seeking help, verify:

- [ ] Developer Mode is enabled
- [ ] MCP server is running and accessible
- [ ] App is properly registered
- [ ] Tools are correctly named
- [ ] No JavaScript errors in console
- [ ] Network requests are successful
- [ ] CORS headers are properly set
- [ ] Security policies allow required operations

## Getting Help

### Resources

- [ChatGPT Developer Documentation](https://openai.com/chatgpt/developers)
- [MCP Protocol Documentation](https://modelcontextprotocol.io/)
- [ChatGPT Apps SDK Reference](https://openai.com/chatgpt/apps/sdk)

### Community

- OpenAI Developer Forums
- Discord Community
- Stack Overflow (chatgpt-apps tag)

### Support

For Developer Mode specific issues:
1. Check OpenAI status page
2. Review documentation
3. Contact OpenAI support

## Next Steps

After setting up Developer Mode:

1. Practice with the Daily Briefing app
2. Experiment with different app types
3. Explore advanced SDK features
4. Build your own custom apps
5. Submit apps to ChatGPT ecosystem

Remember: Developer Mode is a powerful tool for building ChatGPT apps. Start simple, iterate frequently, and test thoroughly before deploying to production.
