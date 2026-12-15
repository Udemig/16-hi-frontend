const HeadLoader = () => {
  return (
    <div className="flex items-center gap-5" data-testid="head-loader">
      <div className="h-16 w-24 loader" />
      <div className="space-y-2">
        <div className="h-3 w-24 loader"></div>
        <div className="h-10 w-56 loader"></div>
      </div>
    </div>
  );
};

export default HeadLoader;
