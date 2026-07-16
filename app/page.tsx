"use client";

import { motion } from "framer-motion";
import { Code2, Server, Terminal, Mail, GitBranch, Briefcase, ExternalLink, Send, MapPin, Layout, Smartphone } from "lucide-react";

export default function Home() {
  const fadeInUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <main className="min-h-screen relative selection:bg-tech-teal selection:text-bg-dark z-0 overflow-x-hidden">
      
      {/* FONDO DE CUADRÍCULA TECNOLÓGICA (TEXTURA) */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#0A4174_1px,transparent_1px),linear-gradient(to_bottom,#0A4174_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 -z-20 pointer-events-none"></div>

      {/* NAVEGACIÓN */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-bg-dark/70 border-b border-primary-blue/50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="font-azonix text-2xl text-transparent bg-clip-text bg-gradient-to-r from-sky-blue to-tech-teal tracking-widest">EA</span>
          <div className="hidden md:flex gap-8 text-sm font-medium text-light-bg">
            <a href="#inicio" className="hover:text-sky-blue transition-colors">Inicio</a>
            <a href="#sobre-mi" className="hover:text-sky-blue transition-colors">Sobre Mí</a>
            <a href="#experiencia" className="hover:text-sky-blue transition-colors">Experiencia</a>
            <a href="#proyectos" className="hover:text-sky-blue transition-colors text-sky-blue">Proyectos</a>
            <a href="#contacto" className="hover:text-sky-blue transition-colors">Contacto</a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION CON MESH GRADIENTS */}
      <section id="inicio" className="relative min-h-screen flex flex-col justify-center items-center px-6 text-center pt-20">
        
        {/* Esferas de luz animadas */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-tech-teal/30 rounded-full blur-[120px] -z-10"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-[30rem] h-[30rem] bg-sky-blue/20 rounded-full blur-[150px] -z-10"
        />
        
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-4xl z-10 mt-10">
          <motion.div variants={fadeInUp} className="inline-block mb-6 px-4 py-1.5 rounded-full border border-tech-teal/30 bg-tech-teal/10 backdrop-blur-md text-tech-teal font-medium tracking-widest uppercase text-xs">
            Ingeniero en Sistemas Computacionales
          </motion.div>
          <motion.h1 variants={fadeInUp} className="font-azonix text-5xl md:text-7xl lg:text-8xl mb-6 text-white leading-tight drop-shadow-lg">
            DESARROLLO WEB & <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-blue to-tech-teal">ALTO RENDIMIENTO</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-light-bg text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
            Especialista en construir soluciones robustas a código limpio, optimización de infraestructura y alineación técnica con objetivos de negocio.
          </motion.p>
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-6 justify-center">
            <a href="#proyectos" className="px-8 py-4 bg-gradient-to-r from-tech-teal to-sky-blue text-bg-dark font-bold rounded-lg hover:scale-105 transition-all shadow-[0_0_25px_rgba(78,142,162,0.4)] flex items-center justify-center gap-2">
              <Layout size={20} /> Ver Proyectos
            </a>
            <a href="#contacto" className="px-8 py-4 border border-tech-teal/50 bg-bg-dark/50 backdrop-blur-sm text-tech-teal font-bold rounded-lg hover:bg-tech-teal/10 hover:border-tech-teal transition-all flex items-center justify-center gap-2">
              <Mail size={20} /> Iniciar Proyecto
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* SOBRE MÍ & HABILIDADES */}
      <section id="sobre-mi" className="py-24 px-6 bg-gradient-to-b from-transparent to-primary-blue/10">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeInUp} className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-azonix text-3xl md:text-5xl text-white mb-8 relative inline-block">
                Sobre Mí
                <div className="absolute -bottom-2 left-0 w-1/2 h-1 bg-tech-teal rounded-full"></div>
              </h2>
              <p className="text-light-teal text-lg leading-relaxed mb-6">
                Soy Ingeniero especializado en Desarrollo Web Full-Stack, con experiencia técnica en el ciclo de vida completo de aplicaciones e infraestructura digital (migración de servidores, despliegue automatizado y optimización de rendimiento).
              </p>
              <p className="text-light-teal text-lg leading-relaxed">
                Combino una sólida base técnica en arquitectura de código limpio con mi formación en Gestión de Proyectos, permitiendo transformar requerimientos técnicos complejos en soluciones de software escalables y de alta rentabilidad comercial para <span className="text-sky-blue font-semibold">EA Web & E-commerce</span>.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Code2, title: "Frontend", desc: "Next.js, Astro, React, Tailwind CSS" },
                { icon: Server, title: "Backend", desc: "PHP, Node.js, RESTful APIs, JSON" },
                { icon: Terminal, title: "Infraestructura", desc: "GitLab, Servidores, Cloudflare, cPanel" },
                { icon: Smartphone, title: "CMS & E-commerce", desc: "WordPress, Elementor Pro, ACF" }
              ].map((skill, i) => (
                <div key={i} className="relative overflow-hidden bg-bg-dark/40 backdrop-blur-xl p-6 rounded-2xl border border-primary-blue/30 hover:border-tech-teal/80 hover:shadow-[0_0_30px_rgba(78,142,162,0.15)] transition-all duration-300 group cursor-default hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-sky-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <skill.icon className="text-tech-teal mb-5 group-hover:scale-110 transition-transform relative z-10" size={36} />
                  <h3 className="font-azonix text-sm text-white mb-2 relative z-10 tracking-wide">{skill.title}</h3>
                  <p className="text-xs text-muted-blue relative z-10 leading-relaxed">{skill.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* PROYECTOS DESTACADOS */}
      <section id="proyectos" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="text-center mb-16">
            <h2 className="font-azonix text-3xl md:text-5xl text-white mb-4">Proyectos</h2>
            <p className="text-light-teal max-w-2xl mx-auto">Casos de estudio y plataformas desarrolladas con enfoque en conversión y rendimiento.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-10">
            {/* Proyecto 1 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp} className="group bg-bg-dark/60 backdrop-blur-sm border border-primary-blue/40 rounded-2xl overflow-hidden hover:border-tech-teal/50 transition-colors">
              {/* Espacio para Imagen del Proyecto (Gradiante temporal) */}
              <div className="h-64 bg-gradient-to-br from-primary-blue to-bg-dark relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                <Layout size={64} className="text-tech-teal/30 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="px-3 py-1 text-[10px] uppercase tracking-wider font-semibold bg-tech-teal/10 text-tech-teal rounded-full border border-tech-teal/20">Next.js</span>
                  <span className="px-3 py-1 text-[10px] uppercase tracking-wider font-semibold bg-sky-blue/10 text-sky-blue rounded-full border border-sky-blue/20">Tailwind CSS</span>
                </div>
                <h3 className="font-azonix text-xl text-white mb-3">Plataforma E-commerce</h3>
                <p className="text-muted-blue text-sm mb-6 line-clamp-3">Desarrollo de tienda en línea de alto rendimiento con carrito dinámico, pasarela de pagos integrada y panel autoadministrable. Optimizada para Core Web Vitals.</p>
                <div className="flex gap-4">
                  <a href="#" className="flex items-center gap-2 text-sm font-medium text-bg-dark bg-tech-teal px-4 py-2 rounded-lg hover:bg-sky-blue transition-colors">
                    <ExternalLink size={16} /> Ver Proyecto
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Proyecto 2 */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp} className="group bg-bg-dark/60 backdrop-blur-sm border border-primary-blue/40 rounded-2xl overflow-hidden hover:border-tech-teal/50 transition-colors">
              <div className="h-64 bg-gradient-to-bl from-[#0f172a] to-[#082f49] relative overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <Smartphone size={64} className="text-sky-blue/30 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-8">
                <div className="flex gap-2 mb-4 flex-wrap">
                  <span className="px-3 py-1 text-[10px] uppercase tracking-wider font-semibold bg-blue-500/10 text-blue-400 rounded-full border border-blue-500/20">WordPress</span>
                  <span className="px-3 py-1 text-[10px] uppercase tracking-wider font-semibold bg-purple-500/10 text-purple-400 rounded-full border border-purple-500/20">Elementor Pro</span>
                </div>
                <h3 className="font-azonix text-xl text-white mb-3">Sitio Corporativo Agencia</h3>
                <p className="text-muted-blue text-sm mb-6 line-clamp-3">Migración y rediseño completo de sitio web corporativo. Implementación de Custom Post Types y optimización extrema de bases de datos para carga rápida.</p>
                <div className="flex gap-4">
                  <a href="#" className="flex items-center gap-2 text-sm font-medium text-bg-dark bg-tech-teal px-4 py-2 rounded-lg hover:bg-sky-blue transition-colors">
                    <ExternalLink size={16} /> Ver Proyecto
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EXPERIENCIA (Rediseñada para encajar con el nuevo look) */}
      <section id="experiencia" className="py-24 px-6 bg-gradient-to-t from-transparent to-primary-blue/5">
        {/* ... (Tu código actual de la sección de Experiencia se mantiene igual, ya está muy bien estructurado) ... */}
        <div className="max-w-4xl mx-auto">
          <motion.h2 initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="font-azonix text-3xl md:text-5xl text-center text-white mb-16">
            Trayectoria Profesional
          </motion.h2>

          <div className="space-y-12 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-tech-teal/50 before:to-transparent">
            
            {/* ABCW */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-tech-teal bg-bg-dark text-tech-teal shadow-[0_0_15px_rgba(78,142,162,0.5)] shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Briefcase size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-8 rounded-2xl bg-bg-dark/80 backdrop-blur-md border border-primary-blue/40 hover:border-tech-teal/50 hover:-translate-y-1 transition-all">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-2 gap-2">
                  <h3 className="font-azonix text-lg text-white">ABCW</h3>
                  <span className="text-xs text-bg-dark bg-tech-teal px-3 py-1 rounded-full font-bold w-fit">Jun 2025 - Actualidad</span>
                </div>
                <p className="text-sm text-sky-blue mb-4 font-medium">Web Developer / IT Specialist</p>
                <ul className="text-sm text-muted-blue space-y-2 list-disc list-inside">
                  <li>Desarrollo de plataformas de alta concurrencia.</li>
                  <li>Migración de servidores, auditorías y gestión de backups.</li>
                  <li>Implementación de CPT y gestión de CDN (Cloudflare).</li>
                </ul>
              </div>
            </motion.div>

            {/* Alcaldía */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border-2 border-primary-blue bg-bg-dark text-muted-blue shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Server size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-8 rounded-2xl bg-bg-dark/80 backdrop-blur-md border border-primary-blue/40 hover:border-primary-blue transition-all">
                <div className="flex flex-col xl:flex-row xl:items-center justify-between mb-2 gap-2">
                  <h3 className="font-azonix text-lg text-white">Alcaldía Tlalpan</h3>
                  <span className="text-xs text-light-bg bg-primary-blue px-3 py-1 rounded-full font-bold w-fit">Feb 2024 - Ago 2024</span>
                </div>
                <p className="text-sm text-sky-blue mb-4 font-medium">Soporte Técnico y Redes</p>
                <ul className="text-sm text-muted-blue space-y-2 list-disc list-inside">
                  <li>Mantenimiento preventivo y correctivo de hardware.</li>
                  <li>Diseño e instalación de infraestructura de red local (LAN).</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FORMULARIO DE CONTACTO PREMIUM */}
      <section id="contacto" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-tech-teal/5 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="grid lg:grid-cols-2 gap-16 bg-primary-blue/5 border border-primary-blue/20 rounded-3xl p-8 md:p-12 backdrop-blur-sm">
            
            {/* Info Izquierda */}
            <div>
              <h2 className="font-azonix text-3xl md:text-5xl text-white mb-6">Hablemos</h2>
              <p className="text-light-teal mb-10 text-lg">
                ¿Buscas escalar tu infraestructura, construir una nueva plataforma web o optimizar tus conversiones? Envíame un mensaje y evaluemos tu proyecto.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-light-bg">
                  <div className="w-12 h-12 rounded-full bg-bg-dark border border-primary-blue flex items-center justify-center text-tech-teal">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-blue font-medium uppercase tracking-wider">Email</p>
                    <p className="font-medium">emiroavila21@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-light-bg">
                  <div className="w-12 h-12 rounded-full bg-bg-dark border border-primary-blue flex items-center justify-center text-tech-teal">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-muted-blue font-medium uppercase tracking-wider">Ubicación</p>
                    <p className="font-medium">Ciudad de México, MX</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-4 mt-12">
                <a href="#" className="w-10 h-10 rounded-full bg-bg-dark border border-primary-blue flex items-center justify-center text-muted-blue hover:text-tech-teal hover:border-tech-teal transition-all"><GitBranch size={18} /></a>
                <a href="#" className="w-10 h-10 rounded-full bg-bg-dark border border-primary-blue flex items-center justify-center text-muted-blue hover:text-tech-teal hover:border-tech-teal transition-all"><Briefcase size={18} /></a>
              </div>
            </div>

            {/* Formulario Derecha */}
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-light-teal">Nombre Completo</label>
                  <input type="text" placeholder="Tu nombre" className="w-full bg-bg-dark/50 border border-primary-blue/50 rounded-lg px-4 py-3 text-white placeholder:text-muted-blue/50 focus:outline-none focus:border-tech-teal focus:ring-1 focus:ring-tech-teal transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-light-teal">Correo Electrónico</label>
                  <input type="email" placeholder="ejemplo@empresa.com" className="w-full bg-bg-dark/50 border border-primary-blue/50 rounded-lg px-4 py-3 text-white placeholder:text-muted-blue/50 focus:outline-none focus:border-tech-teal focus:ring-1 focus:ring-tech-teal transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-light-teal">Asunto</label>
                <input type="text" placeholder="¿En qué puedo ayudarte?" className="w-full bg-bg-dark/50 border border-primary-blue/50 rounded-lg px-4 py-3 text-white placeholder:text-muted-blue/50 focus:outline-none focus:border-tech-teal focus:ring-1 focus:ring-tech-teal transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-light-teal">Mensaje</label>
                <textarea rows={4} placeholder="Detalles del proyecto..." className="w-full bg-bg-dark/50 border border-primary-blue/50 rounded-lg px-4 py-3 text-white placeholder:text-muted-blue/50 focus:outline-none focus:border-tech-teal focus:ring-1 focus:ring-tech-teal transition-all resize-none"></textarea>
              </div>
              <button type="button" className="w-full bg-gradient-to-r from-tech-teal to-sky-blue text-bg-dark font-bold text-lg rounded-lg px-4 py-4 flex items-center justify-center gap-2 hover:scale-[1.02] transition-transform shadow-[0_0_20px_rgba(78,142,162,0.3)]">
                <Send size={20} /> Enviar Mensaje
              </button>
            </form>

          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-primary-blue/20 py-8 text-center text-sm text-muted-blue bg-bg-dark">
        <p>© {new Date().getFullYear()} Emiro Andres Avila Piñeiro | EA Web & E-commerce.</p>
      </footer>
    </main>
  );
}