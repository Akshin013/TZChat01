# TZChat — AI Chat Application

Веб-приложение для общения с AI через текст и голос.

## Стек
- **Frontend:** Next.js, React, Tailwind CSS
- **Backend:** Node.js, Express
- **AI:** OpenRouter API (DeepSeek / Llama)

## Запуск локально

### 1. Клонируй репозиторий
```bash
git clone https://github.com/Akshin013/TZChat01.git
cd TZChat01
```

### 2. Запуск Backend
```bash
cd back
npm install
```

Создай файл `.env` в папке `back`:
```
OPENROUTER_API_KEY=твой_ключ
```

```bash
npm start
```

Сервер запустится на `http://localhost:5000`

### 3. Запуск Frontend
```bash
cd front
npm install
npm run dev
```

Фронт запустится на `http://localhost:3000`

## Функционал
- Чат с AI
- Голосовой ввод (Web Speech API)
- История сообщений сохраняется в localStorage
- Индикатор загрузки
- Выбор темы оформления
- Адаптивный дизайн

