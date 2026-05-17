-TECNOLOGIAS UTILIZADAS-

/\Backend
Python 3.x: Lenguaje principal de desarrollo.

FastAPI: Framework web moderno, de alto rendimiento y rápido de programar para construir APIs con Python.

Uvicorn: Servidor ASGI rápido como un rayo para ejecutar la aplicación FastAPI.

Pydantic: Validación de datos y gestión de configuraciones basada en anotaciones de tipo de Python.

SQLite3: Motor de base de datos relacional ligero e integrado que no requiere configuración de servidores externos.

Pandas: Librería de análisis y manipulación de datos utilizada para estructurar las tablas SQL.

OpenPyXL: Motor de Python empleado por Pandas para escribir y dar formato a archivos nativos de Microsoft Excel.

/\Frontend
HTML5: Estructura semántica del formulario, tarjetas informativas y listados.

CSS3: Estilos limpios y profesionales usando variables CSS, flexbox para maquetación, transiciones suaves y gradientes de color.

JavaScript: Lógica nativa encargada de interactuar con la API REST, gestionar estados en memoria para filtrado rápido y renderizar componentes dinámicamente.

ESTRUCTURA DEL PROYECTO 
mi-app/
├── backend/
│   ├── main.py          # Código fuente principal de la API REST (FastAPI)
│   ├── gastos.db        # Archivo de base de datos relacional SQLite (autogenerado)
│   └── venv/            # Entorno virtual de Python aislado (dependencias locales)
└── frontend/
    ├── index.html       # Estructura del formulario, tabla y controles
    ├── style.css        # Diseño visual moderno y responsivo
    └── script.js        # Consumo de API REST, filtrado dinámico y renderizado del DOM


CODIGO FUENTE:
backend/main.py
Frontend: frontend/index.html
Frontend: frontend/script.js
Frontend: frontend/stules.css

Guía de Instalación y Despliegue Local
Sigue minuciosamente estos pasos para levantar e interactuar con el entorno de desarrollo en tu computadora local:

1. Clonar o Estructurar las Carpetas
Crea un directorio raíz y copia los archivos respetando la distribución indicada en la sección Estructura del Proyecto.

2. Configurar el Servidor y Entorno Virtual
Abre una terminal de PowerShell dentro del directorio backend/ (cd E:\\MiApp\\backend) y ejecuta:
# 1. Instanciar el entorno aislado venv
python -m venv venv

# 2. Conceder permisos de ejecución temporales en la sesión de terminal actual
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process

# 3. Activar el entorno virtual
venv\\Scripts\\activate

Con el entorno virtual activado, corre el instalador de paquetes pip: 
pip install fastapi uvicorn pandas openpyxl
Para arrancar el servidor web de desarrollo con recarga automática en caliente ante cambios de código (--reload), ejecuta:
uvicorn main:app --reload

El servidor estará escuchando activamente peticiones en la dirección de bucle local: http://127.0.0.1:8000. 
Puedes comprobar los esquemas OpenAPI autogenerados visitando http://127.0.0.1:8000/docs.

Lanzamiento del Frontend: No se requiere un servidor HTTP complejo para el frontend. Simplemente dirígete al explorador de archivos de tu sistema operativo, localiza el archivo frontend/index.html y haz doble clic sobre él para abrirlo en cualquier navegador web moderno. 