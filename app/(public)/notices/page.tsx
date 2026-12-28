import { getNotices } from "@/lib/api/clientApi";
import NoticesClient from "./NoticesClient";
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";

const limit = 6;
export default async function Notices() {
  const queryClient = new QueryClient();
  const filters = {
    page: 1,
    limit,
    byDate: true,
  };
  await queryClient.prefetchQuery({
    queryKey: ["notices", 1, limit, {}],
    queryFn: () => getNotices({ page: 1, limit }),
  });
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NoticesClient />
    </HydrationBoundary>
  );
}
