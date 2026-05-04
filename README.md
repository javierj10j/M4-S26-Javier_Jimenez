# M4-S26 · Diagnóstico técnico-económico de integración IA

**Alumno:** Javier Jimenez  
**Actividad:** Desarrollar una aplicación web estática en GitHub Pages y usarla para analizar un caso de integración de IA generativa en atención al cliente B2B.

## Enlaces de entrega

> Sustituir `TU-USUARIO` por el usuario real de GitHub después de crear el repositorio.

- Aplicación en GitHub Pages: `https://TU-USUARIO.github.io/M4-S26-Javier-Jimenez/`
- Repositorio: `https://github.com/TU-USUARIO/M4-S26-Javier-Jimenez`

## Objetivo

La aplicación permite analizar si una empresa mediana de servicios B2B debería integrar IA generativa en su proceso de atención al cliente. El análisis compara dos alternativas:

1. **API externa de IA**: integración rápida con un proveedor externo.
2. **Plataforma cloud gestionada**: servicios de IA, RAG, permisos, observabilidad y gobierno dentro de un entorno cloud empresarial.

## Funcionalidades implementadas

- Formulario con los datos del caso.
- Cálculo de consultas mensuales, tokens de entrada, tokens de salida, tiempo ahorrado y ahorro humano bruto.
- Matriz comparativa entre API externa y cloud gestionado.
- Mini-RAID con riesgo, supuesto, incidencia y dependencia.
- Decisión final justificada.
- Resumen copiable para la entrega individual.
- Aviso de privacidad y uso responsable.

## Fórmulas usadas

```text
Consultas mensuales = tickets mensuales × consultas IA por ticket
Tokens de entrada mensuales = consultas mensuales × tokens entrada por consulta
Tokens de salida mensuales = consultas mensuales × tokens salida por consulta
Tiempo ahorrado por ticket = tiempo actual - tiempo esperado con IA
Minutos ahorrados al mes = tickets mensuales × tiempo ahorrado por ticket
Horas ahorradas al mes = minutos ahorrados ÷ 60
Ahorro humano bruto = horas ahorradas × coste hora soporte
```

Con los datos del caso, el resultado base es:

- 24.000 consultas IA al mes.
- 60.000.000 tokens de entrada al mes.
- 14.400.000 tokens de salida al mes.
- 800 horas ahorradas al mes.
- 17.600 € de ahorro humano bruto mensual.

## Decisión arquitectónica

La recomendación es usar **plataforma cloud gestionada con patrón RAG asistido y revisión humana obligatoria**. La API externa es más rápida para un piloto, pero el cloud gestionado es más defendible en producción porque permite aplicar IAM, trazabilidad, observabilidad, control de costes, minimización de datos personales, gobierno documental y fallback humano.

## Privacidad y seguridad

Este proyecto es estático y no llama a APIs externas. No deben subirse datos personales reales, credenciales, claves API, contratos, correos, teléfonos ni información confidencial.

## Publicación en GitHub Pages

1. Crear un repositorio llamado `M4-S26-Javier-Jimenez`.
2. Subir `index.html`, `style.css`, `script.js`, `README.md`, `.nojekyll`, `assets/` y `docs/`.
3. Entrar en **Settings > Pages**.
4. Seleccionar **Deploy from a branch**.
5. Elegir la rama principal y carpeta raíz.
6. Guardar y copiar la URL pública.

## Estructura

```text
M4-S26-Javier-Jimenez/
├── index.html
├── style.css
├── script.js
├── README.md
├── .nojekyll
├── assets/
│   └── arquitectura_rag_cloud_gestionado.png
└── docs/
    ├── 02_M4-S26_Plantilla_entrega_individual_Javier_Jimenez.docx
    ├── 03_M4-S26_Matriz_RAID_ADR_Javier_Jimenez.docx
    ├── 04_M4-S26_Checklist_final_Javier_Jimenez.docx
    ├── 09_M4-S26_Registro_prompts_IA_Javier_Jimenez.docx
    ├── 10_M4-S26_Ficha_calculos_guiados_Javier_Jimenez.docx
    ├── M4-S26_Entrega_completa_Javier_Jimenez.docx
    └── M4-S26_Entrega_completa_Javier_Jimenez.pdf
```
