import Spinner from "./Spinner";

const PageLoader = () => {
  return (
    <div className="h-screen bg-primary grid place-items-center">
      <Spinner designs="text-white text-2xl" />
    </div>
  );
};

export default PageLoader;
