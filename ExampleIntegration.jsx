import React, { useState, useRef } from 'react'
import PerformanceProfiler from './PerformanceProfiler'
import { useRenderTracker } from './useRenderTracker'

/**
 * Пример интеграции аудита в ваш компонент.
 * 
 * Ключевые моменты:
 * 1. Оберните рендер в try/catch с замером времени
 * 2. Используйте useRenderTracker() для подсчёта перерисовок
 * 3. Передайте code, renderTime, renderCount в <PerformanceProfiler />
 */
export default function ExampleIntegration() {
  const [code, setCode] = useState('console.log("hello")')
  const [renderTime, setRenderTime] = useState(0)
  const [showProfiler, setShowProfiler] = useState(false)
  const { renderCount, trackRender, reset } = useRenderTracker()
  const containerRef = useRef(null)

  const executeCode = () => {
    const start = performance.now()
    reset()

    try {
      // Ваша логика рендера здесь
      if (containerRef.current) {
        containerRef.current.innerHTML = ''
        const script = document.createElement('script')
        script.textContent = code
        containerRef.current.appendChild(script)
      }
    } catch (e) {
      console.error('Execution error:', e)
    }

    const time = trackRender(start)
    setRenderTime(time)
  }

  return (
    <div style={{ padding: 20, fontFamily: 'system-ui' }}>
      <h2>Пример аудита производительности</h2>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        rows={5}
        style={{ width: '100%', fontFamily: 'monospace', fontSize: 13, padding: 8, border: '1px solid #ccc', borderRadius: 4 }}
      />

      <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
        <button onClick={executeCode} style={{ padding: '8px 16px', background: '#409eff', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
          ▶ Выполнить
        </button>
        <button onClick={() => setShowProfiler(true)} style={{ padding: '8px 16px', background: '#67c23a', color: '#fff', border: 'none', borderRadius: 4, cursor: 'pointer' }}>
          ⚡ Аудит
        </button>
      </div>

      <div ref={containerRef} style={{ marginTop: 12, padding: 12, border: '1px solid #eee', borderRadius: 4, minHeight: 50 }} />

      <p style={{ marginTop: 8, fontSize: 12, color: '#999' }}>
        Рендер: {renderTime}мс | Перерисовки: {renderCount}
      </p>

      {showProfiler && (
        <PerformanceProfiler
          code={code}
          renderTime={renderTime}
          renderCount={renderCount}
          onClose={() => setShowProfiler(false)}
        />
      )}
    </div>
  )
}
