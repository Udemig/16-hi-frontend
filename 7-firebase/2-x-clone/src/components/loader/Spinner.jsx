import { FaSpinner } from "react-icons/fa";

const Spinner = ({ designs }) => {
  return (
    <div>
      <FaSpinner className={`animate-spin mx-auto ${designs}`} />
    </div>
  );
};

export default Spinner;
