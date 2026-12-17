import NewsList from "@/components/NewsList/NewsList";
import SearchField from "@/components/SearchField/SearchField";

export default function NewsPage() {
  return (
    <main>
      <SearchField />
      <NewsList />
    </main>
  );
}
