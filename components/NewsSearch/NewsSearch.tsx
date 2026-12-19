"use client";

import SearchField from "@/components/SearchField/SearchField";

export default function NewsSearch() {
  const handleSearch = (value: string) => {
    console.log(value);
  };

  return <SearchField onSearch={handleSearch} />;
}
