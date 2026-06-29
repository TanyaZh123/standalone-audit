import React, { useState } from 'react'

/**
 * Автономный компонент аудита производительности.
 * 
 * Пропсы:
 *   code       — строка JS-кода виджета
 *   renderTime — время рендера в мс
 *   renderCount — количество перерисовок
 *   onClose    — вызывается при закрытии модалки
 *   theme      — 'dark' | 'light' (по умолчанию 'dark')
 * 
 * Пороговые значения (по умолчанию):
 *   renderTime:  200мс = отлично, 500мс = норма, >500мс = медленно
 *   renderCount: <=2 = отлично, <5 = норма, >=5 = много
 *   codeSize:    <10KB = компактный, <50KB = норма, >50KB = большой
 */
export default function PerformanceProfiler({ code, renderTime, renderCount, onClose, theme = 'dark' }) {
  const [isRunning, setIsRunning] = useState(false)
  const [results, setResults] = useState(null)

  const colors = theme === 'light'
    ? { bg: '#fff', panel: '#f5f7fa', border: '#dcdfe6', text: '#303133', muted: '#909399', accent: '#409eff', success: '#67c23a', error: '#f56c6c' }
    : { bg: '#0d1117', panel: '#252830', border: '#3a3f4b', text: '#e8eaed', muted: '#9aa0a6', accent: '#00b4d8', success: '#34a853', error: '#ea4335' }

  const runProfiler = () => {
    setIsRunning(true)
    setTimeout(() => {
      const codeSize = new Blob([code]).size
      const codeSizeKB = (codeSize / 1024).toFixed(1)

      const checks = [
        {
          name: 'Время рендера',
          value: `${renderTime}мс`,
          pass: renderTime < 500,
          detail: renderTime < 200 ? 'Отлично' : renderTime < 500 ? 'Нормально' : 'Медленно',
        },
        {
          name: 'Количество перерисовок',
          value: String(renderCount),
          pass: renderCount < 5,
          detail: renderCount <= 2 ? 'Отлично' : renderCount < 5 ? 'Нормально' : 'Много перерисовок',
        },
        {
          name: 'Размер кода',
          value: `${codeSizeKB} KB`,
          pass: codeSize < 50 * 1024,
          detail: codeSize < 10 * 1024 ? 'Компактный' : codeSize < 50 * 1024 ? 'Нормальный' : 'Слишком большой',
        },
      ]

      setResults({ checks, allPassed: checks.every(c => c.pass), codeSizeKB })
      setIsRunning(false)
    }, 300)
  }

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: 16 }}>
      <div style={{ background: colors.panel, borderRadius: 16, border: `1px solid ${colors.border}`, width: '100%', maxWidth: 420, boxShadow: '0 25px 50px rgba(0,0,0,0.5)', fontFamily: 'system-ui, sans-serif' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', borderBottom: `1px solid ${colors.border}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: `${colors.accent}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>
              ⚡
            </div>
            <div>
              <div style={{ fontSize: 16, fontWeight: 600, color: colors.text }}>Аудит производительности</div>
              <div style={{ fontSize: 12, color: colors.muted }}>Автоматическая проверка</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 20, cursor: 'pointer', color: colors.muted, padding: 4 }}>✕</button>
        </div>

        <div style={{ padding: 24 }}>
          {!results ? (
            <>
              <p style={{ fontSize: 14, color: colors.muted, marginBottom: 16 }}>
                Проверка времени рендера, количества перерисовок и размера кода.
              </p>
              <button
                onClick={runProfiler}
                disabled={isRunning}
                style={{
                  width: '100%', padding: '12px 16px', borderRadius: 8, border: 'none',
                  background: colors.accent, color: '#fff', fontSize: 14, fontWeight: 600,
                  cursor: isRunning ? 'wait' : 'pointer', opacity: isRunning ? 0.6 : 1,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
                }}
              >
                {isRunning ? '⏳ Анализ...' : '⚡ Проверить'}
              </button>
            </>
          ) : (
            <>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                {results.checks.map((check, i) => (
                  <div key={i} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 14px',
                    borderRadius: 8, border: `1px solid ${check.pass ? colors.success + '30' : colors.error + '30'}`,
                    background: check.pass ? colors.success + '08' : colors.error + '08'
                  }}>
                    <span style={{ fontSize: 16 }}>{check.pass ? '✅' : '❌'}</span>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: colors.text }}>{check.name}</div>
                      <div style={{ fontSize: 11, color: colors.muted }}>{check.detail}</div>
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 600, fontFamily: 'monospace', color: check.pass ? colors.success : colors.error }}>
                      {check.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Вердикт */}
              <div style={{
                padding: 16, borderRadius: 12, textAlign: 'center',
                border: `2px solid ${results.allPassed ? colors.success + '40' : colors.error + '40'}`,
                background: results.allPassed ? colors.success + '08' : colors.error + '08',
                marginBottom: 16
              }}>
                <div style={{ fontSize: 28, marginBottom: 4 }}>{results.allPassed ? '🏆' : '⚠️'}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: results.allPassed ? colors.success : colors.error }}>
                  {results.allPassed ? 'Сертификация пройдена' : 'Сертификация не пройдена'}
                </div>
                <div style={{ fontSize: 12, color: colors.muted, marginTop: 4 }}>
                  {results.allPassed ? 'Виджет соответствует нормам' : 'Есть проблемы для исправления'}
                </div>
              </div>

              <div style={{ fontSize: 11, color: colors.muted, textAlign: 'center', marginBottom: 12 }}>
                Код: {results.codeSizeKB} KB · Рендер: {renderTime}мс · Перерисовки: {renderCount}
              </div>

              <button
                onClick={() => { setResults(null); runProfiler() }}
                style={{
                  width: '100%', padding: '10px 16px', borderRadius: 8,
                  border: `1px solid ${colors.border}`, background: 'transparent',
                  color: colors.muted, fontSize: 13, cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
                }}
              >
                🔄 Повторить
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
