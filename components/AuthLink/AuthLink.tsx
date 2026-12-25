"use client";

import { ReactNode } from "react";
import css from "./AuthLink.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AuthLinkProps {
  href: string;
  children: ReactNode;
  variant: "dark" | "light" | "outline";
}

export default function AuthLink({ href, children, variant }: AuthLinkProps) {
  const pathname = usePathname();
  console.log("pathname:", pathname);
  console.log("href:", href);
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`${css.link} ${css[variant]} ${variant === "outline" && isActive ? css.active : ""}`}
    >
      {children}
    </Link>
  );
}
