import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";

export const NotFound = () => {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col justify-center text-center">
        <h2 className="my-5 text-5xl">Pagina no encontrada</h2>
        <p>El recurso al que deseas acceder no esta disponible</p>
      </main>
      <Footer />
    </>
  );
};
