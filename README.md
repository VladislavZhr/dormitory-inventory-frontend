# Dormitory Inventory – клієнтська частина

Вебінтерфейс застосунку для обліку інвентарю та студентів у гуртожитку.

## Можливості

- вхід за іменем користувача та паролем; токен JWT зберігається у файлі cookie з атрибутами HttpOnly, Secure, SameSite;
- список мешканців із посторінковою навігацією, пошуком і фільтрами за ПІБ, кімнатою, факультетом і групою;
- додавання, редагування та виселення студентів, імпорт списку з файлу XLSX;
- картка студента з видачею та поверненням інвентарю і формуванням арматурного списку;
- склад та інвентаризація: залишки, коригування, історія інвентаризацій, експорт результатів у XLSX;
- експорт загального звіту про закріплений інвентар;
- зміна пароля користувача.

## Технології

Next.js (App Router), React, TypeScript, Tailwind CSS, TanStack Query, React Hook Form, Zod, ExcelJS.

Сервер Next.js працює як проміжний шар: запити браузера до `/api/*` передаються серверній частині з токеном із файлу cookie.

## Структура

```
src/
  app/        сторінки та маршрути /api/* сервера Next.js
  features/   функціональні модулі: auth, dashboard, student, student-inventory, audit, profile
  entities/   моделі предметної області
  widgets/    складені блоки сторінок
  shared/     HTTP-клієнт, конфігурація, спільні компоненти
```

## Змінні середовища

| Змінна | Призначення |
|---|---|
| `BACKEND_API_URL` | адреса серверної частини без `/api`, наприклад `http://localhost:3001` |
| `BACKEND_URL` | адреса серверної частини з `/api` |
| `APP_ORIGIN` | адреса клієнтської частини, наприклад `http://localhost:3000` |

## Запуск

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm run start
```

Повний стенд разом із серверною частиною описано в репозиторії [dormitory-inventory-tests](https://github.com/VladislavZhr/dormitory-inventory-tests).

## Пов’язані репозиторії

- [dormitory-inventory-backend](https://github.com/VladislavZhr/dormitory-inventory-backend) – серверна частина
- [dormitory-inventory-tests](https://github.com/VladislavZhr/dormitory-inventory-tests) – тестовий стенд та автоматизовані тести
