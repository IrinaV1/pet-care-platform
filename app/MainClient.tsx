// "use client";

// import { useState } from "react";
// import Hero from "@/components/Hero/Hero";
// import Loader from "@/components/Loader/Loader";
// import css from "./page.module.css";

// export default function MainClient() {
//   const [isLoaded, setIsLoaded] = useState(false);

//   const handleLoaded = () => {
//     setIsLoaded(true);
//   };

//   return (
//     <div className={css.main}>
//       <Hero isLoading={!isLoaded} onLoaded={handleLoaded} />

//       {!isLoaded && <Loader variant="home" progress={85} />}
//     </div>
//   );
// }
