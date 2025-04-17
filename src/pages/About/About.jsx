import { Footer } from "../../components/Footer";
import { Header } from "../../components/Header";

export const About = () => {
  return (
    <>
      <Header />
      <main className="flex flex-1 bg-white p-3">
        <section className="m-auto grid max-w-2xl gap-3">
          <h2 className="text-2xl font-bold">🌍 Acerca de</h2>
          <div>
            <h3 className="text-xl font-bold">¿Qué es esta plataforma?</h3>
            <p>
              Esta herramienta está diseñada para administrar y organizar
              información global sobre países de manera eficiente. Es ideal para
              desarrolladores, analistas de datos, empresas con presencia
              internacional o cualquier usuario que necesite gestionar datos
              geográficos de forma estructurada.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Características principales</h3>
            <ul>
              <li>
                Fácil administración: Añade, edita o elimina registros con solo
                unos clics.
              </li>
              <li>Búsqueda inteligente: Filtra países por nombre.</li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold">Nuestro objetivo</h3>
            <p>
              Simplificar la gestión de información geopolítica, proporcionando
              una solución intuitiva y escalable para profesionales que trabajan
              con datos internacionales.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Tecnología</h3>
            <p>
              Desarrollada con React/Vite, Node.js y Tailwind para garantizar
              velocidad, seguridad y escalabilidad.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};
