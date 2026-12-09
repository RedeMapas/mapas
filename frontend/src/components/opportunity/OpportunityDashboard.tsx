import { useState } from 'react';
import { Card, Title, Text, TabGroup, TabList, Tab, TabPanels, TabPanel } from '@tremor/react';
import { ClipboardDocumentCheckIcon, ChartBarIcon, UsersIcon } from '@heroicons/react/24/outline';
import type { DashboardData } from './types';
import KpiSection from './KpiSection';
import RegistrationsTable from './RegistrationsTable';
import EvaluationsChart from './EvaluationsChart';
import EvaluatorsPanel from './EvaluatorsPanel';

interface Props {
    data: DashboardData;
}

export default function OpportunityDashboard({ data }: Props) {
    const { opportunity, registrations, evaluations, committee } = data;
    const [tabIndex, setTabIndex] = useState(0);

    const parseDate = (val: any) => {
        if (!val) return null;
        const str = typeof val === 'object' ? val.date : val;
        return str ? new Date(str) : null;
    };

    const isOpen = () => {
        const now = new Date();
        const from = parseDate(opportunity.registrationFrom);
        const to = parseDate(opportunity.registrationTo);
        return (!from || now >= from) && (!to || now <= to);
    };

    const formatDate = (val: any) => {
        const d = parseDate(val);
        if (!d) return '—';
        return d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' });
    };

    return (
        <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
            <nav className="text-sm text-gray-500 mb-6 flex gap-2 items-center">
                <a href="/" className="text-[#0056c8] hover:underline">Início</a>
                <span>/</span>
                <a href="/entidades" className="text-[#0056c8] hover:underline">Editais</a>
                <span>/</span>
                <span className="font-semibold text-gray-700 truncate max-w-[240px]">{opportunity.name}</span>
            </nav>

            <Card className="mb-6">
                <div className="flex items-center gap-3 mb-2">
                    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${isOpen() ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'}`}>
                        {isOpen() ? 'Inscrições abertas' : 'Encerrado'}
                    </span>
                </div>
                <Title className="text-2xl text-[#0056c8]">{opportunity.name}</Title>
                {opportunity.shortDescription && (
                    <Text className="mt-1 text-gray-600">{opportunity.shortDescription}</Text>
                )}
                <div className="mt-3 flex gap-6 text-sm text-gray-500">
                    {opportunity.type?.name && <span>Tipo: {opportunity.type.name}</span>}
                    <span>Inscrições: {formatDate(opportunity.registrationFrom)} — {formatDate(opportunity.registrationTo)}</span>
                    {opportunity.ownerEntity?.name && (
                        <span>Promovido por: <a href={`/agente/${opportunity.ownerEntity.id}/info`} className="text-[#0056c8] hover:underline">{opportunity.ownerEntity.name}</a></span>
                    )}
                </div>
            </Card>

            <KpiSection registrations={registrations} evaluations={evaluations} committee={committee} />

            <div className="mt-8">
                <TabGroup index={tabIndex} onIndexChange={setTabIndex}>
                    <TabList>
                        <Tab icon={ClipboardDocumentCheckIcon}>Inscrições</Tab>
                        <Tab icon={ChartBarIcon}>Avaliações</Tab>
                        <Tab icon={UsersIcon}>Avaliadores</Tab>
                    </TabList>
                    <TabPanels>
                        <TabPanel>
                            <RegistrationsTable registrations={registrations} opportunityId={opportunity.id} />
                        </TabPanel>
                        <TabPanel>
                            <EvaluationsChart evaluations={evaluations} registrations={registrations} />
                        </TabPanel>
                        <TabPanel>
                            <EvaluatorsPanel committee={committee} evaluations={evaluations} />
                        </TabPanel>
                    </TabPanels>
                </TabGroup>
            </div>
        </div>
    );
}
