const Head = ({ details }) => {
  console.log(details);
  const meta = [
    details.region,
    details.incomeLevel,
    details.capital && `Başkent ${details.capital}`,
  ].filter(Boolean);

  return (
    <div className="flex animate-rise items-center gap-5">
      <img src={details.flag} alt={`${details.name} flag`} className="flag-large" />

      <div>
        <p className="eyebrow">
          {details.code}
          {meta.map((item) => `· ${item}`)}
        </p>
        <h1 className="mt-1 text-4xl font-semibold tracking-tight md:text-5xl">{details.name}</h1>
      </div>
    </div>
  );
};

export default Head;
