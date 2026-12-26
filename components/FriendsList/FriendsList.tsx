import FriendsItem from "../FriendsItem/FriendsItem";

import css from "./FriendsList.module.css";

import { getFriends } from "@/lib/api/serverApi";
export default async function FriendsList() {
  const friends = await getFriends();
  // if (isLoading) return <Loader />;

  // if (isError) return <Toaster />;
  return (
    <section className={css.friendsListSection}>
      <div className={`${css.containerFriendsList} container`}>
        <ul className={css.friendsList}>
          {friends?.map((friend) => (
            <li className={css.friendsItem} key={friend._id}>
              <FriendsItem friend={friend} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
