import { useState, useEffect } from 'react';
import { Card, Title, Text, Flex, Badge } from '@tremor/react';
import {
    UserCircleIcon, HomeIcon, CalendarIcon, DocumentTextIcon
} from '@heroicons/react/24/outline';
import StatusBadge from '../ui/StatusBadge';

interface EntityItem {
    id: number;
    name: string;
    shortDescription?: string;
    type?: { name: string } | null;
    status: number;
    editUrl?: string;
    userId?: number;
}

async function apiFetch(url: string) {
    const res = await fetch(url, { credentials: 'same-origin' });
    if (!res.ok) return null;
    const data = await res.json();
    return data && !data.error ? data : null;
}

function EntitySection({ title, icon: Icon, items, color, newUrl, editUrlFn, viewUrlFn }: {
    title: string; icon: any; items: EntityItem[]; color: string;
    newUrl: string; editUrlFn: (item: EntityItem) => string; viewUrlFn: (item: EntityItem) => string;
}) {
    return (
        <Card>
            <Flex alignItems="center" justifyContent="between" className="mb-4">
                <Flex alignItems="center" justifyContent="start" className="gap-2">
                    <Icon className="w-5 h-5" style={{ color }} />
                    <Title className="text-base" style={{ color }}>{title}</Title>
                </Flex>
                <a href={newUrl} className="text-xs font-semibold hover:underline" style={{ color }}>+ Novo</a>
            </Flex>
            {!items || items.length === 0 ? (
                <div className="rounded-lg bg-blue-50 text-blue-700 p-4 text-sm">
                    Nenhum(a) {title.toLowerCase().replace('meus ', '').replace('minhas ', '')} cadastrado(a).
                </div>
            ) : (
                <div className="flex flex-col gap-2">
                    {items.map(item => (
                        <div key={item.id} className="flex items-center justify-between gap-4 p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition">
                            <div className="flex flex-col gap-1 min-w-0 flex-1">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-bold truncate">{item.name ?? '—'}</span>
                                    {item.type?.name && <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-[#0056c8]/10 text-[#0056c8]">{item.type.name}</span>}
                                </div>
                                <div className="flex items-center gap-2">
                                    <StatusBadge status={item.status} size="xs" />
                                    {item.shortDescription && (
                                        <span className="text-xs text-gray-500 truncate max-w-xs">
                                            {item.shortDescription.slice(0, 80)}{item.shortDescription.length > 80 ? '…' : ''}
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="flex gap-1 shrink-0">
                                <a href={viewUrlFn(item)} target="_blank" rel="noopener" className="text-xs text-gray-500 hover:text-gray-700 px-2 py-1">Ver</a>
                                <a href={editUrlFn(item)} className="text-xs font-semibold bg-[#0056c8] text-white px-3 py-1 rounded-md hover:bg-[#004aa0] no-underline">Editar</a>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </Card>
    );
}

export default function UserPanel() {
    const [loading, setLoading] = useState(true);
    const [guest, setGuest] = useState(false);
    const [userName, setUserName] = useState('');
    const [agents, setAgents] = useState<EntityItem[]>([]);
    const [spaces, setSpaces] = useState<EntityItem[]>([]);
    const [events, setEvents] = useState<EntityItem[]>([]);
    const [opps, setOpps] = useState<EntityItem[]>([]);

    useEffect(() => {
        (async () => {
            try {
                const profileAgents = await apiFetch(`/api/agent/find?@select=id,name,userId&user=EQ(@me)&@limit=1&@order=id+ASC&status=GTE(-10)`);
                if (!profileAgents || profileAgents.length === 0) {
                    setGuest(true);
                    setLoading(false);
                    return;
                }
                const userId = profileAgents[0].userId;
                setUserName(profileAgents[0].name ?? 'Usuário');

                const baseFields = 'id,name,type,status,shortDescription';
                const userFilter = userId ? `user=EQ(${userId})` : 'user=EQ(@me)';
                const statusFilter = 'status=GTE(-9)';

                const [a, s, e, o] = await Promise.all([
                    apiFetch(`/api/agent/find?@select=${baseFields}&${userFilter}&${statusFilter}&@limit=50&@order=name+ASC`),
                    apiFetch(`/api/space/find?@select=${baseFields}&${userFilter}&${statusFilter}&@limit=50&@order=name+ASC`),
                    apiFetch(`/api/event/find?@select=${baseFields},startsOn&${userFilter}&${statusFilter}&@limit=50&@order=name+ASC`),
                    apiFetch(`/api/opportunity/find?@select=${baseFields},registrationFrom,registrationTo&${userFilter}&${statusFilter}&@limit=50&@order=name+ASC`),
                ]);

                setAgents(a ?? []);
                setSpaces(s ?? []);
                setEvents(e ?? []);
                setOpps(o ?? []);
                setLoading(false);
            } catch {
                setGuest(true);
                setLoading(false);
            }
        })();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col items-center gap-4 py-24 text-gray-400">
                <div className="w-8 h-8 border-2 border-[#0056c8] border-t-transparent rounded-full animate-spin" />
                <p>Carregando seu painel…</p>
            </div>
        );
    }

    if (guest) {
        return (
            <div className="flex flex-col items-center py-24">
                <Card className="max-w-md w-full text-center">
                    <UserCircleIcon className="w-12 h-12 text-[#0056c8] mx-auto mb-4" />
                    <Title className="text-xl text-[#0056c8]">Acesso ao painel</Title>
                    <Text className="mt-2 text-gray-500">Para acessar seu painel, você precisa estar autenticado.</Text>
                    <div className="flex gap-3 justify-center mt-4">
                        <a href="/auth/login?next=/meu-painel" className="inline-flex items-center gap-1.5 text-sm font-semibold bg-[#0056c8] text-white px-4 py-2 rounded-md hover:bg-[#004aa0] no-underline">Fazer login</a>
                        <a href="/" className="inline-flex items-center gap-1.5 text-sm font-semibold border border-gray-300 text-gray-600 px-4 py-2 rounded-md hover:bg-gray-50 no-underline">Voltar ao início</a>
                    </div>
                </Card>
            </div>
        );
    }

    return (
        <div>
            <div className="bg-gradient-to-br from-[#0056c8] to-purple-700 text-white py-6">
                <div className="max-w-7xl mx-auto px-4 lg:px-8">
                    <Flex alignItems="center" justifyContent="between">
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-white/60">Meu painel</p>
                            <h1 className="text-xl md:text-2xl font-bold">{userName}</h1>
                        </div>
                        <Flex alignItems="center" className="gap-1">
                            <a href="/entidades" className="text-sm text-white/85 hover:text-white px-3 py-1.5 no-underline">Explorar</a>
                            <a href="/" className="text-sm text-white/85 hover:text-white px-3 py-1.5 no-underline">Início</a>
                            <a href="/logout" className="text-sm text-red-200 hover:text-red-100 px-3 py-1.5 no-underline">Sair</a>
                        </Flex>
                    </Flex>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 flex flex-col gap-8">
                <div>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Ações rápidas</h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                        {[
                            { label: 'Novo agente', href: '/edicao-de-agente/novo', Icon: UserCircleIcon, color: '#0056c8' },
                            { label: 'Novo espaço', href: '/edicao-de-espaco/novo', Icon: HomeIcon, color: '#00a76f' },
                            { label: 'Novo evento', href: '/edicao-de-evento/novo', Icon: CalendarIcon, color: '#b45309' },
                            { label: 'Novo edital', href: '/gestao-de-oportunidade/novo', Icon: DocumentTextIcon, color: '#7c3aed' },
                        ].map(action => (
                            <a key={action.label} href={action.href} className="rounded-lg bg-white shadow-sm p-5 text-center hover:shadow-md hover:-translate-y-0.5 transition-all no-underline">
                                <action.Icon className="w-6 h-6 mx-auto mb-2" style={{ color: action.color }} />
                                <span className="text-sm font-bold text-gray-700">{action.label}</span>
                            </a>
                        ))}
                    </div>
                </div>

                <EntitySection title="Meus agentes" icon={UserCircleIcon} items={agents} color="#0056c8"
                    newUrl="/edicao-de-agente/novo"
                    editUrlFn={(i: EntityItem) => `/agente/${i.id}/editar`}
                    viewUrlFn={(i: EntityItem) => `/agente/${i.id}/info`} />

                <EntitySection title="Meus espaços" icon={HomeIcon} items={spaces} color="#00a76f"
                    newUrl="/edicao-de-espaco/novo"
                    editUrlFn={(i: EntityItem) => i.editUrl ?? `/edicao-de-espaco/${i.id}`}
                    viewUrlFn={(i: EntityItem) => `/espaco/${i.id}/info`} />

                <EntitySection title="Meus eventos" icon={CalendarIcon} items={events} color="#b45309"
                    newUrl="/edicao-de-evento/novo"
                    editUrlFn={(i: EntityItem) => i.editUrl ?? `/edicao-de-evento/${i.id}`}
                    viewUrlFn={(i: EntityItem) => `/evento/${i.id}/info`} />

                <EntitySection title="Meus editais" icon={DocumentTextIcon} items={opps} color="#7c3aed"
                    newUrl="/gestao-de-oportunidade/novo"
                    editUrlFn={(i: EntityItem) => i.editUrl ?? `/gestao-de-oportunidade/${i.id}`}
                    viewUrlFn={(i: EntityItem) => `/oportunidade/${i.id}`} />
            </div>
        </div>
    );
}
