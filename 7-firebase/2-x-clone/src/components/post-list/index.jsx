import { useEffect, useState } from "react";
import { collection, onSnapshot, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase";
import Spinner from "./../loader/Spinner";
import Post from "./Post";

const PostList = () => {
  const [posts, setPosts] = useState(undefined);

  useEffect(() => {
    // sorgu ayarlarını yap
    const q = query(collection(db, "tweets"), orderBy("createdAt", "desc"));

    // tweets kolleksiyonuna abone ol, ayrılınca aboneliği kapat
    return onSnapshot(q, (snapshot) =>
      setPosts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))),
    );
  }, []);

  if (posts === undefined) return <Spinner />;

  if (posts.length === 0)
    return (
      <div className="my-40 grid place-items-center">
        <p className="text-zinc-400">Henüz hiç gönderi paylaşılmadı</p>
      </div>
    );

  return posts.map((post) => <Post key={post.id} post={post} />);
};

export default PostList;
