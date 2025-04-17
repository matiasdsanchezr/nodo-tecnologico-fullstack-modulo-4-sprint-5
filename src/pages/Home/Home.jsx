import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import flagsImage from "../../assets/images/flags.png";

export const Home = () => {
  return (
    <>
      <Header />
      <main className="flex min-h-[80vh] flex-1 bg-white p-3">
        <div className="m-auto text-center">
          <h3 className="text-4xl font-bold sm:text-4xl">Bienvenido</h3>
          <img src={flagsImage} alt="" className="mx-auto w-full max-w-xl" />
          <p>
            En este gestor de países podrás guardar, modificar y eliminar
            cualquier país que quieras.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
};
