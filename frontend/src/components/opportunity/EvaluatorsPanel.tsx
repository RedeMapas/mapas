import { Card, Title, BarList, Badge, Text, Flex } from '@tremor/react';
import { UserIcon } from '@heroicons/react/24/outline';
import type { CommitteeMember, Evaluation } from './types';

interface Props {
    committee: CommitteeMember[];
    evaluations: Evaluation[];
}

export default function EvaluatorsPanel({ committee, evaluations }: Props) {
    const getEvaluatorStats = (userId: number) => {
        const evals = evaluations.filter(e => e.valuer?.id === userId);
        const completed = evals.filter(e => e.status === 1).length;
        return { total: evals.length, completed };
    };

    const barData = committee.map(member => {
        const stats = getEvaluatorStats(member.user);
        return {
            name: member.name,
            value: stats.completed,
        };
    });

    return (
        <Card className="mt-4">
            <Title className="text-lg mb-4">Comissão avaliadora ({committee.length} membros)</Title>
            {committee.length === 0 ? (
                <Text className="text-gray-400 py-8 text-center">Nenhum avaliador designado.</Text>
            ) : (
                <div className="space-y-4">
                    <BarList data={barData} valueFormatter={(v: number) => `${v} avaliações`} />
                    <div className="mt-6 space-y-3">
                        {committee.map(member => {
                            const stats = getEvaluatorStats(member.user);
                            return (
                                <Flex key={member.id} alignItems="center" justifyContent="between" className="gap-4">
                                    <Flex alignItems="center" justifyContent="start" className="gap-2">
                                        <UserIcon className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm font-semibold text-gray-700">{member.name}</span>
                                    </Flex>
                                    <div className="flex items-center gap-2">
                                        <Text className="text-xs text-gray-500">{stats.completed} avaliadas</Text>
                                        <Badge size="xs" color={stats.completed > 0 ? 'emerald' : 'gray'}>
                                            {stats.completed > 0 ? 'Ativo' : 'Pendente'}
                                        </Badge>
                                    </div>
                                </Flex>
                            );
                        })}
                    </div>
                </div>
            )}
        </Card>
    );
}
