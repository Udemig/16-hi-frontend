import { auth } from "./../firebase/index";

const Home = () => {
  return (
    <div>
      <button onClick={() => signOut(auth)}>Çıkış Yap</button>
    </div>
  );
};

export default Home;
