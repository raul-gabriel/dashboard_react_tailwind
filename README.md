# 📊 Panel Admin Dashboard

Dashboard administrativo moderno desarrollado con **React + Vite + TailwindCSS**.  
Incluye autenticación, panel principal, gestión de usuarios y empresas, con una arquitectura modular y escalable.

---

## 🚀 Tecnologías Utilizadas

- ⚛️ React
- ⚡ Vite
- 🎨 TailwindCSS
- 🧭 React Router DOM
- 🎯 Lucide React (iconos)

---

## 📦 Instalación

Clonar el proyecto:

```bash
git clone <tu-repositorio>
cd panelAdmin
```

Instalar dependencias:

```bash
npm install
npm install react-router-dom
npm install lucide-react
npm install tailwindcss @tailwindcss/vite
```

Ejecutar el proyecto:

```bash
npm run dev
```

---

## 📁 Estructura del Proyecto

```bash
src/
│
├── assets/
│   ├── react.svg
│   └── tailwind.css
│
├── Components/
│   └── globales/
│       └── Tarjetas.tsx
│
├── Layouts/
│   ├── AdminLayout.tsx        # Layout principal del panel
│   ├── Header.tsx             # Cabecera superior
│   ├── Sidebar.tsx            # Menú lateral
│   └── Components/
│       ├── NotificationMenu.tsx
│       ├── SearchBar.tsx
│       ├── SobreNosotros.tsx
│       └── UserMenu.tsx
│
├── pages/
│   ├── Login.tsx              # Pantalla de autenticación
│   ├── NotFound.tsx           # Página 404
│   └── panel/
│       ├── Home.tsx           # Dashboard principal
│       ├── Usuarios.tsx       # Gestión de usuarios
│       └── Empresa.tsx        # Gestión de empresas
│
├── routes/
│   └── AppRouter.tsx          # Configuración central de rutas
│
└── main.tsx                   # Punto de entrada de la aplicación
```

---

## 🧩 Arquitectura

El proyecto está organizado en capas claras:

- **Layouts** → Estructura base (Sidebar + Header + contenido dinámico)
- **Pages** → Vistas principales del sistema
- **Components** → Componentes reutilizables
- **Routes** → Manejo centralizado de rutas

Se utiliza `react-router-dom` para la navegación entre rutas públicas y privadas.

---

## 🖼 Capturas del Sistema

### 🔐 Login

![Login](capturas/login.png)

---

### 📊 Panel Principal

![Panel](capturas/panel.png)

---

## 🧭 Rutas Principales

| Ruta | Descripción |
|------|------------|
| `/` | Login |
| `/panel` | Dashboard principal |
| `/panel/usuarios` | Gestión de usuarios |
| `/panel/empresa` | Gestión de empresas |
| `*` | Página no encontrada (404) |

---

## 🎨 Personalización

El sistema utiliza **TailwindCSS**, lo que permite:

- Modificar colores fácilmente
- Ajustar tipografías
- Cambiar sombras y bordes
- Implementar modo oscuro
- Crear componentes reutilizables

Archivo principal de estilos:

```
src/assets/tailwind.css
```

---

## 📌 Librerías Instaladas

```bash
react-router-dom
lucide-react
tailwindcss
@tailwindcss/vite
```

---

## 🧑‍💻 Autor

**Raúl Hacho Cutipa**  
Ingeniería de Sistemas e Informática  
Desarrollador Web & Mobile

---

## 📄 Licencia

Proyecto de uso libre para fines educativos y profesionales.
