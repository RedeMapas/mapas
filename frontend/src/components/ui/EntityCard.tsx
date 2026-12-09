interface EntityCardProps {
    name: string;
    href: string;
    meta?: string;
    description?: string;
    tags?: string[];
    accentColor?: string;
}

export default function EntityCard({ name, href, meta, description, tags, accentColor = '#3b82f6' }: EntityCardProps) {
    return (
        <a
            href={href}
            className="block rounded-lg border bg-white p-4 hover:shadow-md transition-all hover:-translate-y-0.5"
            style={{ borderColor: `${accentColor}20` }}
        >
            <div className="flex flex-col gap-2">
                <div className="flex justify-between items-start gap-2">
                    <h3 className="text-sm font-bold line-clamp-2 text-gray-900">{name}</h3>
                    {meta && (
                        <span
                            className="text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap"
                            style={{ background: `${accentColor}12`, color: accentColor }}
                        >
                            {meta}
                        </span>
                    )}
                </div>
                {description && (
                    <p className="text-sm text-gray-500 line-clamp-2">{description}</p>
                )}
                {tags && tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                        {tags.slice(0, 3).map((tag) => (
                            <span
                                key={tag}
                                className="text-xs px-2 py-0.5 rounded-full border"
                                style={{ color: accentColor, borderColor: `${accentColor}40` }}
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>
        </a>
    );
}
