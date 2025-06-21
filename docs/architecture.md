---
sidebar_position: 2
title: Arquitectura del Sistema
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';
import { ShieldCheck, Zap, Waves, Smartphone, Footprints, KeyRound, Workflow, Database, CheckCircle } from 'lucide-react';

# Arquitectura: Un Ecosistema Seguro y Claro

Nuestra arquitectura está diseñada para ser comprendida de un vistazo. A continuación se presenta la infografía central que resume el flujo y los componentes de **Step-to-Sign**. Las siguientes pestañas desglosan cada parte de este ecosistema para un análisis más profundo.

## El Diseño General

Aquí es donde tu infografía tomará el protagonismo, sirviendo como el ancla visual para toda la explicación.

{/* 👇 LÍNEA CORREGIDA: Se añadió una barra "/" al principio de la ruta de la imagen. */}
![Nuestra Arquitectura](/img/arquitectura_infografia.png 'Diagrama Conceptual de Step-to-Sign')

<br/>

<Tabs>
<TabItem value="componentes" label="Desglose de Componentes" default>

### Los 3 Pilares de Step-to-Sign

Cada componente tiene un rol especializado, minimizando sus responsabilidades para maximizar su seguridad y eficiencia.

| Componente Clave | Descripción Detallada |
|---|---|
| **<KeyRound size={24} style={{verticalAlign: 'middle', marginRight: '8px'}} /> Contrato Inteligente (La Bóveda)** | Es el notario incorruptible en la red de Sui. Su único trabajo es verificar que se presenten dos firmas válidas (la del usuario y la del zapato) antes de permitir cualquier movimiento de fondos. **No confía en nadie, solo en las matemáticas.** |
| **<Footprints size={24} style={{verticalAlign: 'middle', marginRight: '8px'}} /> Módulo-Zapato (El Guardián)** | Es el custodio físico. Genera y protege una clave secreta que nunca abandona el dispositivo. Su misión es probar la **presencia física** y la **intención gestual** del usuario, firmando un "permiso" digital solo cuando el gesto correcto es realizado. |
| **<Smartphone size={24} style={{verticalAlign: 'middle', marginRight: '8px'}} /> App Compañera (La Interfaz)** | Es el centro de mando del usuario. Permite iniciar transacciones, gestionar la clave principal y comunicarse de forma segura con El Guardián. Su objetivo es ofrecer una **experiencia de usuario impecable** sin comprometer la seguridad. |

</TabItem>
<TabItem value="flujo" label="Flujo de Firma Detallado">

### El Viaje de una Transacción Segura

Este es el proceso exacto, paso a paso, desde que el usuario decide actuar hasta que la transacción se confirma en la blockchain.

1.  **<Smartphone style={{verticalAlign: 'middle', marginRight: '8px'}} /> Inicio en la App:** El usuario decide enviar 10 SUI. La App Compañera construye la transacción y calcula un **hash** único (una huella digital de la transacción). El usuario aprueba con su primera firma (biometría del teléfono o PIN).

2.  **<Zap style={{verticalAlign: 'middle', marginRight: '8px'}} /> Comunicación Segura:** La App envía **únicamente el hash** (no la transacción completa) al Módulo-Zapato a través de un canal Bluetooth LE encriptado.

3.  **<Footprints style={{verticalAlign: 'middle', marginRight: '8px'}} /> Autenticación Física:** El Guardián recibe el hash y espera. El usuario realiza su gesto secreto (ej. `tap-tap-largo`). El modelo de IA en el chip valida que el ritmo y la presión son correctos.

4.  **<KeyRound style={{verticalAlign: 'middle', marginRight: '8px'}} /> Firma del Guardián:** Tras el gesto correcto, el Módulo-Zapato firma el hash con su clave privada secreta, creando la segunda firma. Esta firma es la prueba irrefutable de la presencia y autenticación del usuario.

5.  **<Workflow style={{verticalAlign: 'middle', marginRight: '8px'}} /> Orquestación Final:** La App recibe la segunda firma del zapato. Ahora tiene la transacción original y las dos firmas requeridas (la suya y la del zapato).

6.  **<Database style={{verticalAlign: 'middle', marginRight: '8px'}} /> Envío a la Red:** La App empaqueta la transacción con ambas firmas y la envía a la red de Sui.

7.  **<CheckCircle style={{verticalAlign: 'middle', marginRight: '8px'}} /> Verificación y Ejecución:** Nuestro Contrato Inteligente en Sui recibe la transacción. Verifica matemáticamente que ambas firmas son válidas y corresponden a las claves autorizadas. Si todo es correcto, la transacción se ejecuta y los 10 SUI son transferidos. ¡Misión cumplida!

</TabItem>
<TabItem value="principios" label="Principios de Diseño">

### Las Reglas de Oro de Nuestra Arquitectura

Estos principios guiaron cada decisión técnica para construir un sistema verdaderamente robusto.

<ul>
  <li>
    <ShieldCheck style={{verticalAlign: 'middle', marginRight: '8px', color: 'var(--ifm-color-primary)'}} />
    <strong>Defensa en Profundidad:</strong> Múltiples capas de seguridad independientes. Si una falla, las otras contienen la amenaza.
  </li>
  <li>
    <Zap style={{verticalAlign: 'middle', marginRight: '8px', color: 'var(--ifm-color-primary)'}} />
    <strong>Mínima Superficie de Ataque:</strong> Cada componente solo sabe y hace lo estrictamente necesario. El zapato no conoce el monto de la transacción, solo firma un hash.
  </li>
  <li>
    <KeyRound style={{verticalAlign: 'middle', marginRight: '8px', color: 'var(--ifm-color-primary)'}} />
    <strong>Cero Confianza (Zero Trust):</strong> Ningún componente confía ciegamente en otro. La confianza se establece en cada paso a través de pruebas criptográficas.
  </li>
  <li>
    <Waves style={{verticalAlign: 'middle', marginRight: '8px', color: 'var(--ifm-color-primary)'}} />
    <strong>Eficiencia Energética:</strong> El uso de BLE y modos de sueño profundo garantiza que el dispositivo esté listo para actuar durante semanas sin necesidad de una recarga.
  </li>
</ul>

</TabItem>
</Tabs>