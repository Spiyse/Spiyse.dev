import Image from "next/image";
import Link from "next/link";
import { projects } from "../data/projects";
import Tag from "./Tag";
import styles from "./ProjectsBento.module.css";
import { div } from "three/tsl";

const sizeClass = {
  "1x1": "",
  "2x1": styles.wide,
  "1x2": styles.tall,
  "2x2": styles.big,
};

export default function ProjectsBento({ limit = 5 }) {
  const shown = projects.slice(0, limit);

  return (
    <section className={styles.section}>
      <h2 className={styles.heading}>Some things I&apos;ve built</h2>

      <div className={styles.grid}>
        {shown.map((p) => (
          <Link
            key={p.slug}
            href={`/projects/${p.slug}`}
            className={`${styles.tile} ${sizeClass[p.size] ?? ""}`}
          >
            {p.image ? (
              <Image
                src={p.image}
                alt=""
                fill
                sizes="(max-width: 820px) 100vw, 50vw"
                className={styles.img}
              />
            ) : (
              <div className={styles.placeholder} aria-hidden="true">
                {p.title.charAt(0)}
              </div>
            )}
            {p.year && <span className={styles.year}>
              {p.year}
              </span>}
              
            {p.status === "wip" ? (
              <>
              <div className={styles.grayedout}></div>
              <div className={styles.wip}>WIP</div>
              </>
            ) : (
              p.status && (
                <span className={`${styles.status} ${styles[p.status]}`}>{p.status}</span>
              )
            )}
            

            <div className={styles.cap}>
              <strong>{p.title}</strong>
              <span className={styles.meta}>{p.meta}</span>
              {p.blurb && <p className={styles.blurb}>{p.blurb}</p>}
              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
            </div>
          </Link>
        ))}

        <Link href="/projects" className={`${styles.tile} ${styles.wide} ${styles.allTile}`}>
          <span className={styles.more}>All projects <span className={styles.arrow}>→</span></span>
        </Link>
      </div>
    </section>
  );
}