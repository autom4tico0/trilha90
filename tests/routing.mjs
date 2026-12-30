import assert from "node:assert/strict";
import test from "node:test";
import { plan, roles } from "../harness/routing.mjs";

const tool = {
  id: "local-tests", kind: "tool", available: true, source: "local-capability-catalog",
  roles: ["AG08", "AG14"],
};
const model = {
  id: "observed-model", kind: "model", available: true, source: "runtime-catalog",
  roles: ["AG03", "AG08", "AG12"], competence: "high", levels: ["xhigh", "high", "medium", "low"],
  contextWindow: 32768, tokenEstimate: 300,
};
const task = { id: "build", role: "AG03", objective: "Planejar a correção" };
const policy = { allowDelegation: true, slots: 2, allowedPaths: ["harness", "tests"] };

function decisions(tasks, options = {}) {
  return plan({ tasks, capabilities: [tool, model], policy, ...options }).decisions;
}

test("catálogo permanente de 14 papéis, separado das capacidades disponíveis", () => {
  assert.equal(Object.keys(roles).length, 14);
  assert.equal(roles.AG03.preferredFamily, "sol");
  assert.equal(roles.AG12.initialLevel, "xhigh");
  assert.ok(Object.isFrozen(roles.AG03));

  const report = plan({ tasks: [task], capabilities: [], policy });
  assert.deepEqual(report, {
    kind: "routing-plan", mode: "recommendation",
    decisions: [{
      taskId: "build", status: "blocked", reason: "no-eligible-capability",
      alternatives: [{ action: "refresh-catalog-or-return-to-orchestrator" }],
    }],
  });
});

test("verificações objetivas usam ferramenta local mesmo com zero vagas de agentes", () => {
  const [result] = decisions([{ ...task, role: "AG08", deterministic: true }], { policy: {} });
  assert.equal(result.status, "recommended");
  assert.equal(result.reason, "deterministic-first");
  assert.equal(result.recommendation.capabilityId, "local-tests");
  assert.equal(result.recommendation.estimates.tokens, 0);
  assert.equal(result.depth, 0);
  assert.equal(result.strategy, "bottom-up");
  assert.equal(Object.hasOwn(result, "executionId"), false);
});

test("riscos altos usam rota top-down e respeitam níveis expostos e autorizados", () => {
  const [result] = decisions([{ ...task, role: "AG08", deterministic: true, risk: "critical" }], {
    policy: { ...policy, allowedLevels: ["high", "medium"] },
  });
  assert.equal(result.strategy, "top-down");
  assert.equal(result.recommendation.capabilityId, model.id);
  assert.equal(result.recommendation.level, "high");
  assert.equal(result.handoff.approval, "independent-review-required");

  const [blocked] = decisions([{ ...task, complexity: "high" }], {
    policy: { ...policy, allowedLevels: ["medium"] },
  });
  assert.equal(blocked.reason, "no-eligible-capability");
});

test("autorização de delegação, nível padrão e disponibilidade são explícitos", () => {
  assert.equal(decisions([task], { policy: {} })[0].reason, "delegation-unauthorized");
  assert.equal(decisions([task], { capabilities: [{ ...model, available: false }] })[0].reason,
    "no-eligible-capability");
  const [runtimeDefault] = decisions([task], { capabilities: [{ ...model, levels: [] }] });
  assert.equal(runtimeDefault.recommendation.level, null);
  assert.equal(runtimeDefault.recommendation.source, model.source);
  assert.equal(runtimeDefault.recommendation.estimates.cost, null);
  const [minimal] = decisions([task], { capabilities: [{ ...model, levels: ["minimal"] }] });
  assert.equal(minimal.recommendation.level, "minimal");
});

test("custo, histórico de qualidade e capacidade mínima mudam a escolha", () => {
  const affordable = { ...model, id: "affordable", cost: 3, durationMs: 700, competence: "medium" };
  const expensive = { ...model, id: "expensive", cost: 10, durationMs: 300 };
  const underqualified = { ...model, id: "underqualified", cost: 1, competence: "low" };
  const catalog = { capabilities: [expensive, underqualified, affordable] };
  const [result] = decisions([{ ...task, uncertainty: "medium" }], catalog);
  assert.equal(result.recommendation.capabilityId, "affordable");
  assert.deepEqual(result.alternatives.map(candidate => candidate.capabilityId), ["expensive"]);
  assert.equal(result.recommendation.estimates.cost, 3);

  const [complex] = decisions([{ ...task, uncertainty: "high" }], catalog);
  assert.equal(complex.recommendation.capabilityId, "expensive");

  const [quality] = decisions([task], {
    capabilities: [
      { ...affordable, quality: { accepted: 7, total: 10, source: "report-1" } },
      { ...expensive, quality: { accepted: 10, total: 10, source: "report-2" } },
    ],
  });
  assert.equal(quality.recommendation.capabilityId, "expensive");
  assert.equal(quality.recommendation.quality.source, "report-2");
});

test("falha de qualidade eleva raciocínio apenas para nível realmente habilitado", () => {
  const history = [{ capabilityId: model.id, level: "medium", outcome: "quality", evidenceRef: "review-1" }];
  const capabilities = [{ ...model, levels: ["xhigh", "medium"], canChangeLevel: true }];
  const [result] = decisions([{ ...task, history }], { capabilities });
  assert.equal(result.recommendation.level, "xhigh");
  assert.equal(result.recommendation.adjustment, "internal");
  assert.equal(result.handoff.previousAttemptRef, "review-1");
  const [transfer] = decisions([{ ...task, history }], { capabilities: [{ ...capabilities[0], canChangeLevel: false }] });
  assert.equal(transfer.recommendation.adjustment, "transfer");
});

test("falhas e resultados aceitos permitem ajuste ascendente, horizontal e descendente", () => {
  const [ascending] = decisions([{
    ...task, role: "AG08", deterministic: true,
    history: [{ capabilityId: tool.id, outcome: "quality", evidenceRef: "failed-test" }],
  }]);
  assert.equal(ascending.recommendation.adjustment, "ascending");
  const [horizontal] = decisions([{
    ...task, alternateRoles: ["AG08"],
    history: [{ capabilityId: "past-model", role: "AG03", outcome: "specialty", evidenceRef: "review" }],
  }]);
  assert.equal(horizontal.recommendation.role, "AG08");
  assert.equal(horizontal.recommendation.adjustment, "horizontal");
  const [descending] = decisions([{
    ...task, role: "AG08", deterministic: true,
    history: [{ capabilityId: model.id, outcome: "accepted", evidenceRef: "accepted-plan" }],
  }]);
  assert.equal(descending.recommendation.adjustment, "descending");
});

test("checkpoint limita tentativas e preserva referências sem copiar histórico", () => {
  const history = [
    { capabilityId: model.id, outcome: "transient", evidenceRef: "first-failure" },
    { capabilityId: model.id, outcome: "quality", evidenceRef: "second-failure" },
  ];
  const [result] = decisions([{ ...task, history, contextRefs: ["source", "source"] }], {
    policy: { ...policy, maxAttempts: 2 },
  });
  assert.equal(result.status, "checkpoint");
  assert.equal(result.reason, "attempt-limit");
  assert.equal(result.checkpoint.attempts, 2);
  assert.deepEqual(result.checkpoint.handoff.contextRefs, ["source"]);
  assert.equal(result.checkpoint.handoff.previousAttemptRef, "second-failure");
  assert.doesNotMatch(JSON.stringify(result), /first-failure/u);
});

test("orçamento da missão desconta uso informado e estimativas selecionadas", () => {
  const [first, second] = decisions([task, { ...task, id: "second" }], {
    policy: { ...policy, tokenBudget: 800 }, state: { usedTokens: 250 },
  });
  assert.equal(first.status, "recommended");
  assert.equal(second.reason, "budget-or-context-limit");
  assert.equal(second.checkpoint.remainingTokens, 250);
  assert.equal(decisions([{ ...task, tokenBudget: 450, usedTokens: 200 }])[0].status, "checkpoint");

  const [unknown] = decisions([task], {
    capabilities: [{ ...model, tokenEstimate: undefined }],
    policy: { ...policy, tokenBudget: 800 },
  });
  assert.equal(unknown.status, "checkpoint");
});

test("contexto inclui margem para a janela nativa e requer estimativa conhecida quando informado", () => {
  const [fits] = decisions([{ ...task, contextTokens: 600 }], {
    capabilities: [{ ...model, contextWindow: 1200 }],
  });
  assert.equal(fits.recommendation.estimates.tokens, 900);
  for (const capability of [
    { ...model, contextWindow: 1000 },
    { ...model, contextWindow: undefined },
    { ...model, tokenEstimate: undefined },
  ]) {
    const [result] = decisions([{ ...task, contextTokens: 600 }], { capabilities: [capability] });
    assert.equal(result.status, "checkpoint");
  }
});

test("uma falha de contexto exige contexto reduzido ou nova capacidade", () => {
  const history = [{ capabilityId: model.id, outcome: "context", contextTokens: 600, evidenceRef: "run-1" }];
  assert.equal(decisions([{ ...task, history, contextTokens: 600 }])[0].status, "checkpoint");
  assert.equal(decisions([{ ...task, history, contextTokens: 500 }])[0].status, "recommended");
  const [rerouted] = decisions([{ ...task, history, contextTokens: 600 }], {
    capabilities: [model, { ...model, id: "observed-alternative" }],
  });
  assert.equal(rerouted.recommendation.capabilityId, "observed-alternative");
});

test("tarefas dependentes só avançam depois de um resultado declarado pelo chamador", () => {
  const next = { ...task, id: "next", dependsOn: [task.id] };
  const [first, pending] = decisions([task, next]);
  assert.equal(first.status, "recommended");
  assert.equal(pending.reason, "dependencies-pending");
  assert.deepEqual(pending.dependencies, ["build"]);

  const [completed, ready] = decisions([task, next], {
    state: { completed: [{ taskId: task.id, evidenceRef: "validated/local/emit.json" }] },
  });
  assert.equal(completed.reason, "caller-record");
  assert.deepEqual(ready.handoff.dependencies, [{ taskId: task.id, evidenceRef: "validated/local/emit.json" }]);
});

test("ciclos simples e compostos são bloqueados sem atrasar trabalho independente", () => {
  const [a, b, c, self, independent] = decisions([
    { ...task, id: "a", dependsOn: ["b", "c"] },
    { ...task, id: "b", dependsOn: ["a"] },
    { ...task, id: "c", dependsOn: ["b"] },
    { ...task, id: "self", parentId: "self" },
    task,
  ]);
  assert.deepEqual([a.reason, b.reason, c.reason, self.reason], Array(4).fill("dependency-cycle"));
  assert.equal(independent.status, "recommended");
});

test("slots totais incluem agentes ativos e recomendações da mesma rodada", () => {
  const [active, first, blocked, verify] = decisions([
    task, { ...task, id: "first" }, { ...task, id: "second" },
    { ...task, id: "verify", role: "AG08", deterministic: true },
  ], {
    state: { active: [{ taskId: task.id, actorId: "running-actor" }] },
  });
  assert.equal(active.status, "active");
  assert.equal(first.status, "recommended");
  assert.equal(blocked.reason, "slots-unavailable");
  assert.equal(verify.reason, "deterministic-first");
});

test("subdelegação exige superior ativo, limite de profundidade e escopo herdado", () => {
  const root = { ...task, paths: ["harness"] };
  const child = { ...task, id: "child", parentId: root.id, paths: ["harness/a.mjs"] };
  const tooDeep = { ...task, id: "too-deep", parentId: child.id, paths: child.paths };
  const outside = { ...task, id: "outside", parentId: root.id, paths: ["tests/a.mjs"] };
  const [active, levelTwo, levelThree, overScope] = decisions([root, child, tooDeep, outside], {
    state: { active: [{ taskId: root.id, paths: [] }] },
  });
  assert.equal(active.status, "active");
  assert.equal(levelTwo.depth, 2);
  assert.equal(levelThree.reason, "depth-limit");
  assert.equal(overScope.reason, "path-outside-scope");
  assert.equal(decisions([root, child])[1].reason, "parent-not-active");
  assert.equal(decisions([root, child], {
    policy: { ...policy, maxDepth: 1 }, state: { active: [{ taskId: root.id, paths: [] }] },
  })[1].reason, "depth-limit");
});

test("arquivos e diretórios se sobrepõem somente no mesmo isolamento conhecido", () => {
  const [first, conflict, isolated, unknown] = decisions([
    { ...task, paths: ["harness"] },
    { ...task, id: "conflict", paths: ["harness/child.mjs"] },
    { ...task, id: "isolated", paths: ["harness/child.mjs"], isolation: "worker" },
    { ...task, id: "unknown", isolation: "unknown-worktree" },
  ], { policy: { ...policy, isolations: ["worker"] } });
  assert.equal(first.status, "recommended");
  assert.equal(conflict.reason, "paths-in-use");
  assert.equal(isolated.status, "recommended");
  assert.equal(unknown.reason, "isolation-unavailable");
});

test("revisão independente usa a identidade declarada do executor original", () => {
  const review = { ...task, id: "review", role: "AG12", reviewOf: task.id };
  const state = { completed: [{ taskId: task.id, evidenceRef: "local-commit", actorId: "executor" }] };
  const [, result] = decisions([task, review], {
    state, capabilities: [
      { ...model, actorId: "executor", cost: 1 },
      { ...model, id: "audit", actorId: "reviewer", cost: 2 },
    ],
  });
  assert.equal(result.recommendation.capabilityId, "audit");
  assert.equal(result.recommendation.excludedActorId, "executor");
  assert.equal(result.recommendation.actorId, "reviewer");
  assert.equal(decisions([task, review], {
    state: { completed: [{ taskId: task.id, evidenceRef: "local-commit" }] },
  })[1].reason, "reviewer-independence-unknown");
});

test("valida tipos, identificadores, chaves repetidas, travessia e tamanho de contexto", () => {
  assert.throws(() => plan(null), TypeError);
  assert.throws(() => decisions([task, task]), /identificadores repetidos/u);
  assert.throws(() => decisions([{ ...task, id: "bad id" }]), /identificador inválido/u);
  assert.throws(() => decisions([{ ...task, paths: ["harness/../private"] }]), /caminho relativo/u);
  assert.throws(() => decisions([{ ...task, paths: ["harness\\private"] }]), /caminho relativo/u);
  assert.throws(() => decisions([{ ...task, paths: ["harness/*"] }]), /caminho relativo/u);
  assert.throws(() => decisions([task], { policy: { slots: "2" } }), /policy\.slots/u);
  assert.throws(() => decisions([task], { policy: { maxDepth: 3 } }), /policy\.maxDepth/u);
  assert.throws(() => decisions([task], { capabilities: [{ ...model, levels: ["imaginary"] }] }), /levels/u);

  const paragraphs = Array.from({ length: 16 }, (_, index) => `${index}-${"á".repeat(237)}`);
  assert.throws(() => decisions([{ ...task, constraints: paragraphs, acceptance: paragraphs }]), /8192 bytes/u);
});

test("planejamento é reproduzível e os caminhos e critérios vêm da entrada autorizada", () => {
  const work = {
    ...task, paths: ["harness/routing.mjs"], scope: "Planejador local", identifiers: { mission: "OR01", section: "S10" },
    constraints: ["Ambiente local"], acceptance: ["Aceitar arquivo válido"], tests: ["node --test"],
    expectedEvidence: ["saída do teste"], returnFormat: "JSON",
  };
  const input = { capabilities: [tool, model], tasks: [work], policy };
  const before = structuredClone(input);
  const [result] = plan(input).decisions;
  assert.deepEqual(input, before);
  assert.deepEqual(plan(input).decisions, [result]);
  assert.deepEqual(result.handoff.authorizedPaths, work.paths);
  assert.deepEqual(result.handoff.identifiers, work.identifiers);
  assert.deepEqual(result.handoff.acceptance, work.acceptance);
  assert.deepEqual(result.handoff.tests, work.tests);
  assert.deepEqual(result.handoff.expectedEvidence, work.expectedEvidence);
  assert.equal(result.handoff.returnFormat, work.returnFormat);
  assert.equal(decisions([work], { policy: { ...policy, allowedPaths: ["tests"] } })[0].reason,
    "path-outside-scope");
});
