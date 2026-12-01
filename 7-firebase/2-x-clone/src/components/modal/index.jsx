import { IoMdClose } from "react-icons/io";

// Wrapper Component
const Modal = ({ children, close, isOpen }) => {
  if (!isOpen) return;

  return (
    <div className="fixed inset-0 bg-zinc-800/20 backdrop-blur-md z-999 grid place-items-center">
      <div className="bg-black py-10 px-8 w-3/4 max-w-125 rounded-md shadow-lg shadow-zinc-100/10">
        <div className="flex justify-end">
          <button onClick={close} type="button">
            <IoMdClose className="text-3xl hover:text-gray-500" />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
};

export default Modal;
