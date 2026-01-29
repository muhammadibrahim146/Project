
import { motion } from "framer-motion";

const WhoWeAreReveal = ({ className = "" }) => {
  const text = "Who We Are";
  const words = text.split(" ");

  return (
    <h2 className={className}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{
            opacity: 0,
            filter: "blur(10px)",
            y: 20,
            textShadow: "0 0 0px rgba(255,255,255,0)",
          }}
          whileInView={{
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            textShadow: "0 0 25px rgba(255,255,255,0.35)",
          }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
            delay: i * 0.15,
          }}
          className="inline-block mr-3"
        >
          {word}
        </motion.span>
      ))}
    </h2>
  );
};

export default WhoWeAreReveal;
