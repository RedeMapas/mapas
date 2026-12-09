import { useState } from 'react';
import { Card, Title, Table, TableBody, TableCell, TableHead, TableHeaderCell, TableRow, TextInput } from '@tremor/react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import StatusBadge from '../ui/StatusBadge';
import type { Registration } from './types';

interface Props {
    registrations: Registration[];
    opportunityId: number;
}

export default function RegistrationsTable({ registrations, opportunityId }: Props) {
    const [search, setSearch] = useState('');

    const filtered = registrations.filter(r => {
        if (!search) return true;
        const name = r.agent?.name?.toLowerCase() ?? '';
        const num = r.number?.toLowerCase() ?? '';
        return name.includes(search.toLowerCase()) || num.includes(search.toLowerCase());
    });

    return (
        <Card className="mt-4">
            <div className="flex items-center justify-between mb-4">
                <Title className="text-lg">Inscrições ({registrations.length})</Title>
                <TextInput
                    icon={MagnifyingGlassIcon}
                    placeholder="Buscar por nome ou número..."
                    value={search}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
                    className="max-w-xs"
                />
            </div>
            <Table>
                <TableHead>
                    <TableRow>
                        <TableHeaderCell>Nº</TableHeaderCell>
                        <TableHeaderCell>Proponente</TableHeaderCell>
                        <TableHeaderCell>Categoria</TableHeaderCell>
                        <TableHeaderCell>Status</TableHeaderCell>
                        <TableHeaderCell>Resultado</TableHeaderCell>
                        <TableHeaderCell>Data</TableHeaderCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {filtered.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={6} className="text-center text-gray-400 py-8">
                                Nenhuma inscrição encontrada.
                            </TableCell>
                        </TableRow>
                    ) : (
                        filtered.map((reg) => (
                            <TableRow key={reg.id}>
                                <TableCell className="font-mono text-sm">{reg.number ?? reg.id}</TableCell>
                                <TableCell>
                                    <a
                                        href={`/agente/${reg.agent?.id}/info`}
                                        className="text-[#0056c8] hover:underline font-semibold"
                                    >
                                        {reg.agent?.name ?? '—'}
                                    </a>
                                </TableCell>
                                <TableCell className="text-sm text-gray-600">{reg.category ?? '—'}</TableCell>
                                <TableCell><StatusBadge status={reg.status} size="xs" /></TableCell>
                                <TableCell className="text-sm font-semibold">{reg.consolidatedResult ?? '—'}</TableCell>
                                <TableCell className="text-sm text-gray-500">
                                    {reg.createTimestamp
                                        ? new Date(reg.createTimestamp).toLocaleDateString('pt-BR')
                                        : '—'}
                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>
        </Card>
    );
}
