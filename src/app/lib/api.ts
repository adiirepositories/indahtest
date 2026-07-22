// lib/api.ts

import axios from "axios";
import * as cheerio from "cheerio";

export const api = axios.create({
 baseURL: "https://api-main.tocobagus.net/api/home/",
 });

export interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  link: string;
}

const API_BASE_URL_2 = "https://toco.id/";

  const API_BASE_URL = "https://api-main.tocobagus.net/api/home/";
export async function getHomeRecommendations(): Promise<any[]> {
  const res = await fetch(
    `${API_BASE_URL}content?tag=recommendation_listings`,
    {
      cache: "no-store", // SSR every request
      // or next: { revalidate: 300 } for ISR
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch getHomeRecommendations");
  }

  return res.json();
}



export async function getHomeIndahSelection(): Promise<any[]> {
  const res = await fetch(
    `${API_BASE_URL}content?tag=new_listings`,
    {
      cache: "no-store", // SSR every request
      // or next: { revalidate: 300 } for ISR
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch getHomeIndahSelection");
  }

  return res.json();
}


export async function getHomeFavorite(): Promise<any[]> {
  const res = await fetch(
    `${API_BASE_URL}content?tag=toco_favourites`,
    {
      cache: "no-store", // SSR every request
      // or next: { revalidate: 300 } for ISR
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch getHomeFavorite");
  }

  return res.json();
}


export async function getPromoVouchers(): Promise<any[]> {
  const res = await fetch(
    `${API_BASE_URL}content?tag=vouchers`,
    {
      cache: "no-store", // SSR every request
      // or next: { revalidate: 300 } for ISR
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch getPromoVouchers");
  }

  return res.json();
}

export async function getHomeBanners(): Promise<any[]> {
  const res = await fetch(
    `${API_BASE_URL_2}`,
    {
      cache: "no-store", // SSR every request
      // or next: { revalidate: 300 } for ISR
       headers: {
      "User-Agent": "Mozilla/5.0",
    },
    }
  );
 const html = await res.text();

  const $ = cheerio.load(html);

  const nextData = $("#__NEXT_DATA__").html();

  if (!res.ok) {
    
    throw new Error("Failed to fetch getHomeBanners");
  }

  const json = JSON.parse(nextData || "{}");
console.log("Fetched Banners Data:", json.props.pageProps.mainBanners);
  return json.props;
 }