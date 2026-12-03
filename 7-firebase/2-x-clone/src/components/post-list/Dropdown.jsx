import { BsThreeDots } from "react-icons/bs";
import { auth } from "../../firebase";
import { useState } from "react";
import { MdDelete, MdEdit } from "react-icons/md";
import { deletePost } from "../../firebase/posts";
import { toast } from "react-toastify";
import EditModal from "../modal/EditModal";

const Dropdown = ({ post }) => {
  // popup açık mı?
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // tweet'i başkası attıysa butonu gösterme
  if (post.user.id !== auth.currentUser.uid) return null;

  // tweet'i kaldır
  const handleDelete = () =>
    deletePost(post)
      .then(() => toast.success("Gönderi akıştan kaldırıldı"))
      .catch(() => toast.error("İşlem başarısız oldu"));

  return (
    <>
      <div className="relative">
        <button onClick={() => setIsOpen(!isOpen)}>
          <BsThreeDots className="text-zinc-400" />
        </button>

        {isOpen && (
          <div className="absolute bg-zinc-700/50 -inset-e-1 rounded-lg z-99 backdrop-blur-lg">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-5 px-4 py-2 border-b border-zinc-500"
            >
              <MdEdit />
              <span className="text-sm">Düzenle</span>
            </button>
            <button onClick={handleDelete} className="flex items-center gap-5 px-4 py-2">
              <MdDelete />
              <span className="text-sm">Sil</span>
            </button>
          </div>
        )}
      </div>

      <EditModal
        isOpen={isModalOpen}
        close={() => {
          setIsModalOpen(false);
          setIsOpen(false);
        }}
        post={post}
      />
    </>
  );
};

export default Dropdown;
