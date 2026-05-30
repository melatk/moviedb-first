import logo from "../../assets/image/banner.jpeg";
import { Play, Info } from "lucide-react";
import styles from "./Banner.module.css";

function Banner() {
  return (
    <div
      className={styles.Banner}
      style={{ backgroundImage: `url(${logo})` }}
    >
      <div className={styles.contents}>
        <h1 className={styles.title}>Bridgerton</h1>

        <p className={styles.description}>
          Shondaland's Emmy-winning series brings Julia Quinn's novels to life,
          as eight siblings seek their perfect match amid London's scandals and
          soirees.
        </p>

        <div className={styles.buttonContainer}>
          <button className={styles.button}>
            <Play size={30} />
            Play
          </button>

          <button className={styles.button}>
            <Info size={30} />
            My List
          </button>
        </div>
      </div>

      {/* fading effect */}
      <div className={styles.fadeBottom}></div>
    </div>
  );
}

export default Banner;