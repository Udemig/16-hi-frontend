import { toast } from "react-toastify";
import UserAvatar from "./../shared/UserAvatar";
import FormActions from "./FormActions";
import { useState } from "react";
import { addPost } from "../../firebase/posts";
import { getMediaType } from "./../../utils/helpers";
import MediaPreview from "./MediaPreview";

const PostForm = ({ user }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [mediaType, setMediaType] = useState(false);

  // form gönderilince
  const handleSubmit = async (e) => {
    e.preventDefault();

    const text = e.target.content.value.trim();
    const file = e.target.media.files[0];

    // girdi yoksa bildirim gönder
    if (!text && !file)
      return toast.warning("Lütfen içeriği giriniz", { position: "bottom-right" });

    try {
      setIsLoading(true);

      await addPost(user, text, file);

      toast.success("Gönderi paylaşıldı");
      cancelPreview();
      e.target.reset();
    } catch (error) {
      console.log(error);
      toast.error("Hata!" + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // seçili medya değişince önizlime oluştur
  const handleMediaChange = (e) => {
    const file = e.target.files?.[0];

    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      setMediaType(getMediaType(file));
    }
  };

  // önizlenen medyayı iptal et
  const cancelPreview = () => {
    setMediaType(null);
    setPreviewUrl(null);
  };

  return (
    <div className="border-b border-gray p-4 flex gap-5">
      <UserAvatar url={user.photoURL} name={user.displayName} />

      <form onSubmit={handleSubmit} className="w-full py-1">
        <textarea
          name="content"
          placeholder="Neler Oluyor?"
          className="w-full mb-2 md:text-lg text-zinc-300 outline-none resize-y min-h-10 max-h-75"
        />

        <MediaPreview
          previewUrl={previewUrl}
          mediaType={mediaType}
          cancel={cancelPreview}
          isLoading={isLoading}
        />

        <FormActions
          isDisabled={mediaType === "not-supported"}
          handleMediaChange={handleMediaChange}
          isLoading={isLoading}
        />
      </form>
    </div>
  );
};

export default PostForm;
