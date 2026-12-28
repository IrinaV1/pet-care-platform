import type { Metadata } from "next";
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import NewsPageClient from "./NewsPageClient";
import { getNews } from "@/lib/api/serverApi";

export const metadata: Metadata = {
  title: "News",
  description: "Latest news",
};
const limit = 6;

export default async function NewsPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["news", 1, limit, ""],
    queryFn: () => getNews({ page: 1, limit }),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NewsPageClient />
    </HydrationBoundary>
  );
}
