// server.js
const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Configurar EJS como motor de vistas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Servir archivos estáticos desde la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para parsear datos de formularios
app.use(express.urlencoded({ extended: true }));

// Datos de proyectos de ejemplo
// En una aplicación real, esto vendría de una base de datos
const projectsData = {
    'proyecto-1': {
        title: 'E-commerce Dinámico',
        description: 'Una plataforma de comercio electrónico completa con un sistema de carrito de compras, gestión de usuarios y un panel de administración para productos y pedidos.',
        technologies: ['Node.js', 'Express', 'MongoDB', 'React'],
        github: 'https://github.com/tu-usuario/proyecto-1',
        demo: '#',
    },
    'proyecto-2': {
        title: 'Sistema de Gestión de Tareas',
        description: 'Una aplicación web para la organización de tareas en equipos, con funcionalidades de asignación, seguimiento de progreso y notificaciones en tiempo real.',
        technologies: ['React', 'Redux', 'Firebase'],
        github: 'https://github.com/tu-usuario/proyecto-2',
        demo: '#',
    },
};

// Rutas para las páginas principales
app.get('/', (req, res) => {
    res.render('index', { title: 'Inicio' });
});

app.get('/sobre-mi', (req, res) => {
    res.render('about', { title: 'Sobre Mí' });
});

app.get('/experiencia-laboral', (req, res) => {
    res.render('experience', { title: 'Experiencia' });
});

app.get('/educacion', (req, res) => {
    res.render('education', { title: 'Educación' });
});

app.get('/habilidades', (req, res) => {
    res.render('skills', { title: 'Habilidades' });
});

// Ruta para la página de proyectos
app.get('/proyectos', (req, res) => {
    res.render('projects', { title: 'Proyectos', projects: projectsData });
});

app.get('/contactame', (req, res) => {
    res.render('contact', { title: 'Contáctame' });
});

// Ruta para la página de detalle de un proyecto
app.get('/proyectos/:id', (req, res) => {
    const projectId = req.params.id;
    const project = projectsData[projectId];

    if (!project) {
        // Manejar el caso de que el proyecto no se encuentre
        return res.status(404).send('Proyecto no encontrado');
    }
    res.render('project-detail', { title: project.title, project: project, projectId: projectId });
});

// Ruta para manejar el formulario de contacto
app.post('/contactame', (req, res) => {
    const { nombre, email, mensaje } = req.body;
    console.log(`Mensaje recibido de ${nombre} (${email}): ${mensaje}`);
    res.redirect('/confirmacion');
});

// Ruta para la página de confirmación
app.get('/confirmacion', (req, res) => {
    res.render('confirmation', { title: 'Confirmación' });
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en http://localhost:${port}`);
});