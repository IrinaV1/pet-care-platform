"use client";

import { ReactNode } from "react";
import css from "./AuthLink.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface AuthLinkProps {
  href: string;
  children: ReactNode;
  variant: "dark" | "light" | "outline" | "whiteOutline";
}

export default function AuthLink({ href, children, variant }: AuthLinkProps) {
  const pathname = usePathname();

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
