import Header from "@/components/Header/Header";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      {/* <Header variant="default" /> */}
      {children}
    </>
  );
}
