import {
  ApiError,
  type AuctionDetail,
  type AuctionListRequest,
  type AuctionListResponse,
  type BetsListResponse,
  type ErrorResponse,
  type PlaceBetRequest,
  type PlaceBetResponse,
  type ValidationErrorResponse,
} from './types';

const BASE_URL = '/api';

async function handleResponse<T>(response: Response): Promise<T> {
  if (response.ok) {
    return response.json() as Promise<T>;
  }

  if (response.status === 422) {
    const body = (await response.json()) as ValidationErrorResponse;
    throw new ApiError(body.message, 422, undefined, body.errors);
  }

  const body = (await response.json().catch(() => ({ message: response.statusText }))) as ErrorResponse;
  throw new ApiError(body.message, response.status, body.code);
}

export const auctionsApi = {
  list(body: AuctionListRequest): Promise<AuctionListResponse> {
    return fetch(`${BASE_URL}/auctions/list`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then(handleResponse<AuctionListResponse>);
  },

  getDetail(auctionUuid: string): Promise<AuctionDetail> {
    return fetch(`${BASE_URL}/auctions/${auctionUuid}`).then(handleResponse<AuctionDetail>);
  },

  listBets(auctionUuid: string): Promise<BetsListResponse> {
    return fetch(`${BASE_URL}/auctions/${auctionUuid}/bets`).then(handleResponse<BetsListResponse>);
  },

  placeBet(auctionUuid: string, body: PlaceBetRequest): Promise<PlaceBetResponse> {
    return fetch(`${BASE_URL}/auctions/${auctionUuid}/bets`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    }).then(handleResponse<PlaceBetResponse>);
  },
};
