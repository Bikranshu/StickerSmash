import { apiSlice } from "../../api/apiSlice";

interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  thumbnail: string;
  images: string[];
}

interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

interface ProductResponse {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  tags: string[];
  brand: string;
  sku: string;
  weight: number;
  thumbnail: string;
  images: string[];
}

const PAGE_SIZE = 10;

export const productApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Infinite Query for Products
    getProducts: builder.infiniteQuery<ProductsResponse, void, number>({
      infiniteQueryOptions: {
        initialPageParam: 0,
        getNextPageParam: (lastPage) => {
          const nextSkip = lastPage.skip + PAGE_SIZE;
          if (nextSkip >= lastPage.total) {
            return undefined;
          }
          return nextSkip;
        },
      },
      query: ({ pageParam }) => ({
        url: "/products",
        params: {
          limit: PAGE_SIZE,
          skip: pageParam,
        },
      }),
    }),

    // Query for Single Product
    getProductById: builder.query<ProductResponse, number>({
      query: (id) => ({
        url: `/products/${id}`,
      }),
      providesTags: (_result, _error, id) => [{ type: "Products", id }],
    }),
  }),
  overrideExisting: false,
});

export const { useGetProductsInfiniteQuery, useGetProductByIdQuery } =
  productApi;
