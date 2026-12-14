import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function CloudBackground({ isNight = false }: { isNight?: boolean }) {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 50, damping: 25, mass: 0.5 });
  
  // Vertical Parallax (Moves the entire cloud field up as you scroll down)
  const y1 = useTransform(smoothProgress, [0, 1], [0, -800]); 
  const y2 = useTransform(smoothProgress, [0, 1], [0, -1500]); 
  const y3 = useTransform(smoothProgress, [0, 1], [0, -300]); 

  return (
    <>
      <style>
        {`
          /* Pulls the cloud to the LEFT as it approaches */
          @keyframes flyLeft {
            0% { transform: scale(0.6) translateX(0%); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: scale(2.0) translateX(-15%); opacity: 0; }
          }
          /* Pulls the cloud to the RIGHT as it approaches */
          @keyframes flyRight {
            0% { transform: scale(0.6) translateX(0%); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: scale(2.0) translateX(15%); opacity: 0; }
          }
          /* Pulls the cloud DOWN as it approaches */
          @keyframes flyBottom {
            0% { transform: scale(0.6) translateY(0%); opacity: 0; }
            15% { opacity: 1; }
            85% { opacity: 1; }
            100% { transform: scale(2.0) translateY(15%); opacity: 0; }
          }

          @keyframes gentleDrift {
            0% { transform: translateX(0px); }
            50% { transform: translateX(40px); }
            100% { transform: translateX(0px); }
          }

          .animate-fly-left { animation: flyLeft 15s linear infinite; }
          .animate-fly-right { animation: flyRight 15s linear infinite; }
          .animate-fly-bottom { animation: flyBottom 15s linear infinite; }
          .animate-drift { animation: gentleDrift 30s ease-in-out infinite; }

          /* Starfield generator */
          .stars {
            width: 2px;
            height: 2px;
            background: transparent;
            box-shadow: 1744px 122px #FFF, 134px 1321px #FFF, 92px 859px #FFF, 1932px 1196px #FFF, 1421px 231px #FFF, 1024px 892px #FFF, 342px 1932px #FFF, 129px 1032px #FFF, 842px 342px #FFF, 1923px 432px #FFF, 112px 1432px #FFF, 984px 1832px #FFF, 342px 82px #FFF, 1842px 1932px #FFF, 102px 392px #FFF, 1432px 982px #FFF, 832px 102px #FFF, 1932px 120px #FFF, 432px 1832px #FFF, 1032px 432px #FFF, 342px 1232px #FFF, 1932px 842px #FFF, 842px 1932px #FFF, 1432px 342px #FFF, 122px 1932px #FFF, 1932px 1432px #FFF, 342px 842px #FFF, 1032px 122px #FFF, 1832px 1032px #FFF, 842px 122px #FFF, 122px 842px #FFF, 1432px 1832px #FFF, 1032px 1932px #FFF, 1832px 342px #FFF, 342px 1432px #FFF, 1232px 122px #FFF, 1932px 1032px #FFF, 842px 1432px #FFF, 1432px 842px #FFF, 122px 1032px #FFF, 1032px 842px #FFF, 1832px 1432px #FFF, 342px 1032px #FFF, 1232px 842px #FFF, 1932px 342px #FFF, 842px 1032px #FFF, 1432px 1232px #FFF, 122px 342px #FFF, 1032px 1432px #FFF, 1832px 842px #FFF;
            animation: gentleDrift 50s linear infinite;
          }
          .stars2 {
            width: 3px;
            height: 3px;
            background: transparent;
            box-shadow: 1842px 242px #FFF, 342px 1832px #FFF, 942px 842px #FFF, 1432px 1032px #FFF, 122px 1232px #FFF, 1932px 842px #FFF, 842px 1932px #FFF, 1032px 342px #FFF, 342px 1432px #FFF, 1832px 122px #FFF, 1232px 1932px #FFF, 1432px 842px #FFF, 122px 1032px #FFF, 1932px 1432px #FFF, 842px 342px #FFF, 1032px 1232px #FFF, 342px 842px #FFF, 1832px 1032px #FFF, 1232px 122px #FFF, 1432px 1932px #FFF, 122px 842px #FFF, 1932px 342px #FFF, 842px 1432px #FFF, 1032px 842px #FFF;
            animation: gentleDrift 70s linear infinite reverse;
          }
        `}
      </style>

      {/* Sky Base */}
      <div className="fixed inset-0 z-[-2] overflow-hidden pointer-events-none bg-slate-950">
        
        {/* Day Gradient */}
        <motion.div 
          initial={false}
          animate={{ opacity: isNight ? 0 : 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-b from-[#0062ff] via-[#00aaff] to-[#7be0ff]"
        />

        {/* Night Gradient */}
        <motion.div 
          initial={false}
          animate={{ opacity: isNight ? 1 : 0 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className="absolute inset-0 bg-gradient-to-b from-[#050B14] via-[#0A192F] to-[#172A45]"
        />

        {/* Starfield */}
        <motion.div 
          initial={false}
          animate={{ opacity: isNight ? 1 : 0 }}
          transition={{ duration: 2, ease: "easeInOut", delay: isNight ? 0.5 : 0 }}
          className="absolute inset-0"
        >
          <div className="stars rounded-full opacity-60" />
          <div className="stars2 rounded-full opacity-40" />
        </motion.div>
        
        {/* Lighter blue vignette strictly at the top */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-[#0044b3]/50 to-transparent pointer-events-none z-0" />

        {/* Lower Section Scattered Cloud 1 */}
        <motion.div
          style={{ y: useTransform(smoothProgress, [0.1, 1], ["150vh", "-100vh"]) }}
          animate={{ opacity: isNight ? 0.25 : 0.6 }}
          transition={{ duration: 1.5 }}
          className="absolute right-[-10%] top-0 mix-blend-screen will-change-transform transform-gpu flex items-center justify-center z-0"
        >
          <div className="animate-drift">
            <img 
              src="/cloud2.png" 
              alt="Small Cloud" 
              className="w-[70vw] md:w-[45vw] object-contain" 
              style={{ maskImage: "radial-gradient(closest-side at center, black 40%, transparent 100%)", WebkitMaskImage: "radial-gradient(closest-side at center, black 40%, transparent 100%)" }}
              loading="lazy" 
            />
          </div>
        </motion.div>

        {/* Lower Section Scattered Cloud 2 */}
        <motion.div
          style={{ y: useTransform(smoothProgress, [0.3, 1], ["200vh", "-80vh"]) }}
          animate={{ opacity: isNight ? 0.2 : 0.5 }}
          transition={{ duration: 1.5 }}
          className="absolute left-[-15%] top-0 mix-blend-screen will-change-transform transform-gpu flex items-center justify-center z-0"
        >
          <div className="animate-drift" style={{ animationDelay: '-15s' }}>
            <img 
              src="/cloud1.png" 
              alt="Small Cloud" 
              className="w-[80vw] md:w-[50vw] object-contain" 
              style={{ maskImage: "radial-gradient(closest-side at center, black 40%, transparent 100%)", WebkitMaskImage: "radial-gradient(closest-side at center, black 40%, transparent 100%)" }}
              loading="lazy" 
            />
          </div>
        </motion.div>

        {/* Background Cloud Layer - Form the Bottom Base */}
        <motion.div
          style={{ y: y3 }}
          animate={{ opacity: isNight ? 0.4 : 0.9 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 mix-blend-screen will-change-transform transform-gpu flex items-end justify-center z-10"
        >
          <div 
            className="animate-fly-bottom w-[180vw] md:w-[120vw] h-[100vh] md:h-[80vh] -mb-[15%]"
            style={{ animationDelay: '0s' }}
          >
            <img 
              src="/cloud3.png" 
              alt="Cloud" 
              className="w-full h-full object-cover" 
              style={{ maskImage: "radial-gradient(closest-side at center, black 20%, transparent 100%)", WebkitMaskImage: "radial-gradient(closest-side at center, black 20%, transparent 100%)" }}
              loading="lazy" 
            />
          </div>
        </motion.div>

        {/* Midground Cloud Layer - Massive Left Pillar */}
        <motion.div
          style={{ y: y1 }}
          animate={{ opacity: isNight ? 0.5 : 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 mix-blend-screen will-change-transform transform-gpu flex items-center justify-start z-10"
        >
          <div 
            className="animate-fly-left w-[150vw] md:w-[85vw] h-[150vh] md:h-[120vh] -ml-[25%]"
            style={{ animationDelay: '-5s' }}
          >
            <img 
              src="/cloud2.png" 
              alt="Cloud" 
              className="w-full h-full object-cover" 
              style={{ maskImage: "radial-gradient(closest-side at center, black 20%, transparent 100%)", WebkitMaskImage: "radial-gradient(closest-side at center, black 20%, transparent 100%)" }}
              loading="lazy" 
            />
          </div>
        </motion.div>

        {/* Foreground Cloud Layer - Massive Right Pillar */}
        <motion.div
          style={{ y: y2 }}
          animate={{ opacity: isNight ? 0.5 : 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 mix-blend-screen will-change-transform transform-gpu flex items-center justify-end z-10"
        >
          <div 
            className="animate-fly-right w-[150vw] md:w-[85vw] h-[150vh] md:h-[120vh] -mr-[25%]"
            style={{ animationDelay: '-10s' }}
          >
            <img 
              src="/cloud1.png" 
              alt="Cloud" 
              className="w-full h-full object-cover" 
              style={{ maskImage: "radial-gradient(closest-side at center, black 20%, transparent 100%)", WebkitMaskImage: "radial-gradient(closest-side at center, black 20%, transparent 100%)" }}
              loading="lazy" 
            />
          </div>
        </motion.div>

      </div>
    </>
  );
}
