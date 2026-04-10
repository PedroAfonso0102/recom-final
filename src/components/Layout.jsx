import React from 'react';
import { useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import styles from './Layout.module.css';

const Layout = ({ children, title, description }) => {
  useEffect(() => {
    if (title) {
      document.title = `${title} | RECOM Metal Duro`;
    } else {
      document.title = 'RECOM Metal Duro';
    }

    if (description) {
      let metaDescription = document.querySelector('meta[name="description"]');
      if (!metaDescription) {
        metaDescription = document.createElement('meta');
        metaDescription.name = "description";
        document.head.appendChild(metaDescription);
      }
      metaDescription.content = description;
    }
  }, [title, description]);

  return (
    <div className={styles.container}>
      <div className={styles.centerContent}>
        <Header />
        {children}
        <div className={styles.clearfix}></div>
      </div>
      <Footer />
    </div>
  );
};

export default Layout;
