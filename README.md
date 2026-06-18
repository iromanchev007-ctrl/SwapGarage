# Swap Garage — лендинг

Современный адаптивный одностраничный сайт автосервиса **Swap Garage** (Пермь).
Чистый HTML / CSS / JavaScript, без сборки и зависимостей — готов к публикации.

## Структура
```
.
├── index.html      # разметка страницы
├── styles.css      # стили (бело-чёрно-красная тема, адаптив)
├── script.js       # меню, анимации, форма заявки, марки/модели авто
├── robots.txt
├── vercel.json     # конфиг для Vercel
└── netlify.toml    # конфиг для Netlify
```

## Локальный запуск
Просто откройте `index.html` в браузере. Сервер не требуется.

## Публикация

### Vercel
1. Загрузите проект в репозиторий GitHub.
2. На vercel.com → **Add New → Project** → выберите репозиторий.
3. Framework Preset: **Other**, Build Command — пусто, Output Directory — `./`.
4. Deploy.

### Netlify
1. Загрузите проект в репозиторий GitHub.
2. На netlify.com → **Add new site → Import an existing project** → выберите репозиторий.
3. Build command — пусто, Publish directory — `./`. Deploy.

Либо просто перетащите папку в окно Netlify Drop (drop.netlify.com).

## Форма заявки
Сейчас отправка — **заглушка**: данные собираются и выводятся в консоль,
после отправки показывается сообщение «Спасибо! Мы свяжемся с вами в ближайшее время.»

Чтобы заявки приходили менеджеру, в `script.js` (блок с `// TODO`) подключите
один из вариантов: Formspree, Telegram-бот или e-mail API.
```
```
