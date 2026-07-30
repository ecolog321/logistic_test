import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { auctionsApi } from '@/shared/api';
import type { AuctionListRequest, PlaceBetRequest } from '@/shared/api';
import { auctionKeys } from './query-keys';

export function useAuctionList(filters: AuctionListRequest) {
  return useQuery({
    queryKey: auctionKeys.list(filters),
    queryFn: () => auctionsApi.list(filters),
  });
}

export function useAuctionDetail(uuid: string) {
  return useQuery({
    queryKey: auctionKeys.detail(uuid),
    queryFn: () => auctionsApi.getDetail(uuid),
    enabled: Boolean(uuid),
  });
}

export function useAuctionBets(uuid: string) {
  return useQuery({
    queryKey: auctionKeys.bets(uuid),
    queryFn: () => auctionsApi.listBets(uuid),
    enabled: Boolean(uuid),
  });
}

export function usePlaceBet(uuid: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (body: PlaceBetRequest) => auctionsApi.placeBet(uuid, body),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: auctionKeys.lists() });
      void queryClient.invalidateQueries({ queryKey: auctionKeys.detail(uuid) });
      void queryClient.invalidateQueries({ queryKey: auctionKeys.bets(uuid) });
    },
  });
}

export function prefetchAuctionDetail(queryClient: ReturnType<typeof useQueryClient>, uuid: string) {
  return queryClient.prefetchQuery({
    queryKey: auctionKeys.detail(uuid),
    queryFn: () => auctionsApi.getDetail(uuid),
  });
}
