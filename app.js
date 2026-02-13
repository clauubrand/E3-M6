const express = require('express')
const path = require('path')
const hbs = require('hbs'); // Requerimos HBS
const app = express()

// Servir carpeta public en la ruta /
app.use(express.static(path.join(__dirname, 'public')))
app.use(express.static(path.join(__dirname, "node_modules/bootstrap/dist")));

//implementación de vistas con handlebars
app.set('view engine', 'hbs');
hbs.registerPartials(__dirname + '/views/partials'); // Registramos los parciales

app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000')
})
app.get('/perfil', (req, res) => {
  res.render('perfil', {
    nombre: 'Ana',
    profesion: 'Desarrolladora Web'
  });
});

// Helper para la clase de prioridad
hbs.registerHelper('priorityClass', function(priority) {
  if (priority === 'alta') {
    return 'priority-high';
  } else if (priority === 'media') {
    return 'priority-medium';
  } else {
    return 'priority-low';
  }
});

app.get('/dashboard', (req, res) => {
  const data = {
    user: {
      name: 'Carlos',
      isAdmin: true
    },
    projects: [
      {
        name: 'API Gateway',
        isCompleted: false,
        tasks: [
          { description: 'Diseñar endpoints', priority: 'alta' },
          { description: 'Implementar JWT', priority: 'alta' },
          { description: 'Crear documentación', priority: 'media' }
        ]
      },
      {
        name: 'Refactor del Frontend',
        isCompleted: true,
        tasks: [
          { description: 'Migrar a React 18', priority: 'baja' },
          { description: 'Actualizar dependencias', priority: 'baja' }
        ]
      },
      {
        name: 'Base de Datos',
        isCompleted: false,
        tasks: [] // Proyecto sin tareas para probar el condicional 'else'
      }
    ]
  };
  res.render('dashboard', data);
});
