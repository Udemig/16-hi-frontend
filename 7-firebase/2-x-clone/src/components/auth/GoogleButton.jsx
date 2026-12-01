import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "./../../firebase/index";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const GoogleButton = () => {
  const navigate = useNavigate();

  const handleLogin = () => {
    signInWithPopup(auth, provider)
      .then(() => navigate("/home"))
      .catch(() => toast.error("Google ile giriş başarısız"));
  };

  return (
    <button
      onClick={handleLogin}
      className="bg-white text-black flex items-center justify-center py-2 px-10 rounded-full hover:bg-gray-200 whitespace-nowrap gap-x-3"
    >
      <img src="/google-logo.png" alt="google-logo" className="h-5" />
      <span>Google ile Giriş Yap</span>
    </button>
  );
};

export default GoogleButton;
