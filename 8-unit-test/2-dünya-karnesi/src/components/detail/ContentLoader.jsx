const ContentLoader = () => {
  return (
    <div className="mt-10 grid gap-3 sm:grid-cols-3" data-testid="content-loader">
      {Array.from({ length: 9 }, (_, i) => (
        <div key={i} className="h-24 loader" />
      ))}
    </div>
  );
};

export default ContentLoader;
