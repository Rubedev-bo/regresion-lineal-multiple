# Sistema de Regresión Lineal Múltiple OLS

Este proyecto implementa un sistema de análisis de regresión lineal múltiple utilizando el método de Mínimos Cuadrados Ordinarios (OLS). Proporciona una interfaz web interactiva para cargar datos, realizar análisis y visualizar resultados.

## Características

- 📊 Carga de datos mediante archivos CSV
- 📈 Análisis de regresión lineal múltiple
- 🔢 Cálculo de coeficientes y estadísticas
- 📉 Visualizaciones interactivas
- 🌗 Modo claro/oscuro
- 📱 Diseño responsive

## Requisitos

El proyecto es una aplicación web que requiere:
- Un navegador web moderno
- Conexión a Internet (para cargar las librerías CDN)

## Estructura del Proyecto

```
ols/
├── DataHandler.js      # Manejo y limpieza de datos
├── OLSRegression.js    # Lógica de regresión
├── ResultsDisplay.js   # Visualización de resultados
├── main.js            # Coordinación de la aplicación
├── index.html         # Interfaz de usuario
└── styles.css         # Estilos
```

## Instalación

1. Clona o descarga este repositorio
2. Navega al directorio del proyecto
3. Abre `index.html` en un navegador web

## Uso

1. **Cargar Datos**
   - Haz clic en "Cargar Archivo CSV"
   - Selecciona un archivo CSV con tus datos
   - El archivo debe tener encabezados de columna

2. **Configurar Variables**
   - En "Variable Dependiente (Y)" ingresa el nombre de tu variable objetivo
   - En "Variables Independientes (X)" ingresa los nombres de las variables predictoras separadas por comas
   - Ejemplo: `metros,habitaciones,antiguedad`

3. **Ejecutar Análisis**
   - Haz clic en "Ejecutar Análisis"
   - Los resultados se mostrarán automáticamente

## Formato del CSV

El archivo CSV debe tener:
- Primera fila con nombres de columnas
- Valores numéricos en las columnas
- Sin valores faltantes
- Separado por comas

Ejemplo:
```csv
precio,metros,habitaciones,antiguedad
250000,120,3,5
180000,90,2,10
...
```

## Resultados del Análisis

El sistema proporciona:

1. **Coeficientes de Regresión**
   - β (Beta) para cada variable
   - Errores estándar
   - Estadísticos t
   - Valores p
   - Intervalos de confianza

2. **Estadísticas del Modelo**
   - R²
   - R² ajustado
   - Error estándar de la regresión
   - Número de observaciones

3. **Visualizaciones**
   - Residuos vs Valores Ajustados
   - Valores Observados vs Ajustados
   - Q-Q Plot de Residuos

## Tecnologías Utilizadas

- Math.js para cálculos matriciales
- Papa Parse para procesamiento CSV
- Plotly.js para visualizaciones
- jStat para estadísticas

## Limitaciones

- Los archivos CSV deben estar limpios y bien formateados
- Todas las variables deben ser numéricas
- No maneja valores faltantes automáticamente

## Solución de Problemas

1. **Error al cargar archivo**
   - Verifica que el CSV esté bien formateado
   - Asegúrate de que no haya valores faltantes

2. **Variables no encontradas**
   - Verifica que los nombres coincidan exactamente con los del CSV
   - Los nombres son sensibles a mayúsculas/minúsculas

3. **Resultados inesperados**
   - Verifica la calidad de los datos
   - Asegúrate de que las variables sean numéricas

## Contribuir

Si deseas contribuir al proyecto:
1. Haz un fork del repositorio
2. Crea una rama para tu característica
3. Envía un pull request

## Licencia

Este proyecto está bajo la Licencia MIT.