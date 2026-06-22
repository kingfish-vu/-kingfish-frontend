import type { PaginationMeta, SortConfig, FilterCondition, PaginationParams } from './common.types';

/** Standard API success response */
export interface ApiResponse<T> {
  data: T;
  message?: string;
  timestamp: string;
}

/** Paginated API response */
export interface PaginatedResponse<T> {
  data: T[];
  meta: PaginationMeta;
  message?: string;
  timestamp: string;
}

/** API error response */
export interface ApiError {
  status: number;
  code: string;
  message: string;
  details?: Record<string, string[]>;
  timestamp: string;
  path?: string;
}

/** Validation error detail */
export interface ValidationError {
  field: string;
  message: string;
  code: string;
}

/** List query parameters */
export interface ListQueryParams extends PaginationParams {
  sort?: SortConfig;
  filters?: FilterCondition[];
  search?: string;
}

/** Mutation response for create/update */
export interface MutationResponse<T> {
  data: T;
  message: string;
  timestamp: string;
}

/** Delete response */
export interface DeleteResponse {
  id: string | number;
  message: string;
  timestamp: string;
}

/** Bulk operation response */
export interface BulkOperationResponse {
  succeeded: number;
  failed: number;
  errors?: Array<{
    id: string | number;
    message: string;
  }>;
  timestamp: string;
}

/** File upload response */
export interface FileUploadResponse {
  id: string;
  filename: string;
  url: string;
  size: number;
  mimeType: string;
  timestamp: string;
}

/** Health check response */
export interface HealthCheckResponse {
  status: 'healthy' | 'degraded' | 'unhealthy';
  version: string;
  uptime: number;
  services: Record<string, {
    status: 'up' | 'down';
    latency?: number;
  }>;
}

/** Request configuration */
export interface RequestConfig {
  signal?: AbortSignal;
  headers?: Record<string, string>;
  params?: Record<string, string | number | boolean | undefined>;
}
