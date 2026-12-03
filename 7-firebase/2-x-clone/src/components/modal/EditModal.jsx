import { toast } from "react-toastify";
import Modal from ".";
import { useState } from "react";
import { updatePost } from "../../firebase/posts";
import Spinner from "./../loader/Spinner";

const EditModal = ({ isOpen, close, post }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isMediaDeleting, setIsMediaDeleting] = useState(false);

  const handleClose = () => {
    setIsMediaDeleting(false);
    close();
  };

  // form gönderilince
  const handleSubmit = async (e) => {
    e.preventDefault();

    const text = e.target.text.value.trim();
    const file = e.target.media?.files[0];

    // veri boşsa hata fırlat
    if (!text && !file) return toast.warning("İçerik boş olamaz");

    try {
      setIsLoading(true);

      await updatePost(post, text, file, isMediaDeleting);

      handleClose();
      toast.success("Gönderi güncellendi");
    } catch (error) {
      toast.error("Güncelleme başarısız");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} close={handleClose}>
      <h1 className="text-2xl">Düzenleme Modalı</h1>

      <form onSubmit={handleSubmit} className="flex flex-col mt-10 min-w-[90%]">
        <label className="text-sm mb-3 text-zinc-400">Metni Değiştir</label>

        <textarea
          name="text"
          defaultValue={post.content.text}
          className="resize-6 min-h-25 max-h-62.5 bg-black text-secondary border border-zinc-700 rounded-md p-3 outline-none"
        ></textarea>

        <label className="text-sm mb-3 text-zinc-400 mt-8">Medyayı Değiştir</label>
        {post.content.media && !isMediaDeleting ? (
          <button
            onClick={() => setIsMediaDeleting(true)}
            type="button"
            className="submit-button font-semibold tracking-tight"
          >
            Medyayı Kaldır
          </button>
        ) : (
          <input type="file" name="media" className="border border-zinc-700 p-3 rounded-md" />
        )}

        <div className="flex justify-end mt-10 gap-5">
          <button disabled={isLoading} type="button" onClick={handleClose}>
            Vazgeç
          </button>
          <button
            disabled={isLoading}
            type="submit"
            className="submit-button tracking-tight font-semibold"
          >
            {isLoading ? <Spinner /> : "Gönder"}
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default EditModal;
