import { Card, Metric, Text, Flex, Grid } from '@tremor/react';
import { ClipboardDocumentCheckIcon, CheckCircleIcon, XCircleIcon, ClockIcon } from '@heroicons/react/24/outline';
import type { Registration, Evaluation, CommitteeMember } from './types';

interface Props {
    registrations: Registration[];
    evaluations: Evaluation[];
    committee: CommitteeMember[];
}

export default function KpiSection({ registrations, evaluations, committee }: Props) {
    const total = registrations.length;
    const approved = registrations.filter(r =>
        r.consolidatedResult === 'Aprovado' || r.consolidatedResult === 'Habilitado'
    ).length;
    const rejected = registrations.filter(r =>
        r.consolidatedResult === 'Reprovado' || r.consolidatedResult === 'Desabilitado' || r.consolidatedResult === 'Não habilitado'
    ).length;
    const evalCompleted = evaluations.filter(e => e.status === 1).length;
    const evalTotal = total * committee.length;
    const evalProgress = evalTotal > 0 ? Math.round((evalCompleted / evalTotal) * 100) : 0;

    return (
        <Grid numItemsSm={2} numItemsLg={4} className="gap-4 mt-6">
            <Card>
                <Flex alignItems="center" justifyContent="start" className="gap-3">
                    <ClipboardDocumentCheckIcon className="w-8 h-8 text-[#0056c8]" />
                    <div>
                        <Text className="text-gray-500">Total de inscrições</Text>
                        <Metric className="text-[#0056c8]">{total}</Metric>
                    </div>
                </Flex>
            </Card>
            <Card>
                <Flex alignItems="center" justifyContent="start" className="gap-3">
                    <CheckCircleIcon className="w-8 h-8 text-emerald-600" />
                    <div>
                        <Text className="text-gray-500">Aprovados</Text>
                        <Metric className="text-emerald-600">{approved}</Metric>
                    </div>
                </Flex>
            </Card>
            <Card>
                <Flex alignItems="center" justifyContent="start" className="gap-3">
                    <XCircleIcon className="w-8 h-8 text-red-600" />
                    <div>
                        <Text className="text-gray-500">Reprovados</Text>
                        <Metric className="text-red-600">{rejected}</Metric>
                    </div>
                </Flex>
            </Card>
            <Card>
                <Flex alignItems="center" justifyContent="start" className="gap-3">
                    <ClockIcon className="w-8 h-8 text-amber-600" />
                    <div>
                        <Text className="text-gray-500">Progresso avaliações</Text>
                        <Metric className="text-amber-600">{evalProgress}%</Metric>
                    </div>
                </Flex>
            </Card>
        </Grid>
    );
}
