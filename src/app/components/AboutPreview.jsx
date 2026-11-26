import Link from "next/link";
import styles from "./AboutPreview.module.css";

export default function AboutPreview() {
  return (
    <section className={styles.about}>
      <h2>Hi, I&apos;m Daņiks</h2>

      <p>
        A programming student from Latvia. I build web apps with Laravel
        and React, I make games in Roblox, Godot and Love2D, and I like to make stuff with Python.
      </p>
      <p>This site is my playground. Expect half-finished experiments and something.</p>

      <Link className={styles.more} href="/about">
        More about me <span className={styles.arrow}>→</span>
      </Link>
    </section>
  );
}