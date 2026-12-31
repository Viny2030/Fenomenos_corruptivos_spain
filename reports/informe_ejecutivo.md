# Informe Ejecutivo — Trazabilidad de Fondos AECID
*Generado: 31/12/2026 13:57*

---

## Resumen ejecutivo

| Métrica | Valor |
|---------|-------|
| Total fondos analizados | 157.2 M€ |
| Intervenciones | 60 |
| Entidades receptoras | 36 |
| Score medio de trazabilidad | 61/100 |

---

## Trazabilidad por eslabón de corte

| Eslabón | Etapa | Nº fondos | M€ | % total |
|---------|-------|-----------|-----|---------|
| 3 | OOII/BDNS | 15 | 100.1 | 63.7% |
| 4 | Destino | 22 | 42.2 | 26.8% |
| 5 | Contratos | 11 | 10.9 | 6.9% |
| 6 | Justificantes | 12 | 4.0 | 2.5% |

---

## Clasificación de riesgo integrado

| Clasificación | Nº fondos | M€ | % total |
|---------------|-----------|-----|---------|
| AMARILLO | 36 | 54.1 | 34.4% |
| NARANJA | 15 | 100.1 | 63.7% |
| VERDE | 9 | 3.0 | 1.9% |

---

## Top 10 intervenciones de mayor riesgo

| Título | Entidad | Importe | Eslabón | Score | Clasificación |
|--------|---------|---------|---------|-------|---------------|
| Lucha global contra el sida, la tuberculosis y la … | Fondo Mundial de Lucha contra  | 85.0M€ | E3 | 60 | NARANJA |
| Seguridad alimentaria y nutrición y promoción del … | FAO - Organización de las Naci | 0.5M€ | E3 | 60 | NARANJA |
| Atención quirúrgica esencial y de emergencias y fo… | OMS - Organización Mundial de  | 0.8M€ | E3 | 59 | NARANJA |
| Refuerzo estratégico de la Organización Mundial de… | OMS - Organización Mundial de  | 1.5M€ | E3 | 59 | NARANJA |
| Apoyo la investigación y formación en enfermedades… | OMS - Organización Mundial de  | 0.1M€ | E3 | 59 | NARANJA |
| Prevención y el tratamiento del cáncer cérvico ute… | OMS - Organización Mundial de  | 1.0M€ | E3 | 59 | NARANJA |
| Erradicación de la polio y refuerzo de la inmuniza… | OMS - Organización Mundial de  | 0.1M€ | E3 | 59 | NARANJA |
| Acceso a salud pública de la polación saharaui ref… | Asociación España Con ACNUR | 0.9M€ | E3 | 56 | NARANJA |
| Atención de personas refugiadas y comunidades de a… | Asociación España Con ACNUR | 1.0M€ | E3 | 56 | NARANJA |
| Análisis regional sobre el desarrollo humano en el… | PNUD - Programa de las Nacione | 0.4M€ | E3 | 52 | NARANJA |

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
