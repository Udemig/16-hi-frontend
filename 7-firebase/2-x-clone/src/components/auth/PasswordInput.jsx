import { useState } from "react";
import { AiOutlineEye as Show, AiOutlineEyeInvisible as Hide } from "react-icons/ai";

const PasswordInput = () => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="mt-5">
      <label htmlFor="password">Şifre</label>

      <div className="relative">
        <input
          id="password"
          name="password"
          className="input"
          type={isVisible ? "text" : "password"}
        />

        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          className="absolute inset-e-2 text-zinc-700 top-[50%] translate-[-40%] text-xl"
        >
          {isVisible ? <Hide /> : <Show />}
        </button>
      </div>
    </div>
  );
};

export default PasswordInput;
