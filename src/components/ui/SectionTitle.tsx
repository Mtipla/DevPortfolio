type SectionTitleProps = {
  title: string
  description?: string
  as?: 'h1' | 'h2' | 'h3'
  sizeTitle?: 'text-xl' | 'text-2xl' | 'text-3xl' | 'text-4xl'
  sizeDesc?: 'text-sm' | 'text-base' | 'text-xl'
  weight?: 'font-normal' | 'font-medium' | 'font-bold' | 'font-semibold'
  color?: 'text-muted' | 'text-primary' | 'text-foreground'
}

export default function SectionTitle({
  title,
  description,
  as: Heading = 'h2',
  sizeTitle = 'text-2xl',
  sizeDesc = 'text-base',
  weight = 'font-semibold',
  color = 'text-muted',
}: SectionTitleProps) {
  return (
    <div className="space-y-3">
      <Heading className={`${sizeTitle} ${weight}`}>
        {title}
      </Heading>

      {description && (
        <p className={`${sizeDesc} ${color}`}>
          {description}
        </p>
      )}
    </div>
  )
}