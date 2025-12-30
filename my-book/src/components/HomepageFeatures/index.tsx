import React, { type ReactNode } from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';
import Link from '@docusaurus/Link'; // Import Link for navigation

interface ModuleCardProps {
  title: string;
  description: string;
  path: string;
}

function ModuleCard({ title, description, path }: ModuleCardProps) {
  return (
    <div className={clsx('col col--3', styles.moduleCard)}> {/* col--3 for 4 cards in a row */}
      <div className="card shadow--md">
        <div className="card__header">
          <Heading as="h3">{title}</Heading>
        </div>
        <div className="card__body">
          <p>{description}</p>
        </div>
        <div className="card__footer">
          <Link className={clsx('button button--primary button--block', styles.moduleCardButton)} to={path}>
            Start Reading
          </Link>
        </div>
      </div>
    </div>
  );
}

interface HomepageFeaturesProps {
  moduleData: ModuleCardProps[];
}

export default function HomepageFeatures({ moduleData }: HomepageFeaturesProps): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {moduleData.map((props, idx) => (
            <ModuleCard key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
