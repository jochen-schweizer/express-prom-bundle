'use strict';
/* eslint-env jasmine */

const bundle = require('../src/index');

describe('ESM import', () => {
  it('exposes the helper functions as named exports', async () => {
    const esm = await import('../src/index.js');
    expect(esm.normalizePath).toBe(bundle.normalizePath);
    expect(esm.normalizeStatusCode).toBe(bundle.normalizeStatusCode);
    expect(esm.clusterMetrics).toBe(bundle.clusterMetrics);
    expect(esm.promClient).toBe(bundle.promClient);
    expect(esm.default).toBe(bundle);
  });
});
