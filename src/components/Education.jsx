import { motion } from "framer-motion";

import { styles } from "../styles";
import { education } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";

const Education = () => (
  <>
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>Where I studied</p>
      <h2 className={styles.sectionHeadText}>Education.</h2>
    </motion.div>

    <div className="mt-12 grid md:grid-cols-2 gap-7">
      {education.map(({ title, school, icon, date, description }, index) => (
        <motion.div
          key={title}
          variants={fadeIn("up", "tween", index * 0.15, 0.6)}
          className="bg-tertiary p-7 rounded-2xl border border-white/5"
        >
          <div className="flex items-start gap-4">
            {icon && (
              <img src={icon} alt="" className="w-12 h-12 rounded-xl object-contain bg-black p-1.5 shrink-0" />
            )}
            <div>
              <h3 className="text-white font-bold text-[20px] leading-snug">{title}</h3>
              <p className="text-accent text-[15px] font-semibold mt-1">{school}</p>
              <p className="text-secondary text-[14px] mt-1">{date}</p>
            </div>
          </div>
          {description && (
            <p className="mt-4 text-secondary text-[14px] leading-[24px]">{description}</p>
          )}
        </motion.div>
      ))}
    </div>
  </>
);

export default SectionWrapper(Education, "education");
