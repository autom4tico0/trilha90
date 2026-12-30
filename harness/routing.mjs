// A plan recommends work against a caller-supplied snapshot. It never dispatches
// work, claims a reservation, verifies a source, or records an execution.
const roleDefinitions = [
  ["AG01", "Orquestrador principal", "astra-6.3", "xhigh"],
  ["AG02", "Arquitetura de software", "astra", "xhigh"],
  ["AG03", "Engenharia de software", "sol", "xhigh"],
  ["AG04", "Segurança", "astra", "xhigh"],
  ["AG05", "Algoritmos adaptativos", "astra", "xhigh"],
  ["AG06", "Banco de dados", "sol", "high"],
  ["AG07", "Desempenho", "sol", "high"],
  ["AG08", "QA e testes", "sol", "high"],
  ["AG09", "DevOps e GitHub", "sol", "high"],
  ["AG10", "UX e acessibilidade", "terra", "high"],
  ["AG11", "Pedagogia e concursos", "astra", "high"],
  ["AG12", "Auditoria independente", "astra", "xhigh"],
  ["AG13", "Documentação e roteiro", "luna", "medium"],
  ["AG14", "Inventário e monitoramento", "luna", "low"],
];

export const roles = Object.freeze(Object.fromEntries(roleDefinitions.map(
  ([id, specialty, preferredFamily, initialLevel]) => [
    id, Object.freeze({ specialty, preferredFamily, initialLevel }),
  ],
)));

const roleIds = Object.keys(roles);
const levels = ["minimal", "low", "medium", "high", "xhigh", "max", "ultra", "persistent"];
const competenceLevels = ["low", "medium", "high"];
const risks = [...competenceLevels, "critical"];
const kinds = ["tool", "model"];
const attemptOutcomes = ["accepted", "transient", "quality", "specialty", "context", "capability"];

function object(value, field) {
  if (!value || Object.getPrototypeOf(value) !== Object.prototype) {
    throw new TypeError(`${field}: objeto JSON exigido`);
  }
  return value;
}

function list(value, field, limit = 32) {
  if (!Array.isArray(value)) throw new TypeError(`${field}: lista exigida`);
  if (value.length > limit) throw new RangeError(`${field}: limite de ${limit} itens`);
  return Array.from(value);
}

function string(value, field, limit = 240) {
  if (typeof value !== "string" || value.length > limit || !value.trim() || /[\u0000-\u001f\u007f]/u.test(value)) {
    throw new TypeError(`${field}: texto de 1 a ${limit} caracteres sem controles exigido`);
  }
  return value.trim();
}

function id(value, field) {
  const normalized = string(value, field, 96);
  if (normalized !== value || !/^[a-z0-9][a-z0-9_.:/-]*$/iu.test(normalized)) {
    throw new TypeError(`${field}: identificador inválido`);
  }
  return normalized;
}

function choice(value, field, choices) {
  if (!choices.includes(value)) throw new TypeError(`${field}: use ${choices.join(", ")}`);
  return value;
}

function bool(value, field) {
  if (typeof value !== "boolean") throw new TypeError(`${field}: booleano exigido`);
  return value;
}

function count(value, field, max = Number.MAX_SAFE_INTEGER) {
  if (!Number.isSafeInteger(value) || value < 0 || value > max) {
    throw new TypeError(`${field}: inteiro entre 0 e ${max} exigido`);
  }
  return value;
}

function path(value, field) {
  const normalized = string(value, field);
  if (normalized !== value || /[\\:*?<>\[\]|"]/u.test(normalized) ||
      normalized.split("/").some(part => !part || part === "." || part === ".." || part.trim() !== part)) {
    throw new TypeError(`${field}: caminho relativo canônico sem padrões exigido`);
  }
  return normalized;
}

function includesPath(parent, child) {
  return parent === child || child.startsWith(`${parent}/`);
}

function texts(value, field, parser = string, limit = 16) {
  const entries = list(value, field, limit).map((entry, index) => parser(entry, `${field}[${index}]`));
  return [...new Set(entries)];
}

function selections(value, field, choices, limit) {
  return texts(value, field, (entry, name) => choice(entry, name, choices), limit);
}

function unique(entries, field) {
  const map = new Map(entries.map(entry => [entry.id, entry]));
  if (map.size !== entries.length) throw new TypeError(`${field}: identificadores repetidos`);
  return map;
}

function readPolicy(value) {
  const policy = object(value, "policy");
  return {
    slots: count(policy.slots === undefined ? 0 : policy.slots, "policy.slots", 64),
    allowDelegation: bool(policy.allowDelegation === undefined ? false : policy.allowDelegation, "policy.allowDelegation"),
    maxDepth: count(policy.maxDepth === undefined ? 2 : policy.maxDepth, "policy.maxDepth", 2),
    maxAttempts: count(policy.maxAttempts === undefined ? 3 : policy.maxAttempts, "policy.maxAttempts", 10),
    allowedPaths: texts(policy.allowedPaths === undefined ? [] : policy.allowedPaths, "policy.allowedPaths", path, 64),
    isolations: texts(policy.isolations === undefined ? [] : policy.isolations, "policy.isolations", id),
    allowedLevels: policy.allowedLevels === undefined ? null : selections(policy.allowedLevels, "policy.allowedLevels", levels, levels.length),
    tokenBudget: policy.tokenBudget === undefined ? null : count(policy.tokenBudget, "policy.tokenBudget"),
  };
}

function readCapability(value, index) {
  const field = `capabilities[${index}]`;
  const capability = object(value, field);
  const kind = choice(capability.kind, `${field}.kind`, kinds);
  const available = bool(capability.available, `${field}.available`);
  const cost = capability.cost;
  if (cost !== undefined && (!Number.isFinite(cost) || cost < 0)) {
    throw new TypeError(`${field}.cost: número finito não negativo exigido`);
  }
  let quality = null;
  if (capability.quality !== undefined) {
    const metric = object(capability.quality, `${field}.quality`);
    const total = count(metric.total, `${field}.quality.total`);
    const accepted = count(metric.accepted, `${field}.quality.accepted`, total);
    const source = string(metric.source, `${field}.quality.source`);
    if (total > 0) quality = { accepted, total, source };
  }
  return {
    id: id(capability.id, `${field}.id`),
    kind,
    available,
    source: available || capability.source !== undefined ? string(capability.source, `${field}.source`) : null,
    roles: selections(capability.roles, `${field}.roles`, roleIds, roleIds.length),
    competence: kind === "model"
      ? competenceLevels.indexOf(choice(capability.competence, `${field}.competence`, competenceLevels))
      : null,
    family: capability.family === undefined ? null : id(capability.family, `${field}.family`),
    levels: kind === "model" ? selections(capability.levels, `${field}.levels`, levels, levels.length) : [],
    canChangeLevel: bool(capability.canChangeLevel === undefined ? false : capability.canChangeLevel, `${field}.canChangeLevel`),
    contextWindow: capability.contextWindow === undefined ? null : count(capability.contextWindow, `${field}.contextWindow`),
    tokenEstimate: capability.tokenEstimate === undefined ? null : count(capability.tokenEstimate, `${field}.tokenEstimate`),
    durationMs: capability.durationMs === undefined ? null : count(capability.durationMs, `${field}.durationMs`),
    cost: cost ?? null,
    quality,
    actorId: capability.actorId === undefined ? null : id(capability.actorId, `${field}.actorId`),
  };
}

function readHistory(value, field) {
  return list(value, field, 10).map((entry, index) => {
    const name = `${field}[${index}]`;
    const attempt = object(entry, name);
    return {
      capabilityId: id(attempt.capabilityId, `${name}.capabilityId`),
      outcome: choice(attempt.outcome, `${name}.outcome`, attemptOutcomes),
      evidenceRef: string(attempt.evidenceRef, `${name}.evidenceRef`),
      level: attempt.level === undefined ? null : choice(attempt.level, `${name}.level`, levels),
      role: attempt.role === undefined ? null : choice(attempt.role, `${name}.role`, roleIds),
      contextTokens: attempt.contextTokens === undefined ? null : count(attempt.contextTokens, `${name}.contextTokens`),
    };
  });
}

function readTask(value, index) {
  const field = `tasks[${index}]`;
  const task = object(value, field);
  const role = choice(task.role, `${field}.role`, roleIds);
  const reviewOf = task.reviewOf === undefined ? null : id(task.reviewOf, `${field}.reviewOf`);
  const dependencies = texts(task.dependsOn === undefined ? [] : task.dependsOn, `${field}.dependsOn`, id);
  const identifiers = {};
  if (task.identifiers !== undefined) {
    const input = object(task.identifiers, `${field}.identifiers`);
    for (const key of ["mission", "module", "section", "pending"]) {
      if (input[key] !== undefined) identifiers[key] = id(input[key], `${field}.identifiers.${key}`);
    }
  }
  const parsed = {
    id: id(task.id, `${field}.id`),
    roles: [...new Set([role, ...selections(task.alternateRoles === undefined ? [] : task.alternateRoles,
      `${field}.alternateRoles`, roleIds, roleIds.length)])],
    risk: risks.indexOf(choice(task.risk === undefined ? "low" : task.risk, `${field}.risk`, risks)),
    complexity: competenceLevels.indexOf(choice(task.complexity === undefined ? "low" : task.complexity,
      `${field}.complexity`, competenceLevels)),
    uncertainty: competenceLevels.indexOf(choice(task.uncertainty === undefined ? "low" : task.uncertainty,
      `${field}.uncertainty`, competenceLevels)),
    deterministic: bool(task.deterministic === undefined ? false : task.deterministic, `${field}.deterministic`),
    paths: texts(task.paths === undefined ? [] : task.paths, `${field}.paths`, path),
    isolation: task.isolation === undefined ? null : id(task.isolation, `${field}.isolation`),
    parentId: task.parentId === undefined ? null : id(task.parentId, `${field}.parentId`),
    dependsOn: [...new Set(reviewOf === null ? dependencies : [...dependencies, reviewOf])],
    reviewOf,
    history: readHistory(task.history === undefined ? [] : task.history, `${field}.history`),
    tokenBudget: task.tokenBudget === undefined ? null : count(task.tokenBudget, `${field}.tokenBudget`),
    usedTokens: count(task.usedTokens === undefined ? 0 : task.usedTokens, `${field}.usedTokens`),
    contextTokens: count(task.contextTokens === undefined ? 0 : task.contextTokens, `${field}.contextTokens`),
    identifiers,
    objective: string(task.objective, `${field}.objective`, 480),
    scope: task.scope === undefined ? null : string(task.scope, `${field}.scope`, 480),
    contextRefs: texts(task.contextRefs === undefined ? [] : task.contextRefs, `${field}.contextRefs`),
    constraints: texts(task.constraints === undefined ? [] : task.constraints, `${field}.constraints`),
    acceptance: texts(task.acceptance === undefined ? [] : task.acceptance, `${field}.acceptance`),
    tests: texts(task.tests === undefined ? [] : task.tests, `${field}.tests`),
    expectedEvidence: texts(task.expectedEvidence === undefined ? [] : task.expectedEvidence, `${field}.expectedEvidence`),
    returnFormat: task.returnFormat === undefined ? null : string(task.returnFormat, `${field}.returnFormat`, 480),
  };
  if (Buffer.byteLength(JSON.stringify(handoff(parsed, new Map()))) > 8_192) {
    throw new RangeError(`${field}: reduza o contexto seleto para 8192 bytes`);
  }
  return parsed;
}

function readState(value, tasks) {
  const state = object(value, "state");
  const active = unique(list(state.active === undefined ? [] : state.active, "state.active", 64).map((entry, index) => {
    const field = `state.active[${index}]`;
    const input = object(entry, field);
    const taskId = id(input.taskId, `${field}.taskId`);
    const task = tasks.get(taskId);
    if (!task) throw new TypeError(`${field}.taskId: tarefa ativa ausente do plano`);
    return {
      id: taskId,
      kind: choice(input.kind === undefined ? "model" : input.kind, `${field}.kind`, kinds),
      actorId: input.actorId === undefined ? null : id(input.actorId, `${field}.actorId`),
      paths: input.paths === undefined ? task.paths : texts(input.paths, `${field}.paths`, path),
      isolation: task.isolation,
    };
  }), "state.active");
  const completed = unique(list(state.completed === undefined ? [] : state.completed, "state.completed", 128).map(
    (entry, index) => {
      const field = `state.completed[${index}]`;
      const result = object(entry, field);
      return {
        id: id(result.taskId, `${field}.taskId`),
        evidenceRef: string(result.evidenceRef, `${field}.evidenceRef`),
        actorId: result.actorId === undefined ? null : id(result.actorId, `${field}.actorId`),
      };
    },
  ), "state.completed");
  const actors = new Set();
  for (const entry of active.values()) {
    if (completed.has(entry.id)) throw new TypeError(`state: tarefa ativa e concluída: ${entry.id}`);
    if (entry.actorId !== null && actors.has(entry.actorId)) {
      throw new TypeError(`state.active: executor duplicado: ${entry.actorId}`);
    }
    if (entry.actorId !== null) actors.add(entry.actorId);
  }
  return { active, completed, usedTokens: count(state.usedTokens === undefined ? 0 : state.usedTokens, "state.usedTokens") };
}

function cycleMembers(tasks) {
  const edges = new Map([...tasks].map(([id, task]) => [id, [...task.dependsOn, task.parentId]]));
  const cycles = new Set();
  for (const origin of tasks.keys()) {
    const visited = new Set();
    const pending = [...edges.get(origin)];
    while (pending.length > 0) {
      const current = pending.pop();
      if (current === origin) {
        cycles.add(origin);
        break;
      }
      if (edges.has(current) && !visited.has(current)) {
        visited.add(current);
        pending.push(...edges.get(current));
      }
    }
  }
  return cycles;
}

function hierarchy(task, tasks) {
  let depth = 1;
  const visited = new Set([task.id]);
  let parentId = task.parentId;
  while (parentId !== null) {
    if (visited.has(parentId) || !tasks.has(parentId)) return null;
    visited.add(parentId);
    depth += 1;
    parentId = tasks.get(parentId).parentId;
  }
  return depth;
}

function scopesOverlap(task, entry, policy) {
  const isolation = policy.isolations.includes(entry.isolation) ? entry.isolation : null;
  return task.isolation === isolation && task.paths.some(path =>
    entry.paths.some(held => includesPath(held, path) || includesPath(path, held)));
}

function metricsFit(candidate, task, remaining) {
  const { capability } = candidate;
  const model = capability.kind === "model";
  const estimate = capability.tokenEstimate === null
    ? (model ? null : 0)
    : task.contextTokens + capability.tokenEstimate;
  if (estimate !== null && !Number.isSafeInteger(estimate)) return false;
  if (remaining !== Infinity && (estimate === null || estimate > remaining)) return false;
  if (model && (capability.contextWindow !== null || task.contextTokens > 0)) {
    // Keep this planning margin local. No provider window or controls are modified.
    if (capability.contextWindow === null || task.contextTokens > Math.floor(capability.contextWindow * 0.85)) {
      return false;
    }
    if (estimate !== null && estimate > Math.floor(capability.contextWindow * 0.85)) return false;
    if (task.contextTokens > 0 && estimate === null) return false;
  }
  candidate.estimate = estimate;
  return true;
}

function routeCandidates(task, capabilities, policy, remaining, slots, busyActors, reviewer, depth) {
  const latest = task.history.at(-1);
  const failed = new Set(task.history.filter(attempt =>
    attempt.outcome === "capability" || attempt.outcome === "specialty").map(attempt => attempt.capabilityId));
  const baseline = task.reviewOf !== null ? 2 : Math.min(2, Math.max(task.risk, task.complexity, task.uncertainty));
  const proficiency = latest?.outcome === "quality" ? Math.min(2, baseline + 1) : baseline;
  const deterministic = task.deterministic && proficiency <= 1 && task.uncertainty === 0 && !task.reviewOf;
  const horizontal = latest?.outcome === "specialty" && latest.role !== null;
  const preferredRoles = horizontal
    ? [...task.roles.filter(role => role !== latest.role), ...task.roles.filter(role => role === latest.role)]
    : task.roles;
  const candidates = [];
  const rejected = new Set();
  for (const capability of capabilities) {
    const role = preferredRoles.find(role => capability.roles.includes(role));
    if (!capability.available || !role || failed.has(capability.id)) continue;
    if (busyActors.has(capability.actorId) || (reviewer !== null && capability.actorId === reviewer)) continue;
    let level = null;
    const model = capability.kind === "model";
    if (model) {
      if (capability.competence < proficiency) continue;
      const minLevel = proficiency === 0 ? 0 : proficiency + 1;
      const supported = capability.levels.filter(value => levels.indexOf(value) >= minLevel &&
        (policy.allowedLevels === null || policy.allowedLevels.includes(value)));
      const attempted = task.history.filter(attempt => attempt.capabilityId === capability.id &&
        attempt.outcome === "quality");
      if (attempted.length > 0) {
        const lastLevel = Math.max(...attempted.map(attempt => attempt.level === null
          ? levels.length : levels.indexOf(attempt.level)));
        level = levels.find((value, index) => index > lastLevel && supported.includes(value)) ?? null;
        if (level === null) continue;
      } else if (capability.levels.length === 0 && policy.allowedLevels === null) {
        level = null; // This catalog entry exposes only the runtime default.
      } else {
        const preferredLevel = proficiency === 2 ? levels.indexOf(roles[role].initialLevel) : minLevel;
        level = supported.toSorted((a, b) =>
          Math.abs(levels.indexOf(a) - preferredLevel) - Math.abs(levels.indexOf(b) - preferredLevel) ||
          levels.indexOf(a) - levels.indexOf(b))[0] ?? null;
        if (level === null) continue;
      }
      if (!policy.allowDelegation) {
        rejected.add("delegation-unauthorized");
        continue;
      }
      if (depth > policy.maxDepth) {
        rejected.add("depth-limit");
        continue;
      }
      if (slots === 0) {
        rejected.add("slots-unavailable");
        continue;
      }
      const failedContext = task.history.findLast(attempt =>
        attempt.capabilityId === capability.id && attempt.outcome === "context");
      if (failedContext && (failedContext.contextTokens === null || task.contextTokens >= failedContext.contextTokens)) {
        rejected.add("budget-or-context-limit");
        continue;
      }
    } else if (!deterministic || task.history.some(attempt => attempt.capabilityId === capability.id &&
      attempt.outcome === "quality")) {
      continue;
    }
    const candidate = { capability, role, roleRank: preferredRoles.indexOf(role), level };
    if (!metricsFit(candidate, task, remaining)) {
      rejected.add("budget-or-context-limit");
      continue;
    }
    candidates.push(candidate);
  }
  return { candidates: candidates.sort(compareCandidates), rejected, proficiency };
}

function compareCandidates(left, right) {
  const a = left.capability;
  const b = right.capability;
  return kinds.indexOf(a.kind) - kinds.indexOf(b.kind) ||
    left.roleRank - right.roleRank ||
    qualityRate(b.quality) - qualityRate(a.quality) ||
    compareEstimate(a.cost, b.cost) ||
    compareEstimate(left.estimate, right.estimate) ||
    compareEstimate(a.durationMs, b.durationMs) ||
    Number(prefersFamily(right.role, b.family)) - Number(prefersFamily(left.role, a.family)) ||
    a.competence - b.competence ||
    a.id.localeCompare(b.id, "en");
}

function prefersFamily(role, family) {
  const preferred = roles[role].preferredFamily;
  return family === preferred || (family !== null && family.startsWith(`${preferred}-`));
}

function compareEstimate(a, b) {
  return (a ?? Infinity) === (b ?? Infinity) ? 0 : (a ?? Infinity) - (b ?? Infinity);
}

function qualityRate(metric) {
  return metric === null ? -1 : metric.accepted / metric.total;
}

function describe(candidate, task, capabilities, reviewer) {
  const { capability, role, level, estimate } = candidate;
  const earlier = task.history.at(-1);
  const previous = earlier === undefined ? undefined : capabilities.find(entry => entry.id === earlier.capabilityId);
  let adjustment = "initial";
  if (earlier !== undefined) {
    if (earlier.role !== null && earlier.role !== role) adjustment = "horizontal";
    else if (earlier.capabilityId === capability.id && earlier.level !== level) {
      adjustment = capability.canChangeLevel ? "internal" : "transfer";
    } else if (capability.kind === "tool" && previous?.kind === "model") adjustment = "descending";
    else if (capability.kind === "model" && previous?.kind === "tool") adjustment = "ascending";
    else if (previous?.competence < capability.competence) adjustment = "ascending";
    else if (previous?.competence > capability.competence) adjustment = "descending";
    else adjustment = earlier.capabilityId === capability.id ? "retry" : "transfer";
  }
  return {
    capabilityId: capability.id,
    kind: capability.kind,
    role,
    level,
    source: capability.source,
    quality: capability.quality,
    actorId: capability.actorId,
    excludedActorId: reviewer,
    adjustment,
    estimates: { tokens: estimate, cost: capability.cost, durationMs: capability.durationMs },
  };
}

function handoff(task, completed) {
  return {
    identifiers: task.identifiers,
    objective: task.objective,
    scope: task.scope,
    authorizedPaths: task.paths,
    isolation: task.isolation,
    contextRefs: task.contextRefs,
    restrictions: task.constraints,
    dependencies: task.dependsOn.filter(id => completed.has(id)).map(id => ({
      taskId: id, evidenceRef: completed.get(id).evidenceRef,
    })),
    acceptance: task.acceptance,
    tests: task.tests,
    expectedEvidence: task.expectedEvidence,
    returnFormat: task.returnFormat,
    previousAttemptRef: task.history.at(-1)?.evidenceRef ?? null,
    approval: task.risk === 3 && !task.reviewOf ? "independent-review-required" : null,
  };
}

function blocked(task, reason, nextStep, details = {}) {
  return { taskId: task.id, status: "blocked", reason, alternatives: [{ action: nextStep }], ...details };
}

function checkpoint(task, reason, completed, nextStep, remainingTokens) {
  return {
    taskId: task.id, status: "checkpoint", reason,
    checkpoint: { handoff: handoff(task, completed), attempts: task.history.length, remainingTokens },
    alternatives: [{ action: nextStep }],
  };
}

export function plan(value) {
  const input = object(value, "plan");
  const capabilities = [...unique(list(input.capabilities, "capabilities", 64).map(readCapability), "capabilities").values()];
  const tasks = unique(list(input.tasks, "tasks", 64).map(readTask), "tasks");
  const policy = readPolicy(input.policy === undefined ? {} : input.policy);
  const { active, completed, usedTokens } = readState(input.state === undefined ? {} : input.state, tasks);
  const cycles = cycleMembers(tasks);
  const held = [...active.values()];
  const busyActors = new Set(held.map(entry => entry.actorId).filter(actorId => actorId !== null));
  let slots = Math.max(0, policy.slots - held.filter(entry => entry.kind === "model").length);
  let missionRemaining = policy.tokenBudget === null ? Infinity : Math.max(0, policy.tokenBudget - usedTokens);
  const decisions = [];
  for (const task of tasks.values()) {
    const outcome = completed.get(task.id);
    const depth = hierarchy(task, tasks);
    const parent = tasks.get(task.parentId);
    const pending = task.dependsOn.filter(id => !completed.has(id));
    const reviewer = completed.get(task.reviewOf)?.actorId ?? null;
    const pathOutsideScope = task.paths.some(path =>
      !policy.allowedPaths.some(allowed => includesPath(allowed, path)) ||
      (parent && !parent.paths.some(allowed => includesPath(allowed, path))));
    const remaining = Math.min(missionRemaining,
      task.tokenBudget === null ? Infinity : Math.max(0, task.tokenBudget - task.usedTokens));
    const remainingTokens = remaining === Infinity ? null : remaining;

    if (outcome) {
      decisions.push({ taskId: task.id, status: "completed", reason: "caller-record", evidenceRef: outcome.evidenceRef });
    } else if (active.has(task.id)) {
      decisions.push({ taskId: task.id, status: "active", reason: "caller-record" });
    } else if (cycles.has(task.id)) {
      decisions.push(blocked(task, "dependency-cycle", "resolve-cycle"));
    } else if (depth === null) {
      decisions.push(blocked(task, "invalid-parent-lineage", "verify-parent-lineage"));
    } else if (depth > 2 || (parent && depth > policy.maxDepth)) {
      decisions.push(blocked(task, "depth-limit", "return-to-orchestrator"));
    } else if (parent && active.get(parent.id)?.kind !== "model") {
      decisions.push(blocked(task, "parent-not-active", "resume-authorized-parent"));
    } else if (pending.length > 0) {
      decisions.push(blocked(task, "dependencies-pending", "validate-required-results", { dependencies: pending }));
    } else if (reviewer === null && task.reviewOf !== null) {
      decisions.push(blocked(task, "reviewer-independence-unknown", "identify-original-executor"));
    } else if (pathOutsideScope) {
      decisions.push(blocked(task, "path-outside-scope", "narrow-path-scope"));
    } else if (task.isolation !== null && !policy.isolations.includes(task.isolation)) {
      decisions.push(blocked(task, "isolation-unavailable", "wait-for-verified-isolation"));
    } else if (held.some(entry => scopesOverlap(task, entry, policy))) {
      decisions.push(blocked(task, "paths-in-use", "sequence-or-isolate"));
    } else if (task.history.length >= policy.maxAttempts) {
      decisions.push(checkpoint(task, "attempt-limit", completed, "review-failures-with-orchestrator", remainingTokens));
    } else {
      const { candidates, rejected, proficiency } = routeCandidates(
        task, capabilities, policy, remaining, slots, busyActors, reviewer, depth,
      );
      const [selected, ...alternatives] = candidates;
      if (selected) {
        const decision = {
          taskId: task.id,
          status: "recommended",
          reason: selected.capability.kind === "tool" ? "deterministic-first" : "eligible-capability",
          strategy: proficiency >= 2 ? "top-down" : "bottom-up",
          depth: selected.capability.kind === "model" ? depth : depth - 1,
          recommendation: describe(selected, task, capabilities, reviewer),
          alternatives: alternatives.slice(0, 3).map(candidate => describe(candidate, task, capabilities, reviewer)),
          handoff: handoff(task, completed),
        };
        if (selected.capability.kind === "model") slots -= 1;
        missionRemaining -= selected.estimate ?? 0;
        if (selected.capability.actorId !== null) busyActors.add(selected.capability.actorId);
        held.push({ paths: task.paths, isolation: task.isolation });
        decisions.push(decision);
      } else if (rejected.has("budget-or-context-limit") || remaining === 0) {
        decisions.push(checkpoint(task, "budget-or-context-limit", completed, "reduce-context-or-reassess-budget", remainingTokens));
      } else if (rejected.has("delegation-unauthorized")) {
        decisions.push(blocked(task, "delegation-unauthorized", "return-to-orchestrator"));
      } else if (rejected.has("depth-limit")) {
        decisions.push(blocked(task, "depth-limit", "return-to-orchestrator"));
      } else if (rejected.has("slots-unavailable")) {
        decisions.push(blocked(task, "slots-unavailable", "wait-for-slot"));
      } else {
        decisions.push(blocked(task, "no-eligible-capability", "refresh-catalog-or-return-to-orchestrator"));
      }
    }
  }
  return { kind: "routing-plan", mode: "recommendation", decisions };
}
