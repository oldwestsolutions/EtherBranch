import type { HttpClient } from '../http.js';

/** Base class shared by all API resource groups. */
export abstract class Resource {
  constructor(protected readonly http: HttpClient) {}
}
