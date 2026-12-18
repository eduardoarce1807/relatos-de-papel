# Relatos de Papel — Front-end (Actividad 1 · Desarrollo Web Full Stack)

SPA de la librería online **Relatos de Papel** (proyecto transversal del Máster en Ingeniería de Software y Sistemas Informáticos, UNIR).

- **React 19** con componentes funcionales y JSX
- **React Router 7** (`react-router-dom`, API compatible con v6)
- **Context API** (`useContext`) para sesión y carrito, sin Redux ni Zustand
- **Vite** como herramienta de build
- CSS propio por componente, sin frameworks de estilos
- Datos de prueba generados con IA: **500 libros**, 3 usuarios e historial de pedidos

## Arranque en local

Requisitos: Node.js 20.19 o superior (recomendado Node 22 LTS).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # genera /dist
npm run preview    # sirve /dist en http://localhost:4173
```

### Usuarios de prueba (no hay registro)

| Usuario   | Contraseña   | Notas                       |
|-----------|--------------|-----------------------------|
| `eduardo` | `relatos123` | Con historial de pedidos    |
| `lucia`   | `lucia123`   | Con historial de pedidos    |
| `demo`    | `demo`       | Solo 2 pedidos              |

También se puede entrar con el correo (p. ej. `eduardo.arce@relatosdepapel.com`).

## Rutas (React Router)

| Ruta              | Vista                       | Acceso                      | Carrito visible |
|-------------------|-----------------------------|-----------------------------|:---------------:|
| `/`               | Landing (vista de acceso)   | Pública                     | No              |
| `/login`          | Inicio de sesión            | Pública                     | No              |
| `/libros`         | Página principal / catálogo | Pública (`?q=` búsqueda)    | **Sí**          |
| `/libros/:bookId` | Vista de libro              | Pública                     | **Sí**          |
| `/checkout`       | Checkout                    | 🔒 Protegida (`PrivateRoute`) | No            |
| `/perfil`         | Perfil + últimos 5 pedidos  | 🔒 Protegida (`PrivateRoute`) | No            |
| `*`               | 404                         | Pública                     | No              |

- Las rutas privadas se agrupan bajo un **Route Guard** (`PrivateRoute`), que devuelve `<Outlet />` o `<Navigate to="/login" state={{ from }} />`.
- `StoreLayout` (catálogo y libro) añade la barra de búsqueda, el botón del carrito y el `CartDrawer`. `MainLayout` sirve para el resto.
- Hooks del router que se usan: `useParams`, `useSearchParams`, `useNavigate`, `useLocation`. Componentes: `Link`, `NavLink`, `Navigate`, `Outlet`.

## Funcionalidad

1. **Landing**: hero, ventajas, libros destacados, géneros y llamada a la acción.
2. **Login**: validación de campos, error de credenciales, mostrar/ocultar contraseña y botón para rellenar las credenciales de prueba. Si el login es correcto, **redirige a `/perfil`**.
3. **Página principal**: catálogo con barra de búsqueda superior que **filtra por título** (sin distinguir mayúsculas ni tildes, con debounce). Paginación incremental con scroll infinito. Al pulsar un libro se abre su vista.
4. **Vista de libro**: detalle completo, reseñas, libros relacionados y **único punto donde se puede añadir al carrito** (con control de stock).
5. **Carrito**: panel desplegable animado en la página principal y en la vista de libro. Permite cambiar cantidades, eliminar libros, vaciar el carrito e ir al checkout. Se guarda en `localStorage`.
6. **Checkout (protegido)**: resumen del pedido, dirección y método de pago simulado. El pago sigue este orden: `window.alert` → vaciar carrito → redirigir a `/libros`. El pedido se añade al historial.
7. **Perfil (protegido)**: datos del usuario, estadísticas y **últimos 5 pedidos** (desplegables).

## Componentes (25 archivos de componentes y vistas, más `App`)

```
src/
├── App.jsx                     # Providers + BrowserRouter + mapa de rutas
├── components/
│   ├── Layouts/MainLayout      # Navbar + Outlet + Footer
│   ├── Layouts/StoreLayout     # Navbar (búsqueda + carrito) + Outlet + CartDrawer
│   ├── PrivateRoute            # Route Guard
│   ├── ScrollToTop             # Vuelve arriba al cambiar de ruta
│   ├── Navbar / CartButton     # Cabecera responsive y botón del carrito con contador animado
│   ├── SearchBar               # Búsqueda sincronizada con ?q=
│   ├── Footer
│   ├── BookCover               # Portada generada con CSS (sin imágenes)
│   ├── BookCard                # Tarjeta del catálogo (sin botón de añadir)
│   ├── RatingStars             # Estrellas con relleno parcial
│   ├── CartDrawer / CartItem   # Carrito desplegable y sus líneas
│   ├── QuantitySelector        # Selector −/+
│   ├── OrderCard               # Pedido desplegable del perfil
│   ├── Spinner / EmptyState    # Estados de carga y de lista vacía
│   └── Icon                    # Iconos SVG en línea
├── pages/                      # Landing, Login, Home, BookDetail, Checkout, Profile, NotFound
├── context/                    # AuthContext + AuthProvider, CartContext + CartProvider
├── hooks/                      # Custom hooks (ver abajo)
├── services/                   # bookService / authService: simulan el back-end con Promises
├── data/                       # books.js (500), users.js, orders.js — generados con IA
├── utils/format.js             # Formato de precio y fecha, normalización de texto, reglas de envío
└── styles/global.css           # Variables de diseño y estilos base
```

## Hooks

- **useState**: formularios, cantidad, carrito abierto/cerrado, menú móvil, método de pago, etc.
- **useEffect**: carga simulada de datos (`useBookSearch`, `useBook`), persistencia (`useLocalStorage`), debounce, `IntersectionObserver`, tecla Escape y bloqueo del scroll del carrito, scroll de la Navbar, `ScrollToTop`, título de la pestaña.
- **useContext**: `AuthContext` y `CartContext`, a través de `useAuth()` y `useCart()`.
- **useRef**: en `useInfiniteScroll`.

### Custom hooks

| Hook | Qué aporta |
|------|------------|
| `useBookSearch(query)` | Carga el catálogo, filtra por título con debounce y paginación incremental. `Home` solo pinta. |
| `useDebounce(value, delay)` | Espera a que el usuario deje de escribir. Evita filtrar 500 libros (o llamar a Elasticsearch en el futuro) en cada pulsación. |
| `useInfiniteScroll(cb)` | Scroll infinito con `IntersectionObserver` a partir de una ref centinela. |
| `useLocalStorage(key, init, type)` | Estado persistido en `localStorage` o `sessionStorage`. Lo usan el carrito, la sesión y los pedidos. |
| `useOrderHistory(user)` | Junta los pedidos simulados con los nuevos y expone `placeOrder`, `lastOrders` y las estadísticas. |
| `useBook(id)` | Detalle del libro y libros relacionados, con descarte de respuestas obsoletas. |
| `useLoginForm(onSuccess)` | Estado, validación y envío del formulario de login. |
| `useDocumentTitle(title)` | Título de la pestaña en cada vista. |
| `useAuth()` / `useCart()` | Acceso al contexto con un error claro si se usa fuera del Provider. |

## Despliegue en Vercel

`vercel.json` redirige todas las rutas a `index.html`. Así funcionan los enlaces directos y la recarga en `/libros/123`.

1. Subir el repositorio a GitHub.
2. En Vercel: *Add New → Project → Import* el repositorio. Vercel detecta Vite: build `npm run build`, salida `dist`.
3. Pulsar *Deploy*. Cada `git push` a `main` vuelve a desplegar.
