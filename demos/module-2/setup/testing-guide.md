# Testing Guide

This comprehensive guide covers testing strategies for the Daily Briefing ChatGPT app, from unit testing to end-to-end integration testing.

## Testing Overview

The Daily Briefing app has multiple components that require testing:

1. **MCP Server** - Backend logic and API endpoints
2. **Web Component** - Frontend UI and ChatGPT integration
3. **Integration** - End-to-end ChatGPT app functionality
4. **User Experience** - Demo flow and speaker notes

## MCP Server Testing

### Unit Testing

#### Test the Daily Briefing Tool

Create `mcp-server/test/test.js`:

```javascript
const DailyBriefingTool = require('../tools/daily-briefing');

async function testDailyBriefingTool() {
    const tool = new DailyBriefingTool();
    
    console.log('Testing Daily Briefing Tool...');
    
    // Test basic generation
    const result = await tool.generate({
        location: 'San Francisco',
        interests: ['Technology']
    });
    
    console.log('Generated briefing:', JSON.stringify(result, null, 2));
    
    // Test validation
    try {
        await tool.validateParams({ date: 'invalid-date' });
        console.error('Validation should have failed');
    } catch (error) {
        console.log('Validation works:', error.message);
    }
    
    console.log('Daily Briefing Tool tests completed!');
}

testDailyBriefingTool().catch(console.error);
```

Run the test:
```bash
cd mcp-server
node test/test.js
```

#### API Endpoint Testing

Test HTTP endpoints using curl or a tool like Postman:

```bash
# Health check
curl http://localhost:3001/health

# Generate briefing
curl -X POST http://localhost:3001/tools/daily-briefing \
  -H "Content-Type: application/json" \
  -d '{
    "location": "San Francisco",
    "interests": ["Technology", "Business"],
    "date": "2024-01-15"
  }'

# Test error handling
curl -X POST http://localhost:3001/tools/daily-briefing \
  -H "Content-Type: application/json" \
  -d '{"invalid": "data"}'
```

#### Load Testing

Test server performance under load:

```javascript
// mcp-server/test/load-test.js
const http = require('http');
const { performance } = require('perf_hooks');

async function loadTest() {
    const requests = 100;
    const concurrent = 10;
    
    console.log(`Starting load test: ${requests} requests, ${concurrent} concurrent`);
    
    const startTime = performance.now();
    const promises = [];
    
    for (let i = 0; i < requests; i++) {
        promises.push(makeRequest(i));
        
        if (promises.length >= concurrent) {
            await Promise.race(promises);
            promises.splice(promises.findIndex(p => p.settled), 1);
        }
    }
    
    await Promise.all(promises);
    const endTime = performance.now();
    
    console.log(`Load test completed in ${endTime - startTime}ms`);
    console.log(`Average: ${(endTime - startTime) / requests}ms per request`);
}

function makeRequest(id) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({
            location: 'San Francisco',
            interests: ['Technology']
        });
        
        const options = {
            hostname: 'localhost',
            port: 3001,
            path: '/tools/daily-briefing',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': data.length
            }
        };
        
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', chunk => body += chunk);
            res.on('end', () => {
                console.log(`Request ${id} completed with status ${res.statusCode}`);
                resolve();
            });
        });
        
        req.on('error', reject);
        req.write(data);
        req.end();
    });
}

loadTest().catch(console.error);
```

### Integration Testing

Test MCP protocol integration:

```javascript
// mcp-server/test/mcp-integration.js
const { StdioServerTransport } = require('@modelcontextprotocol/sdk/server/stdio.js');
const DailyBriefingServer = require('../server');

async function testMCPIntegration() {
    console.log('Testing MCP Protocol Integration...');
    
    const server = new DailyBriefingServer();
    
    // Test tool listing
    const tools = await server.server.request(
        { method: 'tools/list' },
        { timeout: 5000 }
    );
    
    console.log('Available tools:', JSON.stringify(tools, null, 2));
    
    // Test tool execution
    const result = await server.server.request(
        {
            method: 'tools/call',
            params: {
                name: 'generate_daily_briefing',
                arguments: {
                    location: 'San Francisco',
                    interests: ['Technology']
                }
            }
        },
        { timeout: 10000 }
    );
    
    console.log('Tool execution result:', JSON.stringify(result, null, 2));
    
    console.log('MCP Integration tests completed!');
}

testMCPIntegration().catch(console.error);
```

## Web Component Testing

### Unit Testing

#### Test Component Logic

Create `web-component/test/component-test.js`:

```javascript
// Test component functionality in isolation
function testComponentLogic() {
    console.log('Testing Web Component Logic...');
    
    // Test greeting generation
    const mockComponent = {
        generateGreeting() {
            const hour = new Date().getHours();
            if (hour < 12) return 'Good morning!';
            if (hour < 17) return 'Good afternoon!';
            return 'Good evening!';
        }
    };
    
    const greeting = mockComponent.generateGreeting();
    console.log('Generated greeting:', greeting);
    
    // Test data validation
    const mockComponent2 = {
        isValidDate(dateString) {
            const regex = /^\d{4}-\d{2}-\d{2}$/;
            if (!regex.test(dateString)) return false;
            const date = new Date(dateString);
            return date instanceof Date && !isNaN(date);
        }
    };
    
    console.log('Valid date test:', mockComponent2.isValidDate('2024-01-15'));
    console.log('Invalid date test:', mockComponent2.isValidDate('invalid'));
    
    console.log('Component logic tests completed!');
}

testComponentLogic();
```

#### Test ChatGPT Integration

Create `web-component/test/chatgpt-integration.html`:

```html
<!DOCTYPE html>
<html>
<head>
    <title>ChatGPT Integration Test</title>
</head>
<body>
    <h1>ChatGPT Integration Test</h1>
    <div id="test-results"></div>
    
    <script>
        // Simulate window.openai
        window.openai = {
            tools: {},
            onMessage: null,
            ready: function(config) {
                console.log('ChatGPT ready:', config);
                document.getElementById('test-results').innerHTML += 
                    '<p>ChatGPT ready: ' + JSON.stringify(config) + '</p>';
            }
        };
        
        // Load component
        const script = document.createElement('script');
        script.src = 'daily-briefing-component.js';
        script.onload = function() {
            console.log('Component loaded');
            
            // Test tool registration
            if (window.openai.tools.generate_daily_briefing) {
                document.getElementById('test-results').innerHTML += 
                    '<p>Tool registration: SUCCESS</p>';
            } else {
                document.getElementById('test-results').innerHTML += 
                    '<p>Tool registration: FAILED</p>';
            }
            
            // Test message handling
            if (window.openai.onMessage) {
                document.getElementById('test-results').innerHTML += 
                    '<p>Message handler: SUCCESS</p>';
            } else {
                document.getElementById('test-results').innerHTML += 
                    '<p>Message handler: FAILED</p>';
            }
        };
        document.head.appendChild(script);
    </script>
</body>
</html>
```

### Browser Testing

#### Cross-Browser Testing

Test the component in different browsers:

1. **Chrome/Chromium** - Primary target browser
2. **Firefox** - Alternative browser
3. **Safari** - macOS/iOS testing
4. **Edge** - Windows testing

#### Responsive Testing

Test different screen sizes:

```javascript
// web-component/test/responsive-test.js
function testResponsive() {
    const sizes = [
        { width: 320, height: 568, name: 'iPhone SE' },
        { width: 375, height: 667, name: 'iPhone 8' },
        { width: 768, height: 1024, name: 'iPad' },
        { width: 1024, height: 768, name: 'Desktop Small' },
        { width: 1920, height: 1080, name: 'Desktop Large' }
    ];
    
    sizes.forEach(size => {
        console.log(`Testing ${size.name}: ${size.width}x${size.height}`);
        // In a real test, you would resize the window and verify layout
    });
}

testResponsive();
```

## End-to-End Integration Testing

### ChatGPT Demo Flow Testing

Create a comprehensive test script for the complete demo:

```javascript
// setup/demo-flow-test.js
const puppeteer = require('puppeteer');

async function testDemoFlow() {
    console.log('Starting End-to-End Demo Flow Test...');
    
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();
    
    try {
        // Step 1: Open web component
        await page.goto('http://localhost:8020/app.html');
        await page.waitForSelector('daily-briefing-component');
        
        // Step 2: Check status
        const status = await page.$eval('#status-indicator', el => el.textContent);
        console.log('Status:', status);
        
        // Step 3: Generate briefing
        await page.type('#location-input', 'San Francisco');
        await page.click('#generate-btn');
        
        // Step 4: Wait for results
        await page.waitForTimeout(2000);
        
        // Step 5: Verify sections
        const sections = await page.$eval('.sections', el => el.children.length);
        console.log('Number of sections:', sections);
        
        // Step 6: Test refresh
        await page.click('#refresh-btn');
        await page.waitForTimeout(1000);
        
        console.log('Demo flow test completed successfully!');
        
    } catch (error) {
        console.error('Demo flow test failed:', error);
    } finally {
        await browser.close();
    }
}

testDemoFlow().catch(console.error);
```

### MCP Inspector Testing

Test with MCP Inspector for verification:

```bash
# Start MCP server with inspector
cd mcp-server
npm run dev

# In another terminal, test with inspector
npx @modelcontextprotocol/inspector
```

Create test scenarios:

```javascript
// inspector/test-scenarios.js
const testScenarios = [
    {
        name: 'Basic Daily Briefing',
        tool: 'generate_daily_briefing',
        params: {
            location: 'San Francisco',
            interests: ['Technology']
        }
    },
    {
        name: 'Custom Date Briefing',
        tool: 'generate_daily_briefing',
        params: {
            date: '2024-12-25',
            location: 'New York',
            interests: ['Business', 'Health']
        }
    },
    {
        name: 'Get Template',
        tool: 'get_briefing_template',
        params: {}
    }
];

console.log('MCP Inspector Test Scenarios:');
testScenarios.forEach((scenario, index) => {
    console.log(`${index + 1}. ${scenario.name}`);
    console.log(`   Tool: ${scenario.tool}`);
    console.log(`   Params: ${JSON.stringify(scenario.params, null, 2)}`);
    console.log('');
});
```

## Performance Testing

### Frontend Performance

```javascript
// web-component/test/performance-test.js
function measurePerformance() {
    const component = document.querySelector('daily-briefing-component');
    
    // Measure initial render
    const startRender = performance.now();
    component.render();
    const endRender = performance.now();
    console.log(`Render time: ${endRender - startRender}ms`);
    
    // Measure data generation
    const startGeneration = performance.now();
    component.handleGenerateBriefing({
        location: 'San Francisco',
        interests: ['Technology']
    }).then(() => {
        const endGeneration = performance.now();
        console.log(`Data generation time: ${endGeneration - startGeneration}ms`);
    });
    
    // Measure memory usage
    if (performance.memory) {
        console.log('Memory usage:', {
            used: Math.round(performance.memory.usedJSHeapSize / 1048576) + ' MB',
            total: Math.round(performance.memory.totalJSHeapSize / 1048576) + ' MB'
        });
    }
}

measurePerformance();
```

### Backend Performance

```javascript
// mcp-server/test/performance-test.js
const http = require('http');

async function measureResponseTime() {
    const iterations = 100;
    const times = [];
    
    for (let i = 0; i < iterations; i++) {
        const start = performance.now();
        
        await new Promise((resolve) => {
            const req = http.request({
                hostname: 'localhost',
                port: 3001,
                path: '/tools/daily-briefing',
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            }, (res) => {
                res.on('data', () => {});
                res.on('end', () => {
                    const end = performance.now();
                    times.push(end - start);
                    resolve();
                });
            });
            
            req.write(JSON.stringify({
                location: 'San Francisco',
                interests: ['Technology']
            }));
            req.end();
        });
    }
    
    const avgTime = times.reduce((a, b) => a + b, 0) / times.length;
    const minTime = Math.min(...times);
    const maxTime = Math.max(...times);
    
    console.log(`Performance Results (${iterations} requests):`);
    console.log(`Average: ${avgTime.toFixed(2)}ms`);
    console.log(`Min: ${minTime.toFixed(2)}ms`);
    console.log(`Max: ${maxTime.toFixed(2)}ms`);
}

measureResponseTime().catch(console.error);
```

## Automated Testing Setup

### GitHub Actions Workflow

Create `.github/workflows/test.yml`:

```yaml
name: Test Daily Briefing App

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  test-mcp-server:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: |
        cd mcp-server
        npm install
        
    - name: Run tests
      run: |
        cd mcp-server
        node test/test.js
        
    - name: Start server
      run: |
        cd mcp-server
        npm start &
        sleep 5
        
    - name: Test API endpoints
      run: |
        curl http://localhost:3001/health
        curl -X POST http://localhost:3001/tools/daily-briefing \
          -H "Content-Type: application/json" \
          -d '{"location": "San Francisco"}'

  test-web-component:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
        
    - name: Install HTTP server
      run: npm install -g http-server
      
    - name: Start web component server
      run: |
        cd web-component
        http-server -p 8020 &
        sleep 5
        
    - name: Test component
      run: |
        curl http://localhost:8020/app.html
```

## Test Data Management

### Mock Data

Create test data fixtures:

```javascript
// test/fixtures/mock-data.js
module.exports = {
    sampleBriefing: {
        date: '2024-01-15',
        location: 'San Francisco',
        greeting: 'Good morning! Here\'s your daily briefing.',
        sections: {
            weather: {
                location: 'San Francisco',
                temperature: '72°F',
                condition: 'Sunny',
                humidity: '45%',
                wind: '10 mph'
            },
            news: [
                {
                    title: 'Tech News',
                    category: 'Technology',
                    summary: 'Latest developments in AI',
                    url: '#'
                }
            ],
            calendar: [
                {
                    time: '09:00 AM',
                    title: 'Team Meeting',
                    type: 'meeting'
                }
            ],
            recommendations: [
                'Take a walk during lunch'
            ]
        },
        generated_at: '2024-01-15T10:00:00.000Z',
        source: 'Daily Briefing App'
    },
    
    testRequests: [
        {
            location: 'San Francisco',
            interests: ['Technology'],
            date: '2024-01-15'
        },
        {
            location: 'New York',
            interests: ['Business', 'Health'],
            date: '2024-01-16'
        }
    ]
};
```

## Continuous Integration

### Pre-commit Hooks

Set up pre-commit testing:

```bash
# Install husky
npm install --save-dev husky

# Set up pre-commit hook
npx husky add .husky/pre-commit "npm run test"
```

### Test Coverage

Add coverage reporting:

```bash
# Install coverage tool
npm install --save-dev nyc

# Run tests with coverage
npx nyc npm test
```

## Troubleshooting Tests

### Common Issues

1. **Port conflicts** - Ensure ports 3001 and 8020 are available
2. **Timing issues** - Add proper waits and timeouts
3. **Browser compatibility** - Test in target browsers
4. **Network issues** - Mock external API calls
5. **Memory leaks** - Clean up resources after tests

### Debug Mode

Enable debug logging:

```bash
# MCP Server
DEBUG=mcp:* npm start

# Web Component
localStorage.setItem('daily-briefing-debug', 'true');

# Tests
DEBUG=test:* npm test
```

## Test Documentation

Document test cases and expected results:

1. **Unit Tests** - Individual component functionality
2. **Integration Tests** - Component interaction
3. **End-to-End Tests** - Complete user workflows
4. **Performance Tests** - Speed and resource usage
5. **Security Tests** - Input validation and XSS prevention

## Next Steps

After implementing tests:

1. Run full test suite before each demo
2. Monitor test coverage
3. Add tests for new features
4. Update tests when fixing bugs
5. Use test results for continuous improvement

Remember: Good tests ensure reliable demos and catch issues before they impact your presentation.
