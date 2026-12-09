interface StatusBadgeProps {
    status: number;
    size?: 'xs' | 'sm' | 'md';
}

const STATUS_MAP: Record<number, { label: string; color: string }> = {
    1: { label: 'Publicado', color: 'bg-emerald-100 text-emerald-800' },
    0: { label: 'Rascunho', color: 'bg-amber-100 text-amber-800' },
    [-9]: { label: 'Desativado', color: 'bg-red-100 text-red-800' },
    [-10]: { label: 'Lixeira', color: 'bg-gray-100 text-gray-600' },
    [-2]: { label: 'Arquivado', color: 'bg-gray-100 text-gray-600' },
};

const SIZE_MAP = {
    xs: 'text-[10px] px-1.5 py-0.5',
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-1',
};

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
    const info = STATUS_MAP[status] ?? { label: String(status), color: 'bg-gray-100 text-gray-600' };
    return (
        <span className={`inline-flex items-center font-semibold rounded-full ${info.color} ${SIZE_MAP[size]}`}>
            {info.label}
        </span>
    );
}
