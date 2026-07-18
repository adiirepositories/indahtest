// services/home.service.ts

import { getHomeBanners, getHomeFavorite, getHomeIndahSelection, getHomeRecommendations, getPromoVouchers } from "../lib/api";

export async function getHomePageData() {
  const [
    recommendations,
    indahSelection,
    favorites,
    promoVouchers,
    banners,
  ] = await Promise.all([
    getHomeRecommendations(),
    getHomeIndahSelection(),
    getHomeFavorite(),
    getPromoVouchers(),
    getHomeBanners(),
  ]);

  return {
    recommendations,
    indahSelection,
    favorites,
    promoVouchers,
    banners,
  };
}