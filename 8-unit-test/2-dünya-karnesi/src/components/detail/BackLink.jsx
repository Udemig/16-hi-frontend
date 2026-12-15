import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link } from "react-router-dom";

const BackLink = () => {
  return (
    <Link to="/" className="back-link group">
      <MdKeyboardArrowLeft className="size-5 transition group-hover:-translate-x-0.5" />
      Anasayfa
    </Link>
  );
};

export default BackLink;
