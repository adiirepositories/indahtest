// lib/api.ts

import axios from "axios";

export const api = axios.create({
 baseURL: "https://api-main.tocobagus.net/api/home/",
 });

export interface Banner {
  id: string;
  title: string;
  imageUrl: string;
  link: string;
}
const API_BASE_URL_2 = "https://toco.id/_next/";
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
    throw new Error("Failed to fetch banners");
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
    throw new Error("Failed to fetch banners");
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
    throw new Error("Failed to fetch banners");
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
    throw new Error("Failed to fetch banners");
  }

  return res.json();
}

export async function getHomeBanners(): Promise<any[]> {
  const res = await fetch(
    `${API_BASE_URL_2}data/VSvtCOu4hPesfnc54J0H-/id.json`,
    {
      cache: "no-store", // SSR every request
      // or next: { revalidate: 300 } for ISR
    }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch banners");
  }

  return res.json();
}