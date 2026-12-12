import AuthLink from "../AuthLink/AuthLink";
import css from "./Navigation.module.css";
export default function Navigation() {
  return (
    <nav className={css.nav}>
      <AuthLink href="/news" variant="outline">
        News
      </AuthLink>
      <AuthLink href="/pet" variant="outline">
        Find pet
      </AuthLink>
      <AuthLink href="/friends" variant="outline">
        Our friends
      </AuthLink>
    </nav>
  );
}
