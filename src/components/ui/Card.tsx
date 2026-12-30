type CardProps = {
  title: string
  description?: string
  minHeight?: 'min-h-0' | 'min-h-24' | 'min-h-32'
  textColor?: 'text-muted' | 'text-primary' | 'text-foreground'
  bgColor?: 'bg-surface' | 'bg-background'
}

export default function Card({
  title,
  description,
  minHeight = 'min-h-0',
  textColor = 'text-foreground',
  bgColor = 'bg-surface',
}: CardProps) {
  return (
    <div
      className={`${minHeight} ${bgColor} flex flex-col gap-1 rounded-lg border border-line p-4`}
    >
      <h3 className={`text-xl font-medium ${textColor}`}>
        {title}
      </h3>

      {description && (
        <p className="text-base text-muted">
          {description}
        </p>
      )}
    </div>
  )
}