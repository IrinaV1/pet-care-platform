"use client";

import { useState } from "react";
import Hero from "@/components/Hero/Hero";
import Loader from "@/components/Loader/Loader";
import css from "./page.module.css";

export default function MainClient() {
  const [isLoaded, setIsLoaded] = useState(false);

  const handleLoaded = () => {
    setIsLoaded(true);
  };

  return (
    <main className={css.main}>
      <Hero isLoading={!isLoaded} onLoaded={handleLoaded} />

      {!isLoaded && <Loader progress={85} />}
    </main>
  );
}
