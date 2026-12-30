type TagsProps = {
    title: string
    textColor?: 'text-amber-500' | 'text-green-500' | 'text-red-500'
    bgColor?:  'bg-amber-950' | 'bg-green-950' | 'bg-red-950'
}

export default function Tags({
    title,
    textColor ,
    bgColor ,
}: TagsProps) {
    return (
        <span className={`w-fit rounded-full ${bgColor} px-2 py-0.5 text-xs font-medium ${textColor}`}>
            {title}
        </span>

    )
}
