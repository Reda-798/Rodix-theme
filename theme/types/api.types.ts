/**
 * Generic shape of a successful API response
 */
export interface ApiResponse<T> {
  /** The specific data element returned from the server */
  data: T;
  /** Supplementary status or operational message */
  message: string;
  /** Indicates absolute operational success */
  success: boolean;
}

/**
 * Generic shape of an API error response
 */
export interface ApiError {
  /** High-level fault summary */
  message: string;
  /** Field-specific or low-level validation errors optionally returned */
  errors?: Record<string, string[]>;
  /** Relevant HTTP status code */
  status: number;
}

/**
 * Generic structural shape of paginated entities
 */
export interface PaginatedResponse<T> {
  /** Ordered list of retrieved items */
  data: T[];
  /** Extra metadata regarding the current pagination context */
  meta: {
    /** Current page being read */
    current_page: number;
    /** The index of the final theoretical page */
    last_page: number;
    /** Allowed number of elements mapped to per page */
    per_page: number;
    /** The strict total of all valid entries known locally */
    total: number;
  };
}
