# Taller NestJS - Preguntas
---

**1. (Dead route diagnosis)**  
En el estado actual, al hacer la petición el resultado muestra **404 Not Found** ya que no tiene el decorador @Get y eso da como resultado que no existe la ruta. Al ponerle el decorador, se guardaría en el sistema de rutas y mostraría lo que tiene la ruta.

**2. (When `transform: true` is not enough)**  
El `ParseIntPipe` está ahí al mismo tiempo que el `transform: true` ya que el transform es global y no tiene una respuesta para el usuario, entonces el Pipe hace una transformación de los datos más estricta y muestra un mensaje de error en caso tal.

**3. (When `transform: true` is not enough)**  
Si se elimina el `forbidNonWhitelisted: true` y se se envía la petición de post de un usuario, entonces se permitirá la creación de ususario ingresando información que no hace parte de la entidad.

El estatus mostrará **201 created** y el body será el usuario creado sin el campo de *'password'*.

Esto representa un problema de seguridad ya que el cliente asumirá que su usurio tiene guardada una contraseña que en realidad no existe en el sistema, lo que afectaería al mismo tiempo la integridad y consistencia de los datos.
 
**4. (Mutation side-effect)**  
Si cambiaría los datos guardados dentro del servicio porque `findAll()` retorna la referencia directa y por esa razón un usuario cualquiera podría modificarlo. Una solución es devolver una copia del arreglo, ya que de esta manera se puede conservar la consistencia de los datos del servicio y se podría recuperar más rápido su integridad.

**5. (The optional field trap)**  
En el primero caso de intento de PATCH resultaría en un error porque la etiqueda `@IsPositive()` no permite que haya valores negativos. Mientras que la segunda petición sí sería aceptable ya que mandarlo vacío es posible gracias a la etiqueta `@IsOptional()`.

El `@IsOptional()` es en realidad una etiqueta que permite no evaluar todas las validaciones de un campo cuando este no está present en la petición.

**6. (ID reuse after deletion)**  
Si se borra el registro con ID igual a uno, eso no afectaría el ID de la siguiente tarea creada. Esto porque el *NextId* está guardado en un contador al que se le va sumando uno cada que se crea una nueva tarea. 

`findOne(1)` no retornaría una tarea equivocada ya que la task con ID numero 1 ya no existe. Y en caso que se use la longitud del arreglo, podría haber conflictos porque si se eliminan muchos registros, al crear nuevas tareas podrían quedar varias con el mismo ID. 

**7. (Module forgotten)**    
El servidor arranaca normal pero al hacer la petición de `POST /users` aparece le error 404 Nor Found ya que NextJS no conoce el modulo porque este no fue asignado. Por ultimo, este es un `Runtime error`.  

**8. (Missing 201)**  
Por defecto el `@Post()` devuelve `201 created` asi que no es problema no poner el httpCode. este ultimo seria necesario en casos donde le cliente requiera codigos especificos.

**9. (Service throws, not returns null)**  
Versión con `null`:  
**Service:**  
`findOne(id: number): Product | null {` 
  `return this.products.find(p => p.id === id) || null;` 
`}`
 
**Controller:**  
`@Get(':id')`  
`findOne(@Param('id') id: string) {`  
  `const product = this.productsService.findOne(+id);`  
  `if (!product) {`  
    `throw new NotFoundException();`  
  `}`  
  `return product;`  
`}`  

La mejor opción en este caso seria la de throw ya que esta evita que se repita logica en todo el codigo, centraliza errores y beneficia a la integridad y consistencia de los datos. 
