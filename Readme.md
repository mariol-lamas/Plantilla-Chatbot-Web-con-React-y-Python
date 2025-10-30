# 💬 Chatbot Template – Python, React & OpenAI

Crea tu propio chatbot con inteligencia artificial en minutos.
Esta plantilla combina **Python ( FastAPI)** en el backend, **React** en el frontend y **Azure OpenAI API** como motor de lenguaje, ofreciéndote una base moderna, escalable y lista para producción.

## 🚀 Características principales

✅ **Frontend moderno con React** – Interfaz responsive, limpia y fácil de personalizar.
✅ **Backend con Python** – Arquitectura modular lista para integrarse con APIs externas o bases de datos.
✅ **Integración con OpenAI** – Chat inteligente potenciado por modelos GPT.
✅ **Soporte para conversaciones dinámicas** – Manejo de historial, contexto y roles de usuario.
✅ **Diseño elegante** – Estilo minimalista con **Tailwind CSS**.
✅ **Fácil despliegue** – Compatible con **Docker**, **Azure**, **Vercel** y **Render**.

## 🧠 ¿Qué es esta plantilla?

Este proyecto es una **base sólida para construir chatbots personalizados**.
Ya sea que quieras crear un asistente de atención al cliente, un bot educativo o un chat de productividad, esta plantilla te ahorra horas de configuración inicial y te permite centrarte en la lógica de tu asistente.

## 🏗️ Tecnologías utilizadas

**Frontend:**

* ⚛️ React
* 💨 Tailwind CSS
* 🔄 Fetch API o Axios para comunicación con backend

**Backend:**

* 🐍 Python (Flask o FastAPI)
* 🧩 OpenAI API (ChatGPT, GPT-4, etc.)
* 🌐 CORS, JSON y rutas RESTful

**Infraestructura opcional:**

* 🐳 Docker
* ☁️ Azure o Render para despliegue
* 🧠 Redis / SQLite para almacenamiento de contexto (opcional)

## ⚙️ Instalación y ejecución

### 🔧 1. Clonar el repositorio

```bash
https://github.com/mariol-lamas/Plantilla-Chatbot-Web-con-React-y-Python.git
cd Plantilla-Chatbot-Web-con-React-y-Python
```

### 🐍 2. Configurar el backend (Python)

Crea un archivo `.env` con tu claves de OpenAI:

```
AZURE_OPENAI_API_VERSION=""
AZURE_OPENAI_ENDPOINT=""
AZURE_OPENAI_KEY=""
```

Ejecuta el servidor:

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

### ⚛️ 3. Configurar el frontend (React)

```bash
cd frontend
npm install
npm run dev
```

Accede a tu chatbot desde:
👉 [http://localhost:5173](http://localhost:5173)

## 💡 Cómo funciona

1. El usuario escribe un mensaje en la interfaz web (React).
2. El mensaje se envía al backend en Python.
3. El backend llama a la **API de OpenAI** y recibe una respuesta generada por IA.
4. La respuesta se devuelve al frontend y se muestra en la conversación.

## 🧠 Personalización

Puedes personalizar fácilmente:

* El **modelo** de OpenAI (gpt-3.5-turbo, gpt-4, etc.)
* El **estilo visual** en `tailwind.config.js`
* El **flujo de conversación** en el backend
* Añadir **memoria conversacional**, **herramientas externas** o **bases de datos**

## 💬 Autor

👨‍💻 Desarrollado por [Tu Nombre]
🔗 Conecta en [LinkedIn](https://linkedin.com) | [GitHub](https://github.com/tuusuario)

