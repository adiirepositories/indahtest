// app/page.tsx

import RecommendationSection from "./views/recommendationSection";
import IndahSelection from "./views/indahSelectionSection";
import FavoriteSection from "./views/favoriteSection";
import PromoVoucer from "./views/promoVoucher";
import MainBannerSection from "./views/mainBannerSection";
import PopularCategoriesSection from "./views/popularCategoriesSection";
 import BottomBannerSection from "./views/bottomBannerSection";

  import {getHomeBanners,getHomeIndahSelection, getHomeRecommendations ,getHomeFavorite,getPromoVouchers} from "../lib/api";

export default async function HomePage() {
  // const recommendations = await getHomeRecommendations();
  // const indahSelection = await getHomeIndahSelection();

  const [
    RecommendationsData,
    IndahSelectionData,
    FavoriteData,
    PromoVoucerData,
    HomeBannersData
  ] = await Promise.all([
    getHomeRecommendations(),
    getHomeIndahSelection(),
    getHomeFavorite(),
    getPromoVouchers(),
    getHomeBanners()
    
  ]);

  return (
    <main>
      <MainBannerSection bannersData={HomeBannersData} />
      <PopularCategoriesSection />
      <RecommendationSection recommendationsData={RecommendationsData} />
      <IndahSelection indahSelectionData={IndahSelectionData} />
      <FavoriteSection favoriteData={FavoriteData} />
      <PromoVoucer PromoVoucerData={PromoVoucerData} />
      <BottomBannerSection />
    </main>
  );
}