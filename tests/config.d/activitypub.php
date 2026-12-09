<?php
/**
 * ActivityPub desligado na suíte de testes.
 *
 * Os hooks do plugin enfileiram um job RecordActivity ("now") a cada criação/atualização
 * de Opportunity, Registration, Event etc. Testes do upstream que drenam a fila com um
 * limite de jobs (ex.: ExecutionTermNotificationTest::runJobs, 10 jobs) ficam sem
 * orçamento para o job que verificam. Os testes do próprio plugin (tests/src/ActivityPub)
 * exercitam builders/middleware/backfill diretamente e têm o mesmo resultado com o
 * plugin ligado ou desligado.
 */
return [
    'activitypub.enabled' => false,
];
