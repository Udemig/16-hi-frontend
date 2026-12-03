import { FaHeart, FaRegComment, FaRegHeart, FaRetweet } from "react-icons/fa";
import { RiShare2Line } from "react-icons/ri";
import { auth } from "../../firebase";
import { toggleLike } from "../../firebase/posts";

const Buttons = ({ post }) => {
  // oturumu açık kullanıcı id'si
  const uid = auth.currentUser.uid;

  // aktif kullanıcı tweet'i likelayanların arasında var mı?
  const isLiked = post.likes.includes(uid);

  return (
    <div className="flex justify-between items-center">
      <button className="post-icon hover:text-blue-400 hover:bg-blue-400/20">
        <FaRegComment className="size-3.5" />
      </button>

      <button className="post-icon hover:text-green-400 hover:bg-green-400/20">
        <FaRetweet className="size-3.5" />
      </button>

      <button
        onClick={() => toggleLike(post, uid, isLiked)}
        className={`post-icon hover:text-pink-400 hover:bg-pink-400/20 ps-3 pe-6 ${isLiked && "text-pink-500"}`}
      >
        {isLiked ? <FaHeart className="size-3.5" /> : <FaRegHeart className="size-3.5" />}

        <span className="absolute inset-e-2 top-1.25 w-3 text-sm">{post.likes.length}</span>
      </button>

      <button className="post-icon hover:text-blue-400 hover:bg-blue-400/20">
        <RiShare2Line className="size-3.5" />
      </button>
    </div>
  );
};

export default Buttons;
