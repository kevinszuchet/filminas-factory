/**
 * LoadingScreen Component
 * Shown while the experience loads
 */

interface LoadingScreenProps {
  progress?: number
}

export function LoadingScreen({ progress }: LoadingScreenProps) {
  return (
    <div className="loading-overlay">
      <div className="loading-spinner" />
      <h1>Filminas Factory</h1>
      <p>
        {progress !== undefined 
          ? `Cargando... ${Math.round(progress * 100)}%`
          : 'Preparando el museo...'
        }
      </p>
    </div>
  )
}
