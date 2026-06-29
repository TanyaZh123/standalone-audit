import { useRef, useCallback } from 'react'

/**
 * Хук для отслеживания метрик рендера.
 * 
 * Использование:
 *   const { renderCount, trackRender, reset } = useRenderTracker()
 *   
 *   // Вместо setExecutionTime(execTime):
 *   const startTime = performance.now()
 *   // ... рендер ...
 *   trackRender(startTimer)
 * 
 * Возвращает:
 *   renderCount — количество перерисовок
 *   trackRender(startTime) — засечь время рендера, вернёт время в мс
 *   reset() — сбросить счётчик
 */
export function useRenderTracker() {
  const renderCountRef = useRef(0)

  const trackRender = useCallback((startTime) => {
    renderCountRef.current += 1
    return Math.round(performance.now() - startTime)
  }, [])

  const reset = useCallback(() => {
    renderCountRef.current = 0
  }, [])

  return {
    get renderCount() { return renderCountRef.current },
    trackRender,
    reset,
  }
}
