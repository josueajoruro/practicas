# Next
Next es un framework de react que permite construir aplicaciones fullstack. Otra caracteristica es que permite correr react en el lado del servidor.

Pasos para configurar next:
pnpm create next-app

208mb proyecto nuevo

Las url se crean a partir de las carpetas 
Next crea las url a partir de las carpetas 
layout diseño global que comparte una URL o sus segmentos hijos
page diseño único para una URL
loading componente que se muestra mientras carga una página con Suspense
not-found componente que se muestra mientras un recurso no es encontrado
error componente que se muestra cuando hay errores inesperados
route componente para crear Endpoint de REST API

## Rendering
Server componentes es un componente que se renderiza antes de la aplicación, antes de crear el bundler en un ambiente separado de tu aplicación

con "use client" podemos ejecutar en el cliente el componente

No se puede renderizar un componente de servidor en un componente de client

Los server components se usan para obtener datos desde un ORM y mostrar la información

## Prisma
Es un ORM que permite trabajar con BD

Comandos para instalar prisma:
pnpm add -D prisma tsx |CLI de prisma
pnpm add @prisma/client @prisma/adapter-mariadb dotenv | instala el cliente de prisma
Inicializar prisma
pnpm exec prisma init --datasource-provider mysql 

pnpm exec prisma generate | crea codigo typescript para programar. Util para refrescar los cambios

pnpm exec prisma migrate dev | para ejecutar los scripts de la bd
pnpm exec prisma db push | lee el archivo schema.prisma y crea las tablas

Para ejecutar el seed.ts:
pnpm exec prisma db seed

pnpm add zustand
pnpm add @heroicons/react

pnpm add zod
pnpm add react-toastify


## Routing dinámico
La url se genera apartir de un slug o id de la base de datos. Se crea una carpeta con el nombre entre [] para indicar que es dinámico

La propiedad params solo esta disponible en: layout.tsx page.tsx route.tsx generateMetadata

Cuando un elemento tiene un solo elemento que va realizar una acción no vale la pena convertir en "client" para ello creamos un componente y lo importamos en el componente de "server".

botones con onClick son componentes de "client"
### Server actions
Son funciones asincronas que se ejecutan en el servidor. Se utilizan para crear datos o mutarlos y estan muy unidos al CRUD

Cuando las consultas a la BD son independientes una de otra se debe ejecutar al mismo tiempo la consulta con un Promise.all

Un componente de servidor puede renderizar componentes del cliente pero un componente del cliente no puede renderizar componentes del servidor. Podemos ocupar composicion {children} para utilizar server components en componentes del cliente

Por defecto next se ejecuta por el lado del servidor

Para subir imagenes a la nube ocupamos cloudinary
pnpm add next-cloudinary
pnpm add react-icons

Pasos: 
product environment credentials
see keys
generate new access key
1. copiar API key | del ultimo que creaste
product environment credentials
2. cloud name
3. API secret

Upload presets
1. Configuracion>Upload>Add upload preset> mode unsigned (desde el frontend)
2. copiar name

pnpm add swr

721
