import FriendsItem from "../FriendsItem/FriendsItem";
import css from "./FriendsList.module.css";

export default function FriendsList() {
  return (
    <section className={css.friendsListSection}>
      <div className={`${css.containerFriendsList} container`}>
        <ul className={css.friendsList}>
          <li className={css.friendsItem}>
            <FriendsItem />
          </li>
          <li className={css.friendsItem}>
            <FriendsItem />
          </li>
          <li className={css.friendsItem}>
            <FriendsItem />
          </li>
          <li className={css.friendsItem}>
            <FriendsItem />
          </li>
          <li className={css.friendsItem}>
            <FriendsItem />
          </li>
          <li className={css.friendsItem}>
            <FriendsItem />
          </li>
          <li className={css.friendsItem}>
            <FriendsItem />
          </li>
        </ul>
      </div>
    </section>
  );
}
