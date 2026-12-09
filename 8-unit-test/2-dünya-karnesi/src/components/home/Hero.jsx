const Hero = () => {
  return (
    <section className="container pt-14 pb-10 md:pt-20">
      <p className="eyebrow animate-rise">Dünya Bankası açık verisi · 200'ü aşkın ülke</p>

      <h1 className="mt-4 max-w-3xl animate-rise text-4xl leading-[1.05] font-semibold tracking-tight [animation-delay:80ms] md:text-6xl">
        Her ülkenin bir karnesi var, <span className="text-sea italic">sayılarla.</span>
      </h1>

      <p className="mt-5 max-w-xl animate-rise text-lg text-ink-700 [animation-delay:160ms]">
        Haritada bir gösterge seç: renk koyulaştıkça değer yükselir. Bir ülkeye tıkla, gelirinden
        yaşam süresine kadar karnesini dünya ortalamasıyla karşılaştır.
      </p>
    </section>
  );
};

export default Hero;
