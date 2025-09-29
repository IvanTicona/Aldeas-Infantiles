import React from "react";

// Import de las imágenes desde src/assets
import imagenNavbar from "./assets/imagen-navbar.png";
import imagenHero from "./assets/imagen-hero.png";
import imagenActivosIzquierda from "./assets/imagen-activos-izquierda.png";
import imagenActivosCentro from "./assets/imagen-activos-centro.png";
import imagenActivosDerecha from "./assets/imagen-activos-derecha.png";
import imagenRecienteIzquierda from "./assets/imagen-reciente-izquierda.png";
import imagenRecienteDerecha from "./assets/imagen-reciente-derecha.png";
import imagenFooter from "./assets/imagen-footer.png";

const AldeasSOSBolivia: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="bg-white shadow-sm px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <img
              src={imagenNavbar}
              alt="Logo Aldeas Infantiles SOS Bolivia"
              className="h-10 w-10 rounded-full"
            />
            <span className="text-lg font-semibold text-gray-800">
              Aldeas Infantiles SOS Bolivia
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-blue-600">
              Inicio
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600">
              Quiénes somos
            </a>
            <a href="#" className="text-gray-600 hover:text-blue-600">
              Programas
            </a>
            <button className="bg-orange-500 text-white px-6 py-2 rounded-full hover:bg-orange-600 transition-colors">
              Donaciones
            </button>
            <a href="#" className="text-gray-600 hover:text-blue-600">
              Contacto
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-700 via-blue-800 to-blue-900 text-white overflow-hidden">
        <div className="container mx-auto px-6 py-20 lg:py-24">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2 space-y-8">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                Construimos familias
                <br />
                <span className="text-blue-100">para niños necesitados</span>
              </h1>
              <p className="text-xl lg:text-2xl text-blue-50 leading-relaxed max-w-lg">
                En Aldeas Infantiles SOS Bolivia brindamos un hogar, educación y
                futuro a miles de niños y jóvenes en situación de
                vulnerabilidad.
              </p>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full transition-all duration-300 flex items-center space-x-3 text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105">
                <span className="text-2xl">♥</span>
                <span>Dona Ahora</span>
              </button>
            </div>
            <div className="lg:w-1/2 flex justify-center lg:justify-end">
              <div className="relative">
                <img
                  src={imagenHero}
                  alt="Familia con niños en hogar SOS"
                  className="w-full max-w-lg lg:max-w-xl rounded-2xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Proyectos Activos */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-6">
              Nuestros Proyectos Activos
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Conoce cómo estamos transformando vidas en Bolivia
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
            {/* Aldea SOS La Paz */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="overflow-hidden">
                <img
                  src={imagenActivosIzquierda}
                  alt="Aldea SOS La Paz"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  Aldea SOS La Paz
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Hogar para 120 niños en situación de vulnerabilidad, brindando
                  educación integral y amor familiar.
                </p>
                <div className="flex items-center text-orange-500">
                  <span className="text-2xl mr-3">👥</span>
                  <span className="font-bold text-lg">
                    120 niños beneficiados
                  </span>
                </div>
              </div>
            </div>

            {/* Programa Educativo */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="overflow-hidden">
                <img
                  src={imagenActivosCentro}
                  alt="Programa Educativo"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  Programa Educativo
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Becas de estudio y apoyo académico para jóvenes que buscan un
                  futuro mejor.
                </p>
                <div className="flex items-center text-orange-500">
                  <span className="text-2xl mr-3">🎓</span>
                  <span className="font-bold text-lg">200+ becarios</span>
                </div>
              </div>
            </div>

            {/* Fortalecimiento Familiar */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="overflow-hidden">
                <img
                  src={imagenActivosDerecha}
                  alt="Fortalecimiento Familiar"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold text-blue-900 mb-4">
                  Fortalecimiento Familiar
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Apoyo integral a familias en riesgo para prevenir el abandono
                  infantil.
                </p>
                <div className="flex items-center text-orange-500">
                  <span className="text-2xl mr-3">🏠</span>
                  <span className="font-bold text-lg">500+ familias</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Noticias Recientes */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-blue-900 mb-6">
              Noticias Recientes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Mantente informado sobre nuestras actividades
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Noticia 1 */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="overflow-hidden">
                <img
                  src={imagenRecienteIzquierda}
                  alt="50 jóvenes SOS se gradúan con honores"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="text-orange-500 text-sm font-bold mb-4 uppercase tracking-wide">
                  15 DE MARZO, 2024
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4 leading-tight">
                  50 jóvenes SOS se gradúan con honores
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Celebramos el logro académico de nuestros jóvenes que
                  culminaron sus estudios universitarios y técnicos.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-orange-500 hover:text-orange-600 font-bold transition-colors duration-200 group-hover:translate-x-1 transform transition-transform"
                >
                  <span>Leer más</span>
                  <svg
                    className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            </div>

            {/* Noticia 2 */}
            <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <div className="overflow-hidden">
                <img
                  src={imagenRecienteDerecha}
                  alt="Nueva Aldea SOS en Cochabamba"
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <div className="text-orange-500 text-sm font-bold mb-4 uppercase tracking-wide">
                  8 DE MARZO, 2024
                </div>
                <h3 className="text-2xl font-bold text-blue-900 mb-4 leading-tight">
                  Nueva Aldea SOS en Cochabamba
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Inauguramos nuestra quinta aldea en Bolivia, ampliando nuestra
                  capacidad de atención a más familias.
                </p>
                <a
                  href="#"
                  className="inline-flex items-center text-orange-500 hover:text-orange-600 font-bold transition-colors duration-200 group-hover:translate-x-1 transform transition-transform"
                >
                  <span>Leer más</span>
                  <svg
                    className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nuestro Impacto */}
      <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Nuestro Impacto
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              Números que reflejan vidas transformadas
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <div className="text-center group">
              <div className="text-5xl lg:text-6xl font-bold text-orange-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                1,200+
              </div>
              <div className="text-lg text-blue-100 font-medium">
                Niños atendidos
              </div>
            </div>
            <div className="text-center group">
              <div className="text-5xl lg:text-6xl font-bold text-orange-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                45
              </div>
              <div className="text-lg text-blue-100 font-medium">
                Años en Bolivia
              </div>
            </div>
            <div className="text-center group">
              <div className="text-5xl lg:text-6xl font-bold text-orange-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                8
              </div>
              <div className="text-lg text-blue-100 font-medium">
                Aldeas SOS
              </div>
            </div>
            <div className="text-center group">
              <div className="text-5xl lg:text-6xl font-bold text-orange-400 mb-4 group-hover:scale-110 transition-transform duration-300">
                95%
              </div>
              <div className="text-lg text-blue-100 font-medium">
                Éxito educativo
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="flex flex-col items-center justify-center md:items-start space-y-6">
            <div className="flex items-center space-x-4">
              <img
                src={imagenFooter}
                alt="Logo Aldeas Infantiles SOS Bolivia"
                className="h-16 w-16 rounded-full shadow-lg"
              />
              <div className="text-center">
                <div className="text-2xl font-bold">Aldeas Infantiles SOS</div>
                <div className="text-blue-200 text-lg font-medium">Bolivia</div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default AldeasSOSBolivia;
