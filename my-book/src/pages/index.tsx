import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';

import styles from './index.module.css';
import sidebars from '../../sidebars'; // Import sidebars

interface ModuleCardData {
  title: string;
  description: string;
  path: string;
}

// Helper function to extract module data from sidebars
function extractModuleData(): ModuleCardData[] {
  const modules: ModuleCardData[] = [];
  const tutorialSidebar = sidebars.tutorialSidebar;

  if (Array.isArray(tutorialSidebar)) {
    tutorialSidebar.forEach((item) => {
      if (item.type === 'category' && item.link && item.link.type === 'generated-index') {
        modules.push({
          title: item.label,
          description: item.link.description || '',
          path: `/docs${item.link.slug}`, // Docusaurus docs prefix
        });
      }
    });
  }
  return modules.slice(0, 4); // Ensure only the first 4 modules are returned
}


function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/module-01-ros2/chapter-01-introduction">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  const moduleData = extractModuleData(); // Extract module data

  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <HomepageFeatures moduleData={moduleData} /> {/* Pass moduleData as prop */}
      </main>
    </Layout>
  );
}
