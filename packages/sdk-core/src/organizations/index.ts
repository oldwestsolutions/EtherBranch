import type { Address, ListOptions, Page } from '@etherbranch/shared';
import { Resource } from '../resources/base.js';

export type OrgRole = 'owner' | 'admin' | 'developer' | 'finance' | 'viewer';

/** An organization on the EtherBranch platform. */
export interface Organization {
  id: string;
  name: string;
  slug: string;
  createdAt: string;
}

export interface OrganizationMember {
  id: string;
  email?: string;
  wallet?: Address;
  role: OrgRole;
}

export interface CreateOrganizationParams {
  name: string;
  slug?: string;
}

export interface InviteMemberParams {
  email?: string;
  wallet?: Address;
  role: OrgRole;
}

/** Organization and team management with role-based access control. */
export class OrganizationsResource extends Resource {
  create(params: CreateOrganizationParams): Promise<Organization> {
    return this.http.request('POST', '/v1/organizations', { body: params });
  }

  retrieve(orgId: string): Promise<Organization> {
    return this.http.request('GET', `/v1/organizations/${orgId}`);
  }

  list(options: ListOptions = {}): Promise<Page<Organization>> {
    return this.http.request('GET', '/v1/organizations', { query: { ...options } });
  }

  members(orgId: string): Promise<Page<OrganizationMember>> {
    return this.http.request('GET', `/v1/organizations/${orgId}/members`);
  }

  invite(orgId: string, params: InviteMemberParams): Promise<OrganizationMember> {
    return this.http.request('POST', `/v1/organizations/${orgId}/members`, { body: params });
  }
}
