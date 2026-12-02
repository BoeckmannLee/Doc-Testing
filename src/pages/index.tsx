import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

export default function Home(): ReactNode {
  return (
    <Layout title="Product documentation" description="Installation, navigation, gameplay testing, integration guides, and material references for Aelichor Workshop products on Fab.">
      <main>
        <header className={styles.hero}>
          <div className="container">
            <p className={styles.eyebrow}>AELICHOR WORKSHOP / DOCUMENTATION</p>
            <Heading as="h1">From first install<br />to your next creation.</Heading>
            <p className={styles.intro}>Practical guides and detailed references for our products on Fab. Choose a product to get started.</p>
            <Link className="button button--primary button--lg" to="/docs/products">Browse documentation</Link>
          </div>
        </header>
        <section className={`container ${styles.products}`} aria-labelledby="products-title">
          <div className={styles.sectionHeading}>
            <Heading as="h2" id="products-title">Product library</Heading>
            <span>Guides, examples, and reference</span>
          </div>
          <article className={styles.product}>
            <div className={`${styles.productArt} ${styles.navigationArt}`}>
              <img src={useBaseUrl('/img/navigation-toolkit.svg')} alt="" width="120" height="120" />
              <span>WORLD NAVIGATION TOOLKIT</span>
            </div>
            <div className={styles.productContent}>
              <p className={styles.meta}>UNREAL ENGINE 5.8 <span>VERSION 1.0.0</span></p>
              <Heading as="h3">World Navigation Toolkit</Heading>
              <p>Give players a clear path through your world. Build minimaps, fullscreen maps, compass markers, local exploration fog, and multiplayer pings with customizable components and widgets.</p>
              <div className={styles.tags}><span>Minimap &amp; fullscreen map</span><span>Compass markers</span><span>Exploration fog</span><span>Multiplayer pings</span></div>
              <div className={styles.actions}>
                <Link className="button button--primary" to="/docs/world-navigation-toolkit">Read the docs</Link>
                <Link to="/docs/world-navigation-toolkit/quick-start">Quick start</Link>
                <Link to="/docs/world-navigation-toolkit/maps-and-captures">Map integration</Link>
              </div>
            </div>
          </article>
          <article className={styles.product}>
            <div className={`${styles.productArt} ${styles.cheatArt}`}>
              <img src={useBaseUrl('/img/cheat-toolkit.svg')} alt="" width="120" height="120" />
              <span>AELICHOR CHEAT TOOLKIT</span>
            </div>
            <div className={styles.productContent}>
              <p className={styles.meta}>UNREAL ENGINE 5.7 / 5.8 <span>VERSION 1.0.0</span></p>
              <Heading as="h3">Aelichor Cheat Toolkit</Heading>
              <p>Get to the gameplay state you need to test. Add a runtime cheat menu, edit GAS attributes, control AI, and connect your inventory through project adapters.</p>
              <div className={styles.tags}><span>Native Slate menu</span><span>19 console commands</span><span>GAS attributes</span><span>Multiplayer permissions</span></div>
              <div className={styles.actions}>
                <Link className="button button--primary" to="/docs/aelichor-cheat-toolkit">Read the docs</Link>
                <Link to="/docs/aelichor-cheat-toolkit/quick-start">Quick start</Link>
                <Link to="/docs/aelichor-cheat-toolkit/console-commands">Console commands</Link>
              </div>
            </div>
          </article>
          <article className={styles.product}>
            <div className={styles.productArt}>
              <img src={useBaseUrl('/img/liquid-toolkit.svg')} alt="" width="120" height="120" />
              <span>STYLIZED LIQUID TOOLKIT</span>
            </div>
            <div className={styles.productContent}>
              <p className={styles.meta}>UNREAL ENGINE 5.8 <span>VERSION 1.0.1</span></p>
              <Heading as="h3">Stylized Liquid Toolkit</Heading>
              <p>Expressive liquid for UMG and world-space flasks. Set up your first widget, shape a custom vessel, and connect it to your gameplay.</p>
              <div className={styles.tags}><span>Liquid UI</span><span>3D flasks</span><span>Niagara bubbles</span><span>Physical slosh</span></div>
              <div className={styles.actions}>
                <Link className="button button--primary" to="/docs/stylized-liquid-toolkit">Read the docs</Link>
                <Link to="/docs/stylized-liquid-toolkit/quick-start">Quick start</Link>
                <Link to="/docs/stylized-liquid-toolkit/material-parameters">Material reference</Link>
              </div>
            </div>
          </article>
          <div className={styles.resources}>
            <div><Heading as="h2">Keep a reference close.</Heading><p>Download searchable offline manuals, reference material, and release documentation for your products.</p></div>
            <div className={styles.downloadLinks}>
              <Link to="/docs/world-navigation-toolkit/downloads">Navigation Toolkit downloads</Link>
              <Link to="/docs/aelichor-cheat-toolkit/downloads">Cheat Toolkit downloads</Link>
              <Link to="/docs/stylized-liquid-toolkit/downloads">Liquid Toolkit downloads</Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
