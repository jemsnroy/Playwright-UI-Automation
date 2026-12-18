import { test, expect } from '@playwright/test'

/*
Exercise A: Basic validation

Let's start with the /api/health endpoint.

Your OpenAPI specification defines:

Endpoint: GET /api/health

Base URL: http://localhost:4000

Expected status: 200 OK

The response contains:

status
version
mode
uptimeSeconds

The mode value must be either clean or buggy.

Validate data types

*/

test("TC_API_001 - Verify API health status", async ({ request }) => {

    // Step 1: Send GET request
    const response = await request.get("http://localhost:4000/api/health");

    // Step 2: Validate HTTP status
    expect(response.status()).toBe(200);

    // Step 3: Convert response to JSON
    const responseBody = await response.json();

    // Step 4: Validate response properties
    expect(responseBody).toHaveProperty('version');
    expect(responseBody).toHaveProperty('mode');
    expect(responseBody).toHaveProperty('uptimeSeconds');

    // Step 5: Validate business rules
    expect(['clean', 'buggy']).toContain(responseBody.mode);

    // Step 6: Validate data types
    expect(typeof responseBody.version).toBe('string');
    expect(typeof responseBody.uptimeSeconds).toBe('number');

    /*
    Exercise B: Response headers
    Extend the test to validate that the response has a JSON-compatible Content-Type.
    */

    // Retrieve response headers
    const headers = response.headers();

    // Retrieve Content-Type
    const contentType = headers['content-type'];

    // Validate Content-Type
    expect(contentType).toBeDefined();
    expect(contentType).toContain('application/json')

})

/**
Exercise C: Response-time validation
Your API supports an optional X-Delay header.
*/

 // Exercise C: Validate API response delay
  test('TC_API_002 - Verify API response delay', async ({ request }) => {

    const expectedDelay = 1000;

    // Capture request start time
    const startTime = performance.now();

    // Send request with X-Delay header
    const response = await request.get('http://localhost:4000/api/health', {
      headers: {
        'X-Delay': expectedDelay.toString()
      }
    });

    // Capture request end time
    const endTime = performance.now();

    // Calculate elapsed time
    const responseTime = endTime - startTime;

    console.log(`Response Time: ${responseTime.toFixed(2)} ms`);

    // Validate HTTP status
    expect(response.status()).toBe(200);

    // Validate minimum delay with scheduling tolerance
    expect(responseTime).toBeGreaterThanOrEqual(expectedDelay - 100);

  });
