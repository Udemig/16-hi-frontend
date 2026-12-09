import { BiError } from "react-icons/bi";

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div role="alert" className="space-y-4 py-10 text-center">
      <BiError className="mx-auto size-12 text-stamp" />

      <h2 className="text-xl font-semibold">Üzgünüz, bir sorun oluştu</h2>

      <p className="text-ink-500">{message}</p>

      {onRetry && (
        <button onClick={onRetry} className="primary-button">
          Tekrar Dene
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;
