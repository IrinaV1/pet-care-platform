import Header from "@/components/Header/Header";

export default function HomeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {/* <Header variant="home" /> */}
      {children}
    </>
  );
}
