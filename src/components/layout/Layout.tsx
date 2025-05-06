import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../../assets/logo.png';
import headerUser from '../../assets/headerUser.png';
import styles from './Layout.module.css';
const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div>
        <div className={styles.preHeader}>
            <nav className={styles.nav}>
                <Link to="/" className={styles.link}>staffmedia.am</Link>
                <Link to="/" className={styles.link}>Career Factory</Link>
                <Link to="/" className={styles.link}>Compass by staff.am</Link>
            </nav>
            <div className={styles.lang}>
                <span>HY</span>
                <span>EN</span>
                <span>RU</span>
            </div>
        </div>
        <header className={styles.header}>
            <img src={logo} alt="Logo" className={styles.logo} />
            <nav className={styles.nav}>
                <Link to="/" className={styles.link}>My feed</Link>
                <Link to="/" className={styles.link}>Jobs</Link>
                <Link to="/" className={styles.link}>Trainings</Link>
                <Link to="/" className={styles.link}>Companies</Link>
                <div className={styles.profile}>
                    <img src={headerUser} alt="headerUser" className={styles.avatar} />
                    <div> Hello name</div>
                </div>
            </nav>
        </header>
        <main style={{ padding: '1rem' }}>{children}</main>
    </div>
);

export default Layout;



