import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "../firebase";
import { getMediaType } from "../utils/helpers";
import { toast } from "react-toastify";

// medyayı storage'a yükle
export const uploadMedia = async (file) => {
  // dosya yoksa durdur
  if (!file) return null;

  // dosya formatı resim, video, ses değilse izin verme
  if (getMediaType(file) === "not-supported") throw new Error("Medya tipi desteklenmiyor");

  // dosya boyutu 20 mb üzerindeyse yüklemeye izin verme
  if (file.size > 20000000) throw new Error("Medya boyutu sınırı aşıyor (20mb)");

  // medyayı storage'a yükle
  const mediaRef = ref(storage, `post-media/${crypto.randomUUID()}${file.name}`);
  await uploadBytes(mediaRef, file);

  // yüklenen medya'nın url'ini döndür
  return getDownloadURL(mediaRef);
};

// medyayı storage'dan kaldır
export const deleteMedia = async (mediaUrl) => {
  if (!mediaUrl) return;

  try {
    // storage, indirme url'inden doğrudan referans oluşturabilir
    await deleteObject(ref(storage, mediaUrl));
  } catch (error) {
    toast.error("Medya silinirken bir sorun oluştu");
  }
};
