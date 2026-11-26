import { tagColor } from "../data/tags";
import styles from "./Tag.module.css";

export default function Tag({ children }) {
  return <span className={`${styles.tag} ${styles[tagColor(children)]}`}>{children}</span>;
}
