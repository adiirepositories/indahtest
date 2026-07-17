 import {Store} from "./Store"


export interface ProductNewListings {
  id: string;
  title: string;
  description: string;
  slug: string;
  sku: string;

  price: number;
  price_special: number | null;
  price_last_updated_at: string | null;

  stock: number;
  sold: number;
  views: number;
  likes: number;
  cart_count: number;
  wish_count: number;
  min_order: number;

  archived: boolean;
  deleted: boolean;
  show: boolean;
  new: boolean;
  verified: boolean;

  mobile: boolean;
  web: boolean;
  google: boolean;
  cod: boolean;
  insurance: boolean;
  add_to_cart: boolean;

  has_variant: boolean;
  is_preorder: boolean;
  preorder_period: number | null;

  is_bulk_upload: boolean;
  is_from_omni: boolean;

  source: string | null;

  created_at: string;
  updated_at: string;
  moderation_date: string | null;

  created_by: string;
  created_by_admin: string | boolean | null;
  updated_by: string | null;

  category: string;
  department: string;
  type: string;
  sub_type: string | null;
  sub_type_category: string | null;

  category_name: string;
  department_name: string;

  photos: string[];
  thumbnails: string[];
  primary_photo: string;

  hashtags: string[];
  collections: string[] | null;

  color: string | null;

  weight: number;
  width: number | null;
  height: number | null;
  length: number | null;

  city: string;

  special_promo: boolean;
  special_choosen: boolean;
  special_bold: boolean;
  special_daytop: boolean;

  promo_end: string | null;
  choosen_end: string | null;
  bold_end: string | null;
  daytop_end: string | null;

  official_banners: string[];

  additional_equipment: string | null;
  alkes_number: string | null;
  bedroom_area: number | null;
  building_area: number | null;
  bpom_number: string | null;
  certification_number: string | null;
  cylinder_capacity: string | null;
  facilities: string | null;
  fuel: string | null;
  halal_number: string | null;
  kudos: string | null;
  legal_certificate: string | null;
  license_plate_category: string | null;
  lot_area: number | null;
  mileage: number | null;
  number_of_bathroom: number | null;
  number_of_bedroom: number | null;
  number_of_floor: number | null;
  number_of_seat: number | null;
  production_year: number | null;
  rental_type: string | null;
  tax_expiry: string | null;
  transmission_type: string | null;

  suggestion_descr: string | null;
  suggestion_photos: string[] | null;

  store_courier_enabled: boolean;

  store: Store;

  // duplicated store fields from API
  store_id: string;
  store_name: string;
  store_city: string;
  store_province: string;
  store_latest_online: string;
  store_toco_name_normalized: string;

  official_seller: boolean;
  premium_seller: boolean;

  voucher_name: string | null;
  applied_voucher_price: number | null;

  desc_length: number;

  is_free_ongkir: boolean;
}

 