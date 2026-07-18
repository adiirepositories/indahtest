// app/page.tsx

import RecommendationSection from "./views/recommendationSection";
import IndahSelection from "./views/indahSelectionSection";
import FavoriteSection from "./views/favoriteSection";
import PromoVoucer from "./views/promoVoucher";
import MainBannerSection from "./views/mainBannerSection";
import PopularCategoriesSection from "./views/popularCategoriesSection";
 import BottomBannerSection from "./views/bottomBannerSection";

  // import {getHomeBanners,getHomeIndahSelection, getHomeRecommendations ,getHomeFavorite,getPromoVouchers} from "../lib/api";
import { getHomePageData } from "../services/getHomePageData";

export default async function HomePage() {
  const home = await getHomePageData();


 
  return (
    <main>
      <MainBannerSection bannersData={home.banners} />
      <PopularCategoriesSection />
      <RecommendationSection recommendationsData={home.recommendations} />
      <IndahSelection indahSelectionData={home.indahSelection} />
      <FavoriteSection favoriteData={home.favorites} />
      <PromoVoucer PromoVoucerData={home.promoVouchers} />
      <BottomBannerSection />
    </main>
  );
}