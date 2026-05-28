import { motion } from "framer-motion";

import {
  MessageCircle,
  MapPin,
  ChevronRight
} from "lucide-react";

import { FaInstagram } from "react-icons/fa";

function App() {

  const buttons = [
    {
      title: "PEDIR PELO WHATSAPP",
      subtitle: "Atendimento rápido e delivery",
      icon: <MessageCircle size={36} />,
      link: "https://wa.me/558584349728"
    },

    {
      title: "NOSSO INSTAGRAM",
      subtitle: "Acompanhe nossas novidades",
      icon: <FaInstagram size={36} />,
      link: "https://instagram.com/acaiteria_e_lanchonete_do_rei"
    },

    {
      title: "NOSSA LOCALIZAÇÃO",
      subtitle: "Venha viver a experiência do Rei",
      icon: <MapPin size={36} />,
      link: "https://maps.app.goo.gl/dDPfmkiUSBDnE5kd7"
    }
  ];

  return (
    <div className="min-h-screen bg-[#5E00D6] relative overflow-hidden">

      {/* GLOW */}
      <div className="absolute top-[-100px] left-[-100px] w-[400px] h-[400px] bg-pink-500/20 rounded-full blur-[120px]" />

      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-yellow-400/20 rounded-full blur-[120px]" />

      {/* TEXTURA */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:25px_25px]"></div>

      {/* CONTEÚDO */}
      <div className="relative z-10 flex flex-col items-center px-5 py-10">

        {/* LOGO */}
        <motion.img
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          src="/logo.png"
          alt="Logo"
          className="w-72 md:w-96"
        />

        {/* TÍTULO */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-center mt-8"
        >

          <h1 className="text-white text-5xl md:text-7xl font-black">
            O SABOR DA
          </h1>

          <h2 className="text-yellow-400 text-6xl md:text-8xl font-black mt-2">
            REALEZA
          </h2>

        </motion.div>

        {/* SUB */}
        <p className="text-white/70 text-center text-lg mt-5">
          Pizza • Açaí • Pastel • Cachorro-Quente
        </p>

        {/* BOTÕES */}
        <div className="w-full max-w-3xl mt-14 space-y-5">

          {buttons.map((button, index) => (

            <motion.a
              key={index}
              href={button.link}
              target="_blank"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
              className="group bg-white rounded-[30px] p-2 shadow-2xl block"
            >

              <div className="flex items-center bg-[#5E00D6] rounded-[25px] overflow-hidden">

                {/* ÍCONE */}
                <div className="bg-yellow-400 min-w-[90px] h-[90px] flex items-center justify-center text-purple-900">

                  {button.icon}

                </div>

                {/* TEXTO */}
                <div className="flex-1 px-6">

                  <h2 className="text-white text-xl md:text-3xl font-black">
                    {button.title}
                  </h2>

                  <p className="text-white/60 mt-1">
                    {button.subtitle}
                  </p>

                </div>

                {/* SETA */}
                <div className="pr-6 text-yellow-400 group-hover:translate-x-2 transition-all">

                  <ChevronRight size={38} />

                </div>

              </div>

            </motion.a>

          ))}

        </div>

        {/* MAPA */}
        <div className="w-full max-w-5xl mt-14 rounded-[35px] overflow-hidden shadow-2xl">

          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3979.94762774903!2d-38.30549822415291!3d-4.03110824478874!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7b89f73b0e696d3%3A0xfe6aed321a5097e9!2sA%C3%A7aiteria%20e%20Lanchonete%20do%20Rei!5e0!3m2!1spt-BR!2sbr!4v1779941630116!5m2!1spt-BR!2sbr"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
          ></iframe>

        </div>

      </div>

    </div>
  );
}

export default App;