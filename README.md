# Standalone Performance Audit

Автономный модуль аудита производительности JavaScript-виджетов. Можно использовать в любом React-проекте.

## Файлы

| Файл | Описание |
|------|----------|
| `PerformanceProfiler.jsx` | Модалка с результатами аудита (UI) |
| `useRenderTracker.js` | Хук для подсчёта перерисовок |
| `ExampleIntegration.jsx` | Пример интеграции |

## Быстрый старт

### 1. Скопируйте файлы в свой проект

```
your-project/
  src/
    audit/
      PerformanceProfiler.jsx
      useRenderTracker.js
```

### 2. Используйте хук для трекинга

```jsx
import { useRenderTracker } from './audit/useRenderTracker'

function MyComponent() {
  const { renderCount, trackRender, reset } = useRenderTracker()
  const [renderTime, setRenderTime] = useState(0)

  const doRender = () => {
    reset()
    const start = performance.now()
    
    // ... ваша логика рендера ...
    
    const time = trackRender(start)
    setRenderTime(time)
  }

  return <button onClick={doRender}>Рендер</button>
}
```

### 3. Добавьте кнопку аудита

```jsx
import PerformanceProfiler from './audit/PerformanceProfiler'

// Внутри компонента:
const [showAudit, setShowAudit] = useState(false)

return (
  <>
    <button onClick={() => setShowAudit(true)}>⚡ Аудит</button>
    
    {showAudit && (
      <PerformanceProfiler
        code={yourWidgetCode}
        renderTime={renderTime}
        renderCount={renderCount}
        onClose={() => setShowAudit(false)}
      />
    )}
  </>
)
```

## API

### `useRenderTracker()`

| Поле/Метод | Тип | Описание |
|------------|-----|----------|
| `renderCount` | number | Текущее количество перерисовок |
| `trackRender(startTime)` | function | Засекает время, увеличивает счётчик. Возвращает время в мс |
| `reset()` | function | Сбрасывает счётчик перерисовок |

### `<PerformanceProfiler />`

| Пропс | Тип | Обязательный | Описание |
|-------|-----|-------------|----------|
| `code` | string | Да | JS-код для замера размера |
| `renderTime` | number | Да | Время рендера в мс |
| `renderCount` | number | Да | Количество перерисовок |
| `onClose` | function | Да | Коллбэк закрытия модалки |
| `theme` | 'dark' \| 'light' | Нет | Тема оформления (по умолчанию dark) |

## Пороговые значения

| Метрика | Отлично | Норма | Плохо |
|---------|---------|-------|-------|
| Время рендера | < 200мс | < 500мс | >= 500мс |
| Перерисовки | <= 2 | < 5 | >= 5 |
| Размер кода | < 10 KB | < 50 KB | >= 50 KB |

## Зависимости

Минимальные: React 18+. Внешних зависимостей нет.

## Лицензия

MIT
