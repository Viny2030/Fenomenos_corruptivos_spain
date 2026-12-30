# Informe Ejecutivo — Trazabilidad de Fondos AECID
*Generado: 30/12/2026 13:46*

---

## Resumen ejecutivo

| Métrica | Valor |
|---------|-------|
| Total fondos analizados | 35.6 M€ |
| Intervenciones | 60 |
| Entidades receptoras | 44 |
| Score medio de trazabilidad | 67/100 |

---

## Trazabilidad por eslabón de corte

| Eslabón | Etapa | Nº fondos | M€ | % total |
|---------|-------|-----------|-----|---------|
| 3 | OOII/BDNS | 15 | 11.8 | 33.2% |
| 4 | Destino | 7 | 6.2 | 17.4% |
| 5 | Contratos | 17 | 12.2 | 34.2% |
| 6 | Justificantes | 21 | 5.4 | 15.2% |

---

## Clasificación de riesgo integrado

| Clasificación | Nº fondos | M€ | % total |
|---------------|-----------|-----|---------|
| AMARILLO | 24 | 18.4 | 51.6% |
| NARANJA | 15 | 11.8 | 33.2% |
| VERDE | 21 | 5.4 | 15.2% |

---

## Top 10 intervenciones de mayor riesgo

| Título | Entidad | Importe | Eslabón | Score | Clasificación |
|--------|---------|---------|---------|-------|---------------|
| Protección e inmunización frente a la Polio | OMS - Organización Mundial de  | 0.1M€ | E3 | 56 | NARANJA |
| Asistencia de Equipos Médicos de Emergencia para c… | OMS - Organización Mundial de  | 0.8M€ | E3 | 56 | NARANJA |
| Investigación y respuesta frente a enfermedades tr… | OMS - Organización Mundial de  | 0.1M€ | E3 | 56 | NARANJA |
| Salud y cambio climático en países en desarrollo | OMS - Organización Mundial de  | 3.0M€ | E3 | 56 | NARANJA |
| Apoyo al Comité de seguridad alimentaria de la FAO | FAO - Organización de las Naci | 0.1M€ | E3 | 55 | NARANJA |
| Agua y seguridad alimentaria para África | FAO - Organización de las Naci | 0.7M€ | E3 | 55 | NARANJA |
| Apoyo a la Coalición de Sistemas Alimentarios de l… | FAO - Organización de las Naci | 0.1M€ | E3 | 55 | NARANJA |
| Sistemas agroalimentarios sostenibles en Palestina | FAO - Organización de las Naci | 1.0M€ | E3 | 55 | NARANJA |
| Empleo juvenil y emprendimiento agrícola en Orient… | FAO - Organización de las Naci | 1.2M€ | E3 | 55 | NARANJA |
| Derecho a una alimentación adecuada | FAO - Organización de las Naci | 0.4M€ | E3 | 55 | NARANJA |

---

## Fuentes utilizadas

- **aecid**: 60 registros (`aecid_intervenciones.csv`)
- **bdns**: 74 registros (`bdns_subvenciones.csv`)
- **bdns_concesiones**: 1,409 registros (`bdns_concesiones.csv`)
- **place**: 382 registros (`place_contratos.csv`)
- **ltaibg**: 0 registros (`ltaibg_respuestas.csv`)

---

## Notas metodológicas

- **R1**: Fondos a organismos internacionales (OOII) que agregan multi-donante sin desglosar la contribución española en IATI.
- **R2**: Contratos con adjudicación directa o sin publicación de sub-contratos en estándar OCDS.
- **R3**: Proyectos con importe >500.000€ sin evaluación final publicada ni respuesta favorable a solicitud LTAIBG.
- **Score integrado**: 60% riesgo corruptivo (ICR+SOG+RES+VIA) + 40% trazabilidad invertida.
- Análisis basado exclusivamente en datos públicos. No implica acusaciones de ilegalidad.

*Marco teórico: Fenómenos corruptivos — Economía Corruptiva (Dialnet, 2019)*
