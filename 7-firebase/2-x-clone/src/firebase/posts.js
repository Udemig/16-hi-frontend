import { addDoc, collection, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import { db } from "./index";
import { getMediaType } from "../utils/helpers";
import { uploadMedia } from "./media";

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

// todo: like özelliği yapılacak
