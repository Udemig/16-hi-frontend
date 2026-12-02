import { IoImageOutline as Image } from "react-icons/io5";
import { MdOutlineGifBox as Gif } from "react-icons/md";
import { FaRegSmile as Emoji } from "react-icons/fa";
import Spinner from "./../loader/Spinner";

const FormActions = ({ handleMediaChange, isLoading, isDisabled }) => {
  return (
    <div className="flex justify-between">
      <div className="text-blue text-xl flex gap-4">
        <label className="form-icon">
          <Image />
          <input type="file" name="media" className="hidden" onChange={handleMediaChange} />
        </label>
        <label className="form-icon">
          <Gif />
        </label>
        <label className="form-icon">
          <Emoji />
        </label>
      </div>

      <button disabled={isLoading || isDisabled} type="submit" className="submit-button">
        {isLoading ? <Spinner /> : "Gönder"}
      </button>
    </div>
  );
};

export default FormActions;
