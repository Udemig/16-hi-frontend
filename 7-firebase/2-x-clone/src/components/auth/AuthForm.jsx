import { useState } from "react";
import ForgotPassword from "./ForgotPassword";
import PasswordInput from "./PasswordInput";
import { toast } from "react-toastify";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "../../firebase";
import { simplifyError } from "./../../utils/helpers";
import { useNavigate } from "react-router-dom";

const AuthForm = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
      if (isLoginMode) {
        // giriş yapma
        const res = await signInWithEmailAndPassword(auth, email, password);

        // maili doğrulanmamışsa bildirim
        if (!res.user.emailVerified)
          return toast.warning("Lütfen e-posta adresinizi, gelen mail ile doğrulayın");

        navigate("/home");
        toast.info("Oturum açıldı");
      } else {
        // kayıt olma
        const res = await createUserWithEmailAndPassword(auth, email, password);

        // doğrulama epostası
        await sendEmailVerification(res.user);

        // giriş yapma moduna geç
        setIsLoginMode(true);
        toast.info("E-posta adresinize doğrulama maili gönderildi");
      }
    } catch (error) {
      toast.error(simplifyError(error.code));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col">
      <div>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" name="email" className="input" />
      </div>

      <PasswordInput />

      <ForgotPassword isLoginMode={isLoginMode} />

      <button
        type="submit"
        className="mt-10 bg-white text-black rounded-full p-1 font-bold hover:bg-gray-300"
      >
        {isLoginMode ? "Giriş Yap" : "Kayıt Ol"}
      </button>

      <div className="mt-5 select-none">
        <span className="text-gray-500">{isLoginMode ? "Hesabınız yoksa" : "Hesabınız varsa"}</span>
        <span
          className="text-blue-500 cursor-pointer ms-2 hover:underline"
          onClick={() => setIsLoginMode(!isLoginMode)}
        >
          {isLoginMode ? "Kaydolun" : "Giriş Yapın"}
        </span>
      </div>
    </form>
  );
};

export default AuthForm;
