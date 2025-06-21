// src/components/HomepageFeatures/index.tsx
import React, { JSX } from 'react';
import clsx from 'clsx';
import styles from './styles.module.css';
// 👇 IMPORTAMOS LOS ICONOS PROFESIONALES DE LA LIBRERÍA LUCIDE
import { ShieldCheck, Zap, Waves } from 'lucide-react';

type FeatureItem = {
  title: string;
  // El tipo ahora es un componente de Lucide, no un SVG
  Icon: React.ComponentType<React.ComponentProps<'svg'>>;
  description: JSX.Element;
};

// Lista de características con los nuevos iconos
const FeatureList: FeatureItem[] = [
  {
    title: 'Seguridad de Grado Cripto',
    Icon: ShieldCheck, // Un escudo con un check: seguridad verificada.
    description: (
      <>
        Tu firma está protegida con criptografía robusta y un gesto físico único, actuando como un verdadero segundo factor de autenticación.
      </>
    ),
  },
  {
    title: 'Experiencia Instantánea',
    Icon: Zap, // Un rayo: representa velocidad y fluidez.
    description: (
      <>
        Olvida la fricción. Firma transacciones de forma invisible y con una velocidad asombrosa. La seguridad no debe ser lenta, debe ser instantánea.
      </>
    ),
  },
  {
    title: 'Nativo del Ecosistema Sui',
    Icon: Waves, // Olas: una referencia directa y elegante al logo de Sui.
    description: (
      <>
        Construido desde cero para aprovechar la velocidad, escalabilidad y el innovador modelo de objetos de Sui. Diseñado para el futuro de la Web3.
      </>
    ),
  },
];

function Feature({title, Icon, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        {/* Renderizamos el icono como un componente */}
        <Icon className={styles.featureIcon} />
      </div>
      <div className="text--center padding-horiz--md">
        <h3>{title}</h3>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): JSX.Element {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}