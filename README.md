# Brújula vocacional

Test vocacional gratuito en español. Cruza intereses, carácter, habilidades, condiciones de trabajo y vida deseada con 278 profesiones.

Web: https://iamatlascodes.github.io/brujula-vocacional/

Las respuestas se guardan solo en el navegador.

## Fuentes

- Intereses: marcadores RIASEC de dominio público (Liao, Armstrong y Rounds, 2008).
- Personalidad: Mini-IPIP (Donnellan, Oswald, Baird y Lucas, 2006), International Personality Item Pool, dominio público.
- Profesiones: esta página incluye información de la [base de datos O*NET 31.1](https://www.onetcenter.org/database.html) del U.S. Department of Labor, Employment and Training Administration (USDOL/ETA), usada bajo licencia [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). O*NET® es una marca de USDOL/ETA. Brújula vocacional ha modificado parte de esta información. USDOL/ETA no ha aprobado, respaldado ni probado estas modificaciones.

## Límites

La traducción al español y la puntuación combinada no se han validado científicamente. Los datos de O*NET describen el mercado de Estados Unidos. Los estudios corresponden a España, y los ingresos, horarios y estabilidad son estimaciones propias. Orienta, pero no sustituye a un profesional de la orientación.

## Inserción laboral

`insercion.js` se genera con datos oficiales consultados en diciembre de 2026:

- **INE, EILU 2019** (graduados universitarios de 2013-14): empleo, área del puesto y ocupación del primer empleo.
- **INE, ETEFIL 2019** (titulados de FP de 2013-14): empleo, nivel adecuado al puesto y ocupación del primer empleo.
- **QEDU, Ministerio de Ciencia, Innovación y Universidades**: afiliación y grupo de cotización por titulación y centro.
- **Ministerio de Educación, FP y Deportes**: afiliación media de titulados de FP, promociones 2011-12 a 2023-24.

En universidad, «trabaja de lo suyo» es la tasa de empleo multiplicada por la parte de ocupados en su área o una relacionada. En FP es un cálculo propio con los microdatos de la ETEFIL 2019: titulados cuya ocupación (CNO-11, dos dígitos) está en la lista de ocupaciones propias de su ciclo, visible en cada ficha. Los márgenes de error son aproximados (95 %). La ocupación del primer empleo de quienes no empezaron en lo suyo también sale de los microdatos, con un mínimo de 20 encuestados.

No hay dato oficial de FP por provincia ni de área del puesto por provincia. El INE no es responsable de los cálculos propios.
