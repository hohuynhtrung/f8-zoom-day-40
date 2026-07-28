import { Link } from "react-router-dom";
import styles from "./Header.module.scss";

function Header() {
  return (
    <header className={styles.header}>
      <h1 className={styles.logo}>Task App</h1>

      <nav className={styles.nav}>
        <Link to="/" className={styles.link}>
          Home
        </Link>

        <a
          href={`${import.meta.env.BASE_URL}redux.html`}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Redux
        </a>
      </nav>
    </header>
  );
}

export default Header;
