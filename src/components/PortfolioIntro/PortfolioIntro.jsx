
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import styles from "./PortfolioIntro.module.css";

const INTRO_IMAGE =
  "https://res.cloudinary.com/djwcmwmy1/image/upload/f_auto,q_auto:good,w_1400/v1797326856/1_zmsofe.png";

function PortfolioIntro({
  artworkSrc = INTRO_IMAGE,
  duration = 6500,
}) {
  const [visible, setVisible] = useState(true);

  // INTRO DURATION
  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.section
          className={styles.intro}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            scale: 1.015,
            transition: {
              duration: 0.8,
              ease: "easeInOut",
            },
          }}
        >
          <div className={styles.background} />
          <div className={styles.ambientLight} />

          {/* TOP BAR */}
          <header className={styles.topBar} />

          <main className={styles.scene}>
            {/* TITLE */}
            <motion.div
              className={styles.titleWrapper}
              initial={{
                left: "50%",
                top: "50%",
                x: "-50%",
                y: "-50%",
              }}
              animate={{
                left: "var(--title-x)",
                top: "var(--title-y)",
                x: "var(--title-translate-x)",
                y: "var(--title-translate-y)",
              }}
              transition={{
                delay: 2.6,
                duration: 1.7,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              {/* MAIN TITLE */}
              <div className={styles.title}>
                {"PORTFOLIO".split("").map((char, index) => (
                  <motion.span
                    key={index}
                    initial={{
                      opacity: 0,
                      y: 45,
                      filter: "blur(12px)",
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      filter: "blur(0px)",
                    }}
                    transition={{
                      delay: 0.35 + index * 0.16,
                      duration: 1.2,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {char}
                  </motion.span>
                ))}
              </div>

              {/* TITLE LINE */}
              <motion.div
                className={styles.titleLine}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: 1.3,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              {/* SUBTITLE */}
              <motion.div
                className={styles.subtitle}
                initial={{
                  opacity: 0,
                  y: 10,
                  filter: "blur(5px)",
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  filter: "blur(0px)",
                }}
                transition={{
                  delay: 1.5,
                  duration: 0.8,
                  ease: "easeOut",
                }}
              >
                <span>ILLUSTRATION</span>
                <i>·</i>
                <span>DIGITAL ART</span>
              </motion.div>
            </motion.div>

            {/* ARTWORK */}
            <motion.div
              className={styles.artworkWrapper}
              initial={{
                clipPath: "inset(0 0 0 100%)",
                opacity: 0,
              }}
              animate={{
                clipPath: "inset(0 0 0 0)",
                opacity: 1,
              }}
              transition={{
                duration: 1.9,
                delay: 2.8,
                ease: [0.76, 0, 0.24, 1],
              }}
            >
              <motion.img
                src={artworkSrc}
                alt="Anime digital artwork"
                className={styles.artwork}
                loading="eager"
                fetchPriority="high"
                initial={{
                  scale: 1.2,
                  filter: "brightness(0.65)",
                }}
                animate={{
                  scale: 1,
                  filter: "brightness(1)",
                }}
                transition={{
                  duration: 2.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />

              <div className={styles.artworkOverlay} />
              <div className={styles.artworkFrame} />

              <div className={styles.artworkInfo}>
                <span>01 / 01</span>
              </div>
            </motion.div>
          </main>

          {/* LIGHT SWEEP */}
          <motion.div
            className={styles.lightSweep}
            initial={{
              x: "-120%",
              opacity: 0,
            }}
            animate={{
              x: "120%",
              opacity: [0, 0.7, 0],
            }}
            transition={{
              delay: 7.1,
              duration: 0.9,
              ease: "easeInOut",
            }}
          />

          {/* BOTTOM BAR */}
          <footer className={styles.bottomBar}>
            <span>DESIGN · DEVELOPMENT · ART</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </footer>
        </motion.section>
      )}
    </AnimatePresence>
  );
}

export default PortfolioIntro;
