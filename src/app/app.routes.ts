// ============================================================================
// APP ROUTES - TEPIZON PLATFORM
// ============================================================================
// Definición de rutas de la aplicación con lazy loading
// Angular 20 standalone routes
// ============================================================================

import { Routes } from '@angular/router';

/**
 * Rutas principales de la aplicación
 * 
 * Características:
 * - Lazy loading de módulos
 * - Guards para protección de rutas
 * - Títulos descriptivos
 * - Redirecciones
 */
export const routes: Routes = [
    // ==========================================================================
    // HOME
    // ==========================================================================
    {
        path: '',
        loadComponent: () => import('./features/home/home.component')
            .then(m => m.HomeComponent),
        title: 'Inicio - Tepizon'
    },

    // ==========================================================================
    // AUTH
    // ==========================================================================
    {
        path: 'auth',
        children: [
            {
                path: 'login',
                loadComponent: () => import('./features/auth/presentation/pages/login/login.component')
                    .then(m => m.LoginComponent),
                title: 'Iniciar Sesión - Tepizon'
            },
            {
                path: 'register',
                loadComponent: () => import('./features/auth/presentation/pages/register/register.component')
                    .then(m => m.RegisterComponent),
                title: 'Crear Cuenta - Tepizon'
            },
            {
                path: 'forgot-password',
                loadComponent: () => import('./features/auth/presentation/pages/forgot-password/forgot-password.component')
                    .then(m => m.ForgotPasswordComponent),
                title: 'Recuperar Contraseña - Tepizon'
            },
            {
                path: '',
                redirectTo: 'login',
                pathMatch: 'full'
            }
        ]
    },

    // ==========================================================================
    // PRODUCTS / CATALOG
    // ==========================================================================
    {
        path: 'products',
        children: [
            {
                path: '',
                loadComponent: () => import('./features/catalog/presentation/pages/product-list/product-list')
                    .then(m => m.ProductList),
                title: 'Productos - Tepizon'
            },
            {
                path: ':id',
                loadComponent: () => import('#features/catalog/presentation/pages/product-detail/product-detail')
                    .then(m => m.ProductDetail),
                title: 'Detalle del Producto - Tepizon'
            }
        ]
    },

    // ==========================================================================
    // CATEGORIES
    // ==========================================================================
    {
        path: 'categories',
        children: [
            {
                path: '',
                loadComponent: () => import('./features/catalog/presentation/pages/categories.component/categories.component')
                    .then(m => m.CategoriesComponent),
                title: 'Categorías - Tepizon'
            },
            {
                path: ':slug',
                loadComponent: () => import('./features/catalog/presentation/pages/category-products/category-products')
                    .then(m => m.CategoryProducts),
                title: 'Categoría - Tepizon'
            }
        ]
    },

    // ==========================================================================
    // SEARCH
    // ==========================================================================
    {
        path: 'search',
        loadComponent: () => import('./features/catalog/presentation/pages/search-results/search-results')
            .then(m => m.SearchResults),
        title: 'Resultados de Búsqueda - Tepizon'
    },

    // // ==========================================================================
    // // CART
    // // ==========================================================================
    {
        path: 'cart',
        loadComponent: () => import('./features/cart/presentation/pages/cart/cart')
            .then(m => m.Cart),
        title: 'Carrito de Compras - Tepizon'
    },

    // // ==========================================================================
    // // WISHLIST
    // // ==========================================================================
    {
        path: 'wishlist',
        loadComponent: () => import('./features/wishlist/presentation/pages/wishlist/wishlist')
            .then(m => m.Wishlist),
        title: 'Lista de Deseos - Tepizon'
        // canActivate: [authGuard] // TODO: Agregar cuando esté listo
    },

    // // ==========================================================================
    // // CHECKOUT
    // // ==========================================================================
    {
        path: 'checkout',
        loadComponent: () => import('./features/checkout/presentation/pages/checkout/checkout')
            .then(m => m.Checkout),
        title: 'Finalizar Compra - Tepizon'
        // canActivate: [authGuard] // TODO: Agregar cuando esté listo
    },

    // ==========================================================================
    // ORDERS
    // ==========================================================================
    {
        path: 'orders',
        // canActivate: [authGuard], // TODO: Agregar cuando esté listo
        children: [
            {
                path: '',
                loadComponent: () => import('./features/orders/presentation/pages/orders-list/orders-list')
                    .then(m => m.OrdersList),
                title: 'Mis Órdenes - Tepizon'
            },
            {
                path: ':id',
                loadComponent: () => import('./features/orders/presentation/pages/order-detail/order-detail')
                    .then(m => m.OrderDetail),
                title: 'Detalle de Orden - Tepizon'
            }
        ]
    }, {
        path: 'orders',
        children: [
            {
                path: '',
                loadComponent: () =>
                    import('./features/orders/presentation/pages/orders-list/orders-list')
                        .then(m => m.OrdersList),
                title: 'Mis órdenes - Tepizon',
            },
            {
                path: ':id',
                loadComponent: () =>
                    import('#features/orders/presentation/pages/order-detail/order-detail')
                        .then(m => m.OrderDetail),
                title: 'Detalle de orden - Tepizon',
            },
            {
                path: ':id/tracking',
                loadComponent: () =>
                    import('#features/orders/presentation/pages/order-tracking/order-tracking')
                        .then(m => m.OrderTracking),
                title: 'Seguimiento de pedido - Tepizon',
            },
            {
                path: ':id/cancel',
                loadComponent: () =>
                    import('./features/orders/presentation/pages/cancellation-form/cancellation-form')
                        .then(m => m.CancellationForm),
                title: 'Cancelar pedido - Tepizon',
            },
            {
                path: ':id/return',
                loadComponent: () =>
                    import('./features/orders/presentation/pages/return-form/return-form')
                        .then(m => m.ReturnForm),
                title: 'Devolver pedido - Tepizon',
            },
        ],
    },

    // ==========================================================================
    // USER PROFILE
    // ==========================================================================
    {
        path: 'profile',
        // canActivate: [authGuard], // TODO: Agregar cuando esté listo
        children: [
            {
                path: '',
                loadComponent: () => import('./features/auth/presentation/pages/profile/profile.component')
                    .then(m => m.ProfileComponent),
                title: 'Mi Perfil - Tepizon'
            },
            {
                path: 'addresses',
                loadComponent: () => import('./features/checkout/presentation/pages/addresses/addresses')
                    .then(m => m.Addresses),
                title: 'Mis Direcciones - Tepizon'
            },
            {
                path: 'payment-methods',
                loadComponent: () => import('./features/checkout/presentation/pages/payment-methods/payment-methods')
                    .then(m => m.PaymentMethods),
                title: 'Mis Métodos de Pago - Tepizon'
            }
        ]
    },

    // ==========================================================================
    // DEALS / OFFERS
    // ==========================================================================
    {
        path: 'deals',
        loadComponent: () => import('./features/catalog/presentation/pages/deals/deals')
            .then(m => m.Deals),
        title: 'Ofertas - Tepizon'
    },

    // // ==========================================================================
    // // STATIC PAGES
    // // ==========================================================================
    {
        path: 'about',
        loadComponent: () => import('./features/static/pages/about/about')
            .then(m => m.About),
        title: 'Acerca de Nosotros - Tepizon'
    },
    {
        path: 'contact',
        loadComponent: () => import('./features/static/pages/contact/contact')
            .then(m => m.Contact),
        title: 'Contacto - Tepizon'
    },
    {
        path: 'help',
        loadComponent: () => import('./features/static/pages/help/help')
            .then(m => m.Help),
        title: 'Centro de Ayuda - Tepizon'
    },
    {
        path: 'shipping',
        loadComponent: () => import('./features/static/pages/shipping/shipping')
            .then(m => m.Shipping),
        title: 'Información de Envíos - Tepizon'
    },
    {
        path: 'returns',
        loadComponent: () => import('./features/static/pages/returns/returns')
            .then(m => m.Returns),
        title: 'Política de Devoluciones - Tepizon'
    },

    // ==========================================================================
    // LEGAL
    // ==========================================================================
    {
        path: 'terms',
        loadComponent: () => import('./features/static/pages/terms/terms')
            .then(m => m.Terms),
        title: 'Términos y Condiciones - Tepizon'
    },
    {
        path: 'privacy',
        loadComponent: () => import('./features/static/pages/privacy/privacy')
            .then(m => m.Privacy),
        title: 'Política de Privacidad - Tepizon'
    },
    {
        path: 'cookies',
        loadComponent: () => import('./features/static/pages/cookies/cookies')
            .then(m => m.Cookies),
        title: 'Política de Cookies - Tepizon'
    },

    // // ==========================================================================
    // // ERROR PAGES
    // // ==========================================================================


    // ==========================================================================
    // WILDCARD (debe ser la última)
    // ==========================================================================
    {
        path: '**',
        redirectTo: '404'
    }
];
