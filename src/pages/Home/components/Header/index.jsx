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

        <Link
          to="./public/redux.html"
          target="_blank"
          rel="noopener noreferrer"
          className={styles.link}
        >
          Redux
        </Link>
      </nav>
    </header>
  );
}

export default Header;
