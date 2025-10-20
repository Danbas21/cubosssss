Estructura esperada de carpetas
src/app/features/shopping/
├── domain/
│   ├── models/
│   │   ├── cart.model.ts
│   │   ├── wishlist.model.ts
│   │   └── coupon.model.ts
│   ├── services/
│   │   ├── cart.domain-service.ts
│   │   └── wishlist.domain-service.ts
│   └── repositories/
│       ├── cart.repository.ts
│       └── wishlist.repository.ts
├── infrastructure/
│   ├── firebase/
│   │   ├── cart.repository.impl.ts
│   │   └── wishlist.repository.impl.ts
│   └── mappers/
│       ├── cart.mapper.ts
│       └── wishlist.mapper.ts
├── application/
│   ├── facades/
│   │   ├── cart.facade.ts
│   │   └── wishlist.facade.ts
│   ├── use-cases/
│   │   ├── add-item-to-cart.usecase.ts
│   │   ├── remove-item-from-cart.usecase.ts
│   │   ├── apply-coupon.usecase.ts
│   │   ├── toggle-wishlist-item.usecase.ts
│   │   └── sync-cart-on-login.usecase.ts
│   └── signals/
│       ├── cart.signal.ts
│       └── wishlist.signal.ts
└── presentation/
    ├── pages/
    │   ├── cart/
    │   │   └── cart-page.component.ts
    │   └── wishlist/
    │       └── wishlist-page.component.ts
    └── components/
        ├── cart-item/
        ├── cart-summary/
        ├── coupon-input/
        ├── wishlist-card/
        ├── wishlist-button/
        ├── empty-cart/
        └── empty-wishlist/