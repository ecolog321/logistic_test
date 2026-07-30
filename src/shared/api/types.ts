export type AuctionType = 'request' | 'up' | 'down' | 'fixprice';
export type AuctionStatus = 'draft' | 'active' | 'finished' | 'cancelled';
export type UserTradingStatus = 'none' | 'leading' | 'losing' | 'winner' | 'outbid' | 'waiting';
export type RoutePointType = 'loading' | 'unloading' | 'transit';

export interface AuctionListRequest {
  page: number;
  per_page: number;
  cargo_num?: string | null;
  status?: AuctionStatus | null;
  statuses?: AuctionStatus[] | null;
  auc_type?: AuctionType | null;
  is_available?: boolean | null;
  is_bidder?: boolean | null;
  price_from?: number | null;
  price_to?: number | null;
  loading_date_from?: string | null;
  loading_date_to?: string | null;
}

export interface AuctionListItem {
  uuid: string;
  cargo_num: string;
  auc_type: AuctionType;
  status: AuctionStatus;
  user_trading_status: UserTradingStatus;
  loading_city: string;
  unloading_city: string;
  loading_date: string;
  unloading_date: string;
  cargo_name: string;
  cargo_weight: number;
  cargo_volume: number;
  body_type: string;
  current_price: number;
  price_per_km: number | null;
  bet_step: number | null;
  has_my_bet: boolean;
  can_set_bet: boolean;
  can_view_bets: boolean;
}

export interface AuctionListResponse {
  items: AuctionListItem[];
  total: number;
  page: number;
  per_page: number;
}

export interface Organizer {
  name: string;
  inn?: string | null;
}

export interface Contact {
  name: string;
  phone?: string | null;
  email?: string | null;
}

export interface RoutePoint {
  type: RoutePointType;
  city: string;
  address?: string | null;
  date: string;
  contact_name?: string | null;
  contact_phone?: string | null;
}

export interface CargoDetail {
  name: string;
  weight: number;
  volume: number;
  body_type: string;
  description?: string | null;
  price?: number | null;
}

export interface VehicleRequirements {
  body_type?: string | null;
  loading_type?: string | null;
  temperature?: string | null;
  adr?: boolean | null;
}

export interface PaymentTerms {
  type: string;
  days?: number | null;
  description?: string | null;
}

export interface TradingInfo {
  current_price: number;
  available_price: number;
  bet_step?: number | null;
  min_bet?: number | null;
  max_bet?: number | null;
  can_set_bet: boolean;
  ends_at?: string | null;
}

export interface AuctionRestrictions {
  can_set_bet: boolean;
  hide_bets_history: boolean;
  hide_points_address_and_contacts: boolean;
  no_view_cargo_price: boolean;
}

export interface MyBetInfo {
  price: number;
  created_at: string;
  rank?: number | null;
}

export interface AuctionDetail {
  uuid: string;
  cargo_num: string;
  auc_type: AuctionType;
  status: AuctionStatus;
  user_trading_status: UserTradingStatus;
  organizer: Organizer;
  contacts?: Contact[] | null;
  route_points: RoutePoint[];
  cargo: CargoDetail;
  vehicle_requirements: VehicleRequirements;
  payment_terms: PaymentTerms;
  trading: TradingInfo;
  restrictions: AuctionRestrictions;
  my_bet?: MyBetInfo | null;
}

export interface BetItem {
  uuid: string;
  carrier_name: string;
  price: number;
  price_with_vat: number;
  price_without_vat: number;
  rank: number;
  is_winner: boolean;
  is_cancelled: boolean;
  cancel_reason?: string | null;
  created_at: string;
  is_mine?: boolean | null;
}

export interface BetsListResponse {
  items: BetItem[];
  participants_count: number;
  hide_bets_history: boolean;
}

export interface PlaceBetRequest {
  price: number;
}

export interface PlaceBetResponse {
  bet: BetItem;
  auction: {
    current_price: number;
    user_trading_status: UserTradingStatus;
    has_my_bet: boolean;
  };
}

export interface ErrorResponse {
  message: string;
  code?: string | null;
}

export interface ValidationErrorResponse {
  message: string;
  errors: Record<string, string[]>;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code?: string | null,
    public validationErrors?: Record<string, string[]>,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

export function isValidationError(error: unknown): error is ApiError {
  return error instanceof ApiError && error.status === 422;
}
