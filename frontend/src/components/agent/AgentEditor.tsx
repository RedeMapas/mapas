import { useState, useEffect } from 'react';
import { Card, Title, Text, Flex } from '@tremor/react';
import { UserCircleIcon } from '@heroicons/react/24/outline';

interface Props {
    agentId: string;
}

interface AgentData {
    id: number;
    name: string;
    shortDescription?: string;
    longDescription?: string;
    type?: { id: number; name: string } | null;
    status: number;
    currentUserPermissions?: { modify: boolean };
}

export default function AgentEditor({ agentId }: Props) {
    const [loading, setLoading] = useState(true);
    const [forbidden, setForbidden] = useState(false);
    const [notFound, setNotFound] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [agent, setAgent] = useState<AgentData | null>(null);
    const [name, setName] = useState('');
    const [shortDesc, setShortDesc] = useState('');
    const [longDesc, setLongDesc] = useState('');
    const [saving, setSaving] = useState(false);
    const [successMsg, setSuccessMsg] = useState('');
    const [fieldError, setFieldError] = useState('');

    useEffect(() => {
        loadAgent();
    }, [agentId]);

    async function loadAgent() {
        setLoading(true);
        try {
            const res = await fetch(`/agente/${agentId}/single?@select=id,name,shortDescription,longDescription,type,status,currentUserPermissions`, {
                credentials: 'same-origin',
            });
            if (res.status === 401 || res.status === 403) { setForbidden(true); setLoading(false); return; }
            if (res.status === 404) { setNotFound(true); setLoading(false); return; }
            if (!res.ok) { setErrorMsg(`Erro ao carregar (HTTP ${res.status})`); setLoading(false); return; }
            const data = await res.json();
            if (data?.error) { setNotFound(true); setLoading(false); return; }
            if (!data?.currentUserPermissions?.modify) { setForbidden(true); setLoading(false); return; }
            setAgent(data);
            setName(data.name ?? '');
            setShortDesc(data.shortDescription ?? '');
            setLongDesc(data.longDescription ?? '');
            setLoading(false);
        } catch {
            setErrorMsg('Não foi possível conectar ao servidor.');
            setLoading(false);
        }
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setSuccessMsg('');
        setErrorMsg('');
        setFieldError('');
        if (!name.trim()) { setFieldError('O nome é obrigatório.'); return; }
        setSaving(true);
        try {
            const res = await fetch(`/agente/${agentId}/single`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'same-origin',
                body: JSON.stringify({ name: name.trim(), shortDescription: shortDesc.trim(), longDescription: longDesc.trim() }),
            });
            if (res.status === 401 || res.status === 403) { setErrorMsg('Sem permissão.'); return; }
            if (!res.ok) {
                let msg = `Erro ao salvar (HTTP ${res.status}).`;
                try { const j = await res.json(); if (j?.error) msg = j.error; else if (j?.message) msg = j.message; } catch {}
                setErrorMsg(msg);
                return;
            }
            setSuccessMsg('Alterações salvas com sucesso.');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } catch {
            setErrorMsg('Não foi possível conectar ao servidor.');
        } finally {
            setSaving(false);
        }
    }

    if (loading) {
        return (
            <div className="flex flex-col items-center gap-4 py-24 text-gray-400">
                <div className="w-8 h-8 border-2 border-[#0056c8] border-t-transparent rounded-full animate-spin" />
                <p>Carregando dados do agente…</p>
            </div>
        );
    }

    if (forbidden) {
        return (
            <div className="flex flex-col items-center py-24 text-center">
                <p className="text-5xl mb-4">🔒</p>
                <h1 className="text-2xl font-bold text-gray-900">Acesso restrito</h1>
                <p className="text-gray-500 mt-2">Você precisa estar autenticado para editar este agente.</p>
                <a href={`/auth/login?next=/agente/${agentId}/editar`} className="inline-flex items-center gap-1.5 text-sm font-semibold bg-[#0056c8] text-white px-4 py-2 rounded-md mt-6 hover:bg-[#004aa0] no-underline">Fazer login</a>
            </div>
        );
    }

    if (notFound) {
        return (
            <div className="flex flex-col items-center py-24 text-center">
                <p className="text-5xl mb-4">🔍</p>
                <h1 className="text-2xl font-bold text-gray-900">Agente não encontrado</h1>
                <p className="text-gray-500 mt-2">O agente com ID <strong>{agentId}</strong> não existe ou foi removido.</p>
                <a href="/entidades" className="inline-flex items-center gap-1.5 text-sm font-semibold border-2 border-[#0056c8] text-[#0056c8] px-4 py-2 rounded-md mt-6 hover:bg-[#0056c8]/5 no-underline">← Voltar</a>
            </div>
        );
    }

    if (errorMsg && !agent) {
        return (
            <div className="flex flex-col items-center py-24 text-center">
                <p className="text-5xl mb-4">⚠️</p>
                <h1 className="text-2xl font-bold text-gray-900">Erro ao carregar</h1>
                <p className="text-gray-500 mt-2">{errorMsg}</p>
                <div className="flex gap-3 mt-6">
                    <button onClick={() => window.location.reload()} className="inline-flex items-center gap-1.5 text-sm font-semibold bg-[#0056c8] text-white px-4 py-2 rounded-md hover:bg-[#004aa0]">Tentar novamente</button>
                    <a href="/entidades" className="inline-flex items-center gap-1.5 text-sm font-semibold border-2 border-[#0056c8] text-[#0056c8] px-4 py-2 rounded-md hover:bg-[#0056c8]/5 no-underline">← Voltar</a>
                </div>
            </div>
        );
    }

    return (
        <div className="py-8">
            <nav className="text-sm text-gray-500 mb-6 flex gap-2 items-center">
                <a href="/" className="text-[#0056c8] hover:underline">Início</a>
                <span>/</span>
                <a href="/entidades" className="text-[#0056c8] hover:underline">Entidades</a>
                <span>/</span>
                <span className="font-semibold text-gray-700">{agent?.name ?? 'Editar agente'}</span>
            </nav>

            <Card className="mb-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0056c8]">Agente</p>
                <h1 className="text-xl md:text-2xl font-bold text-[#0056c8] mt-1">{agent?.name ?? ''}</h1>
                {agent?.type?.name && <span className="text-sm text-gray-500 font-semibold">{agent.type.name}</span>}
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6 items-start">
                <Card>
                    <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400 border-b border-gray-200 pb-3 mb-6">Informações básicas</h2>

                    {successMsg && <div className="rounded-lg bg-emerald-50 text-emerald-700 p-4 mb-4">{successMsg}</div>}
                    {errorMsg && <div className="rounded-lg bg-red-50 text-red-700 p-4 mb-4">{errorMsg}</div>}

                    <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                        <div>
                            <label htmlFor="field-name" className="block text-sm font-bold text-gray-700 mb-1">
                                Nome <span className="text-red-600">*</span>
                            </label>
                            <input
                                id="field-name"
                                type="text"
                                required
                                maxLength={255}
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className={`w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0056c8] ${fieldError ? 'border-red-500' : 'border-gray-300'}`}
                            />
                            {fieldError && <p className="text-red-600 text-sm font-semibold mt-1">{fieldError}</p>}
                        </div>

                        <div>
                            <label htmlFor="field-short" className="block text-sm font-bold text-gray-700 mb-1">
                                Descrição curta
                                <span className="text-gray-400 font-normal ml-2">máx. 400 caracteres</span>
                            </label>
                            <textarea
                                id="field-short"
                                maxLength={400}
                                rows={3}
                                value={shortDesc}
                                onChange={(e) => setShortDesc(e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0056c8]"
                            />
                            <span className="text-right text-xs text-gray-400 mt-1 block">{shortDesc.length}/400</span>
                        </div>

                        <div>
                            <label htmlFor="field-long" className="block text-sm font-bold text-gray-700 mb-1">
                                Descrição completa
                            </label>
                            <textarea
                                id="field-long"
                                rows={10}
                                value={longDesc}
                                onChange={(e) => setLongDesc(e.target.value)}
                                className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#0056c8]"
                            />
                        </div>

                        <div className="flex gap-3 flex-wrap pt-4 border-t border-gray-200">
                            <button
                                type="submit"
                                disabled={saving}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold bg-[#0056c8] text-white px-4 py-2 rounded-md hover:bg-[#004aa0] disabled:opacity-50"
                            >
                                {saving ? 'Salvando…' : 'Salvar alterações'}
                            </button>
                            <a href={`/agente/${agentId}/info`} className="inline-flex items-center gap-1.5 text-sm font-semibold border-2 border-[#0056c8] text-[#0056c8] px-4 py-2 rounded-md hover:bg-[#0056c8]/5 no-underline">Cancelar</a>
                        </div>
                    </form>
                </Card>

                <aside>
                    <Card className="sticky top-20">
                        <div className="flex flex-col gap-3">
                            <h2 className="text-xs font-bold uppercase tracking-wider text-gray-400">Sobre este agente</h2>
                            <dl className="space-y-2">
                                <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">ID</dt>
                                <dd className="text-sm font-semibold">#{agentId}</dd>
                                {agent?.type?.name && (
                                    <>
                                        <dt className="text-xs font-bold uppercase tracking-wider text-gray-400">Tipo</dt>
                                        <dd className="text-sm font-semibold">{agent.type.name}</dd>
                                    </>
                                )}
                            </dl>
                            <a href={`/agente/${agentId}/info`} target="_blank" rel="noopener" className="text-sm font-semibold text-[#0056c8] hover:underline no-underline">Ver página pública ↗</a>
                        </div>
                    </Card>
                </aside>
            </div>
        </div>
    );
}
