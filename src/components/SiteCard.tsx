interface SiteCardProps {
  title: string
  description: string
  url: string
  disabled: boolean
}

export function SiteCard({ title, description, url, disabled }: SiteCardProps) {
  if (disabled) {
    return (
      <div className="site-card site-card--disabled" aria-disabled="true">
        <div className="site-card__body">
          <h2 className="site-card__title">{title}</h2>
          <p className="site-card__description">{description}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="site-card">
      <a href={url} className="site-card__body">
        <h2 className="site-card__title">{title}</h2>
        <p className="site-card__description">{description}</p>
      </a>
    </div>
  )
}
