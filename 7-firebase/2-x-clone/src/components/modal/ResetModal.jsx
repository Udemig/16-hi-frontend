import { useRef } from "react";
import Modal from ".";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../../firebase";
import { toast } from "react-toastify";

const ResetModal = (props) => {
  const inputRef = useRef(null);

  const handleClick = () => {
    // inputtaki yazıya eriş
    const email = inputRef.current.value;

    // sıfırlama e-postası gönder
    sendPasswordResetEmail(auth, email)
      .then(() => {
        toast.info("Mailinize şifre sıfırlama bağlantısı gönderildi");
        close();
      })
      .catch(() => toast.error("İşlem başarısız"));
  };

  return (
    <Modal {...props}>
      <div className="flex flex-col gap-3 mx-auto max-w-87.5 mt-5">
        <h1 className="text-3xl">Şifreni mi unuttun?</h1>

        <input
          ref={inputRef}
          type="email"
          className="input mt-10"
          placeholder="mailinizi giriniz..."
        />

        <button
          type="button"
          onClick={handleClick}
          className="bg-white hover:bg-gray-300 text-black rounded-full mt-8 py-1"
        >
          Şifre sıfırlama maili gönder
        </button>
      </div>
    </Modal>
  );
};

export default ResetModal;
