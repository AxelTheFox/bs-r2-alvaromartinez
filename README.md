# Gestor de tareas
Aplicación web desarrollada con **React, Vite y Bootstrap** para crear, organizar y gestionar tareas de forma sencilla.

## Tecnologías
- React y JavaScript.
- Vite.
- Bootstrap 5.
- HTML y CSS.
- localStorage.
- Git y GitHub.

## Funcionalidades
- Crear tareas con título, prioridad y fecha límite.
- Validar que el título tenga al menos 3 caracteres.
- Diferenciar prioridades mediante colores.
- Marcar tareas como completadas.
- Editar y eliminar tareas con confirmación.
- Filtrar tareas: todas, pendientes y completadas.
- Mostrar el contador de tareas pendientes.
- Ordenar por prioridad y fecha.
- Guardar los datos automáticamente en `localStorage`.

## Instalación y ejecución
1. Clonar el repositorio:
   ```bash
   git clone https://github.com/AxelTheFox/bs-r2-alvaromartinez.git
   ```

2. Entrar en la carpeta:
   ```bash
   cd bs-r2-alvaromartinez
   ```

3. Instalar dependencias:
   ```bash
   npm install
   ```

4. Ejecutar el proyecto:
   ```bash
   npm run dev
   ```

## Estructura del proyecto
```text
src/
├── components/
│   ├── DeleteModal.jsx
│   ├── EditTaskModal.jsx
│   ├── Filters.jsx
│   ├── TaskForm.jsx
│   ├── TaskItem.jsx
│   └── TaskList.jsx
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Persistencia
Las tareas se guardan en `localStorage`, por lo que permanecen almacenadas aunque se recargue la página.
