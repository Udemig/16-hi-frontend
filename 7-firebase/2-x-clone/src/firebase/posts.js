import {
  addDoc,
  collection,
  doc,
  serverTimestamp,
  updateDoc,
  arrayUnion,
  arrayRemove,
  deleteDoc,
} from "firebase/firestore";
import { db } from "./index";
import { getMediaType } from "../utils/helpers";
import { deleteMedia, uploadMedia } from "./media";

// gönderi referansını alma fonksiyonu
const postRef = (id) => doc(db, "tweets", id);

// yeni gönderi oluştur
export const addPost = async (user, text, file) => {
  // medyayı yükle
  const media = await uploadMedia(file);

  // veritabanına gönderiyi kaydet
  await addDoc(collection(db, "tweets"), {
    user: { id: user.uid, name: user.displayName, photo: user.photoURL },
    content: { text, media, mediaType: file ? getMediaType(file) : null },
    likes: [],
    createdAt: serverTimestamp(),
  });
};

// kullanıcnın beğenisini aç/kapat
export const toggleLike = (post, uid, isLiked) =>
  updateDoc(postRef(post.id), { likes: isLiked ? arrayRemove(uid) : arrayUnion(uid) });

// gönderiyi ve medyasını sil
export const deletePost = async (post) => {
  // firestore'dan döküman kaldır
  await deleteDoc(postRef(post.id));
  // storage'dan medya kaldır
  await deleteMedia(post.content.media);
};

// gönderiyi güncelle: metin isteğe bağlı medya silme / yeni medya yükleme
export const updatePost = async (post, text, file, removeMedia) => {
  // güncellenicek veri
  const data = {
    "content.text": text,
    updatedAt: serverTimestamp(),
  };

  // medya kaldırılacaksa:
  if (removeMedia) {
    // storage'dan dosyayı kaldır
    await deleteMedia(post.content.media);
    // gönderiyi güncelle
    data["content.media"] = null;
    data["content.mediaType"] = null;
  }

  // yeni medya yüklenicekse:
  if (file) {
    data["content.media"] = await uploadMedia(file);
    data["content.mediaType"] = await getMediaType(file);
  }

  // gönderiyi güncelle
  await updateDoc(postRef(post.id), data);
};
