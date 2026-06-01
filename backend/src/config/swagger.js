module.exports = {
  openapi: '3.0.0',
  info: { title: 'Assignment API', version: '1.0.0', description: 'Auth + Tasks CRUD + Admin' },
  servers: [{ url: 'http://localhost:4000/api/v1' }],
  components: {
    securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } },
    schemas: {
      AuthResponse: {
        type: 'object',
        properties: {
          token: { type: 'string' },
          user: { type: 'object', properties: { id: { type: 'integer' }, name: { type: 'string' }, email: { type: 'string' }, role: { type: 'string' } } },
        },
      },
      Task: {
        type: 'object',
        properties: {
          id: { type: 'integer' }, title: { type: 'string' }, description: { type: 'string' },
          status: { type: 'string', enum: ['todo', 'in_progress', 'done'] }, userId: { type: 'integer' },
        },
      },
    },
  },
  security: [{ bearerAuth: [] }],
  paths: {
    '/auth/register': {
      post: {
        summary: 'Register', security: [],
        requestBody: { required: true, content: { 'application/json': { schema: { type: 'object', required: ['name','email','password'], properties: { name: {type:'string'}, email:{type:'string'}, password:{type:'string',minLength:8} } } } } },
        responses: { 201: { description: 'Created', content: { 'application/json': { schema: { $ref: '#/components/schemas/AuthResponse' } } } } },
      },
    },
    '/auth/login': {
      post: {
        summary: 'Login', security: [],
        requestBody: { required: true, content: { 'application/json': { schema: { type:'object', required:['email','password'], properties: { email:{type:'string'}, password:{type:'string'} } } } } },
        responses: { 200: { description: 'OK', content: { 'application/json': { schema: { $ref: '#/components/schemas/AuthResponse' } } } } },
      },
    },
    '/auth/me': { get: { summary: 'Current user', responses: { 200: { description: 'OK' } } } },
    '/tasks': {
      get: { summary: 'List tasks', responses: { 200: { description: 'OK' } } },
      post: {
        summary: 'Create task',
        requestBody: { required: true, content: { 'application/json': { schema: { $ref: '#/components/schemas/Task' } } } },
        responses: { 201: { description: 'Created' } },
      },
    },
    '/tasks/{id}': {
      get: { summary: 'Get task', parameters: [{ name:'id', in:'path', required:true, schema:{type:'integer'} }], responses: { 200: { description:'OK' } } },
      put: { summary: 'Update task', parameters: [{ name:'id', in:'path', required:true, schema:{type:'integer'} }], requestBody:{ content:{ 'application/json':{ schema:{ $ref:'#/components/schemas/Task' } } } }, responses: { 200: { description:'OK' } } },
      delete: { summary: 'Delete task', parameters: [{ name:'id', in:'path', required:true, schema:{type:'integer'} }], responses: { 204: { description:'Deleted' } } },
    },
    '/admin/users': { get: { summary: 'List users (admin)', responses: { 200: { description: 'OK' } } } },
    '/admin/users/{id}': { delete: { summary: 'Delete user (admin)', parameters: [{ name:'id', in:'path', required:true, schema:{type:'integer'} }], responses: { 204: { description: 'Deleted' } } } },
  },
};
