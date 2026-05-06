# MCP Inspector Verification Examples

This guide provides comprehensive examples for using the MCP Inspector to verify and debug the Daily Briefing app functionality.

## What is MCP Inspector?

MCP Inspector is a debugging tool that allows you to:
- Inspect MCP server capabilities
- Test tool calls in real-time
- View request/response logs
- Debug integration issues
- Verify protocol compliance

## Setting Up MCP Inspector

### Installation

```bash
# Install MCP Inspector globally
npm install -g @modelcontextprotocol/inspector

# Or use npx
npx @modelcontextprotocol/inspector
```

### Connecting to Your Server

```bash
# Start your MCP server first
cd mcp-server
npm start

# In another terminal, connect Inspector
npx @modelcontextprotocol/inspector connect stdio

# Or connect to HTTP endpoint
npx @modelcontextprotocol/inspector connect http://localhost:3001
```

## Basic Verification Workflow

### Step 1: Server Connection

```
$ npx @modelcontextprotocol/inspector connect stdio
Connecting to MCP server...
Server connected successfully
Server info:
  Name: daily-briefing-server
  Version: 1.0.0
  Capabilities: tools
```

### Step 2: List Available Tools

```
inspector> list-tools
Available tools:
1. generate_daily_briefing
   Description: Generate a personalized daily briefing with weather, news, and calendar events
   Parameters:
     - date (string, optional): Date for briefing (YYYY-MM-DD format)
     - location (string, optional): Location for weather information
     - interests (array, optional): User interests for news filtering

2. get_briefing_template
   Description: Get the template structure for daily briefing
   Parameters: (none)
```

### Step 3: Test Tool Execution

```
inspector> call-tool generate_daily_briefing
Parameters: {"location": "San Francisco", "interests": ["Technology"]}
Executing tool...
Response received:
{
  "content": [
    {
      "type": "text",
      "text": "{\"date\":\"2024-01-15\",\"location\":\"San Francisco\",...}"
    }
  ]
}
```

## Detailed Verification Examples

### Example 1: Basic Daily Briefing Generation

**Objective**: Verify the core functionality works correctly

**Command Sequence**:

```bash
# 1. Connect to server
npx @modelcontextprotocol/inspector connect stdio

# 2. Verify server info
inspector> server-info

# 3. List tools
inspector> list-tools

# 4. Call generate_daily_briefing with minimal parameters
inspector> call-tool generate_daily_briefing
Parameters: {}

# 5. Verify response structure
inspector> last-response
```

**Expected Output**:

```json
{
  "content": [
    {
      "type": "text",
      "text": {
        "date": "2024-01-15",
        "location": "San Francisco",
        "greeting": "Good morning! Here's your daily briefing.",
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
    }
  ]
}
```

### Example 2: Parameter Validation Testing

**Objective**: Verify input validation works correctly

**Test Cases**:

```bash
# Test valid date
inspector> call-tool generate_daily_briefing
Parameters: {"date": "2024-01-15", "location": "New York"}

# Test invalid date format
inspector> call-tool generate_daily_briefing
Parameters: {"date": "invalid-date", "location": "New York"}

# Test empty interests array
inspector> call-tool generate_daily_briefing
Parameters: {"interests": [], "location": "Boston"}

# Test multiple interests
inspector> call-tool generate_daily_briefing
Parameters: {"interests": ["Technology", "Business", "Health"], "location": "Chicago"}
```

**Expected Validation Results**:

- Valid dates should succeed
- Invalid dates should return error messages
- Empty arrays should be handled gracefully
- Multiple interests should filter news appropriately

### Example 3: Template Structure Verification

**Objective**: Verify the template endpoint provides correct structure

**Command**:

```bash
inspector> call-tool get_briefing_template
Parameters: {}
```

**Expected Output**:

```json
{
  "content": [
    {
      "type": "text",
      "text": {
        "structure": {
          "header": {
            "date": "string",
            "greeting": "string"
          },
          "sections": {
            "weather": "object",
            "news": "array",
            "calendar": "array",
            "recommendations": "array"
          },
          "footer": {
            "generated_at": "string",
            "source": "string"
          }
        }
      }
    }
  ]
}
```

### Example 4: Performance Testing

**Objective**: Verify response times and performance

**Commands**:

```bash
# Enable timing
inspector> set-timing true

# Run multiple requests
inspector> call-tool generate_daily_briefing
Parameters: {"location": "San Francisco"}
# Note response time

inspector> call-tool generate_daily_briefing
Parameters: {"location": "New York", "interests": ["Technology"]}
# Note response time

inspector> call-tool generate_daily_briefing
Parameters: {"location": "Chicago", "interests": ["Business", "Health"]}
# Note response time

# View timing summary
inspector> timing-summary
```

**Expected Performance**:
- Simple requests: < 500ms
- Complex requests: < 1000ms
- Consistent response times across requests

### Example 5: Error Handling Verification

**Objective**: Verify proper error handling and reporting

**Test Cases**:

```bash
# Test with malformed JSON
inspector> call-tool generate_daily_briefing
Parameters: {"invalid": json}

# Test with unexpected parameter types
inspector> call-tool generate_daily_briefing
Parameters: {"location": 123, "interests": "not-an-array"}

# Test server stress
inspector> call-tool generate_daily_briefing
Parameters: {"location": "A".repeat(1000)}
```

**Expected Error Responses**:

```json
{
  "error": {
    "code": -32603,
    "message": "Internal error: Invalid parameter type",
    "data": {
      "parameter": "location",
      "expected": "string",
      "received": "number"
    }
  }
}
```

## Advanced Verification Scenarios

### Scenario 1: End-to-End Integration Test

**Objective**: Verify complete workflow from request to response

**Test Script**:

```bash
# 1. Verify server health
inspector> health-check

# 2. Test template retrieval
inspector> call-tool get_briefing_template
Parameters: {}

# 3. Generate briefing with full parameters
inspector> call-tool generate_daily_briefing
Parameters: {
  "date": "2024-12-25",
  "location": "New York",
  "interests": ["Technology", "Business", "Health"]
}

# 4. Verify response completeness
inspector> validate-response
Schema: daily-briefing-v1

# 5. Test data consistency
inspector> call-tool generate_daily_briefing
Parameters: {"date": "2024-12-25", "location": "New York"}

# 6. Compare responses
inspector> compare-responses
```

### Scenario 2: Concurrent Request Testing

**Objective**: Verify server handles multiple requests

**Test Commands**:

```bash
# Start concurrent testing mode
inspector> concurrent-test
Requests: 10
Concurrency: 3
Tool: generate_daily_briefing
Parameters: {"location": "San Francisco"}

# Monitor progress
inspector> test-status

# View results
inspector> test-results
```

**Expected Results**:
- All requests complete successfully
- Response times within acceptable range
- No request failures or timeouts

### Scenario 3: Data Consistency Testing

**Objective**: Verify data consistency across multiple calls

**Test Sequence**:

```bash
# Generate briefing for same date/location multiple times
inspector> call-tool generate_daily_briefing
Parameters: {"date": "2024-01-15", "location": "San Francisco"}
# Save as response1

inspector> call-tool generate_daily_briefing
Parameters: {"date": "2024-01-15", "location": "San Francisco"}
# Save as response2

# Compare responses
inspector> compare-responses
Response1: response1
Response2: response2
Tolerance: time-only
```

**Expected Results**:
- Same data structure
- Consistent weather for same location/date
- Only timestamps should differ

## Debugging Common Issues

### Issue 1: Server Connection Failed

**Symptoms**:
```
Error: Could not connect to MCP server
Connection timeout
```

**Debugging Steps**:

```bash
# 1. Verify server is running
curl http://localhost:3001/health

# 2. Check server logs
cd mcp-server
npm run dev

# 3. Test connection with different method
npx @modelcontextprotocol/inspector connect http://localhost:3001

# 4. Check port availability
netstat -an | grep 3001
```

### Issue 2: Tool Not Found

**Symptoms**:
```
Error: Tool 'generate_daily_briefing' not found
Available tools: []
```

**Debugging Steps**:

```bash
# 1. List available tools
inspector> list-tools

# 2. Check server registration
inspector> server-info

# 3. Verify tool registration in server code
grep -r "generate_daily_briefing" mcp-server/

# 4. Restart server
cd mcp-server
npm start
```

### Issue 3: Invalid Response Format

**Symptoms**:
```
Error: Invalid response format
Missing required fields
```

**Debugging Steps**:

```bash
# 1. Check raw response
inspector> raw-response

# 2. Validate response schema
inspector> validate-response
Schema: mcp-response

# 3. Check server implementation
cd mcp-server
node -e "
const DailyBriefingTool = require('./tools/daily-briefing');
const tool = new DailyBriefingTool();
tool.generate().then(console.log);
"

# 4. Test with minimal parameters
inspector> call-tool generate_daily_briefing
Parameters: {}
```

### Issue 4: Performance Issues

**Symptoms**:
```
Response time > 5000ms
Request timeout
Memory usage high
```

**Debugging Steps**:

```bash
# 1. Enable detailed timing
inspector> set-timing true
inspector> set-verbose true

# 2. Monitor resource usage
inspector> resource-monitor

# 3. Test with different parameters
inspector> call-tool generate_daily_briefing
Parameters: {"location": "Test"}

# 4. Profile server
cd mcp-server
node --prof server.js
```

## Automation Scripts

### Automated Verification Script

Create `inspector/verify.sh`:

```bash
#!/bin/bash

echo "Starting MCP Inspector Verification..."

# Start server in background
cd mcp-server
npm start &
SERVER_PID=$!

# Wait for server to start
sleep 3

# Run verification tests
echo "1. Testing server connection..."
npx @modelcontextprotocol/inspector connect stdio <<EOF
server-info
list-tools
call-tool generate_daily_briefing
Parameters: {"location": "San Francisco"}
call-tool get_briefing_template
Parameters: {}
exit
EOF

# Check results
if [ $? -eq 0 ]; then
    echo "Verification completed successfully!"
else
    echo "Verification failed!"
fi

# Stop server
kill $SERVER_PID
```

### Continuous Monitoring Script

Create `inspector/monitor.sh`:

```bash
#!/bin/bash

echo "Starting MCP Server Monitoring..."

while true; do
    # Test server health
    curl -s http://localhost:3001/health > /dev/null
    if [ $? -ne 0 ]; then
        echo "Server health check failed!"
        # Restart server
        cd mcp-server
        npm start &
    fi
    
    # Test tool availability
    npx @modelcontextprotocol/inspector connect stdio <<EOF > /tmp/inspector.log
list-tools
exit
EOF
    
    # Check for errors
    if grep -q "error" /tmp/inspector.log; then
        echo "Tool availability check failed!"
    fi
    
    sleep 60
done
```

## Integration with Demo Flow

### Pre-Demo Verification Checklist

Before running the demo, verify:

```bash
# 1. Server health
curl http://localhost:3001/health

# 2. Tool availability
npx @modelcontextprotocol/inspector connect stdio <<EOF
list-tools
exit
EOF

# 3. Sample tool execution
npx @modelcontextprotocol/inspector connect stdio <<EOF
call-tool generate_daily_briefing
Parameters: {"location": "San Francisco"}
exit
EOF

# 4. Response validation
npx @modelcontextprotocol/inspector connect stdio <<EOF
call-tool generate_daily_briefing
Parameters: {"location": "San Francisco"}
validate-response
Schema: daily-briefing-v1
exit
EOF
```

### During Demo Monitoring

Monitor the following metrics:

- Response times
- Error rates
- Resource usage
- Request patterns

### Post-Demo Analysis

```bash
# Generate demo report
inspector> generate-report
Period: demo-session
Metrics: response-time, error-rate, success-rate

# Export logs
inspector> export-logs
Format: json
Period: demo-session
File: demo-logs.json
```

## Best Practices

### 1. Regular Verification

- Run verification tests before each demo
- Monitor server health continuously
- Test with different parameter combinations
- Validate response schemas

### 2. Performance Monitoring

- Track response times over time
- Monitor resource usage
- Set up alerts for performance degradation
- Optimize based on metrics

### 3. Error Documentation

- Document common errors and solutions
- Create troubleshooting guides
- Maintain error code reference
- Share knowledge with team

### 4. Test Coverage

- Test all tool parameters
- Verify error handling
- Test edge cases
- Validate data consistency

## Troubleshooting Quick Reference

| Issue | Symptom | Solution |
|-------|---------|----------|
| Connection failed | "Could not connect" | Check server status, verify port |
| Tool not found | "Tool not found" | Restart server, verify registration |
| Invalid response | "Invalid format" | Check server implementation |
| Slow response | >5s response time | Check server performance |
| Memory leak | High memory usage | Restart server, check for leaks |

## Next Steps

After mastering MCP Inspector:

1. Create custom verification scripts
2. Set up automated testing pipelines
3. Integrate with CI/CD workflows
4. Monitor production deployments
5. Share insights with team

Remember: MCP Inspector is your primary tool for ensuring the Daily Briefing app works correctly and performs well in production.
