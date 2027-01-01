import { useAuthStore } from "@/lib/store/authStore";
import AuthLink from "../AuthLink/AuthLink";
import css from "./Nav.module.css";

type NavProps = {
  variant?: "default" | "home" | "aside";
};

export default function Nav({ variant = "default" }: NavProps) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const linkVariant = variant === "default" ? "outline" : "whiteOutline";
  return (
    <nav className={`${css.nav} ${css[variant]}`}>
      <AuthLink href="/news" variant={linkVariant}>
        News
      </AuthLink>
      <AuthLink href="/notices" variant={linkVariant}>
        Find pet
      </AuthLink>
      <AuthLink href="/friends" variant={linkVariant}>
        Our friends
      </AuthLink>
      {isAuthenticated && (
        <AuthLink href="/profile" variant={linkVariant}>
          Profile
        </AuthLink>
      )}
    </nav>
  );
}
