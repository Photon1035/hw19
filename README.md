# Homework 19 — Playwright Page Object Model

**Сайт:** [saucedemo.com](https://www.saucedemo.com)
**Логін:** `standard_user` / `secret_sauce`

## Структура проєкту

```
homework-19/
├── elements/                        # WebElements — компоненти UI
│   ├── login-form-element.ts        # Форма авторизації
│   ├── product-card-element.ts      # Картка товару
│   └── cart-icon-element.ts         # Іконка кошика з лічильником
├── pages/                           # PageObjects — сторінки
│   ├── base-page.ts                 # Абстрактна базова сторінка
│   ├── login-page.ts                # Сторінка авторизації
│   ├── inventory-page.ts            # Каталог товарів
│   └── cart-page.ts                 # Кошик
├── tests/                           # Тести (9 тестів)
│   ├── login.spec.ts                # Авторизація (3 тести)
│   ├── inventory.spec.ts            # Каталог (3 тести)
│   └── cart.spec.ts                 # Кошик (3 тести)
├── playwright.config.ts
├── tsconfig.json
├── eslint.config.mjs
├── .prettierrc
└── package.json
```

## Встановлення

```bash
npm install
npx playwright install chromium
```

## Запуск тестів

```bash
npm test
npm run test:headed
```

## Перевірка лінтером

```bash
npm run lint
```
