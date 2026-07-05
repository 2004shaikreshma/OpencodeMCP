const { expect } = require('@playwright/test');

async function validateStatusCode(response, expectedStatus) {
  expect(response.status()).toBe(expectedStatus);
}

async function validateResponseBody(response, expectedFields) {
  const body = await response.json();
  for (const [key, value] of Object.entries(expectedFields)) {
    expect(body).toHaveProperty(key);
    if (value !== undefined) {
      expect(body[key]).toEqual(value);
    }
  }
  return body;
}

async function validateResponseSchema(response, schema) {
  const body = await response.json();
  for (const [key, type] of Object.entries(schema)) {
    expect(body).toHaveProperty(key);
    if (type === 'array') {
      expect(Array.isArray(body[key])).toBe(true);
      if (body[key].length > 0 && schema[`${key}_item_schema`]) {
        for (const item of body[key]) {
          for (const [itemKey, itemType] of Object.entries(schema[`${key}_item_schema`])) {
            expect(item).toHaveProperty(itemKey);
            expect(typeof item[itemKey]).toBe(itemType);
          }
        }
      }
    } else if (type === 'object') {
      expect(typeof body[key]).toBe('object');
      expect(body[key]).not.toBeNull();
      if (schema[`${key}_schema`]) {
        for (const [nestedKey, nestedType] of Object.entries(schema[`${key}_schema`])) {
          expect(body[key]).toHaveProperty(nestedKey);
          if (nestedType === 'number') {
            expect(typeof body[key][nestedKey]).toBe('number');
          } else if (nestedType === 'string') {
            expect(typeof body[key][nestedKey]).toBe('string');
          } else if (nestedType === 'boolean') {
            expect(typeof body[key][nestedKey]).toBe('boolean');
          }
        }
      }
    } else if (type === 'number') {
      expect(typeof body[key]).toBe('number');
    } else if (type === 'string') {
      expect(typeof body[key]).toBe('string');
    } else if (type === 'boolean') {
      expect(typeof body[key]).toBe('boolean');
    }
  }
  return body;
}

async function validateDataTypes(response, expectedTypes) {
  const body = await response.json();
  for (const [key, expectedType] of Object.entries(expectedTypes)) {
    expect(body).toHaveProperty(key);
    if (expectedType === 'array') {
      expect(Array.isArray(body[key])).toBe(true);
    } else if (expectedType === 'number') {
      expect(typeof body[key]).toBe('number');
    } else if (expectedType === 'string') {
      expect(typeof body[key]).toBe('string');
    } else if (expectedType === 'boolean') {
      expect(typeof body[key]).toBe('boolean');
    } else if (expectedType === 'object') {
      expect(typeof body[key]).toBe('object');
      expect(body[key]).not.toBeNull();
    }
  }
  return body;
}

async function validateResponseTime(response, maxMs = 5000) {
  const timing = response.headers()['request-duration'];
  if (timing) {
    expect(Number(timing)).toBeLessThan(maxMs);
  }
}

module.exports = {
  validateStatusCode,
  validateResponseBody,
  validateResponseSchema,
  validateDataTypes,
  validateResponseTime,
};
