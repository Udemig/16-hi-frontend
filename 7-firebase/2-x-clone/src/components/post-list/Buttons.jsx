import { FaHeart, FaRegComment, FaRegHeart, FaRetweet } from "react-icons/fa";
import { RiShare2Line } from "react-icons/ri";
import { auth } from "../../firebase";

const Buttons = () => {
  // oturumu açık kullanıcı id'si
  const uid = auth.currentUser.uid;

  return (
    <div className="flex justify-between items-center">
      <button className="post-icon hover:text-blue-400 hover:bg-blue-400/20">
        <FaRegComment className="size-3.5" />
      </button>

      <button className="post-icon hover:text-green-400 hover:bg-green-400/20">
        <FaRetweet className="size-3.5" />
      </button>

      <button className="post-icon hover:text-pink-400 hover:bg-pink-400/20">
        <FaRegHeart className="size-3.5" />
      </button>

      <button className="post-icon hover:text-blue-400 hover:bg-blue-400/20">
        <RiShare2Line className="size-3.5" />
      </button>
    </div>
  );
};

export default Buttons;
