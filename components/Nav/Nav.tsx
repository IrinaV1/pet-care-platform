import AuthLink from "../AuthLink/AuthLink";
import css from "./Nav.module.css";
export default function Nav() {
  return (
    <nav className={css.nav}>
      <AuthLink href="/news" variant="outline">
        News
      </AuthLink>
      <AuthLink href="/notices" variant="outline">
        Find pet
      </AuthLink>
      <AuthLink href="/friends" variant="outline">
        Our friends
      </AuthLink>
    </nav>
  );
}
