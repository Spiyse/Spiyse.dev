"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import styles from "./Layout/MainPage.module.css";
import Tag from "./components/Tag";
import AboutPreview from "./components/AboutPreview";
import ProjectsBento from "./components/ProjectsBento";
import { notes } from "./data/notes";

// Taglines !!
const taglines = [
  [
    { text: "Developer", color: "#58e9ad" },
    { text: "Creator" },
    { text: "Student" },
  ],
  [{ text: "Doing something", color: "#58e9af" }],
  [
    { text: "Currently" },
    { text: "building", color: "#90f198" },
    { text: "something" },
  ],
  [{ text: "Hello :)", color: "#80a7dd" }],
];

function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export default function Home() {
  const [tagline, setTagline] = useState(null);

  useEffect(() => {
    setTagline(taglines[Math.floor(Math.random() * taglines.length)]);
  }, []);

  return (
    <main className={styles.page}>
      <section className={`${styles.section} ${styles.top}`}>
        <div className={styles["top-content"]}>
          <h1 className={styles.name}>Spiyse</h1>
          <p className={styles.tagline}>
            {tagline?.map((word, i) => (
              <span
                key={i}
                style={word.color ? { color: word.color } : undefined}
              >
                {word.text}
              </span>
            ))}
          </p>
        </div>
      </section>

      <div className={`${styles.section} ${styles.middle}`}>
        <section className={styles["latest-blogs"]}>
          <h2>Latest blogs</h2>

          <ul>
            {notes.slice(0, 4).map((note) => (
              <li key={note.slug}>
                <Link href={`/notes/${note.slug}`}>
                  <div className={styles["note-info"]}>
                    <strong>{note.title}</strong>
                    <div className={styles["tag-list"]}>
                      {note.tags.map((t) => (
                        <Tag key={t}>{t}</Tag>
                      ))}
                    </div>
                  </div>
                  <time dateTime={note.date}>{formatDate(note.date)}</time>
                </Link>
              </li>
            ))}
          </ul>

          <Link className={styles.more} href="/blogs">
            More blogs <span className={styles.arrow}>→</span>
          </Link>
        </section>

        <AboutPreview />
      </div>

      <div className={`${styles.section} ${styles.projects}`}>
        <ProjectsBento />
      </div>

      
      <section className={`${styles.section} ${styles.bottom}`}>
        <>
          <div className={styles.grayedout}></div>
          <div className={styles.wip}>WIP</div>
        </>
        <div>card 1</div>
        <div>card 2</div>
        <div>card 3</div>
        <div>card 4</div>
        <div>card 5</div>
      </section>
    </main>
  );
}