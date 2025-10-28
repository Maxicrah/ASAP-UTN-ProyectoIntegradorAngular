# 🛒 Doña Pina — Aplicación de Punto de Venta Online

## 📋 Descripción general

**Doña Pina** es una aplicación web desarrollada con **Angular 17+**, que simula un sistema de venta online de productos de supermercado.  
El proyecto fue realizado como parte de la **Capacitación Angular de la UTN**, aplicando las nuevas características del framework moderno, incluyendo:

- `@if` y `@for`
- Componentes **standalone**
- **Signals** para manejo de estado
- **Routing** moderno con `routerLink`
- Formularios reactivos (`ReactiveFormsModule`)

Además, la app consume una **API pública de RapidAPI** para mostrar productos reales.  
> ⚠️ La API tiene un límite de peticiones gratuito, por lo que puede dejar de responder si se excede el límite diario.
> 💱 **Nota:** Los precios obtenidos desde la API están expresados en **dólares (USD)**.  
> Al agregar los productos al carrito, se realiza automáticamente la conversión a **pesos argentinos (ARS)** mediante un **pipe personalizado (`usdToArs`)** incluido en el proyecto.
 

---

## 🚀 Tecnologías utilizadas

- **Angular 17+ (Standalone + Signals)**
- **TypeScript**
- **Bootstrap 5**
- **Bootstrap Icons**
- **RapidAPI** (para productos)
- **Reactive Forms**
- **HTML / CSS moderno**
- **Routing con RouterLink y RouterOutlet**

---

## ⚙️ Instalación y ejecución

### 1️⃣ Clonar el repositorio
```bash
git clone https://github.com/Maxicrah/ASAP-UTN-ProyectoIntegradorAngular.git
```

### 2️⃣ Instalar dependencias
```bash
npm install
```

### 3️⃣ Instalar Bootstrap y Bootstrap Icons
```bash
npm install bootstrap bootstrap-icons
```

### 4️⃣ Configurar `angular.json`

Agregá las rutas de estilos y scripts para Bootstrap e íconos:

```json
"styles": [
  "node_modules/bootstrap/dist/css/bootstrap.min.css",
  "node_modules/bootstrap-icons/font/bootstrap-icons.css",
  "src/styles.css"
],
"scripts": [
  "node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
]
```

---

## ▶️ Ejecutar el proyecto

Para iniciar el servidor de desarrollo:
```bash
ng serve -o
```

Esto abrirá la aplicación automáticamente en:
```
http://localhost:4200
```

---

## 🧱 Estructura del proyecto

```
src/
 ├── app/
 │   ├── components/
 │   │   ├── home/               
 │   │   ├── how-to-buy/         
 │   │   ├── login/              
 │   │   ├── modal/cart-modal/   
 │   │   └── layouts/            
 │   ├── services/
 │   │   ├── products-service.ts 
 │   │   └── product-store.ts    
 │   ├── pipes/
 │   │   └── usd-to-ars.pipe.ts  
 │   ├── utils/
 │   │   └── store/cart-store.ts 
 │   └── app.routes.ts           
        
```

---

## 💡 Funcionalidades principales

✅ **Consumo de API real (RapidAPI)** para mostrar productos.  
✅ **Gestión de carrito de compras** con señales reactivas (Signal Store).  
✅ **Pipe personalizado** para conversión de moneda USD → ARS.  
✅ **Formularios reactivos** con validaciones (`FormBuilder`, `Validators`).  
✅ **Uso de `@if` y `@for`**, las nuevas estructuras del Angular moderno.  
✅ **Modal de login** con feedback visual de error/carga.  
✅ **Ruteo dinámico** entre Home y “Cómo comprar”.  
✅ **Confirmación al vaciar el carrito**.  
✅ **Diseño responsive** con Bootstrap y efectos modernos.  

---

## 🧩 Próximas mejoras

🔹 Autenticación real con JWT o Firebase.  
🔹 Persistencia del carrito con LocalStorage.  
🔹 Historial de compras y perfil de usuario.  
🔹 Paginación y filtros por categorías.  
🔹 Integración con backend real (Node.js o Spring Boot).  

---

## 👨‍💻 Autor

**Maximiliano Flores**  
Proyecto final — Capacitación Angular (UTN 2025)  


---

## 🧠 Notas adicionales

> Este proyecto fue desarrollado aplicando las nuevas funcionalidades del **Angular moderno (v17+)**, con componentes standalone y control flow nativo.  
> Se incluye un ejemplo práctico de **Routing**, **Reactive Forms**, y consumo de **API externas**, junto a un diseño responsive con **Bootstrap 5**.
