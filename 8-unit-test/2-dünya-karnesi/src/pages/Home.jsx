import Hero from "./../components/home/Hero";
import Statistics from "./../components/home/Statistics";

const Home = () => {
  return (
    <>
      <Hero />

      <section className="container">
        <Statistics />
      </section>
    </>
  );
};

export default Home;
