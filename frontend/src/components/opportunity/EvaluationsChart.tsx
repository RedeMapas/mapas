import { Card, Title, Grid, BarChart, DonutChart, Text } from '@tremor/react';
import type { Registration, Evaluation } from './types';

interface Props {
    evaluations: Evaluation[];
    registrations: Registration[];
}

export default function EvaluationsChart({ evaluations, registrations }: Props) {
    const resultMap: Record<string, number> = {};
    registrations.forEach(r => {
        const result = r.consolidatedResult ?? 'Pendente';
        resultMap[result] = (resultMap[result] ?? 0) + 1;
    });
    const resultData = Object.entries(resultMap).map(([name, value]) => ({ name, value }));

    const valuerMap: Record<string, number> = {};
    evaluations.forEach(e => {
        const name = e.valuer?.name ?? 'Desconhecido';
        valuerMap[name] = (valuerMap[name] ?? 0) + 1;
    });
    const valuerData = Object.entries(valuerMap).map(([name, Avaliacoes]) => ({ name, Avaliacoes }));

    return (
        <Grid numItemsLg={2} className="gap-4 mt-4">
            <Card>
                <Title className="text-lg mb-4">Distribuição de resultados</Title>
                {resultData.length > 0 ? (
                    <DonutChart
                        data={resultData}
                        category="value"
                        index="name"
                        colors={['emerald', 'red', 'amber', 'blue', 'gray']}
                        className="h-64"
                    />
                ) : (
                    <Text className="text-gray-400 py-8 text-center">Sem dados de resultado.</Text>
                )}
            </Card>
            <Card>
                <Title className="text-lg mb-4">Avaliações por membro</Title>
                {valuerData.length > 0 ? (
                    <BarChart
                        data={valuerData}
                        index="name"
                        categories={['Avaliacoes']}
                        colors={['blue']}
                        className="h-64"
                    />
                ) : (
                    <Text className="text-gray-400 py-8 text-center">Sem dados de avaliação.</Text>
                )}
            </Card>
        </Grid>
    );
}
