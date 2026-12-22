/**
 * AUTO-GENERATED — regenerate via `npm run schema:generate`; observational reference only, not a runtime contract, do not hand-edit, do not import from runtime parsing code.
 *
 * Generated: 2026-12-22T02:47:59.693Z
 * CLI versions observed: "2.1.215", "2.1.218", "2.1.219", "2.1.220", "2.1.221", "2.1.222", "2.1.223", "2.1.224", "2.1.226", "2.1.227", "2.1.228", "2.1.229", "2.1.231", "2.1.232", "2.1.233", "2.1.234", "2.1.235", "2.1.237", "2.1.238", "2.1.239", "2.1.240", "2.1.241", "2.1.245", "2.1.246", "2.1.247", "2.1.250", "2.1.251", "2.1.252", "2.1.257", "2.1.258", "2.1.259", "2.1.260", "2.1.261", "2.1.263", "2.1.266", "2.1.267", "2.1.269", "2.1.270", "2.1.272", "2.1.275", "2.1.276", "2.1.278", "2.1.280", "2.1.281", "2.1.282", "2.1.283", "2.1.284", "2.1.285", "2.1.286", "2.1.287", "2.1.288", "2.1.289", "2.1.290", "2.1.292", "2.1.293", "2.1.294", "2.1.295", "2.1.296", "2.1.300", "2.1.301", "2.1.302", "2.1.303", "2.1.304", "2.1.305", "2.1.306", "2.1.308", "2.1.309", "2.1.310", "2.1.311", "2.1.312", "2.1.314", "2.1.316", "2.1.317", "2.1.318", "2.1.319", "2.1.321", "2.1.322", "2.1.323", "2.1.325", "2.1.326", "2.1.327", "2.1.328", "2.1.329", "2.1.330", "2.1.331", "2.1.332", "2.1.333", "2.1.334", "2.1.336", "2.1.337", "2.1.340", "2.1.345", "2.1.346", "2.1.347", "2.1.348", "2.1.349", "2.1.351", "2.1.352", "2.1.353", "2.1.354"
 *
 * Rendered from scripts/schema-gen/schema-observations.json by generateTsReference.ts (T9,
 * see transcript-schema-gen.md). Each interface below is one observed transcript `type` (or
 * `type:subtype`) bucket; each property is the exact dotted field path recorded by
 * fieldWalker.ts (`[]` marks a collapsed array segment), typed as the union of JS
 * `typeof` values actually observed. A trailing `?` plus a presence-count comment means the
 * field was not present on every sampled line of that bucket.
 */

/**
 * Transcript type `"agent-color"`. Observed 3180 time(s), CLI "(unknown)".
 */
export interface AgentColor {
  agentColor: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"agent-name"`. Observed 186120 time(s), CLI "(unknown)".
 */
export interface AgentName {
  agentName: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"ai-title"`. Observed 239253 time(s), CLI "(unknown)".
 */
export interface AiTitle {
  aiTitle: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"api-request"`. Observed 776328 time(s), CLI "2.1.301–2.1.354".
 */
export interface ApiRequest {
  account?: string; // present in 79486/776328 samples
  agentId?: string; // present in 469230/776328 samples
  base?: string; // present in 740717/776328 samples
  cacheControl: object;
  'cacheControl.[]': object;
  'cacheControl.[].path': object;
  'cacheControl.[].path.[]': number | string;
  'cacheControl.[].value': object;
  'cacheControl.[].value.scope'?: string; // present in 307096/776328 samples
  'cacheControl.[].value.ttl'?: string; // present in 307093/776328 samples
  'cacheControl.[].value.type': string;
  echoWireToolInputs?: boolean; // present in 304009/776328 samples
  id: string;
  keep: number;
  params: object;
  'params.betas': object;
  'params.betas.[]': string;
  'params.context_management': object;
  'params.context_management.edits': object;
  'params.context_management.edits.[]': object;
  'params.context_management.edits.[].keep': string;
  'params.context_management.edits.[].type': string;
  'params.max_tokens': number;
  'params.model': string;
  'params.output_config': object;
  'params.output_config.effort': string;
  'params.thinking': object;
  'params.thinking.budget_tokens'?: number; // present in 70/776328 samples
  'params.thinking.display': string;
  'params.thinking.type': string;
  querySource: string;
  requestDigest: string;
  sessionId: string;
  shapeHash: string;
  tail: object;
  'tail.[]'?: string; // present in 769131/776328 samples
  thread?: object; // present in 304009/776328 samples
  'thread.previous_message_id'?: string; // present in 286461/776328 samples
  'thread.type'?: string; // present in 304009/776328 samples
  timestamp: string;
  type: string;
  version: string;
}

/**
 * Transcript type `"api-request-blob"`. Observed 832296 time(s), CLI "(unknown)".
 */
export interface ApiRequestBlob {
  agentId?: string; // present in 582991/832296 samples
  hash: string;
  message: object;
  'message.clear_at'?: string; // present in 144/832296 samples
  'message.content': object | string;
  'message.content.[]'?: object; // present in 785792/832296 samples
  'message.content.[].caller'?: object; // present in 212111/832296 samples
  'message.content.[].caller.type'?: string; // present in 212111/832296 samples
  'message.content.[].citations'?: object; // present in 2/832296 samples
  'message.content.[].content'?: object | string; // present in 169374/832296 samples
  'message.content.[].content.[]'?: object; // present in 23350/832296 samples
  'message.content.[].id'?: string; // present in 381224/832296 samples
  'message.content.[].input'?: object; // present in 381224/832296 samples
  'message.content.[].input.[dynamic-key]'?: boolean | number | object | string; // present in 13482/832296 samples
  'message.content.[].input.action'?: string; // present in 83/832296 samples
  'message.content.[].input.allow_large'?: boolean; // present in 2689/832296 samples
  'message.content.[].input.allowed_domains'?: object; // present in 4/832296 samples
  'message.content.[].input.args'?: string; // present in 913/832296 samples
  'message.content.[].input.command'?: string; // present in 282398/832296 samples
  'message.content.[].input.content'?: string; // present in 10088/832296 samples
  'message.content.[].input.dangerouslyDisableSandbox'?: boolean; // present in 102/832296 samples
  'message.content.[].input.delaySeconds'?: number; // present in 56/832296 samples
  'message.content.[].input.description'?: string; // present in 129635/832296 samples
  'message.content.[].input.discard_changes'?: boolean; // present in 6/832296 samples
  'message.content.[].input.effort'?: string; // present in 48/832296 samples
  'message.content.[].input.file_path'?: string; // present in 129887/832296 samples
  'message.content.[].input.file_text'?: string; // present in 11/832296 samples
  'message.content.[].input.glob'?: string; // present in 1213/832296 samples
  'message.content.[].input.head_limit'?: number | string; // present in 565/832296 samples
  'message.content.[].input.isolation'?: string; // present in 26/832296 samples
  'message.content.[].input.limit'?: number; // present in 61924/832296 samples
  'message.content.[].input.max_results'?: number | string; // present in 1025/832296 samples
  'message.content.[].input.message'?: string; // present in 3387/832296 samples
  'message.content.[].input.mode'?: string; // present in 89/832296 samples
  'message.content.[].input.model'?: string; // present in 9482/832296 samples
  'message.content.[].input.multiline'?: boolean; // present in 12/832296 samples
  'message.content.[].input.name'?: string; // present in 360/832296 samples
  'message.content.[].input.new_often'?: string; // present in 3/832296 samples
  'message.content.[].input.new_str'?: string; // present in 174/832296 samples
  'message.content.[].input.new_string'?: string; // present in 19226/832296 samples
  'message.content.[].input.new_text'?: string; // present in 4/832296 samples
  'message.content.[].input.noop'?: boolean; // present in 56/832296 samples
  'message.content.[].input.notify_when_idle'?: boolean; // present in 39/832296 samples
  'message.content.[].input.offset'?: number | string; // present in 39522/832296 samples
  'message.content.[].input.old_str'?: string; // present in 54/832296 samples
  'message.content.[].input.old_string'?: string; // present in 19338/832296 samples
  'message.content.[].input.output_mode'?: string; // present in 2389/832296 samples
  'message.content.[].input.path'?: string; // present in 2462/832296 samples
  'message.content.[].input.pattern'?: string; // present in 2438/832296 samples
  'message.content.[].input.persistent'?: string; // present in 165/832296 samples
  'message.content.[].input.prompt'?: string; // present in 9896/832296 samples
  'message.content.[].input.q'?: string; // present in 1/832296 samples
  'message.content.[].input.query'?: string; // present in 1840/832296 samples
  'message.content.[].input.questions'?: object; // present in 206/832296 samples
  'message.content.[].input.reason'?: string; // present in 56/832296 samples
  'message.content.[].input.replace_all'?: boolean; // present in 41/832296 samples
  'message.content.[].input.run_in_background'?: boolean | string; // present in 9366/832296 samples
  'message.content.[].input.skill'?: string; // present in 1819/832296 samples
  'message.content.[].input.stop'?: boolean; // present in 2/832296 samples
  'message.content.[].input.subagent_type'?: string; // present in 9492/832296 samples
  'message.content.[].input.summary'?: string; // present in 3321/832296 samples
  'message.content.[].input.task_id'?: string; // present in 1666/832296 samples
  'message.content.[].input.timeout'?: number; // present in 19993/832296 samples
  'message.content.[].input.timeout_ms'?: number | string; // present in 433/832296 samples
  'message.content.[].input.to'?: string; // present in 3394/832296 samples
  'message.content.[].input.url'?: string; // present in 330/832296 samples
  'message.content.[].is_error'?: boolean; // present in 101020/832296 samples
  'message.content.[].name'?: string; // present in 381224/832296 samples
  'message.content.[].signature'?: string; // present in 218703/832296 samples
  'message.content.[].source'?: object; // present in 972/832296 samples
  'message.content.[].source.data'?: string; // present in 972/832296 samples
  'message.content.[].source.media_type'?: string; // present in 972/832296 samples
  'message.content.[].source.type'?: string; // present in 972/832296 samples
  'message.content.[].text'?: string; // present in 340837/832296 samples
  'message.content.[].thinking'?: string; // present in 218703/832296 samples
  'message.content.[].title'?: string; // present in 4/832296 samples
  'message.content.[].tool'?: object; // present in 6928/832296 samples
  'message.content.[].tool.definition'?: object; // present in 6921/832296 samples
  'message.content.[].tool.name'?: string; // present in 9/832296 samples
  'message.content.[].tool.type'?: string; // present in 6928/832296 samples
  'message.content.[].tool_use_id'?: string; // present in 169374/832296 samples
  'message.content.[].type'?: string; // present in 785792/832296 samples
  'message.output_config'?: object; // present in 33372/832296 samples
  'message.output_config.effort'?: string; // present in 33372/832296 samples
  'message.role': string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"api-request-route"`. Observed 47512 time(s), CLI "(unknown)".
 */
export interface ApiRequestRoute {
  credential: string;
  provider: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"api-request-shape"`. Observed 38293 time(s), CLI "2.1.301–2.1.354".
 */
export interface ApiRequestShape {
  agentId?: string; // present in 31375/38293 samples
  sessionId: string;
  shape: object;
  'shape.system': object;
  'shape.system.[]': object;
  'shape.system.[].text': string;
  'shape.system.[].type': string;
  'shape.tools': object;
  'shape.tools.[]': object;
  'shape.tools.[].defer_loading': boolean;
  'shape.tools.[].description': string;
  'shape.tools.[].eager_input_streaming': boolean;
  'shape.tools.[].input_schema': object;
  'shape.tools.[].input_schema.$schema'?: string; // present in 38291/38293 samples
  'shape.tools.[].input_schema.additionalProperties'?: boolean | object; // present in 38291/38293 samples
  'shape.tools.[].input_schema.properties': object;
  'shape.tools.[].input_schema.required': object;
  'shape.tools.[].input_schema.title'?: string; // present in 9/38293 samples
  'shape.tools.[].input_schema.type': string;
  'shape.tools.[].model'?: string; // present in 38257/38293 samples
  'shape.tools.[].name': string;
  'shape.tools.[].type'?: string; // present in 38257/38293 samples
  shapeHash: string;
  timestamp: string;
  type: string;
  version: string;
}

/**
 * Transcript type `"artifact-autoreact-ledger"`. Observed 379 time(s), CLI "(unknown)".
 */
export interface ArtifactAutoreactLedger {
  accountUuid: string;
  artifacts: object;
  'artifacts.[dynamic-key]': object;
  sessionId: string;
  type: string;
  v: number;
}

/**
 * Transcript type `"artifact-comment-monitor"`. Observed 420 time(s), CLI "(unknown)".
 */
export interface ArtifactCommentMonitor {
  artifacts: object;
  'artifacts.[dynamic-key]': object;
  sessionId: string;
  type: string;
  v: number;
}

/**
 * Transcript type `"assistant"`. Observed 3593733 time(s), CLI "2.1.215–2.1.354".
 */
export interface Assistant {
  advisorModel?: string; // present in 1957906/3593733 samples
  agentId?: string; // present in 2449576/3593733 samples
  apiBlockIndex?: number; // present in 2705979/3593733 samples
  apiError?: string; // present in 92/3593733 samples
  apiErrorCode?: string; // present in 2/3593733 samples
  apiErrorParams?: object; // present in 34/3593733 samples
  'apiErrorParams.connection'?: string; // present in 1/3593733 samples
  'apiErrorParams.media'?: string; // present in 2/3593733 samples
  'apiErrorParams.media_reason'?: string; // present in 2/3593733 samples
  'apiErrorParams.rate_limit_info'?: object; // present in 15/3593733 samples
  'apiErrorParams.rate_limit_info.isUsingOverage'?: boolean; // present in 15/3593733 samples
  'apiErrorParams.rate_limit_info.overageDisabledReason'?: string; // present in 15/3593733 samples
  'apiErrorParams.rate_limit_info.overageStatus'?: string; // present in 15/3593733 samples
  'apiErrorParams.rate_limit_info.rateLimitType'?: string; // present in 15/3593733 samples
  'apiErrorParams.rate_limit_info.resetsAt'?: number; // present in 15/3593733 samples
  'apiErrorParams.rate_limit_info.status'?: string; // present in 15/3593733 samples
  'apiErrorParams.refusal'?: string; // present in 2/3593733 samples
  'apiErrorParams.stream_cut_line'?: string; // present in 15/3593733 samples
  apiErrorStatus?: number; // present in 212/3593733 samples
  attributionAgent?: string; // present in 2432611/3593733 samples
  attributionMcpServer?: string; // present in 214243/3593733 samples
  attributionMcpTool?: string; // present in 214243/3593733 samples
  attributionPlugin?: string; // present in 539893/3593733 samples
  attributionSkill?: string; // present in 1061791/3593733 samples
  closesQuietTurn?: boolean; // present in 376/3593733 samples
  cwd: string;
  dataFlowOn?: boolean; // present in 870301/3593733 samples
  effort?: string; // present in 3500398/3593733 samples
  entrypoint: string;
  error?: string; // present in 493/3593733 samples
  errorDetails?: string; // present in 4/3593733 samples
  failedResponseHadNoToolCall?: boolean; // present in 50/3593733 samples
  forkedFrom?: object; // present in 21/3593733 samples
  'forkedFrom.messageUuid'?: string; // present in 21/3593733 samples
  'forkedFrom.sessionId'?: string; // present in 21/3593733 samples
  forkedSkill?: boolean; // present in 855/3593733 samples
  gitBranch: string;
  healsDistinctCarrier?: boolean; // present in 2/3593733 samples
  isAbortedMidStream?: boolean; // present in 43/3593733 samples
  isApiErrorMessage?: boolean; // present in 670/3593733 samples
  isSidechain: boolean;
  isVirtual?: boolean; // present in 26/3593733 samples
  madeBy?: string; // present in 1109447/3593733 samples
  message: object;
  'message.container'?: object; // present in 2478869/3593733 samples
  'message.content': object;
  'message.content.[]': object;
  'message.content.[].caller'?: object; // present in 2093849/3593733 samples
  'message.content.[].caller.type'?: string; // present in 2093849/3593733 samples
  'message.content.[].citations'?: object; // present in 90/3593733 samples
  'message.content.[].from'?: object; // present in 2/3593733 samples
  'message.content.[].from.model'?: string; // present in 2/3593733 samples
  'message.content.[].id'?: string; // present in 2093876/3593733 samples
  'message.content.[].input'?: object; // present in 2093876/3593733 samples
  'message.content.[].input.[dynamic-key]'?: boolean | number | object | string; // present in 122317/3593733 samples
  'message.content.[].input.__unparsedToolInput'?: object; // present in 162/3593733 samples
  'message.content.[].input.action'?: string; // present in 1862/3593733 samples
  'message.content.[].input.allow_large'?: boolean; // present in 3666/3593733 samples
  'message.content.[].input.allowed_domains'?: object; // present in 30/3593733 samples
  'message.content.[].input.args'?: object | string; // present in 8146/3593733 samples
  'message.content.[].input.body'?: string; // present in 2/3593733 samples
  'message.content.[].input.command'?: string; // present in 1177445/3593733 samples
  'message.content.[].input.content'?: string; // present in 64516/3593733 samples
  'message.content.[].input.cwd'?: string; // present in 8/3593733 samples
  'message.content.[].input.dangerouslyDisableSandbox'?: boolean; // present in 444/3593733 samples
  'message.content.[].input.delaySeconds'?: number; // present in 343/3593733 samples
  'message.content.[].input.description'?: string; // present in 922184/3593733 samples
  'message.content.[].input.discard_changes'?: boolean; // present in 170/3593733 samples
  'message.content.[].input.effort'?: string; // present in 133/3593733 samples
  'message.content.[].input.file_path'?: string; // present in 660829/3593733 samples
  'message.content.[].input.file_text'?: string; // present in 19/3593733 samples
  'message.content.[].input.glob'?: string; // present in 2977/3593733 samples
  'message.content.[].input.head_limit'?: number | string; // present in 3031/3593733 samples
  'message.content.[].input.isolation'?: string; // present in 126/3593733 samples
  'message.content.[].input.limit'?: number; // present in 171902/3593733 samples
  'message.content.[].input.max_results'?: number | string; // present in 13348/3593733 samples
  'message.content.[].input.message'?: string; // present in 7988/3593733 samples
  'message.content.[].input.mode'?: string; // present in 551/3593733 samples
  'message.content.[].input.model'?: string; // present in 61911/3593733 samples
  'message.content.[].input.multiline'?: boolean; // present in 51/3593733 samples
  'message.content.[].input.name'?: string; // present in 11005/3593733 samples
  'message.content.[].input.new_often'?: string; // present in 3/3593733 samples
  'message.content.[].input.new_string'?: string; // present in 139273/3593733 samples
  'message.content.[].input.new_text'?: string; // present in 21/3593733 samples
  'message.content.[].input.noop'?: boolean; // present in 271/3593733 samples
  'message.content.[].input.notify_when_idle'?: boolean; // present in 41/3593733 samples
  'message.content.[].input.offset'?: number | object | string; // present in 128292/3593733 samples
  'message.content.[].input.old_string'?: string; // present in 139290/3593733 samples
  'message.content.[].input.output_mode'?: string; // present in 17025/3593733 samples
  'message.content.[].input.path'?: string; // present in 15581/3593733 samples
  'message.content.[].input.pattern'?: string; // present in 19627/3593733 samples
  'message.content.[].input.persistent'?: boolean | string; // present in 681/3593733 samples
  'message.content.[].input.prompt'?: string; // present in 67582/3593733 samples
  'message.content.[].input.q'?: string; // present in 1/3593733 samples
  'message.content.[].input.query'?: string; // present in 18380/3593733 samples
  'message.content.[].input.questions'?: object; // present in 5363/3593733 samples
  'message.content.[].input.reason'?: string; // present in 343/3593733 samples
  'message.content.[].input.recipient'?: string; // present in 7983/3593733 samples
  'message.content.[].input.recipient_kind'?: string; // present in 4077/3593733 samples
  'message.content.[].input.replace_all'?: boolean | string; // present in 139211/3593733 samples
  'message.content.[].input.run_in_background'?: boolean | string; // present in 50416/3593733 samples
  'message.content.[].input.skill'?: string; // present in 13220/3593733 samples
  'message.content.[].input.stop'?: boolean; // present in 104/3593733 samples
  'message.content.[].input.subagent_type'?: string; // present in 64421/3593733 samples
  'message.content.[].input.summary'?: string; // present in 7879/3593733 samples
  'message.content.[].input.task_id'?: string; // present in 2700/3593733 samples
  'message.content.[].input.timeout'?: number | string; // present in 108908/3593733 samples
  'message.content.[].input.timeoutMs'?: string; // present in 10/3593733 samples
  'message.content.[].input.timeout_ms'?: number | string; // present in 1512/3593733 samples
  'message.content.[].input.to'?: string; // present in 7988/3593733 samples
  'message.content.[].input.type'?: string; // present in 7998/3593733 samples
  'message.content.[].input.url'?: string; // present in 2651/3593733 samples
  'message.content.[].name'?: string; // present in 2093876/3593733 samples
  'message.content.[].signature'?: string; // present in 1056398/3593733 samples
  'message.content.[].text'?: string; // present in 443599/3593733 samples
  'message.content.[].thinking'?: string; // present in 1056398/3593733 samples
  'message.content.[].to'?: object; // present in 2/3593733 samples
  'message.content.[].to.model'?: string; // present in 2/3593733 samples
  'message.content.[].type': string;
  'message.context_management'?: object; // present in 2478977/3593733 samples
  'message.context_management.applied_edits'?: object; // present in 192/3593733 samples
  'message.diagnostics'?: object; // present in 3593652/3593733 samples
  'message.diagnostics.cache_miss_reason'?: object; // present in 19389/3593733 samples
  'message.diagnostics.cache_miss_reason.cache_missed_input_tokens'?: number; // present in 12940/3593733 samples
  'message.diagnostics.cache_miss_reason.type'?: string; // present in 19389/3593733 samples
  'message.id': string;
  'message.input_transformations'?: object; // present in 2270407/3593733 samples
  'message.input_transformations.[]'?: object; // present in 12917/3593733 samples
  'message.input_transformations.[].path'?: string; // present in 12917/3593733 samples
  'message.input_transformations.[].reason'?: string; // present in 12917/3593733 samples
  'message.input_transformations.[].type'?: string; // present in 12917/3593733 samples
  'message.model': string;
  'message.role': string;
  'message.stop_details': object;
  'message.stop_details.category'?: string; // present in 23/3593733 samples
  'message.stop_details.explanation'?: string; // present in 23/3593733 samples
  'message.stop_details.fallback_has_prefill_claim'?: boolean; // present in 1/3593733 samples
  'message.stop_details.type'?: string; // present in 23/3593733 samples
  'message.stop_reason': object | string;
  'message.stop_sequence': object | string;
  'message.type': string;
  'message.usage': object;
  'message.usage.cache_creation': object;
  'message.usage.cache_creation.ephemeral_1h_input_tokens': number;
  'message.usage.cache_creation.ephemeral_5m_input_tokens': number;
  'message.usage.cache_creation_input_tokens': number;
  'message.usage.cache_read_input_tokens': number;
  'message.usage.fallback_credit'?: object; // present in 1757245/3593733 samples
  'message.usage.inference_geo': object | string;
  'message.usage.input_tokens': number;
  'message.usage.iterations'?: object; // present in 2653529/3593733 samples
  'message.usage.iterations.[]'?: object; // present in 2652627/3593733 samples
  'message.usage.iterations.[].cache_creation'?: object; // present in 2652627/3593733 samples
  'message.usage.iterations.[].cache_creation_input_tokens'?: number; // present in 2652627/3593733 samples
  'message.usage.iterations.[].cache_read_input_tokens'?: number; // present in 2652627/3593733 samples
  'message.usage.iterations.[].input_tokens'?: number; // present in 2652627/3593733 samples
  'message.usage.iterations.[].model'?: object | string; // present in 48/3593733 samples
  'message.usage.iterations.[].output_tokens'?: number; // present in 2652627/3593733 samples
  'message.usage.iterations.[].type'?: string; // present in 2652627/3593733 samples
  'message.usage.output_tokens': number;
  'message.usage.output_tokens_details'?: object; // present in 2459570/3593733 samples
  'message.usage.output_tokens_details.thinking_tokens'?: number; // present in 2458981/3593733 samples
  'message.usage.server_tool_use'?: object; // present in 2653529/3593733 samples
  'message.usage.server_tool_use.web_fetch_requests'?: number; // present in 2653529/3593733 samples
  'message.usage.server_tool_use.web_search_requests'?: number; // present in 2653529/3593733 samples
  'message.usage.service_tier': object | string;
  'message.usage.speed'?: object | string; // present in 2683234/3593733 samples
  monitorCallRenamed?: boolean; // present in 2/3593733 samples
  parentUuid: object | string;
  perTurnEffort?: object | string; // present in 2385327/3593733 samples
  promptCacheRequested?: string; // present in 1298352/3593733 samples
  quotaLimits?: object; // present in 122/3593733 samples
  'quotaLimits.isUsingOverage'?: boolean; // present in 122/3593733 samples
  'quotaLimits.overageDisabledReason'?: string; // present in 122/3593733 samples
  'quotaLimits.overageStatus'?: string; // present in 122/3593733 samples
  'quotaLimits.rateLimitType'?: string; // present in 122/3593733 samples
  'quotaLimits.resetsAt'?: number; // present in 122/3593733 samples
  'quotaLimits.status'?: string; // present in 122/3593733 samples
  'quotaLimits.unifiedRateLimitFallbackAvailable'?: boolean; // present in 122/3593733 samples
  requestId?: string; // present in 3593272/3593733 samples
  requestRef?: string; // present in 1575520/3593733 samples
  requestSessionId?: string; // present in 21/3593733 samples
  requestedModel?: string; // present in 1645398/3593733 samples
  serverClassifierRequest?: string; // present in 257034/3593733 samples
  sessionId: string;
  session_id?: string; // present in 18895/3593733 samples
  slug?: string; // present in 871588/3593733 samples
  staysIfReplyIsCut?: boolean; // present in 2855/3593733 samples
  streamCutCause?: string; // present in 29/3593733 samples
  supersedesUuids?: object; // present in 10/3593733 samples
  'supersedesUuids.[]'?: string; // present in 10/3593733 samples
  thinkingDisplay?: string; // present in 403908/3593733 samples
  thinkingDurationMs?: number; // present in 499430/3593733 samples
  timestamp: string;
  toolInputStreamMs?: number; // present in 763564/3593733 samples
  toolLimits?: object; // present in 249503/3593733 samples
  'toolLimits.disallowedTools'?: object; // present in 3261/3593733 samples
  'toolLimits.disallowedTools.[]'?: string; // present in 3261/3593733 samples
  'toolLimits.tools'?: object; // present in 121961/3593733 samples
  'toolLimits.tools.[]'?: string; // present in 121961/3593733 samples
  truncatedAfterOutput?: boolean; // present in 4/3593733 samples
  type: string;
  userType: string;
  uuid: string;
  version: string;
  wireIngestContext?: object; // present in 251249/3593733 samples
  'wireIngestContext.[dynamic-key]'?: object; // present in 251249/3593733 samples
  wireToolInputs?: object; // present in 1391065/3593733 samples
  'wireToolInputs.[dynamic-key]'?: object; // present in 1391065/3593733 samples
}

/**
 * Transcript type `"atis-latch"`. Observed 320810 time(s), CLI "(unknown)".
 */
export interface AtisLatch {
  atis: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"attachment"`. Observed 9624953 time(s), CLI "2.1.215–2.1.354".
 */
export interface Attachment {
  agentId?: string; // present in 6075627/9624953 samples
  attachment: object;
  'attachment.accountMemoryBatch'?: boolean; // present in 24/9624953 samples
  'attachment.accountUuid'?: string; // present in 652/9624953 samples
  'attachment.addedBlocks'?: object; // present in 48536/9624953 samples
  'attachment.addedBlocks.[]'?: string; // present in 48340/9624953 samples
  'attachment.addedLines'?: object; // present in 91341/9624953 samples
  'attachment.addedLines.[]'?: string; // present in 69266/9624953 samples
  'attachment.addedNames'?: object; // present in 110909/9624953 samples
  'attachment.addedNames.[]'?: string; // present in 88795/9624953 samples
  'attachment.addedServerInstructions'?: object; // present in 1828/9624953 samples
  'attachment.addedServerInstructions.[]'?: string; // present in 1814/9624953 samples
  'attachment.addedTypes'?: object; // present in 28968/9624953 samples
  'attachment.addedTypes.[]'?: string; // present in 28915/9624953 samples
  'attachment.allowedTools'?: object; // present in 15384/9624953 samples
  'attachment.allowedTools.[]'?: string; // present in 470/9624953 samples
  'attachment.approvalWording'?: boolean; // present in 2/9624953 samples
  'attachment.autoMemory'?: boolean; // present in 5/9624953 samples
  'attachment.autoModeConsentFlow'?: boolean; // present in 21544/9624953 samples
  'attachment.availableCommandCount'?: number; // present in 8/9624953 samples
  'attachment.availableCommandNames'?: object; // present in 8/9624953 samples
  'attachment.availableCommandNames.[]'?: string; // present in 8/9624953 samples
  'attachment.banner'?: string; // present in 1612/9624953 samples
  'attachment.bashFirst'?: boolean; // present in 21551/9624953 samples
  'attachment.bashFirstSteer'?: string; // present in 20654/9624953 samples
  'attachment.blockHashes'?: object; // present in 347/9624953 samples
  'attachment.blockHashes.[]'?: string; // present in 347/9624953 samples
  'attachment.blockingError'?: object; // present in 8933/9624953 samples
  'attachment.blockingError.blockingError'?: string; // present in 8933/9624953 samples
  'attachment.blockingError.command'?: string; // present in 8933/9624953 samples
  'attachment.builtInPluginTypes'?: object; // present in 13133/9624953 samples
  'attachment.builtInTypes'?: object; // present in 16409/9624953 samples
  'attachment.builtInTypes.[]'?: string; // present in 16130/9624953 samples
  'attachment.bypass'?: boolean; // present in 21544/9624953 samples
  'attachment.canContinueAgent'?: boolean; // present in 582/9624953 samples
  'attachment.carried'?: boolean; // present in 8/9624953 samples
  'attachment.causeNeutral'?: boolean; // present in 172/9624953 samples
  'attachment.changed'?: boolean; // present in 1268/9624953 samples
  'attachment.changes'?: object; // present in 3244/9624953 samples
  'attachment.changes.[]'?: object; // present in 3244/9624953 samples
  'attachment.changes.[].added'?: object; // present in 21/9624953 samples
  'attachment.changes.[].added.[]'?: string; // present in 16/9624953 samples
  'attachment.changes.[].field'?: string; // present in 3244/9624953 samples
  'attachment.changes.[].from'?: string; // present in 3154/9624953 samples
  'attachment.changes.[].removed'?: object; // present in 21/9624953 samples
  'attachment.changes.[].removed.[]'?: string; // present in 5/9624953 samples
  'attachment.clearAt'?: string; // present in 3391/9624953 samples
  'attachment.cliPrefix'?: string; // present in 43562/9624953 samples
  'attachment.clientChange'?: object; // present in 347/9624953 samples
  'attachment.clientChange.baseline'?: string; // present in 347/9624953 samples
  'attachment.clientChange.callNumber'?: number; // present in 347/9624953 samples
  'attachment.clientChange.firstChangedMessageIndex'?: number; // present in 347/9624953 samples
  'attachment.clientChange.kinds'?: string; // present in 347/9624953 samples
  'attachment.command'?: string; // present in 6509784/9624953 samples
  'attachment.commandMode'?: string; // present in 23717/9624953 samples
  'attachment.commandName'?: string; // present in 8/9624953 samples
  'attachment.commit'?: string; // present in 43040/9624953 samples
  'attachment.condition'?: string; // present in 3739/9624953 samples
  'attachment.content'?: object | string; // present in 7715325/9624953 samples
  'attachment.content.[]'?: object | string; // present in 693643/9624953 samples
  'attachment.content.[].activeForm'?: string; // present in 3008/9624953 samples
  'attachment.content.[].content'?: string; // present in 3008/9624953 samples
  'attachment.content.[].status'?: string; // present in 3008/9624953 samples
  'attachment.content.content'?: string; // present in 429964/9624953 samples
  'attachment.content.contentDiffersFromDisk'?: boolean; // present in 429964/9624953 samples
  'attachment.content.file'?: object; // present in 2299/9624953 samples
  'attachment.content.file.content'?: string; // present in 2297/9624953 samples
  'attachment.content.file.filePath'?: string; // present in 2299/9624953 samples
  'attachment.content.file.numLines'?: number; // present in 2297/9624953 samples
  'attachment.content.file.startLine'?: number; // present in 2297/9624953 samples
  'attachment.content.file.totalLines'?: number; // present in 2297/9624953 samples
  'attachment.content.globs'?: object; // present in 359667/9624953 samples
  'attachment.content.globs.[]'?: string; // present in 359667/9624953 samples
  'attachment.content.isRule'?: boolean; // present in 268386/9624953 samples
  'attachment.content.parent'?: string; // present in 1493/9624953 samples
  'attachment.content.path'?: string; // present in 429964/9624953 samples
  'attachment.content.rawContent'?: string; // present in 378044/9624953 samples
  'attachment.content.type'?: string; // present in 432263/9624953 samples
  'attachment.contentWithoutServedSkills'?: string; // present in 4578/9624953 samples
  'attachment.context'?: object; // present in 44549/9624953 samples
  'attachment.context.gitStatus'?: string; // present in 43296/9624953 samples
  'attachment.context.userEmail'?: string; // present in 17116/9624953 samples
  'attachment.contextRendering'?: string; // present in 78760/9624953 samples
  'attachment.cutAtBoundary'?: boolean; // present in 1927/9624953 samples
  'attachment.data'?: object; // present in 2309/9624953 samples
  'attachment.data.[dynamic-key]'?: boolean | number | object | string; // present in 575/9624953 samples
  'attachment.data.findings'?: object; // present in 1729/9624953 samples
  'attachment.data.findings.[]'?: object; // present in 40/9624953 samples
  'attachment.data.findings.[].category'?: string; // present in 40/9624953 samples
  'attachment.data.findings.[].confidence'?: number; // present in 31/9624953 samples
  'attachment.data.findings.[].explanation'?: string; // present in 40/9624953 samples
  'attachment.data.findings.[].filePath'?: string; // present in 40/9624953 samples
  'attachment.data.findings.[].fix'?: string; // present in 40/9624953 samples
  'attachment.data.findings.[].severity'?: string; // present in 40/9624953 samples
  'attachment.data.findings.[].vulnerableCode'?: string; // present in 40/9624953 samples
  'attachment.data.refuted'?: object; // present in 5/9624953 samples
  'attachment.data.survived'?: object; // present in 5/9624953 samples
  'attachment.data.survived.[]'?: number; // present in 5/9624953 samples
  'attachment.date'?: string; // present in 45469/9624953 samples
  'attachment.deliveredVia'?: string; // present in 6/9624953 samples
  'attachment.delivery_id'?: string; // present in 12964/9624953 samples
  'attachment.deltaSummary'?: object | string; // present in 845/9624953 samples
  'attachment.description'?: string; // present in 845/9624953 samples
  'attachment.digests'?: object; // present in 15317/9624953 samples
  'attachment.digests.[]'?: string; // present in 15317/9624953 samples
  'attachment.disallowedTools'?: object; // present in 14/9624953 samples
  'attachment.disallowedTools.[]'?: string; // present in 14/9624953 samples
  'attachment.displayPath'?: string; // present in 433622/9624953 samples
  'attachment.durationMs'?: number; // present in 6510034/9624953 samples
  'attachment.echoWireToolInputs'?: boolean; // present in 78760/9624953 samples
  'attachment.ending'?: string; // present in 2/9624953 samples
  'attachment.endsRequest'?: boolean; // present in 4/9624953 samples
  'attachment.entries'?: object; // present in 254426/9624953 samples
  'attachment.entries.[]'?: object; // present in 10991/9624953 samples
  'attachment.entries.[].defer_loading'?: boolean; // present in 10991/9624953 samples
  'attachment.entries.[].description'?: string; // present in 10991/9624953 samples
  'attachment.entries.[].eager_input_streaming'?: boolean; // present in 10991/9624953 samples
  'attachment.entries.[].input_schema'?: object; // present in 10991/9624953 samples
  'attachment.entries.[].input_schema.$schema'?: string; // present in 8183/9624953 samples
  'attachment.entries.[].input_schema.additionalProperties'?: boolean | object; // present in 4778/9624953 samples
  'attachment.entries.[].input_schema.description'?: string; // present in 1/9624953 samples
  'attachment.entries.[].input_schema.properties'?: object; // present in 10987/9624953 samples
  'attachment.entries.[].input_schema.required'?: object; // present in 9772/9624953 samples
  'attachment.entries.[].input_schema.title'?: string; // present in 6/9624953 samples
  'attachment.entries.[].input_schema.type'?: string; // present in 10991/9624953 samples
  'attachment.entries.[].name'?: string; // present in 10991/9624953 samples
  'attachment.envelopes'?: object; // present in 10/9624953 samples
  'attachment.envelopes.[]'?: string; // present in 4/9624953 samples
  'attachment.exitCode'?: number; // present in 6526313/9624953 samples
  'attachment.exitCommitted'?: boolean; // present in 2/9624953 samples
  'attachment.failed'?: boolean; // present in 37/9624953 samples
  'attachment.failedMcpServers'?: object; // present in 27077/9624953 samples
  'attachment.failedMcpServers.[]'?: object; // present in 20750/9624953 samples
  'attachment.failedMcpServers.[].error'?: string; // present in 20215/9624953 samples
  'attachment.failedMcpServers.[].errorCode'?: string; // present in 20595/9624953 samples
  'attachment.failedMcpServers.[].name'?: string; // present in 20750/9624953 samples
  'attachment.failedMcpServers.[].willRetry'?: string; // present in 7833/9624953 samples
  'attachment.fileSize'?: number; // present in 2/9624953 samples
  'attachment.filename'?: string; // present in 15444/9624953 samples
  'attachment.files'?: object; // present in 47983/9624953 samples
  'attachment.files.[]'?: object; // present in 47983/9624953 samples
  'attachment.files.[].content'?: string; // present in 42695/9624953 samples
  'attachment.files.[].diagnostics'?: object; // present in 5288/9624953 samples
  'attachment.files.[].diagnostics.[]'?: object; // present in 5288/9624953 samples
  'attachment.files.[].path'?: string; // present in 42695/9624953 samples
  'attachment.files.[].type'?: string; // present in 42695/9624953 samples
  'attachment.files.[].uri'?: string; // present in 5288/9624953 samples
  'attachment.finishExposedWork'?: boolean; // present in 11699/9624953 samples
  'attachment.firedAt'?: string; // present in 2/9624953 samples
  'attachment.firstReportForThreadInProcess'?: boolean; // present in 347/9624953 samples
  'attachment.hookEvent'?: string; // present in 7269430/9624953 samples
  'attachment.hookKinds'?: object; // present in 289244/9624953 samples
  'attachment.hookKinds.[]'?: string; // present in 289244/9624953 samples
  'attachment.hookName'?: string; // present in 7269430/9624953 samples
  'attachment.humanTurn'?: boolean; // present in 1766/9624953 samples
  'attachment.ideName'?: string; // present in 7/9624953 samples
  'attachment.identity'?: object; // present in 45453/9624953 samples
  'attachment.identity.knowledgeCutoff'?: object | string; // present in 45453/9624953 samples
  'attachment.identity.marketingName'?: object | string; // present in 45453/9624953 samples
  'attachment.identity.modelId'?: string; // present in 45453/9624953 samples
  'attachment.imagePasteIds'?: object; // present in 1/9624953 samples
  'attachment.imagePasteIds.[]'?: number; // present in 1/9624953 samples
  'attachment.inlineTools'?: boolean; // present in 37116/9624953 samples
  'attachment.inlinedImagePaths'?: object; // present in 13/9624953 samples
  'attachment.inlinedImagePaths.[]'?: string; // present in 13/9624953 samples
  'attachment.isInitial'?: boolean; // present in 73057/9624953 samples
  'attachment.isMeta'?: boolean; // present in 1704/9624953 samples
  'attachment.isNew'?: boolean; // present in 5288/9624953 samples
  'attachment.isOwnText'?: boolean; // present in 1331/9624953 samples
  'attachment.isStartup'?: boolean; // present in 326/9624953 samples
  'attachment.isSubAgent'?: boolean; // present in 55/9624953 samples
  'attachment.itemCount'?: number; // present in 9005/9624953 samples
  'attachment.iterations'?: number; // present in 250/9624953 samples
  'attachment.keptReminders'?: boolean; // present in 38810/9624953 samples
  'attachment.kinds'?: object; // present in 10/9624953 samples
  'attachment.kinds.[]'?: string; // present in 4/9624953 samples
  'attachment.language'?: string; // present in 3786/9624953 samples
  'attachment.leadingTools'?: object; // present in 2133/9624953 samples
  'attachment.leadingTools.[]'?: string; // present in 2133/9624953 samples
  'attachment.lineEnd'?: number; // present in 7/9624953 samples
  'attachment.lineStart'?: number; // present in 7/9624953 samples
  'attachment.listedServers'?: object; // present in 590/9624953 samples
  'attachment.listedServers.[]'?: object; // present in 590/9624953 samples
  'attachment.listedServers.[].plugin_id'?: string; // present in 26/9624953 samples
  'attachment.listedServers.[].plugin_id_hash'?: string; // present in 26/9624953 samples
  'attachment.listedServers.[].transport'?: string; // present in 590/9624953 samples
  'attachment.listedServers.[].type'?: string; // present in 590/9624953 samples
  'attachment.loadedBeforeSummaryNames'?: object; // present in 345/9624953 samples
  'attachment.loadedBeforeSummaryNames.[]'?: string; // present in 345/9624953 samples
  'attachment.loadedNames'?: object; // present in 30/9624953 samples
  'attachment.loadedNames.[]'?: string; // present in 30/9624953 samples
  'attachment.managedCommit'?: boolean; // present in 42688/9624953 samples
  'attachment.managedPr'?: boolean; // present in 42688/9624953 samples
  'attachment.markedAsMcpSkillListing'?: boolean; // present in 590/9624953 samples
  'attachment.maxTurns'?: number; // present in 278/9624953 samples
  'attachment.mentions'?: object; // present in 2/9624953 samples
  'attachment.mentions.[]'?: string; // present in 2/9624953 samples
  'attachment.met'?: boolean; // present in 3739/9624953 samples
  'attachment.model'?: string; // present in 11612/9624953 samples
  'attachment.name'?: string; // present in 2/9624953 samples
  'attachment.nameOnlyAnnouncements'?: object; // present in 3894/9624953 samples
  'attachment.nameOnlyAnnouncements.[]'?: string; // present in 3894/9624953 samples
  'attachment.names'?: object; // present in 44089/9624953 samples
  'attachment.names.[]'?: string; // present in 44089/9624953 samples
  'attachment.needsAuthMcpServers'?: object; // present in 29702/9624953 samples
  'attachment.needsAuthMcpServers.[]'?: string; // present in 24190/9624953 samples
  'attachment.needsAuthRedials'?: object; // present in 738/9624953 samples
  'attachment.needsAuthRedials.[]'?: string; // present in 738/9624953 samples
  'attachment.newDate'?: string; // present in 556/9624953 samples
  'attachment.newlyDropped'?: object; // present in 347/9624953 samples
  'attachment.newlyDropped.blockCount'?: number; // present in 347/9624953 samples
  'attachment.newlyDropped.first'?: object; // present in 347/9624953 samples
  'attachment.newlyDropped.first.blockIndex'?: number; // present in 347/9624953 samples
  'attachment.newlyDropped.first.messageIndex'?: number; // present in 347/9624953 samples
  'attachment.newlyDropped.last'?: object; // present in 347/9624953 samples
  'attachment.newlyDropped.last.blockIndex'?: number; // present in 347/9624953 samples
  'attachment.newlyDropped.last.messageIndex'?: number; // present in 347/9624953 samples
  'attachment.newlyDropped.reason'?: string; // present in 347/9624953 samples
  'attachment.newlyDropped.reasonCounts'?: object; // present in 342/9624953 samples
  'attachment.newlyDropped.reasonCounts.model_mismatch'?: number; // present in 14/9624953 samples
  'attachment.newlyDropped.reasonCounts.other'?: number; // present in 25/9624953 samples
  'attachment.newlyDropped.reasonCounts.prefix_mismatch'?: number; // present in 305/9624953 samples
  'attachment.newlyDropped.turnCount'?: number; // present in 347/9624953 samples
  'attachment.onlyAsSystemMessage'?: boolean; // present in 35/9624953 samples
  'attachment.organizationUuid'?: string; // present in 40192/9624953 samples
  'attachment.origin'?: object; // present in 16689/9624953 samples
  'attachment.origin.body'?: string; // present in 347/9624953 samples
  'attachment.origin.from'?: string; // present in 347/9624953 samples
  'attachment.origin.fromMode'?: string; // present in 55/9624953 samples
  'attachment.origin.fullHopChain'?: object; // present in 5/9624953 samples
  'attachment.origin.fullHopChain.[]'?: string; // present in 5/9624953 samples
  'attachment.origin.hopChain'?: object; // present in 15/9624953 samples
  'attachment.origin.hopChain.[]'?: string; // present in 15/9624953 samples
  'attachment.origin.hostInjected'?: boolean; // present in 8/9624953 samples
  'attachment.origin.kind'?: string; // present in 16689/9624953 samples
  'attachment.origin.mcpTask'?: object; // present in 2/9624953 samples
  'attachment.origin.mcpTask.description'?: string; // present in 2/9624953 samples
  'attachment.origin.msg_id'?: string; // present in 47/9624953 samples
  'attachment.origin.name'?: string; // present in 347/9624953 samples
  'attachment.origin.producer'?: string; // present in 11733/9624953 samples
  'attachment.origin.senderTaskId'?: string; // present in 292/9624953 samples
  'attachment.origin.verifiedLocal'?: boolean; // present in 11/9624953 samples
  'attachment.origin.verifiedPeerPid'?: number; // present in 47/9624953 samples
  'attachment.outputFilePath'?: string; // present in 806/9624953 samples
  'attachment.path'?: string; // present in 429965/9624953 samples
  'attachment.pathOnly'?: boolean; // present in 762/9624953 samples
  'attachment.pendingMcpServers'?: object; // present in 30350/9624953 samples
  'attachment.pendingMcpServers.[]'?: string; // present in 1243/9624953 samples
  'attachment.planExists'?: boolean; // present in 70/9624953 samples
  'attachment.planFilePath'?: string; // present in 70/9624953 samples
  'attachment.pollCall'?: string; // present in 6/9624953 samples
  'attachment.pr'?: string; // present in 43040/9624953 samples
  'attachment.processId'?: string; // present in 22099/9624953 samples
  'attachment.prompt'?: object | string; // present in 25219/9624953 samples
  'attachment.prompt.[]'?: object; // present in 3024/9624953 samples
  'attachment.prompt.[].source'?: object; // present in 134/9624953 samples
  'attachment.prompt.[].source.data'?: string; // present in 134/9624953 samples
  'attachment.prompt.[].source.media_type'?: string; // present in 134/9624953 samples
  'attachment.prompt.[].source.type'?: string; // present in 134/9624953 samples
  'attachment.prompt.[].text'?: string; // present in 3011/9624953 samples
  'attachment.prompt.[].title'?: string; // present in 2/9624953 samples
  'attachment.prompt.[].type'?: string; // present in 3024/9624953 samples
  'attachment.promptRewritten'?: boolean; // present in 12/9624953 samples
  'attachment.provenance'?: object; // present in 10/9624953 samples
  'attachment.provenance.[]'?: object; // present in 10/9624953 samples
  'attachment.querySource'?: string; // present in 347/9624953 samples
  'attachment.readdedNames'?: object; // present in 62373/9624953 samples
  'attachment.readdedNames.[]'?: string; // present in 117/9624953 samples
  'attachment.reason'?: string; // present in 3736/9624953 samples
  'attachment.remainingWakeCount'?: number; // present in 10/9624953 samples
  'attachment.reminderFold'?: boolean; // present in 80124/9624953 samples
  'attachment.reminderId'?: string; // present in 1093/9624953 samples
  'attachment.reminderType'?: string; // present in 55/9624953 samples
  'attachment.removed'?: object; // present in 269/9624953 samples
  'attachment.removed.[]'?: string; // present in 269/9624953 samples
  'attachment.removedByBlock'?: object; // present in 9/9624953 samples
  'attachment.removedByBlock.[]'?: string; // present in 9/9624953 samples
  'attachment.removedNames'?: object; // present in 110909/9624953 samples
  'attachment.removedNames.[]'?: string; // present in 891/9624953 samples
  'attachment.removedTypes'?: object; // present in 28968/9624953 samples
  'attachment.removedTypes.[]'?: string; // present in 68/9624953 samples
  'attachment.replacedNames'?: object; // present in 6/9624953 samples
  'attachment.replacedNames.[]'?: string; // present in 6/9624953 samples
  'attachment.replacesPath'?: string; // present in 28/9624953 samples
  'attachment.requestId'?: string; // present in 347/9624953 samples
  'attachment.rereadEntry'?: object; // present in 6129/9624953 samples
  'attachment.rereadEntry.contentHash'?: string; // present in 6129/9624953 samples
  'attachment.rereadEntry.contentLength'?: number; // present in 6129/9624953 samples
  'attachment.rereadEntry.isPartialView'?: boolean; // present in 933/9624953 samples
  'attachment.rereadEntry.timestamp'?: number; // present in 6129/9624953 samples
  'attachment.response'?: object; // present in 22099/9624953 samples
  'attachment.restoredNames'?: object; // present in 2/9624953 samples
  'attachment.restoredNames.[]'?: string; // present in 2/9624953 samples
  'attachment.retractedTools'?: object; // present in 31/9624953 samples
  'attachment.retractedTools.[]'?: object; // present in 31/9624953 samples
  'attachment.retractedTools.[].cause'?: string; // present in 31/9624953 samples
  'attachment.retractedTools.[].name'?: string; // present in 31/9624953 samples
  'attachment.rowSource'?: string; // present in 4256/9624953 samples
  'attachment.runId'?: string; // present in 9656/9624953 samples
  'attachment.savedCopyFraming'?: object; // present in 1418/9624953 samples
  'attachment.savedCopyFraming.enveloped'?: boolean; // present in 1418/9624953 samples
  'attachment.savedCopyFraming.lead'?: string; // present in 4/9624953 samples
  'attachment.savedCopyFraming.notice'?: string; // present in 4/9624953 samples
  'attachment.savedCopyFraming.tail'?: string; // present in 4/9624953 samples
  'attachment.scope'?: string; // present in 16/9624953 samples
  'attachment.searchMayBeAbsent'?: boolean; // present in 4/9624953 samples
  'attachment.sendAgain'?: boolean; // present in 2/9624953 samples
  'attachment.sendMessageToolAbsent'?: boolean; // present in 1/9624953 samples
  'attachment.sendUserFileHint'?: boolean; // present in 43040/9624953 samples
  'attachment.sentAs'?: string; // present in 36/9624953 samples
  'attachment.sentAtMs'?: number; // present in 4/9624953 samples
  'attachment.sentinel'?: boolean; // present in 614/9624953 samples
  'attachment.servers'?: object; // present in 4/9624953 samples
  'attachment.servers.[]'?: object; // present in 4/9624953 samples
  'attachment.servers.[].authTool'?: string; // present in 4/9624953 samples
  'attachment.servers.[].name'?: string; // present in 4/9624953 samples
  'attachment.shell'?: object; // present in 107/9624953 samples
  'attachment.shell.command'?: string; // present in 107/9624953 samples
  'attachment.shell.kind'?: string; // present in 107/9624953 samples
  'attachment.shell.toolUseId'?: string; // present in 107/9624953 samples
  'attachment.showConcurrencyNote'?: boolean; // present in 28968/9624953 samples
  'attachment.showsHookName'?: boolean; // present in 22099/9624953 samples
  'attachment.skillCount'?: number; // present in 44089/9624953 samples
  'attachment.skillDir'?: string; // present in 69/9624953 samples
  'attachment.skillName'?: string; // present in 642/9624953 samples
  'attachment.skillNames'?: object; // present in 69/9624953 samples
  'attachment.skillNames.[]'?: string; // present in 69/9624953 samples
  'attachment.skills'?: object; // present in 661/9624953 samples
  'attachment.skills.[]'?: object; // present in 661/9624953 samples
  'attachment.skills.[].content'?: string; // present in 661/9624953 samples
  'attachment.skills.[].name'?: string; // present in 661/9624953 samples
  'attachment.skills.[].path'?: string; // present in 661/9624953 samples
  'attachment.slowTurn'?: boolean; // present in 32/9624953 samples
  'attachment.snapshot'?: object; // present in 47296/9624953 samples
  'attachment.snapshot.additionalWorkingDirectories'?: object; // present in 47296/9624953 samples
  'attachment.snapshot.additionalWorkingDirectories.[]'?: string; // present in 46570/9624953 samples
  'attachment.snapshot.isGitRepo'?: boolean; // present in 47296/9624953 samples
  'attachment.snapshot.isWorktree'?: boolean; // present in 47296/9624953 samples
  'attachment.snapshot.osVersion'?: string; // present in 47296/9624953 samples
  'attachment.snapshot.platform'?: string; // present in 47296/9624953 samples
  'attachment.snapshot.scratchpadDirectory'?: string; // present in 45957/9624953 samples
  'attachment.snapshot.shell'?: string; // present in 47296/9624953 samples
  'attachment.snapshot.workingDirectory'?: string; // present in 47296/9624953 samples
  'attachment.snippet'?: string; // present in 11832/9624953 samples
  'attachment.source_uuid'?: string; // present in 18447/9624953 samples
  'attachment.spokenOnCall'?: object; // present in 2/9624953 samples
  'attachment.spokenOnCall.callerMayNotKnow'?: boolean; // present in 2/9624953 samples
  'attachment.spokenTurn'?: boolean; // present in 2/9624953 samples
  'attachment.status'?: string; // present in 845/9624953 samples
  'attachment.stderr'?: string; // present in 6526313/9624953 samples
  'attachment.stdout'?: string; // present in 6526313/9624953 samples
  'attachment.steerOnly'?: boolean; // present in 21551/9624953 samples
  'attachment.stopOwnProgramsOnly'?: boolean; // present in 2/9624953 samples
  'attachment.style'?: object | string; // present in 440179/9624953 samples
  'attachment.style.name'?: string; // present in 3773/9624953 samples
  'attachment.style.prompt'?: string; // present in 3773/9624953 samples
  'attachment.suggestion'?: string; // present in 2/9624953 samples
  'attachment.surfacedDefinitions'?: object; // present in 8012/9624953 samples
  'attachment.surfacedDefinitions.[]'?: object; // present in 8012/9624953 samples
  'attachment.surfacedDefinitions.[].definition'?: object; // present in 8010/9624953 samples
  'attachment.surfacedDefinitions.[].definition.description'?: string; // present in 8010/9624953 samples
  'attachment.surfacedDefinitions.[].definition.eager_input_streaming'?: boolean; // present in 8010/9624953 samples
  'attachment.surfacedDefinitions.[].definition.input_schema'?: object; // present in 8010/9624953 samples
  'attachment.surfacedDefinitions.[].definition.name'?: string; // present in 8010/9624953 samples
  'attachment.surfacedDefinitions.[].listing'?: string; // present in 8012/9624953 samples
  'attachment.surfacedDefinitions.[].name'?: string; // present in 8012/9624953 samples
  'attachment.surfacedDefinitions.[].sameAs'?: string; // present in 2/9624953 samples
  'attachment.surfacedNames'?: object; // present in 13731/9624953 samples
  'attachment.surfacedNames.[]'?: string; // present in 13731/9624953 samples
  'attachment.systemPrompt'?: object; // present in 87422/9624953 samples
  'attachment.systemPrompt.[]'?: string; // present in 87422/9624953 samples
  'attachment.systemTurns'?: boolean; // present in 38810/9624953 samples
  'attachment.taskId'?: string; // present in 845/9624953 samples
  'attachment.taskType'?: string; // present in 845/9624953 samples
  'attachment.tasks'?: object; // present in 3/9624953 samples
  'attachment.tellsReplacedAreGone'?: boolean; // present in 8/9624953 samples
  'attachment.text'?: string; // present in 586545/9624953 samples
  'attachment.textAuthors'?: object; // present in 7/9624953 samples
  'attachment.textAuthors.[]'?: object; // present in 7/9624953 samples
  'attachment.textAuthors.[].author'?: string; // present in 7/9624953 samples
  'attachment.textAuthors.[].block'?: number; // present in 7/9624953 samples
  'attachment.textAuthors.[].from'?: number; // present in 7/9624953 samples
  'attachment.textAuthors.[].sum'?: string; // present in 7/9624953 samples
  'attachment.textAuthors.[].to'?: number; // present in 7/9624953 samples
  'attachment.textNotTyped'?: boolean; // present in 12/9624953 samples
  'attachment.thinkingBlocksSent'?: number; // present in 347/9624953 samples
  'attachment.thinkingTurnsSent'?: number; // present in 347/9624953 samples
  'attachment.timedOut'?: boolean; // present in 5570/9624953 samples
  'attachment.timeoutMs'?: number; // present in 5570/9624953 samples
  'attachment.timestamp'?: string; // present in 23721/9624953 samples
  'attachment.tokens'?: number; // present in 250/9624953 samples
  'attachment.toolChangeHeader'?: boolean; // present in 37116/9624953 samples
  'attachment.toolInputCopies'?: object; // present in 240159/9624953 samples
  'attachment.toolInputCopies.[]'?: object; // present in 240159/9624953 samples
  'attachment.toolInputCopies.[].copy'?: string; // present in 240159/9624953 samples
  'attachment.toolInputCopies.[].id'?: string; // present in 240159/9624953 samples
  'attachment.toolName'?: string; // present in 21043/9624953 samples
  'attachment.toolSearchAbsent'?: boolean; // present in 18/9624953 samples
  'attachment.toolUseID'?: string; // present in 7251330/9624953 samples
  'attachment.tools'?: object; // present in 43653/9624953 samples
  'attachment.tools.[]'?: object; // present in 43262/9624953 samples
  'attachment.tools.[].description'?: string; // present in 43262/9624953 samples
  'attachment.tools.[].name'?: string; // present in 43262/9624953 samples
  'attachment.tools.[].schema'?: object; // present in 43262/9624953 samples
  'attachment.tools.[].schema.description'?: string; // present in 43262/9624953 samples
  'attachment.tools.[].schema.eager_input_streaming'?: boolean; // present in 43262/9624953 samples
  'attachment.tools.[].schema.input_schema'?: object; // present in 43262/9624953 samples
  'attachment.tools.[].schema.name'?: string; // present in 43262/9624953 samples
  'attachment.tools.[].server'?: string; // present in 10502/9624953 samples
  'attachment.toolsUsed'?: object; // present in 4/9624953 samples
  'attachment.toolsUsed.[]'?: string; // present in 4/9624953 samples
  'attachment.toolsUsedDelta'?: object; // present in 163/9624953 samples
  'attachment.toolsUsedDelta.[]'?: string; // present in 163/9624953 samples
  'attachment.triggerId'?: string; // present in 2/9624953 samples
  'attachment.turnCount'?: number; // present in 278/9624953 samples
  'attachment.turnReminder'?: string; // present in 436404/9624953 samples
  'attachment.type': string;
  'attachment.unread'?: string; // present in 2/9624953 samples
  'attachment.url'?: object; // present in 43040/9624953 samples
  'attachment.usage'?: object; // present in 5226/9624953 samples
  'attachment.usage.durationMs'?: number; // present in 5226/9624953 samples
  'attachment.usage.toolUses'?: number; // present in 5226/9624953 samples
  'attachment.usage.totalTokens'?: number; // present in 5226/9624953 samples
  'attachment.wakeup'?: object; // present in 3/9624953 samples
  'attachment.wakeup.prompt'?: string; // present in 3/9624953 samples
  'attachment.wakeup.reason'?: string; // present in 3/9624953 samples
  'attachment.wakeup.scheduledFor'?: number; // present in 3/9624953 samples
  'attachment.wireHiddenNames'?: object; // present in 50245/9624953 samples
  cwd: string;
  dataFlowOn?: boolean; // present in 2744156/9624953 samples
  entrypoint: string;
  forkedFrom?: object; // present in 62/9624953 samples
  'forkedFrom.messageUuid'?: string; // present in 62/9624953 samples
  'forkedFrom.sessionId'?: string; // present in 62/9624953 samples
  forkedSkill?: boolean; // present in 3542/9624953 samples
  gitBranch: string;
  isSidechain: boolean;
  isUntagged?: boolean; // present in 2/9624953 samples
  outsideTextTurn?: boolean; // present in 524/9624953 samples
  parentUuid: object | string;
  placement?: string; // present in 2/9624953 samples
  rendered?: object; // present in 2271462/9624953 samples
  'rendered.[]'?: object; // present in 2271462/9624953 samples
  'rendered.[].content'?: object | string; // present in 2271462/9624953 samples
  'rendered.[].content.[]'?: object; // present in 3468/9624953 samples
  'rendered.[].content.[].text'?: string; // present in 3468/9624953 samples
  'rendered.[].content.[].type'?: string; // present in 3468/9624953 samples
  renderedBesideToolResult?: boolean; // present in 36030/9624953 samples
  renderedInHumanTurn?: object; // present in 14235/9624953 samples
  'renderedInHumanTurn.[]'?: object; // present in 14235/9624953 samples
  'renderedInHumanTurn.[].content'?: string; // present in 14235/9624953 samples
  renderedRole?: string; // present in 1851898/9624953 samples
  sessionId: string;
  session_id?: string; // present in 70155/9624953 samples
  skillDenies?: object; // present in 2542/9624953 samples
  'skillDenies.[]'?: string; // present in 54/9624953 samples
  slug?: string; // present in 2699384/9624953 samples
  timestamp: string;
  toolLimits?: object; // present in 752058/9624953 samples
  'toolLimits.disallowedTools'?: object; // present in 11762/9624953 samples
  'toolLimits.disallowedTools.[]'?: string; // present in 11762/9624953 samples
  'toolLimits.tools'?: object; // present in 404689/9624953 samples
  'toolLimits.tools.[]'?: string; // present in 404689/9624953 samples
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"bridge-session"`. Observed 245 time(s), CLI "(unknown)".
 */
export interface BridgeSession {
  bridgeSessionId: string;
  lastSequenceNum: number;
  ownerAccountUuid?: string; // present in 69/245 samples
  ownerOrganizationUuid?: string; // present in 69/245 samples
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"call-started"`. Observed 24066 time(s), CLI "(unknown)".
 */
export interface CallStarted {
  input: object;
  'input.[dynamic-key]'?: boolean | number | object | string; // present in 1414/24066 samples
  'input.action'?: string; // present in 181/24066 samples
  'input.args'?: string; // present in 313/24066 samples
  'input.command'?: string; // present in 20016/24066 samples
  'input.content'?: string; // present in 1089/24066 samples
  'input.delaySeconds'?: number; // present in 16/24066 samples
  'input.description'?: string; // present in 17953/24066 samples
  'input.discard_changes'?: boolean; // present in 11/24066 samples
  'input.file_path'?: string; // present in 1697/24066 samples
  'input.name'?: string; // present in 123/24066 samples
  'input.new_string'?: string; // present in 608/24066 samples
  'input.noop'?: boolean; // present in 16/24066 samples
  'input.old_string'?: string; // present in 608/24066 samples
  'input.path'?: string; // present in 67/24066 samples
  'input.prompt'?: string; // present in 16/24066 samples
  'input.reason'?: string; // present in 16/24066 samples
  'input.replace_all'?: boolean; // present in 608/24066 samples
  'input.run_in_background'?: boolean; // present in 1300/24066 samples
  'input.skill'?: string; // present in 434/24066 samples
  'input.stop'?: boolean; // present in 2/24066 samples
  'input.task_id'?: string; // present in 106/24066 samples
  'input.timeout'?: number; // present in 2323/24066 samples
  'input.timeout_ms'?: number; // present in 8/24066 samples
  lastRowUuid: string;
  name: string;
  promptUuid: string;
  sessionId: string;
  timestamp: string;
  toolUseId: string;
  type: string;
}

/**
 * Transcript type `"cost-state"`. Observed 3817 time(s), CLI "(unknown)".
 */
export interface CostState {
  hasUnknownModelCost: boolean;
  modelUsage: object;
  'modelUsage.[dynamic-key]'?: object; // present in 3581/3817 samples
  sessionId: string;
  startTime: number;
  totalAPIDuration: number;
  totalAPIDurationWithoutRetries: number;
  totalCostUSD: number;
  totalDuration: number;
  totalLinesAdded: number;
  totalLinesRemoved: number;
  totalToolDuration: number;
  type: string;
}

/**
 * Transcript type `"custom-title"`. Observed 189111 time(s), CLI "(unknown)".
 */
export interface CustomTitle {
  customTitle: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"data-flow-incomplete"`. Observed 111 time(s), CLI "(unknown)".
 */
export interface DataFlowIncomplete {
  agentId?: string; // present in 6/111 samples
  codes: object;
  'codes.[]': number;
  sessionId: string;
  type: string;
  v: number;
}

/**
 * Transcript type `"data-flow-records"`. Observed 441768 time(s), CLI "(unknown)".
 */
export interface DataFlowRecords {
  agentId?: string; // present in 44732/441768 samples
  records: object;
  'records.[]'?: object; // present in 427603/441768 samples
  'records.[].event_id'?: string; // present in 9748/441768 samples
  'records.[].inner_call_index'?: number; // present in 14/441768 samples
  'records.[].listed'?: object; // present in 361587/441768 samples
  'records.[].listed.[]'?: string; // present in 361587/441768 samples
  'records.[].mark_sent_by'?: string; // present in 9920/441768 samples
  'records.[].mcp_tool_name'?: string; // present in 41001/441768 samples
  'records.[].no_message'?: boolean; // present in 924/441768 samples
  'records.[].plugin_id'?: string; // present in 1641/441768 samples
  'records.[].response_id'?: string; // present in 388958/441768 samples
  'records.[].server'?: object; // present in 44695/441768 samples
  'records.[].server.directory_id'?: object | string; // present in 56/441768 samples
  'records.[].server.id'?: string; // present in 8314/441768 samples
  'records.[].server.plugin_id'?: string; // present in 28242/441768 samples
  'records.[].server.plugin_id_hash'?: string; // present in 29359/441768 samples
  'records.[].server.transport'?: string; // present in 32993/441768 samples
  'records.[].server.type'?: string; // present in 44695/441768 samples
  'records.[].source'?: object; // present in 954/441768 samples
  'records.[].source.id'?: object | string; // present in 954/441768 samples
  'records.[].source.type'?: string; // present in 954/441768 samples
  'records.[].tool_name'?: string; // present in 46857/441768 samples
  'records.[].tool_use_id'?: string; // present in 43295/441768 samples
  'records.[].touched'?: object; // present in 4876/441768 samples
  'records.[].touched.action'?: string; // present in 4876/441768 samples
  'records.[].touched.id'?: object | string; // present in 4876/441768 samples
  'records.[].touched.kind'?: string; // present in 4876/441768 samples
  'records.[].web'?: object; // present in 453/441768 samples
  'records.[].web.[]'?: object; // present in 453/441768 samples
  'records.[].web.[].[]'?: number; // present in 453/441768 samples
  sessionId: string;
  snapshot?: boolean; // present in 5087/441768 samples
  type: string;
  v: number;
}

/**
 * Transcript type `"denial-counts"`. Observed 20 time(s), CLI "(unknown)".
 */
export interface DenialCounts {
  consecutive: number;
  sessionId: string;
  total: number;
  type: string;
}

/**
 * Transcript type `"derived-from"`. Observed 786 time(s), CLI "(unknown)".
 */
export interface DerivedFrom {
  sessionId: string;
  sessions: object;
  'sessions.[]': object;
  'sessions.[].id': object | string;
  'sessions.[].started'?: string; // present in 357/786 samples
  'sessions.[].type': string;
  'sessions.[].via': string;
  type: string;
  v: number;
}

/**
 * Transcript type `"file-history-delta"`. Observed 24865 time(s), CLI "(unknown)".
 */
export interface FileHistoryDelta {
  backup: object;
  'backup.backupFileName': object | string;
  'backup.backupTime': string;
  'backup.realParentDir'?: string; // present in 24859/24865 samples
  'backup.version': number;
  messageId: string;
  snapshotMessageId: string;
  timestamp: string;
  trackingPath: string;
  type: string;
}

/**
 * Transcript type `"file-history-snapshot"`. Observed 33225 time(s), CLI "(unknown)".
 */
export interface FileHistorySnapshot {
  isSnapshotUpdate: boolean;
  messageId: string;
  snapshot: object;
  'snapshot.hasSkippedDiff'?: boolean; // present in 19/33225 samples
  'snapshot.hasUntrackedChanges'?: boolean; // present in 22/33225 samples
  'snapshot.messageId': string;
  'snapshot.preCheckpoint'?: boolean; // present in 12/33225 samples
  'snapshot.timestamp': string;
  'snapshot.trackedFileBackups': object;
  'snapshot.trackedFileBackups.[dynamic-key]'?: object; // present in 18720/33225 samples
  type: string;
}

/**
 * Transcript type `"fork-context-ref"`. Observed 1 time(s), CLI "(unknown)".
 */
export interface ForkContextRef {
  agentId: string;
  contextLength: number;
  parentLastUuid: string;
  parentSessionId: string;
  type: string;
}

/**
 * Transcript type `"frame-link"`. Observed 6299 time(s), CLI "(unknown)".
 */
export interface FrameLink {
  artifactCount?: number; // present in 6289/6299 samples
  frameUrl?: string; // present in 370/6299 samples
  path?: string; // present in 370/6299 samples
  sessionId: string;
  timestamp: string;
  title?: string; // present in 370/6299 samples
  type: string;
}

/**
 * Transcript type `"last-prompt"`. Observed 357541 time(s), CLI "(unknown)".
 */
export interface LastPrompt {
  lastPrompt?: string; // present in 334041/357541 samples
  leafUuid: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"mode"`. Observed 74318 time(s), CLI "(unknown)".
 */
export interface Mode {
  mode: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"permission-mode"`. Observed 7549 time(s), CLI "(unknown)".
 */
export interface PermissionMode {
  permissionMode: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"pr-link"`. Observed 186011 time(s), CLI "(unknown)".
 */
export interface PrLink {
  prNumber: number;
  prRepository: string;
  prUrl: string;
  sessionId: string;
  timestamp: string;
  type: string;
}

/**
 * Transcript type `"queue-operation"`. Observed 263262 time(s), CLI "(unknown)".
 */
export interface QueueOperation {
  commandUuid?: string; // present in 13458/263262 samples
  content?: string; // present in 120601/263262 samples
  deliveryId?: string; // present in 12768/263262 samples
  operation: string;
  reason?: string; // present in 19393/263262 samples
  sessionId: string;
  timestamp: string;
  type: string;
}

/**
 * Transcript type `"relocated"`. Observed 65228 time(s), CLI "(unknown)".
 */
export interface Relocated {
  relocatedCwd: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"repl-mode"`. Observed 22 time(s), CLI "(unknown)".
 */
export interface ReplMode {
  replMode: boolean;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"session-owner"`. Observed 135468 time(s), CLI "(unknown)".
 */
export interface SessionOwner {
  accountUuid: string;
  organizationUuid: string;
  sessionId: string;
  type: string;
  via?: string; // present in 44170/135468 samples
}

/**
 * Transcript type `"system:agents_killed"`. Observed 6 time(s), CLI "2.1.258–2.1.289".
 */
export interface SystemAgentsKilled {
  cwd: string;
  entrypoint: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  parentUuid: string;
  sessionId: string;
  slug?: string; // present in 4/6 samples
  subtype: string;
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:api_error"`. Observed 1996 time(s), CLI "2.1.218–2.1.353".
 */
export interface SystemApiError {
  cwd: string;
  dataFlowOn?: boolean; // present in 266/1996 samples
  entrypoint: string;
  error: object;
  'error.connection': object;
  'error.connection.code'?: string; // present in 1585/1996 samples
  'error.connection.isSSLError'?: boolean; // present in 1585/1996 samples
  'error.connection.message'?: string; // present in 1585/1996 samples
  'error.formatted': string;
  'error.isNetworkDown': boolean;
  'error.message': string;
  'error.noResponse'?: object; // present in 1400/1996 samples
  'error.noResponse.retryWaitMs'?: number; // present in 14/1996 samples
  'error.noResponse.waitedMs'?: number; // present in 14/1996 samples
  'error.rateLimits': object;
  'error.requestId'?: string; // present in 383/1996 samples
  'error.status'?: number; // present in 388/1996 samples
  gitBranch: string;
  isSidechain: boolean;
  level: string;
  maxRetries: number;
  parentUuid: string;
  retryAttempt: number;
  retryInMs: number;
  sessionId: string;
  slug?: string; // present in 310/1996 samples
  source: string;
  subtype: string;
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:away_summary"`. Observed 181 time(s), CLI "2.1.258–2.1.295".
 */
export interface SystemAwaySummary {
  content: string;
  cwd: string;
  entrypoint: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  parentUuid: string;
  sessionId: string;
  slug?: string; // present in 47/181 samples
  subtype: string;
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:compact_boundary"`. Observed 761 time(s), CLI "2.1.220–2.1.353".
 */
export interface SystemCompactBoundary {
  agentId?: string; // present in 54/761 samples
  compactMetadata: object;
  'compactMetadata.cumulativeDroppedTokens': number;
  'compactMetadata.durationMs': number;
  'compactMetadata.postTokens': number;
  'compactMetadata.preCompactArtifactReadVersions'?: object; // present in 50/761 samples
  'compactMetadata.preCompactArtifactReadVersions.[]'?: object; // present in 18/761 samples
  'compactMetadata.preCompactArtifactReadVersions.[].slug'?: string; // present in 18/761 samples
  'compactMetadata.preCompactArtifactReadVersions.[].ver'?: string; // present in 18/761 samples
  'compactMetadata.preCompactDiscoveredTools'?: object; // present in 711/761 samples
  'compactMetadata.preCompactDiscoveredTools.[]'?: string; // present in 711/761 samples
  'compactMetadata.preCompactOrganizations'?: object; // present in 441/761 samples
  'compactMetadata.preCompactOrganizations.[]'?: string; // present in 441/761 samples
  'compactMetadata.preCompactOrganizationsCoverStart'?: boolean; // present in 441/761 samples
  'compactMetadata.preTokens': number;
  'compactMetadata.precomputed'?: boolean; // present in 217/761 samples
  'compactMetadata.preservedMessages': object;
  'compactMetadata.preservedMessages.allUuids': object;
  'compactMetadata.preservedMessages.allUuids.[]': string;
  'compactMetadata.preservedMessages.anchorUuid': string;
  'compactMetadata.preservedMessages.uuids': object;
  'compactMetadata.preservedMessages.uuids.[]': string;
  'compactMetadata.preservedSegment': object;
  'compactMetadata.preservedSegment.anchorUuid': string;
  'compactMetadata.preservedSegment.headUuid': string;
  'compactMetadata.preservedSegment.tailUuid': string;
  'compactMetadata.runningTurnPrompt'?: object; // present in 457/761 samples
  'compactMetadata.runningTurnPrompt.clientPlatform'?: string; // present in 92/761 samples
  'compactMetadata.runningTurnSends'?: object; // present in 303/761 samples
  'compactMetadata.runningTurnSends.openerUuid'?: string; // present in 293/761 samples
  'compactMetadata.runningTurnSends.summarisedOnly'?: object; // present in 231/761 samples
  'compactMetadata.runningTurnSends.summarisedOnly.[]'?: string; // present in 231/761 samples
  'compactMetadata.runningTurnSends.uuids'?: object; // present in 303/761 samples
  'compactMetadata.runningTurnSends.uuids.[]'?: string; // present in 80/761 samples
  'compactMetadata.skillDenies'?: object; // present in 8/761 samples
  'compactMetadata.skillDenies.[]'?: string; // present in 4/761 samples
  'compactMetadata.trigger': string;
  content: string;
  cwd: string;
  dataFlowOn?: boolean; // present in 439/761 samples
  entrypoint: string;
  gitBranch: string;
  isMeta?: boolean; // present in 107/761 samples
  isSidechain: boolean;
  level: string;
  logicalParentUuid: string;
  parentUuid: object;
  sessionId: string;
  slug: string;
  subtype: string;
  timestamp: string;
  toolLimits?: object; // present in 14/761 samples
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:informational"`. Observed 381 time(s), CLI "2.1.223–2.1.353".
 */
export interface SystemInformational {
  content: string;
  cwd: string;
  dataFlowOn?: boolean; // present in 129/381 samples
  entrypoint: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  level: string;
  parentUuid: object | string;
  sessionId: string;
  slug?: string; // present in 247/381 samples
  subtype: string;
  tag?: string; // present in 55/381 samples
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:local_command"`. Observed 997 time(s), CLI "2.1.218–2.1.354".
 */
export interface SystemLocalCommand {
  commandOutcome?: object; // present in 3/997 samples
  'commandOutcome.kind'?: string; // present in 3/997 samples
  commandRun?: object; // present in 792/997 samples
  'commandRun.args'?: string; // present in 792/997 samples
  'commandRun.command'?: string; // present in 792/997 samples
  'commandRun.form'?: string; // present in 2/997 samples
  'commandRun.plugin'?: string; // present in 29/997 samples
  content: string;
  contextUsage?: object; // present in 2/997 samples
  'contextUsage.agents'?: object; // present in 2/997 samples
  'contextUsage.agents.[]'?: object; // present in 2/997 samples
  'contextUsage.agents.[].agent_type'?: string; // present in 2/997 samples
  'contextUsage.agents.[].source'?: string; // present in 2/997 samples
  'contextUsage.agents.[].tokens'?: number; // present in 2/997 samples
  'contextUsage.categories'?: object; // present in 2/997 samples
  'contextUsage.categories.[]'?: object; // present in 2/997 samples
  'contextUsage.categories.[].kind'?: string; // present in 2/997 samples
  'contextUsage.categories.[].name'?: string; // present in 2/997 samples
  'contextUsage.categories.[].tokens'?: number; // present in 2/997 samples
  'contextUsage.mcp_tools'?: object; // present in 2/997 samples
  'contextUsage.mcp_tools.[]'?: object; // present in 2/997 samples
  'contextUsage.mcp_tools.[].name'?: string; // present in 2/997 samples
  'contextUsage.mcp_tools.[].server_name'?: string; // present in 2/997 samples
  'contextUsage.mcp_tools.[].tokens'?: number; // present in 2/997 samples
  'contextUsage.memory_files'?: object; // present in 2/997 samples
  'contextUsage.memory_files.[]'?: object; // present in 2/997 samples
  'contextUsage.memory_files.[].path'?: string; // present in 2/997 samples
  'contextUsage.memory_files.[].tokens'?: number; // present in 2/997 samples
  'contextUsage.memory_files.[].type'?: string; // present in 2/997 samples
  'contextUsage.model'?: string; // present in 2/997 samples
  'contextUsage.percentage'?: number; // present in 2/997 samples
  'contextUsage.raw_max_tokens'?: number; // present in 2/997 samples
  'contextUsage.skills'?: object; // present in 2/997 samples
  'contextUsage.skills.[]'?: object; // present in 2/997 samples
  'contextUsage.skills.[].name'?: string; // present in 2/997 samples
  'contextUsage.skills.[].plugin_name'?: string; // present in 2/997 samples
  'contextUsage.skills.[].source'?: string; // present in 2/997 samples
  'contextUsage.skills.[].tokens'?: number; // present in 2/997 samples
  'contextUsage.total_tokens'?: number; // present in 2/997 samples
  cwd: string;
  dataFlowOn?: boolean; // present in 261/997 samples
  entrypoint: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  level: string;
  parentUuid: string;
  sessionId: string;
  slug?: string; // present in 99/997 samples
  submitUuid?: string; // present in 3/997 samples
  subtype: string;
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:model_refusal_fallback"`. Observed 27 time(s), CLI "2.1.261–2.1.282".
 */
export interface SystemModelRefusalFallback {
  apiRefusalCategory: string;
  apiRefusalExplanation: string;
  content: string;
  cwd: string;
  direction: string;
  entrypoint: string;
  fallbackModel: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  level: string;
  originalModel: string;
  parentUuid: string;
  refusedUserMessageUuid: string;
  requestId: string;
  retractedMessageUuids: object;
  'retractedMessageUuids.[]'?: string; // present in 10/27 samples
  scope: string;
  sessionId: string;
  subtype: string;
  timestamp: string;
  trigger: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:stop_hook_summary"`. Observed 104623 time(s), CLI "2.1.215–2.1.354".
 */
export interface SystemStopHookSummary {
  cwd: string;
  dataFlowOn?: boolean; // present in 35009/104623 samples
  entrypoint: string;
  failedHookErrorIndexes?: object; // present in 35543/104623 samples
  'failedHookErrorIndexes.[]'?: number; // present in 7/104623 samples
  forkedFrom?: object; // present in 1/104623 samples
  'forkedFrom.messageUuid'?: string; // present in 1/104623 samples
  'forkedFrom.sessionId'?: string; // present in 1/104623 samples
  gitBranch: string;
  hasOutput: boolean;
  hookAdditionalContext: object;
  'hookAdditionalContext.[]'?: string; // present in 311/104623 samples
  hookCount: number;
  hookErrors: object;
  'hookErrors.[]'?: string; // present in 2827/104623 samples
  hookInfos: object;
  'hookInfos.[]': object;
  'hookInfos.[].command': string;
  'hookInfos.[].durationMs': number;
  'hookInfos.[].promptText'?: string; // present in 3067/104623 samples
  isSidechain: boolean;
  level: string;
  parentUuid: string;
  preventedContinuation: boolean;
  sessionId: string;
  session_id?: string; // present in 1583/104623 samples
  slug?: string; // present in 25760/104623 samples
  stopReason: string;
  subtype: string;
  timestamp: string;
  toolUseID: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:subagent_file_changes"`. Observed 242 time(s), CLI "2.1.345".
 */
export interface SystemSubagentFileChanges {
  bashEditDiff: object;
  'bashEditDiff.changedFiles': object;
  'bashEditDiff.changedLines': object;
  'bashEditDiff.createdFiles': object;
  'bashEditDiff.deletedFiles': object;
  'bashEditDiff.files': object;
  'bashEditDiff.moreFiles': number;
  'bashEditDiff.unavailable': boolean;
  cwd: string;
  dataFlowOn: boolean;
  entrypoint: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  parentUuid: string;
  sessionId: string;
  slug?: string; // present in 72/242 samples
  subtype: string;
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:turn_duration"`. Observed 1494 time(s), CLI "2.1.220–2.1.353".
 */
export interface SystemTurnDuration {
  cwd: string;
  dataFlowOn?: boolean; // present in 15/1494 samples
  durationMs: number;
  entrypoint: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  messageCount: number;
  parentUuid: string;
  pendingBackgroundAgentCount?: number; // present in 831/1494 samples
  sessionId: string;
  slug?: string; // present in 494/1494 samples
  subtype: string;
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:voice_call_talk"`. Observed 80 time(s), CLI "2.1.353".
 */
export interface SystemVoiceCallTalk {
  content: string;
  cwd: string;
  dataFlowOn: boolean;
  entrypoint: string;
  fold?: object; // present in 2/80 samples
  'fold.command'?: object; // present in 2/80 samples
  'fold.command.commandMode'?: string; // present in 2/80 samples
  'fold.command.delivery_id'?: string; // present in 2/80 samples
  'fold.command.isMeta'?: boolean; // present in 2/80 samples
  'fold.command.source_uuid'?: string; // present in 2/80 samples
  'fold.command.textNotTyped'?: boolean; // present in 2/80 samples
  'fold.command.timestamp'?: string; // present in 2/80 samples
  'fold.rendered'?: object; // present in 2/80 samples
  'fold.rendered.[]'?: object; // present in 2/80 samples
  'fold.rendered.[].content'?: string; // present in 2/80 samples
  'fold.renderedRole'?: string; // present in 2/80 samples
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  level: string;
  msgV: number;
  origin: object;
  'origin.inReplyToUuid'?: string; // present in 34/80 samples
  'origin.kind': string;
  'origin.requestUuid'?: string; // present in 4/80 samples
  'origin.saidAt': string;
  parentUuid: string;
  permissionMode?: string; // present in 78/80 samples
  promptId?: string; // present in 78/80 samples
  queueSkipAttachments?: boolean; // present in 78/80 samples
  queueSkipSlashCommands?: boolean; // present in 78/80 samples
  queueTranscriptOnly?: boolean; // present in 78/80 samples
  sentAtMs?: number; // present in 78/80 samples
  sessionId: string;
  subtype: string;
  textNotTyped?: boolean; // present in 78/80 samples
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"tools-used"`. Observed 19264 time(s), CLI "(unknown)".
 */
export interface ToolsUsed {
  sessionId: string;
  tools: object;
  'tools.[]': string;
  type: string;
}

/**
 * Transcript type `"user"`. Observed 2306011 time(s), CLI "2.1.215–2.1.354".
 */
export interface User {
  agentId?: string; // present in 1535781/2306011 samples
  bashEditDiff?: object; // present in 6/2306011 samples
  'bashEditDiff.changedFiles'?: object; // present in 2/2306011 samples
  'bashEditDiff.changedFiles.[]'?: string; // present in 2/2306011 samples
  'bashEditDiff.changedLines'?: object; // present in 2/2306011 samples
  'bashEditDiff.changedLines.[]'?: object; // present in 2/2306011 samples
  'bashEditDiff.changedLines.[].added'?: number; // present in 2/2306011 samples
  'bashEditDiff.changedLines.[].removed'?: number; // present in 2/2306011 samples
  'bashEditDiff.files'?: object; // present in 6/2306011 samples
  'bashEditDiff.moreFiles'?: number; // present in 6/2306011 samples
  'bashEditDiff.screened'?: boolean; // present in 6/2306011 samples
  'bashEditDiff.shared'?: boolean; // present in 2/2306011 samples
  'bashEditDiff.unavailable'?: boolean; // present in 2/2306011 samples
  brief?: string; // present in 4895/2306011 samples
  carriesOnTurnOf?: string; // present in 5/2306011 samples
  classifierBoundary?: boolean; // present in 1/2306011 samples
  classifierMetaLines?: string; // present in 6/2306011 samples
  clientPlatform?: string; // present in 6076/2306011 samples
  commandAuthors?: object; // present in 9/2306011 samples
  'commandAuthors.[]'?: object; // present in 9/2306011 samples
  'commandAuthors.[].author'?: string; // present in 9/2306011 samples
  'commandAuthors.[].block'?: number; // present in 9/2306011 samples
  'commandAuthors.[].from'?: number; // present in 9/2306011 samples
  'commandAuthors.[].sum'?: string; // present in 9/2306011 samples
  'commandAuthors.[].to'?: number; // present in 9/2306011 samples
  commandTextBlocks?: object; // present in 12/2306011 samples
  'commandTextBlocks.all'?: number; // present in 12/2306011 samples
  'commandTextBlocks.own'?: number; // present in 12/2306011 samples
  cwd: string;
  dataFlowOn?: boolean; // present in 614916/2306011 samples
  detachedToolUseIds?: object; // present in 10/2306011 samples
  'detachedToolUseIds.[]'?: string; // present in 10/2306011 samples
  droppedPromptUuids?: object; // present in 2/2306011 samples
  'droppedPromptUuids.[]'?: string; // present in 2/2306011 samples
  entrypoint: string;
  executedInput?: object; // present in 64985/2306011 samples
  'executedInput.sources'?: object; // present in 64985/2306011 samples
  'executedInput.sources.[]'?: string; // present in 64985/2306011 samples
  forkedFrom?: object; // present in 16/2306011 samples
  'forkedFrom.messageUuid'?: string; // present in 16/2306011 samples
  'forkedFrom.sessionId'?: string; // present in 16/2306011 samples
  forkedSkill?: boolean; // present in 650/2306011 samples
  gitBranch: string;
  hookFeedback?: object; // present in 50/2306011 samples
  'hookFeedback.event'?: string; // present in 50/2306011 samples
  'hookFeedback.text_at'?: number; // present in 50/2306011 samples
  hookKinds?: object; // present in 334/2306011 samples
  'hookKinds.[]'?: string; // present in 334/2306011 samples
  hookText?: boolean; // present in 2078/2306011 samples
  hookTextLead?: string; // present in 2078/2306011 samples
  hostSaysNotTyped?: boolean; // present in 13/2306011 samples
  imagePasteIds?: object; // present in 957/2306011 samples
  'imagePasteIds.[]'?: number; // present in 957/2306011 samples
  interruptedByCancel?: boolean; // present in 20/2306011 samples
  interruptedByShutdown?: boolean; // present in 717/2306011 samples
  interruptedBySystem?: boolean; // present in 2/2306011 samples
  interruptedMessageId?: string; // present in 2/2306011 samples
  invokedSkill?: object; // present in 1122/2306011 samples
  'invokedSkill.name'?: string; // present in 1122/2306011 samples
  'invokedSkill.path'?: string; // present in 1122/2306011 samples
  isCompactSummary?: boolean; // present in 761/2306011 samples
  isMeta?: boolean; // present in 46488/2306011 samples
  isSidechain: boolean;
  isUntagged?: boolean; // present in 7/2306011 samples
  isVirtual?: boolean; // present in 26/2306011 samples
  isVisibleInTranscriptOnly?: boolean; // present in 761/2306011 samples
  joinedNoticeLengths?: object; // present in 233/2306011 samples
  'joinedNoticeLengths.[]'?: number; // present in 233/2306011 samples
  joinedNoticeOwn?: object; // present in 233/2306011 samples
  'joinedNoticeOwn.[]'?: boolean; // present in 233/2306011 samples
  joinedNoticeRunIds?: object; // present in 233/2306011 samples
  'joinedNoticeRunIds.[]'?: object | string; // present in 233/2306011 samples
  mayBeFromLink?: boolean; // present in 32/2306011 samples
  mcpCallNotReadOnly?: string; // present in 47598/2306011 samples
  mcpMeta?: object; // present in 59275/2306011 samples
  'mcpMeta.[dynamic-key]'?: object | string; // present in 50/2306011 samples
  'mcpMeta._meta'?: object; // present in 49475/2306011 samples
  'mcpMeta._meta.[dynamic-key]'?: number | object | string; // present in 49475/2306011 samples
  'mcpMeta.structuredContent'?: object; // present in 10168/2306011 samples
  'mcpMeta.structuredContent.[]'?: object; // present in 2/2306011 samples
  'mcpMeta.structuredContent.[].[dynamic-key]'?: string; // present in 2/2306011 samples
  'mcpMeta.structuredContent.[dynamic-key]'?: boolean | number | object | string; // present in 32693/2306011 samples
  'mcpMeta.structuredContentOmitted'?: boolean; // present in 217/2306011 samples
  mcpOutputReplaced?: boolean; // present in 488/2306011 samples
  mergedSendUuids?: object; // present in 8/2306011 samples
  'mergedSendUuids.[]'?: string; // present in 8/2306011 samples
  message: object;
  'message.content': object | string;
  'message.content.[]'?: object; // present in 2134843/2306011 samples
  'message.content.[].content'?: object | string; // present in 2094364/2306011 samples
  'message.content.[].content.[]'?: object; // present in 177473/2306011 samples
  'message.content.[].is_error'?: boolean; // present in 1194293/2306011 samples
  'message.content.[].source'?: object; // present in 1309/2306011 samples
  'message.content.[].source.data'?: string; // present in 1309/2306011 samples
  'message.content.[].source.media_type'?: string; // present in 1309/2306011 samples
  'message.content.[].source.type'?: string; // present in 1309/2306011 samples
  'message.content.[].text'?: string; // present in 40406/2306011 samples
  'message.content.[].title'?: string; // present in 25/2306011 samples
  'message.content.[].tool_use_id'?: string; // present in 2094364/2306011 samples
  'message.content.[].type'?: string; // present in 2134843/2306011 samples
  'message.role': string;
  noCommandRan?: boolean; // present in 10/2306011 samples
  origin?: object; // present in 103986/2306011 samples
  'origin.body'?: string; // present in 1393/2306011 samples
  'origin.failure'?: object; // present in 18/2306011 samples
  'origin.failure.details'?: string; // present in 18/2306011 samples
  'origin.failure.message'?: string; // present in 18/2306011 samples
  'origin.from'?: string; // present in 1393/2306011 samples
  'origin.fromMode'?: string; // present in 601/2306011 samples
  'origin.fullHopChain'?: object; // present in 12/2306011 samples
  'origin.fullHopChain.[]'?: string; // present in 12/2306011 samples
  'origin.hopChain'?: object; // present in 24/2306011 samples
  'origin.hopChain.[]'?: string; // present in 24/2306011 samples
  'origin.hostInjected'?: boolean; // present in 526/2306011 samples
  'origin.kind'?: string; // present in 103986/2306011 samples
  'origin.mcpTask'?: object; // present in 2/2306011 samples
  'origin.mcpTask.description'?: string; // present in 2/2306011 samples
  'origin.mcpTask.reason'?: string; // present in 2/2306011 samples
  'origin.msg_id'?: string; // present in 75/2306011 samples
  'origin.name'?: string; // present in 2273/2306011 samples
  'origin.producer'?: string; // present in 57538/2306011 samples
  'origin.runId'?: string; // present in 54678/2306011 samples
  'origin.senderTaskId'?: string; // present in 792/2306011 samples
  'origin.subkind'?: string; // present in 2/2306011 samples
  'origin.verifiedLocal'?: boolean; // present in 35/2306011 samples
  'origin.verifiedPeerPid'?: number; // present in 75/2306011 samples
  outsideTextTurn?: boolean; // present in 112/2306011 samples
  outsideTextUnanswered?: boolean; // present in 4/2306011 samples
  ownNote?: boolean; // present in 42/2306011 samples
  parentUuid: object | string;
  permissionDecision?: object; // present in 1016188/2306011 samples
  'permissionDecision.circuitBreaker'?: string; // present in 23/2306011 samples
  'permissionDecision.classifierCategory'?: string; // present in 2/2306011 samples
  'permissionDecision.decision'?: string; // present in 1016188/2306011 samples
  'permissionDecision.grantScope'?: string; // present in 2785/2306011 samples
  'permissionDecision.hookFraming'?: object; // present in 464/2306011 samples
  'permissionDecision.hookFraming.lead'?: string; // present in 464/2306011 samples
  'permissionDecision.reasonCode'?: string; // present in 7506/2306011 samples
  'permissionDecision.reasonType'?: string; // present in 1012633/2306011 samples
  'permissionDecision.ruleSource'?: string; // present in 1327/2306011 samples
  'permissionDecision.source'?: string; // present in 1016188/2306011 samples
  permissionMode?: string; // present in 105328/2306011 samples
  promptId?: string; // present in 2305453/2306011 samples
  promptSource?: string; // present in 105330/2306011 samples
  queueOrigin?: object; // present in 5/2306011 samples
  'queueOrigin.kind'?: string; // present in 5/2306011 samples
  'queueOrigin.source'?: string; // present in 5/2306011 samples
  queuePriority?: string; // present in 24/2306011 samples
  queueSkipAttachments?: boolean; // present in 70184/2306011 samples
  queueSkipSlashCommands?: boolean; // present in 1103/2306011 samples
  queueTranscriptOnly?: boolean; // present in 77/2306011 samples
  refusedMessageId?: string; // present in 10/2306011 samples
  repeatsCompactSummary?: boolean; // present in 25/2306011 samples
  retractedMessageUuids?: object; // present in 2/2306011 samples
  rowSource?: string; // present in 49576/2306011 samples
  sandboxed?: boolean; // present in 519253/2306011 samples
  senderMarks?: object; // present in 48/2306011 samples
  'senderMarks.[]'?: string; // present in 48/2306011 samples
  sentAtMs?: number; // present in 24674/2306011 samples
  serverClassifierContext?: object; // present in 2490/2306011 samples
  'serverClassifierContext.context'?: object; // present in 2490/2306011 samples
  'serverClassifierContext.context.chrome_navigation'?: object; // present in 22/2306011 samples
  'serverClassifierContext.context.chrome_navigation.baselines'?: object; // present in 22/2306011 samples
  'serverClassifierContext.context.chrome_navigation.baselines.[dynamic-key]'?: string; // present in 22/2306011 samples
  'serverClassifierContext.context.chrome_navigation.enabled'?: boolean; // present in 22/2306011 samples
  'serverClassifierContext.context.chrome_navigation.tabs'?: object; // present in 22/2306011 samples
  'serverClassifierContext.context.chrome_navigation.tabs.[dynamic-key]'?: object; // present in 22/2306011 samples
  'serverClassifierContext.context.git_state'?: object; // present in 2490/2306011 samples
  'serverClassifierContext.context.git_state.branch'?: object; // present in 2490/2306011 samples
  'serverClassifierContext.context.git_state.cwd'?: string; // present in 2490/2306011 samples
  'serverClassifierContext.context.git_state.default_branch'?: object; // present in 2490/2306011 samples
  'serverClassifierContext.context.git_state.error'?: string; // present in 36/2306011 samples
  'serverClassifierContext.context.git_state.root'?: object; // present in 2490/2306011 samples
  'serverClassifierContext.context.git_state.status'?: object; // present in 2490/2306011 samples
  'serverClassifierContext.context.git_state.visibility'?: object; // present in 2490/2306011 samples
  'serverClassifierContext.context.git_state.visibility.origin'?: object; // present in 36/2306011 samples
  'serverClassifierContext.context.git_state.visibility.push_remote'?: object; // present in 36/2306011 samples
  'serverClassifierContext.context.git_state.visibility.remotes'?: object; // present in 36/2306011 samples
  'serverClassifierContext.context.git_state.visibility.visibility_cache'?: object; // present in 36/2306011 samples
  'serverClassifierContext.context.live_cwd'?: string; // present in 2490/2306011 samples
  'serverClassifierContext.context.platform'?: string; // present in 2490/2306011 samples
  'serverClassifierContext.request'?: string; // present in 2490/2306011 samples
  sessionId: string;
  session_id?: string; // present in 10487/2306011 samples
  skillDenies?: object; // present in 2237/2306011 samples
  'skillDenies.[]'?: string; // present in 859/2306011 samples
  slug?: string; // present in 561521/2306011 samples
  sourceToolAssistantUUID?: string; // present in 2094337/2306011 samples
  sourceToolUseID?: string; // present in 14173/2306011 samples
  spokenOnCall?: object; // present in 7/2306011 samples
  'spokenOnCall.callerMayNotKnow'?: boolean; // present in 3/2306011 samples
  'spokenOnCall.lineUuids'?: object; // present in 7/2306011 samples
  'spokenOnCall.lineUuids.[]'?: string; // present in 7/2306011 samples
  summarizedTurnPromptUuids?: object; // present in 292/2306011 samples
  'summarizedTurnPromptUuids.[]'?: string; // present in 292/2306011 samples
  textAuthors?: object; // present in 377/2306011 samples
  'textAuthors.[]'?: object; // present in 374/2306011 samples
  'textAuthors.[].author'?: string; // present in 374/2306011 samples
  'textAuthors.[].block'?: number; // present in 374/2306011 samples
  'textAuthors.[].from'?: number; // present in 374/2306011 samples
  'textAuthors.[].sum'?: string; // present in 374/2306011 samples
  'textAuthors.[].to'?: number; // present in 374/2306011 samples
  textNotTyped?: boolean; // present in 347/2306011 samples
  timestamp: string;
  toolCallEnded?: string; // present in 442/2306011 samples
  toolDenialBeforeRun?: boolean; // present in 2/2306011 samples
  toolDenialKind?: string; // present in 9355/2306011 samples
  toolDenialUnanswered?: string; // present in 3/2306011 samples
  toolEndsTurn?: boolean; // present in 2309/2306011 samples
  toolInputInvalid?: boolean; // present in 8/2306011 samples
  toolLimits?: object; // present in 172445/2306011 samples
  'toolLimits.disallowedTools'?: object; // present in 2412/2306011 samples
  'toolLimits.disallowedTools.[]'?: string; // present in 2412/2306011 samples
  'toolLimits.tools'?: object; // present in 87977/2306011 samples
  'toolLimits.tools.[]'?: string; // present in 87977/2306011 samples
  toolRefusal?: object; // present in 4/2306011 samples
  'toolRefusal.advice'?: string; // present in 3/2306011 samples
  'toolRefusal.only_names_call'?: boolean; // present in 1/2306011 samples
  toolResultFileRefusal?: object; // present in 291/2306011 samples
  'toolResultFileRefusal.matches'?: number; // present in 7/2306011 samples
  'toolResultFileRefusal.reason'?: string; // present in 291/2306011 samples
  'toolResultFileRefusal.suggestion'?: string; // present in 8/2306011 samples
  toolResultForClaude?: object; // present in 90/2306011 samples
  'toolResultForClaude.[]'?: string; // present in 90/2306011 samples
  toolResultParts?: object; // present in 776/2306011 samples
  'toolResultParts.[]'?: object; // present in 776/2306011 samples
  'toolResultParts.[].kind'?: string; // present in 776/2306011 samples
  'toolResultParts.[].length'?: number; // present in 776/2306011 samples
  toolResultRemedy?: object; // present in 61/2306011 samples
  'toolResultRemedy.kind'?: string; // present in 61/2306011 samples
  'toolResultRemedy.long_sleep'?: boolean; // present in 24/2306011 samples
  'toolResultRemedy.removal_risk'?: string; // present in 9/2306011 samples
  toolResultScreened?: boolean; // present in 110474/2306011 samples
  toolResultWriteKind?: string; // present in 1026/2306011 samples
  toolUseResult?: object | string; // present in 745618/2306011 samples
  'toolUseResult.[]'?: object; // present in 21222/2306011 samples
  'toolUseResult.[].about'?: string; // present in 2/2306011 samples
  'toolUseResult.[].description'?: string; // present in 4/2306011 samples
  'toolUseResult.[].input'?: string; // present in 2/2306011 samples
  'toolUseResult.[].mimeType'?: string; // present in 4/2306011 samples
  'toolUseResult.[].name'?: string; // present in 6/2306011 samples
  'toolUseResult.[].server'?: string; // present in 4/2306011 samples
  'toolUseResult.[].size'?: number; // present in 2/2306011 samples
  'toolUseResult.[].source'?: object; // present in 648/2306011 samples
  'toolUseResult.[].source.data'?: string; // present in 648/2306011 samples
  'toolUseResult.[].source.media_type'?: string; // present in 648/2306011 samples
  'toolUseResult.[].source.type'?: string; // present in 648/2306011 samples
  'toolUseResult.[].text'?: string; // present in 21216/2306011 samples
  'toolUseResult.[].title'?: string; // present in 2/2306011 samples
  'toolUseResult.[].type'?: string; // present in 21216/2306011 samples
  'toolUseResult.[].uri'?: string; // present in 4/2306011 samples
  'toolUseResult.action'?: string; // present in 1661/2306011 samples
  'toolUseResult.adviceNotes'?: object; // present in 24/2306011 samples
  'toolUseResult.adviceNotes.[]'?: string; // present in 2/2306011 samples
  'toolUseResult.after_quickstart'?: object; // present in 2/2306011 samples
  'toolUseResult.after_quickstart.design_system'?: string; // present in 2/2306011 samples
  'toolUseResult.agentId'?: string; // present in 62857/2306011 samples
  'toolUseResult.agentType'?: string; // present in 7260/2306011 samples
  'toolUseResult.agent_id'?: string; // present in 10/2306011 samples
  'toolUseResult.agent_type'?: string; // present in 10/2306011 samples
  'toolUseResult.allowedTools'?: object; // present in 227/2306011 samples
  'toolUseResult.allowedTools.[]'?: string; // present in 227/2306011 samples
  'toolUseResult.annotations'?: object; // present in 47/2306011 samples
  'toolUseResult.annotations.[dynamic-key]'?: object; // present in 4/2306011 samples
  'toolUseResult.answers'?: object; // present in 5282/2306011 samples
  'toolUseResult.answers.[dynamic-key]'?: object | string; // present in 5282/2306011 samples
  'toolUseResult.appliedLimit'?: number; // present in 745/2306011 samples
  'toolUseResult.artifactRead'?: object; // present in 20/2306011 samples
  'toolUseResult.artifactRead.slug'?: string; // present in 20/2306011 samples
  'toolUseResult.artifactRead.ver'?: string; // present in 20/2306011 samples
  'toolUseResult.artifact_id'?: string; // present in 362/2306011 samples
  'toolUseResult.artifacts'?: object; // present in 17/2306011 samples
  'toolUseResult.artifacts.[]'?: object; // present in 17/2306011 samples
  'toolUseResult.artifacts.[].[dynamic-key]'?: boolean | string; // present in 21/2306011 samples
  'toolUseResult.asset_upload'?: object; // present in 4/2306011 samples
  'toolUseResult.asset_upload.content_type'?: string; // present in 4/2306011 samples
  'toolUseResult.asset_upload.file_name'?: string; // present in 4/2306011 samples
  'toolUseResult.asset_upload.id'?: string; // present in 4/2306011 samples
  'toolUseResult.asset_upload.sha256'?: string; // present in 4/2306011 samples
  'toolUseResult.asset_upload.size_bytes'?: number; // present in 4/2306011 samples
  'toolUseResult.asset_upload.url'?: string; // present in 4/2306011 samples
  'toolUseResult.asset_uploads'?: object; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results'?: object; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results.[]'?: object; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results.[].content_type'?: string; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results.[].file_name'?: string; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results.[].file_path'?: string; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results.[].id'?: string; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results.[].sha256'?: string; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results.[].size_bytes'?: number; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results.[].status'?: string; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.results.[].url'?: string; // present in 2/2306011 samples
  'toolUseResult.asset_uploads.url'?: string; // present in 2/2306011 samples
  'toolUseResult.asyncDispatched'?: boolean; // present in 10/2306011 samples
  'toolUseResult.attachments'?: object; // present in 2/2306011 samples
  'toolUseResult.attachments.[]'?: object; // present in 2/2306011 samples
  'toolUseResult.attachments.[].isImage'?: boolean; // present in 2/2306011 samples
  'toolUseResult.attachments.[].media_type'?: string; // present in 2/2306011 samples
  'toolUseResult.attachments.[].path'?: string; // present in 2/2306011 samples
  'toolUseResult.attachments.[].pathValidated'?: boolean; // present in 2/2306011 samples
  'toolUseResult.attachments.[].size'?: number; // present in 2/2306011 samples
  'toolUseResult.audience'?: string; // present in 348/2306011 samples
  'toolUseResult.auto_open'?: string; // present in 8/2306011 samples
  'toolUseResult.background'?: boolean; // present in 11/2306011 samples
  'toolUseResult.backgroundCwdHint'?: string; // present in 824/2306011 samples
  'toolUseResult.backgroundOutputPath'?: string; // present in 5986/2306011 samples
  'toolUseResult.backgroundTaskId'?: string; // present in 28655/2306011 samples
  'toolUseResult.backgroundedAfterJob'?: boolean; // present in 2/2306011 samples
  'toolUseResult.backgroundedByUser'?: boolean; // present in 40/2306011 samples
  'toolUseResult.backgroundedForAgentReport'?: boolean; // present in 107/2306011 samples
  'toolUseResult.backgroundedToDeliverMessage'?: boolean; // present in 119/2306011 samples
  'toolUseResult.bashEditDiff'?: object; // present in 19795/2306011 samples
  'toolUseResult.bashEditDiff.changedFiles'?: object; // present in 9116/2306011 samples
  'toolUseResult.bashEditDiff.changedFiles.[]'?: string; // present in 9116/2306011 samples
  'toolUseResult.bashEditDiff.changedLines'?: object; // present in 122/2306011 samples
  'toolUseResult.bashEditDiff.changedLines.[]'?: object; // present in 122/2306011 samples
  'toolUseResult.bashEditDiff.changedLines.[].added'?: number; // present in 122/2306011 samples
  'toolUseResult.bashEditDiff.changedLines.[].removed'?: number; // present in 122/2306011 samples
  'toolUseResult.bashEditDiff.createdFiles'?: object; // present in 889/2306011 samples
  'toolUseResult.bashEditDiff.createdFiles.[]'?: string; // present in 889/2306011 samples
  'toolUseResult.bashEditDiff.deletedFiles'?: object; // present in 328/2306011 samples
  'toolUseResult.bashEditDiff.deletedFiles.[]'?: string; // present in 328/2306011 samples
  'toolUseResult.bashEditDiff.files'?: object; // present in 19795/2306011 samples
  'toolUseResult.bashEditDiff.files.[]'?: object; // present in 8904/2306011 samples
  'toolUseResult.bashEditDiff.files.[].created'?: boolean; // present in 2211/2306011 samples
  'toolUseResult.bashEditDiff.files.[].deleted'?: boolean; // present in 1000/2306011 samples
  'toolUseResult.bashEditDiff.files.[].filePath'?: string; // present in 8904/2306011 samples
  'toolUseResult.bashEditDiff.files.[].hunks'?: object; // present in 8904/2306011 samples
  'toolUseResult.bashEditDiff.moreFiles'?: number; // present in 19795/2306011 samples
  'toolUseResult.bashEditDiff.screened'?: boolean; // present in 3115/2306011 samples
  'toolUseResult.bashEditDiff.shared'?: boolean; // present in 10068/2306011 samples
  'toolUseResult.bashEditDiff.skipped'?: boolean; // present in 78/2306011 samples
  'toolUseResult.bashEditDiff.unavailable'?: boolean; // present in 1043/2306011 samples
  'toolUseResult.builtInFork'?: boolean; // present in 1/2306011 samples
  'toolUseResult.bytes'?: number; // present in 288/2306011 samples
  'toolUseResult.canContinueAgent'?: boolean; // present in 41313/2306011 samples
  'toolUseResult.canEdit'?: boolean; // present in 2/2306011 samples
  'toolUseResult.canReadOutputFile'?: boolean; // present in 55481/2306011 samples
  'toolUseResult.cancelledWakeups'?: number; // present in 104/2306011 samples
  'toolUseResult.capabilities'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.artifact'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.assets'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.comments'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.comments.composer_only'?: boolean; // present in 310/2306011 samples
  'toolUseResult.capabilities.comments.customAnchors'?: boolean; // present in 310/2306011 samples
  'toolUseResult.capabilities.db'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.db.rules'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.db.rules.[]'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.downloads'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.flags'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.flags.keys'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.flags.keys.[]'?: string; // present in 310/2306011 samples
  'toolUseResult.capabilities.paste'?: object; // present in 228/2306011 samples
  'toolUseResult.capabilities.room'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.sample'?: object; // present in 2/2306011 samples
  'toolUseResult.capabilities.user'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.user.scopes'?: object; // present in 310/2306011 samples
  'toolUseResult.capabilities.user.scopes.[]'?: string; // present in 310/2306011 samples
  'toolUseResult.caption'?: string; // present in 2/2306011 samples
  'toolUseResult.clampedDelaySeconds'?: number; // present in 410/2306011 samples
  'toolUseResult.code'?: number | string; // present in 298/2306011 samples
  'toolUseResult.codeText'?: string; // present in 288/2306011 samples
  'toolUseResult.color'?: string; // present in 10/2306011 samples
  'toolUseResult.command'?: string; // present in 2258/2306011 samples
  'toolUseResult.commandName'?: string; // present in 11412/2306011 samples
  'toolUseResult.content'?: object | string; // present in 37533/2306011 samples
  'toolUseResult.content.[]'?: object; // present in 7260/2306011 samples
  'toolUseResult.content.[].text'?: string; // present in 7260/2306011 samples
  'toolUseResult.content.[].type'?: string; // present in 7260/2306011 samples
  'toolUseResult.contentNotInModelContext'?: boolean; // present in 6629/2306011 samples
  'toolUseResult.contract'?: string; // present in 348/2306011 samples
  'toolUseResult.copied'?: object; // present in 20/2306011 samples
  'toolUseResult.copied.[]'?: object; // present in 20/2306011 samples
  'toolUseResult.copied.[].from_path'?: string; // present in 20/2306011 samples
  'toolUseResult.copied.[].from_url'?: string; // present in 20/2306011 samples
  'toolUseResult.copied.[].path'?: string; // present in 20/2306011 samples
  'toolUseResult.countIsComplete'?: boolean; // present in 1485/2306011 samples
  'toolUseResult.created_from_type'?: boolean; // present in 8/2306011 samples
  'toolUseResult.dangerouslyDisableSandbox'?: boolean; // present in 307/2306011 samples
  'toolUseResult.description'?: string; // present in 55481/2306011 samples
  'toolUseResult.disabledReason'?: string; // present in 12/2306011 samples
  'toolUseResult.discardedCommits'?: number; // present in 171/2306011 samples
  'toolUseResult.discardedFiles'?: number; // present in 171/2306011 samples
  'toolUseResult.display'?: string; // present in 670/2306011 samples
  'toolUseResult.durable'?: boolean; // present in 8/2306011 samples
  'toolUseResult.durationMs'?: number; // present in 1773/2306011 samples
  'toolUseResult.durationSeconds'?: number; // present in 430/2306011 samples
  'toolUseResult.endsTurnWhenAlone'?: boolean; // present in 16/2306011 samples
  'toolUseResult.evalId'?: number; // present in 10/2306011 samples
  'toolUseResult.eventCount'?: number; // present in 6/2306011 samples
  'toolUseResult.exitMeaning'?: string; // present in 26/2306011 samples
  'toolUseResult.external_listed'?: boolean; // present in 2/2306011 samples
  'toolUseResult.failed_mcp_servers'?: object; // present in 94/2306011 samples
  'toolUseResult.failed_mcp_servers.[]'?: object; // present in 94/2306011 samples
  'toolUseResult.failed_mcp_servers.[].error'?: string; // present in 74/2306011 samples
  'toolUseResult.failed_mcp_servers.[].errorCode'?: string; // present in 94/2306011 samples
  'toolUseResult.failed_mcp_servers.[].name'?: string; // present in 94/2306011 samples
  'toolUseResult.file'?: object; // present in 60394/2306011 samples
  'toolUseResult.file.base64'?: string; // present in 1014/2306011 samples
  'toolUseResult.file.content'?: string; // present in 59361/2306011 samples
  'toolUseResult.file.dimensions'?: object; // present in 1014/2306011 samples
  'toolUseResult.file.dimensions.displayHeight'?: number; // present in 1014/2306011 samples
  'toolUseResult.file.dimensions.displayWidth'?: number; // present in 1014/2306011 samples
  'toolUseResult.file.dimensions.originalHeight'?: number; // present in 1014/2306011 samples
  'toolUseResult.file.dimensions.originalWidth'?: number; // present in 1014/2306011 samples
  'toolUseResult.file.filePath'?: string; // present in 59380/2306011 samples
  'toolUseResult.file.numLines'?: number; // present in 59361/2306011 samples
  'toolUseResult.file.originalSize'?: number; // present in 1014/2306011 samples
  'toolUseResult.file.startLine'?: number; // present in 59361/2306011 samples
  'toolUseResult.file.totalLines'?: number; // present in 59361/2306011 samples
  'toolUseResult.file.truncatedByTokenCap'?: boolean; // present in 147/2306011 samples
  'toolUseResult.file.type'?: string; // present in 1014/2306011 samples
  'toolUseResult.fileCount'?: number; // present in 46/2306011 samples
  'toolUseResult.filePath'?: string; // present in 45824/2306011 samples
  'toolUseResult.file_list'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.audience'?: string; // present in 26/2306011 samples
  'toolUseResult.file_list.can_publish'?: boolean; // present in 26/2306011 samples
  'toolUseResult.file_list.cowritten'?: boolean; // present in 28/2306011 samples
  'toolUseResult.file_list.files'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.files.[]'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.files.[].content_type'?: string; // present in 28/2306011 samples
  'toolUseResult.file_list.files.[].path'?: string; // present in 28/2306011 samples
  'toolUseResult.file_list.files.[].sha256'?: string; // present in 28/2306011 samples
  'toolUseResult.file_list.files.[].size_bytes'?: number; // present in 28/2306011 samples
  'toolUseResult.file_list.foreign'?: boolean; // present in 28/2306011 samples
  'toolUseResult.file_list.from_type'?: boolean; // present in 28/2306011 samples
  'toolUseResult.file_list.owned'?: boolean; // present in 26/2306011 samples
  'toolUseResult.file_list.stored'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.stored.capabilities'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.stored.capabilities.artifact'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.stored.capabilities.assets'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.stored.capabilities.comments'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.stored.capabilities.db'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.stored.capabilities.downloads'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.stored.capabilities.flags'?: object; // present in 26/2306011 samples
  'toolUseResult.file_list.stored.capabilities.paste'?: object; // present in 16/2306011 samples
  'toolUseResult.file_list.stored.capabilities.room'?: object; // present in 26/2306011 samples
  'toolUseResult.file_list.stored.capabilities.user'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.stored.contract'?: string; // present in 28/2306011 samples
  'toolUseResult.file_list.type'?: object; // present in 28/2306011 samples
  'toolUseResult.file_list.type.title'?: string; // present in 28/2306011 samples
  'toolUseResult.file_list.type.url'?: string; // present in 28/2306011 samples
  'toolUseResult.file_list.url'?: string; // present in 28/2306011 samples
  'toolUseResult.file_list.ver'?: string; // present in 28/2306011 samples
  'toolUseResult.file_read'?: object; // present in 74/2306011 samples
  'toolUseResult.file_read.content_type'?: string; // present in 74/2306011 samples
  'toolUseResult.file_read.cowritten'?: boolean; // present in 74/2306011 samples
  'toolUseResult.file_read.foreign'?: boolean; // present in 74/2306011 samples
  'toolUseResult.file_read.from_type'?: boolean; // present in 74/2306011 samples
  'toolUseResult.file_read.path'?: string; // present in 74/2306011 samples
  'toolUseResult.file_read.saved_to'?: string; // present in 74/2306011 samples
  'toolUseResult.file_read.sha256'?: string; // present in 74/2306011 samples
  'toolUseResult.file_read.size_bytes'?: number; // present in 74/2306011 samples
  'toolUseResult.file_read.source'?: boolean; // present in 74/2306011 samples
  'toolUseResult.file_read.title'?: string; // present in 74/2306011 samples
  'toolUseResult.file_read.type'?: object; // present in 74/2306011 samples
  'toolUseResult.file_read.type.title'?: string; // present in 74/2306011 samples
  'toolUseResult.file_read.type.url'?: string; // present in 74/2306011 samples
  'toolUseResult.file_read.url'?: string; // present in 74/2306011 samples
  'toolUseResult.file_read.ver'?: string; // present in 74/2306011 samples
  'toolUseResult.filenames'?: object; // present in 11561/2306011 samples
  'toolUseResult.filenames.[]'?: string; // present in 4882/2306011 samples
  'toolUseResult.files_read'?: object; // present in 60/2306011 samples
  'toolUseResult.files_read.cowritten'?: boolean; // present in 60/2306011 samples
  'toolUseResult.files_read.files'?: object; // present in 60/2306011 samples
  'toolUseResult.files_read.files.[]'?: object; // present in 60/2306011 samples
  'toolUseResult.files_read.files.[].content_type'?: string; // present in 60/2306011 samples
  'toolUseResult.files_read.files.[].foreign'?: boolean; // present in 60/2306011 samples
  'toolUseResult.files_read.files.[].path'?: string; // present in 60/2306011 samples
  'toolUseResult.files_read.files.[].saved_to'?: string; // present in 60/2306011 samples
  'toolUseResult.files_read.files.[].sha256'?: string; // present in 60/2306011 samples
  'toolUseResult.files_read.files.[].size_bytes'?: number; // present in 60/2306011 samples
  'toolUseResult.files_read.files.[].source'?: boolean; // present in 60/2306011 samples
  'toolUseResult.files_read.foreign'?: boolean; // present in 60/2306011 samples
  'toolUseResult.files_read.from_type'?: boolean; // present in 60/2306011 samples
  'toolUseResult.files_read.saved_dir'?: string; // present in 60/2306011 samples
  'toolUseResult.files_read.title'?: string; // present in 60/2306011 samples
  'toolUseResult.files_read.type'?: object; // present in 60/2306011 samples
  'toolUseResult.files_read.type.title'?: string; // present in 60/2306011 samples
  'toolUseResult.files_read.type.url'?: string; // present in 60/2306011 samples
  'toolUseResult.files_read.url'?: string; // present in 60/2306011 samples
  'toolUseResult.files_read.ver'?: string; // present in 60/2306011 samples
  'toolUseResult.files_written'?: object; // present in 310/2306011 samples
  'toolUseResult.files_written.[]'?: object; // present in 310/2306011 samples
  'toolUseResult.files_written.[].path'?: string; // present in 310/2306011 samples
  'toolUseResult.files_written.[].sha256'?: string; // present in 310/2306011 samples
  'toolUseResult.ghRateLimitHint'?: string; // present in 7/2306011 samples
  'toolUseResult.gitOperation'?: object; // present in 22683/2306011 samples
  'toolUseResult.gitOperation.branch'?: object; // present in 1308/2306011 samples
  'toolUseResult.gitOperation.branch.action'?: string; // present in 1308/2306011 samples
  'toolUseResult.gitOperation.branch.ref'?: string; // present in 1308/2306011 samples
  'toolUseResult.gitOperation.commit'?: object; // present in 6371/2306011 samples
  'toolUseResult.gitOperation.commit.branch'?: string; // present in 5645/2306011 samples
  'toolUseResult.gitOperation.commit.kind'?: string; // present in 6371/2306011 samples
  'toolUseResult.gitOperation.commit.sha'?: string; // present in 6371/2306011 samples
  'toolUseResult.gitOperation.pr'?: object; // present in 7633/2306011 samples
  'toolUseResult.gitOperation.pr.action'?: string; // present in 7633/2306011 samples
  'toolUseResult.gitOperation.pr.changed'?: boolean; // present in 5/2306011 samples
  'toolUseResult.gitOperation.pr.number'?: number; // present in 7633/2306011 samples
  'toolUseResult.gitOperation.pr.url'?: string; // present in 4459/2306011 samples
  'toolUseResult.gitOperation.push'?: object; // present in 7573/2306011 samples
  'toolUseResult.gitOperation.push.branch'?: string; // present in 7573/2306011 samples
  'toolUseResult.harnessNoteCount'?: number; // present in 4253/2306011 samples
  'toolUseResult.harnessSectionHash'?: string; // present in 4253/2306011 samples
  'toolUseResult.harnessTailCount'?: number; // present in 4253/2306011 samples
  'toolUseResult.hasTaskTool'?: boolean; // present in 7/2306011 samples
  'toolUseResult.hiddenRunFailure'?: string; // present in 100/2306011 samples
  'toolUseResult.humanSchedule'?: string; // present in 8/2306011 samples
  'toolUseResult.icon'?: string; // present in 11/2306011 samples
  'toolUseResult.id'?: string; // present in 10/2306011 samples
  'toolUseResult.init_references'?: object; // present in 6/2306011 samples
  'toolUseResult.init_references.docs'?: object; // present in 6/2306011 samples
  'toolUseResult.init_references.docs.[]'?: object; // present in 6/2306011 samples
  'toolUseResult.init_references.docs.[].chars'?: number; // present in 6/2306011 samples
  'toolUseResult.init_references.docs.[].path'?: string; // present in 6/2306011 samples
  'toolUseResult.init_references.docs.[].text'?: string; // present in 6/2306011 samples
  'toolUseResult.inlineHandback'?: object; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.content'?: object; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.content.[]'?: object; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.content.[].text'?: string; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.content.[].type'?: string; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.displayName'?: string; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.harnessNoteCount'?: number; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.harnessSectionHash'?: string; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.harnessTailCount'?: number; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.toolsUsed'?: object; // present in 2/2306011 samples
  'toolUseResult.inlineHandback.toolsUsed.[]'?: string; // present in 2/2306011 samples
  'toolUseResult.instructions'?: string; // present in 8/2306011 samples
  'toolUseResult.instructions_chars'?: number; // present in 8/2306011 samples
  'toolUseResult.interrupted'?: boolean; // present in 397238/2306011 samples
  'toolUseResult.isAgent'?: boolean; // present in 7/2306011 samples
  'toolUseResult.isAsync'?: boolean; // present in 55481/2306011 samples
  'toolUseResult.isImage'?: boolean; // present in 397238/2306011 samples
  'toolUseResult.is_splitpane'?: boolean; // present in 10/2306011 samples
  'toolUseResult.jobs'?: object; // present in 4/2306011 samples
  'toolUseResult.jobs.[]'?: object; // present in 4/2306011 samples
  'toolUseResult.jobs.[].cron'?: string; // present in 4/2306011 samples
  'toolUseResult.jobs.[].durable'?: boolean; // present in 4/2306011 samples
  'toolUseResult.jobs.[].humanSchedule'?: string; // present in 4/2306011 samples
  'toolUseResult.jobs.[].id'?: string; // present in 4/2306011 samples
  'toolUseResult.jobs.[].nextFireAt'?: number; // present in 4/2306011 samples
  'toolUseResult.jobs.[].prompt'?: string; // present in 4/2306011 samples
  'toolUseResult.jobs.[].recurring'?: boolean; // present in 4/2306011 samples
  'toolUseResult.json'?: string; // present in 6/2306011 samples
  'toolUseResult.listing'?: string; // present in 7852/2306011 samples
  'toolUseResult.liveSubscription'?: string; // present in 378/2306011 samples
  'toolUseResult.localSent'?: boolean; // present in 14/2306011 samples
  'toolUseResult.matches'?: object; // present in 9042/2306011 samples
  'toolUseResult.matches.[]'?: string; // present in 8911/2306011 samples
  'toolUseResult.maxAgeMs'?: number; // present in 2/2306011 samples
  'toolUseResult.memdirStamped'?: boolean; // present in 112/2306011 samples
  'toolUseResult.message'?: string; // present in 12459/2306011 samples
  'toolUseResult.method'?: string; // present in 10/2306011 samples
  'toolUseResult.mode'?: string; // present in 10076/2306011 samples
  'toolUseResult.model'?: string; // present in 1802/2306011 samples
  'toolUseResult.msg_id'?: string; // present in 146/2306011 samples
  'toolUseResult.name'?: string; // present in 12/2306011 samples
  'toolUseResult.namesPublishedHere'?: boolean; // present in 94/2306011 samples
  'toolUseResult.newString'?: string; // present in 21764/2306011 samples
  'toolUseResult.newTodos'?: object; // present in 2610/2306011 samples
  'toolUseResult.newTodos.[]'?: object; // present in 2610/2306011 samples
  'toolUseResult.newTodos.[].activeForm'?: string; // present in 2610/2306011 samples
  'toolUseResult.newTodos.[].content'?: string; // present in 2610/2306011 samples
  'toolUseResult.newTodos.[].status'?: string; // present in 2610/2306011 samples
  'toolUseResult.new_files'?: object; // present in 310/2306011 samples
  'toolUseResult.new_files.[]'?: string; // present in 108/2306011 samples
  'toolUseResult.nextFireAt'?: number; // present in 4/2306011 samples
  'toolUseResult.next_page_token'?: string; // present in 8/2306011 samples
  'toolUseResult.noOutputExpected'?: boolean; // present in 397238/2306011 samples
  'toolUseResult.notes'?: object; // present in 357/2306011 samples
  'toolUseResult.numFiles'?: number; // present in 11561/2306011 samples
  'toolUseResult.numLines'?: number; // present in 6188/2306011 samples
  'toolUseResult.numMatches'?: number; // present in 74/2306011 samples
  'toolUseResult.oldString'?: string; // present in 21764/2306011 samples
  'toolUseResult.oldTodos'?: object; // present in 2610/2306011 samples
  'toolUseResult.oldTodos.[]'?: object; // present in 2209/2306011 samples
  'toolUseResult.oldTodos.[].activeForm'?: string; // present in 2209/2306011 samples
  'toolUseResult.oldTodos.[].content'?: string; // present in 2209/2306011 samples
  'toolUseResult.oldTodos.[].status'?: string; // present in 2209/2306011 samples
  'toolUseResult.opened'?: boolean; // present in 2/2306011 samples
  'toolUseResult.operation'?: string; // present in 48/2306011 samples
  'toolUseResult.originalCwd'?: string; // present in 1661/2306011 samples
  'toolUseResult.originalCwdMissing'?: boolean; // present in 1366/2306011 samples
  'toolUseResult.originalFile'?: object | string; // present in 45769/2306011 samples
  'toolUseResult.outputFile'?: string; // present in 55481/2306011 samples
  'toolUseResult.own_files'?: object; // present in 318/2306011 samples
  'toolUseResult.own_files.[]'?: string; // present in 310/2306011 samples
  'toolUseResult.owned'?: boolean; // present in 366/2306011 samples
  'toolUseResult.ownerDisplayName'?: string; // present in 2/2306011 samples
  'toolUseResult.pageCounts'?: object; // present in 1/2306011 samples
  'toolUseResult.pageCounts.missed'?: number; // present in 1/2306011 samples
  'toolUseResult.pageCounts.tried'?: number; // present in 1/2306011 samples
  'toolUseResult.path'?: string; // present in 370/2306011 samples
  'toolUseResult.paths'?: object; // present in 6/2306011 samples
  'toolUseResult.pending_mcp_servers'?: object; // present in 2/2306011 samples
  'toolUseResult.pending_mcp_servers.[]'?: string; // present in 2/2306011 samples
  'toolUseResult.persistedOutputPath'?: string; // present in 824/2306011 samples
  'toolUseResult.persistedOutputSize'?: number; // present in 824/2306011 samples
  'toolUseResult.persistent'?: boolean; // present in 317/2306011 samples
  'toolUseResult.pin'?: object; // present in 5950/2306011 samples
  'toolUseResult.pin.id'?: string; // present in 5950/2306011 samples
  'toolUseResult.pin.name'?: string; // present in 5950/2306011 samples
  'toolUseResult.pin.ref'?: string; // present in 5950/2306011 samples
  'toolUseResult.pins_enabled'?: boolean; // present in 15/2306011 samples
  'toolUseResult.plan'?: string; // present in 7/2306011 samples
  'toolUseResult.plan_mode_required'?: boolean; // present in 10/2306011 samples
  'toolUseResult.projectId'?: string; // present in 2/2306011 samples
  'toolUseResult.projects'?: object; // present in 2/2306011 samples
  'toolUseResult.projects.[]'?: object; // present in 2/2306011 samples
  'toolUseResult.projects.[].isOwned'?: boolean; // present in 2/2306011 samples
  'toolUseResult.projects.[].name'?: string; // present in 2/2306011 samples
  'toolUseResult.projects.[].ownerDisplayName'?: string; // present in 2/2306011 samples
  'toolUseResult.projects.[].projectId'?: string; // present in 2/2306011 samples
  'toolUseResult.projects.[].updatedAt'?: string; // present in 2/2306011 samples
  'toolUseResult.prompt'?: string; // present in 62751/2306011 samples
  'toolUseResult.provenance'?: object; // present in 6/2306011 samples
  'toolUseResult.provenance.[]'?: object; // present in 6/2306011 samples
  'toolUseResult.pushSent'?: boolean; // present in 14/2306011 samples
  'toolUseResult.query'?: string; // present in 9472/2306011 samples
  'toolUseResult.questions'?: object; // present in 5282/2306011 samples
  'toolUseResult.questions.[]'?: object; // present in 5282/2306011 samples
  'toolUseResult.questions.[].header'?: string; // present in 5282/2306011 samples
  'toolUseResult.questions.[].multiSelect'?: boolean; // present in 5282/2306011 samples
  'toolUseResult.questions.[].options'?: object; // present in 5282/2306011 samples
  'toolUseResult.questions.[].options.[]'?: object; // present in 5282/2306011 samples
  'toolUseResult.questions.[].question'?: string; // present in 5282/2306011 samples
  'toolUseResult.queuedForAgent'?: boolean; // present in 365/2306011 samples
  'toolUseResult.quickstart'?: object; // present in 22/2306011 samples
  'toolUseResult.quickstart.dashboard_type'?: object; // present in 7/2306011 samples
  'toolUseResult.quickstart.dashboard_type.description'?: string; // present in 7/2306011 samples
  'toolUseResult.quickstart.dashboard_type.tier'?: string; // present in 7/2306011 samples
  'toolUseResult.quickstart.dashboard_type.title'?: string; // present in 7/2306011 samples
  'toolUseResult.quickstart.dashboard_type.type_url'?: string; // present in 7/2306011 samples
  'toolUseResult.quickstart.design_guidance'?: boolean; // present in 9/2306011 samples
  'toolUseResult.quickstart.design_system'?: object; // present in 6/2306011 samples
  'toolUseResult.quickstart.design_system.default'?: string; // present in 6/2306011 samples
  'toolUseResult.quickstart.design_system.docs'?: object; // present in 6/2306011 samples
  'toolUseResult.quickstart.design_system.docs.[]'?: object; // present in 6/2306011 samples
  'toolUseResult.quickstart.design_system.title'?: string; // present in 6/2306011 samples
  'toolUseResult.quickstart.design_system.token_files'?: object; // present in 2/2306011 samples
  'toolUseResult.quickstart.design_system.token_files.[]'?: string; // present in 2/2306011 samples
  'toolUseResult.quickstart.design_system.url'?: string; // present in 6/2306011 samples
  'toolUseResult.quickstart.design_systems'?: object; // present in 10/2306011 samples
  'toolUseResult.quickstart.design_systems.instances'?: object; // present in 10/2306011 samples
  'toolUseResult.quickstart.design_systems.instances.[]'?: object; // present in 8/2306011 samples
  'toolUseResult.quickstart.design_systems.scope'?: string; // present in 10/2306011 samples
  'toolUseResult.quickstart.design_systems.type'?: string; // present in 10/2306011 samples
  'toolUseResult.quickstart.design_systems.type_url'?: string; // present in 10/2306011 samples
  'toolUseResult.quickstart.design_systems_off'?: boolean; // present in 7/2306011 samples
  'toolUseResult.quickstart.intent'?: string; // present in 22/2306011 samples
  'toolUseResult.quickstart.match'?: object; // present in 13/2306011 samples
  'toolUseResult.quickstart.match.description'?: string; // present in 13/2306011 samples
  'toolUseResult.quickstart.match.tier'?: string; // present in 13/2306011 samples
  'toolUseResult.quickstart.match.title'?: string; // present in 13/2306011 samples
  'toolUseResult.quickstart.match.type_url'?: string; // present in 13/2306011 samples
  'toolUseResult.quickstart.types'?: object; // present in 7/2306011 samples
  'toolUseResult.quickstart.types.[]'?: object; // present in 7/2306011 samples
  'toolUseResult.quickstart.types.[].description'?: string; // present in 7/2306011 samples
  'toolUseResult.quickstart.types.[].tier'?: string; // present in 7/2306011 samples
  'toolUseResult.quickstart.types.[].title'?: string; // present in 7/2306011 samples
  'toolUseResult.quickstart.types.[].type_url'?: string; // present in 7/2306011 samples
  'toolUseResult.quickstart.types_hooked'?: boolean; // present in 2/2306011 samples
  'toolUseResult.quickstart.types_note'?: string; // present in 2/2306011 samples
  'toolUseResult.quickstart.whiteboard_type'?: object; // present in 10/2306011 samples
  'toolUseResult.quickstart.whiteboard_type.description'?: string; // present in 10/2306011 samples
  'toolUseResult.quickstart.whiteboard_type.tier'?: string; // present in 10/2306011 samples
  'toolUseResult.quickstart.whiteboard_type.title'?: string; // present in 10/2306011 samples
  'toolUseResult.quickstart.whiteboard_type.type_url'?: string; // present in 10/2306011 samples
  'toolUseResult.read'?: object; // present in 20/2306011 samples
  'toolUseResult.read.bytes'?: number; // present in 20/2306011 samples
  'toolUseResult.read.code'?: number; // present in 20/2306011 samples
  'toolUseResult.read.codeText'?: string; // present in 20/2306011 samples
  'toolUseResult.read.durationMs'?: number; // present in 20/2306011 samples
  'toolUseResult.read.result'?: string; // present in 20/2306011 samples
  'toolUseResult.read.title'?: string; // present in 20/2306011 samples
  'toolUseResult.read.url'?: string; // present in 20/2306011 samples
  'toolUseResult.recurring'?: boolean; // present in 8/2306011 samples
  'toolUseResult.remainingWakeCount'?: number; // present in 6/2306011 samples
  'toolUseResult.replaceAll'?: boolean; // present in 21764/2306011 samples
  'toolUseResult.resolvedModel'?: string; // present in 62741/2306011 samples
  'toolUseResult.restoredCwd'?: string; // present in 1366/2306011 samples
  'toolUseResult.result'?: string; // present in 462/2306011 samples
  'toolUseResult.resultCount'?: number; // present in 46/2306011 samples
  'toolUseResult.results'?: object; // present in 430/2306011 samples
  'toolUseResult.results.[]'?: object | string; // present in 430/2306011 samples
  'toolUseResult.results.[].content'?: object; // present in 430/2306011 samples
  'toolUseResult.results.[].content.[]'?: object; // present in 430/2306011 samples
  'toolUseResult.results.[].tool_use_id'?: string; // present in 430/2306011 samples
  'toolUseResult.resumedAgentId'?: string; // present in 3866/2306011 samples
  'toolUseResult.retrieval_status'?: string; // present in 159/2306011 samples
  'toolUseResult.returnCodeInterpretation'?: string; // present in 573/2306011 samples
  'toolUseResult.revivedAgentId'?: string; // present in 1995/2306011 samples
  'toolUseResult.routing'?: object; // present in 24/2306011 samples
  'toolUseResult.routing.content'?: string; // present in 24/2306011 samples
  'toolUseResult.routing.sender'?: string; // present in 24/2306011 samples
  'toolUseResult.routing.senderColor'?: string; // present in 22/2306011 samples
  'toolUseResult.routing.summary'?: string; // present in 24/2306011 samples
  'toolUseResult.routing.target'?: string; // present in 24/2306011 samples
  'toolUseResult.routing.targetColor'?: string; // present in 24/2306011 samples
  'toolUseResult.runId'?: string; // present in 74/2306011 samples
  'toolUseResult.savedFilesNote'?: string; // present in 25/2306011 samples
  'toolUseResult.scheduledFor'?: number; // present in 410/2306011 samples
  'toolUseResult.scope'?: string; // present in 8/2306011 samples
  'toolUseResult.scriptPath'?: string; // present in 74/2306011 samples
  'toolUseResult.searchCount'?: number; // present in 430/2306011 samples
  'toolUseResult.sections'?: object; // present in 357/2306011 samples
  'toolUseResult.sections.[]'?: object; // present in 357/2306011 samples
  'toolUseResult.sections.[].kind'?: string; // present in 357/2306011 samples
  'toolUseResult.sections.[].rows'?: object; // present in 357/2306011 samples
  'toolUseResult.sections.[].rows.[]'?: object; // present in 357/2306011 samples
  'toolUseResult.sections.[].source'?: string; // present in 29/2306011 samples
  'toolUseResult.sections.[].total'?: number; // present in 357/2306011 samples
  'toolUseResult.sentAt'?: string; // present in 14/2306011 samples
  'toolUseResult.seq'?: number; // present in 332/2306011 samples
  'toolUseResult.served_at'?: string; // present in 310/2306011 samples
  'toolUseResult.served_root'?: string; // present in 310/2306011 samples
  'toolUseResult.source'?: string; // present in 2/2306011 samples
  'toolUseResult.staleReadFileStateHint'?: string; // present in 992/2306011 samples
  'toolUseResult.staleRecovered'?: boolean; // present in 228/2306011 samples
  'toolUseResult.status'?: number | string; // present in 62947/2306011 samples
  'toolUseResult.stderr'?: string; // present in 397248/2306011 samples
  'toolUseResult.stdout'?: string; // present in 397248/2306011 samples
  'toolUseResult.stopped'?: boolean; // present in 104/2306011 samples
  'toolUseResult.stored'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.artifact'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.assets'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.comments'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.comments.composer_only'?: boolean; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.comments.customAnchors'?: boolean; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.db'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.db.rules'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.downloads'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.flags'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.flags.keys'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.paste'?: object; // present in 228/2306011 samples
  'toolUseResult.stored.capabilities.room'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.sample'?: object; // present in 2/2306011 samples
  'toolUseResult.stored.capabilities.user'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.capabilities.user.scopes'?: object; // present in 310/2306011 samples
  'toolUseResult.stored.carried'?: boolean; // present in 310/2306011 samples
  'toolUseResult.stored.contract'?: string; // present in 310/2306011 samples
  'toolUseResult.stored.preferredContract'?: string; // present in 310/2306011 samples
  'toolUseResult.stored.read'?: string; // present in 310/2306011 samples
  'toolUseResult.structuredPatch'?: object; // present in 45769/2306011 samples
  'toolUseResult.structuredPatch.[]'?: object; // present in 24030/2306011 samples
  'toolUseResult.structuredPatch.[].lines'?: object; // present in 24030/2306011 samples
  'toolUseResult.structuredPatch.[].lines.[]'?: string; // present in 24030/2306011 samples
  'toolUseResult.structuredPatch.[].newLines'?: number; // present in 24030/2306011 samples
  'toolUseResult.structuredPatch.[].newStart'?: number; // present in 24030/2306011 samples
  'toolUseResult.structuredPatch.[].oldLines'?: number; // present in 24030/2306011 samples
  'toolUseResult.structuredPatch.[].oldStart'?: number; // present in 24030/2306011 samples
  'toolUseResult.success'?: boolean; // present in 18068/2306011 samples
  'toolUseResult.summary'?: string; // present in 76/2306011 samples
  'toolUseResult.task'?: object; // present in 159/2306011 samples
  'toolUseResult.task.description'?: string; // present in 159/2306011 samples
  'toolUseResult.task.exitCode'?: number | object; // present in 52/2306011 samples
  'toolUseResult.task.isRawTranscript'?: boolean; // present in 107/2306011 samples
  'toolUseResult.task.output'?: string; // present in 159/2306011 samples
  'toolUseResult.task.prompt'?: string; // present in 107/2306011 samples
  'toolUseResult.task.result'?: string; // present in 107/2306011 samples
  'toolUseResult.task.status'?: string; // present in 159/2306011 samples
  'toolUseResult.task.task_id'?: string; // present in 159/2306011 samples
  'toolUseResult.task.task_type'?: string; // present in 159/2306011 samples
  'toolUseResult.taskId'?: string; // present in 391/2306011 samples
  'toolUseResult.taskType'?: string; // present in 74/2306011 samples
  'toolUseResult.task_id'?: string; // present in 2258/2306011 samples
  'toolUseResult.task_type'?: string; // present in 2258/2306011 samples
  'toolUseResult.tasks'?: object; // present in 2/2306011 samples
  'toolUseResult.team_name'?: string; // present in 10/2306011 samples
  'toolUseResult.teammate_id'?: string; // present in 10/2306011 samples
  'toolUseResult.timedOutAfterMs'?: number; // present in 485/2306011 samples
  'toolUseResult.timeoutMs'?: number; // present in 317/2306011 samples
  'toolUseResult.title'?: string; // present in 380/2306011 samples
  'toolUseResult.tmux_pane_id'?: string; // present in 10/2306011 samples
  'toolUseResult.tmux_session_name'?: string; // present in 10/2306011 samples
  'toolUseResult.tmux_window_name'?: string; // present in 10/2306011 samples
  'toolUseResult.toolStats'?: object; // present in 7235/2306011 samples
  'toolUseResult.toolStats.bashCount'?: number; // present in 7235/2306011 samples
  'toolUseResult.toolStats.editFileCount'?: number; // present in 7235/2306011 samples
  'toolUseResult.toolStats.linesAdded'?: number; // present in 7235/2306011 samples
  'toolUseResult.toolStats.linesRemoved'?: number; // present in 7235/2306011 samples
  'toolUseResult.toolStats.otherToolCount'?: number; // present in 7235/2306011 samples
  'toolUseResult.toolStats.readCount'?: number; // present in 7235/2306011 samples
  'toolUseResult.toolStats.searchCount'?: number; // present in 7235/2306011 samples
  'toolUseResult.toolsUsed'?: object; // present in 51/2306011 samples
  'toolUseResult.toolsUsed.[]'?: string; // present in 51/2306011 samples
  'toolUseResult.toolsUsedLine'?: string; // present in 15/2306011 samples
  'toolUseResult.total'?: number; // present in 15/2306011 samples
  'toolUseResult.totalDurationMs'?: number; // present in 7260/2306011 samples
  'toolUseResult.totalFiles'?: number; // present in 3814/2306011 samples
  'toolUseResult.totalLines'?: number; // present in 6188/2306011 samples
  'toolUseResult.totalMatches'?: number; // present in 1485/2306011 samples
  'toolUseResult.totalTokens'?: number; // present in 7260/2306011 samples
  'toolUseResult.totalToolUseCount'?: number; // present in 7260/2306011 samples
  'toolUseResult.total_at_least'?: boolean; // present in 8/2306011 samples
  'toolUseResult.total_deferred_tools'?: number; // present in 9042/2306011 samples
  'toolUseResult.transcriptDir'?: string; // present in 74/2306011 samples
  'toolUseResult.truncated'?: boolean; // present in 1495/2306011 samples
  'toolUseResult.turnLimit'?: object; // present in 2/2306011 samples
  'toolUseResult.turnLimit.note'?: string; // present in 2/2306011 samples
  'toolUseResult.turnLimit.turns'?: number; // present in 2/2306011 samples
  'toolUseResult.type'?: object | string; // present in 84719/2306011 samples
  'toolUseResult.type.latest'?: string; // present in 310/2306011 samples
  'toolUseResult.type.release'?: string; // present in 318/2306011 samples
  'toolUseResult.type.url'?: string; // present in 318/2306011 samples
  'toolUseResult.type_files'?: object; // present in 318/2306011 samples
  'toolUseResult.type_files.[]'?: string; // present in 318/2306011 samples
  'toolUseResult.unchanged_files'?: object; // present in 4/2306011 samples
  'toolUseResult.unchanged_files.[]'?: string; // present in 4/2306011 samples
  'toolUseResult.updated'?: boolean; // present in 370/2306011 samples
  'toolUseResult.url'?: string; // present in 668/2306011 samples
  'toolUseResult.usage'?: object; // present in 7260/2306011 samples
  'toolUseResult.usage.cache_creation'?: object; // present in 7260/2306011 samples
  'toolUseResult.usage.cache_creation.ephemeral_1h_input_tokens'?: number; // present in 7260/2306011 samples
  'toolUseResult.usage.cache_creation.ephemeral_5m_input_tokens'?: number; // present in 7260/2306011 samples
  'toolUseResult.usage.cache_creation_input_tokens'?: number; // present in 7260/2306011 samples
  'toolUseResult.usage.cache_read_input_tokens'?: number; // present in 7260/2306011 samples
  'toolUseResult.usage.fallback_credit'?: object; // present in 1347/2306011 samples
  'toolUseResult.usage.inference_geo'?: string; // present in 7260/2306011 samples
  'toolUseResult.usage.input_tokens'?: number; // present in 7260/2306011 samples
  'toolUseResult.usage.iterations'?: object; // present in 7260/2306011 samples
  'toolUseResult.usage.iterations.[]'?: object; // present in 7255/2306011 samples
  'toolUseResult.usage.iterations.[].cache_creation'?: object; // present in 7255/2306011 samples
  'toolUseResult.usage.iterations.[].cache_creation_input_tokens'?: number; // present in 7255/2306011 samples
  'toolUseResult.usage.iterations.[].cache_read_input_tokens'?: number; // present in 7255/2306011 samples
  'toolUseResult.usage.iterations.[].input_tokens'?: number; // present in 7255/2306011 samples
  'toolUseResult.usage.iterations.[].output_tokens'?: number; // present in 7255/2306011 samples
  'toolUseResult.usage.iterations.[].type'?: string; // present in 7255/2306011 samples
  'toolUseResult.usage.output_tokens'?: number; // present in 7260/2306011 samples
  'toolUseResult.usage.output_tokens_details'?: object; // present in 5132/2306011 samples
  'toolUseResult.usage.output_tokens_details.thinking_tokens'?: number; // present in 5132/2306011 samples
  'toolUseResult.usage.server_tool_use'?: object; // present in 7260/2306011 samples
  'toolUseResult.usage.server_tool_use.web_fetch_requests'?: number; // present in 7260/2306011 samples
  'toolUseResult.usage.server_tool_use.web_search_requests'?: number; // present in 7260/2306011 samples
  'toolUseResult.usage.service_tier'?: string; // present in 7260/2306011 samples
  'toolUseResult.usage.speed'?: string; // present in 7260/2306011 samples
  'toolUseResult.userModified'?: boolean; // present in 45769/2306011 samples
  'toolUseResult.version'?: string; // present in 378/2306011 samples
  'toolUseResult.warnings'?: object; // present in 2/2306011 samples
  'toolUseResult.warnings.[]'?: string; // present in 2/2306011 samples
  'toolUseResult.wasClamped'?: boolean; // present in 410/2306011 samples
  'toolUseResult.workflowName'?: string; // present in 74/2306011 samples
  'toolUseResult.worktreeBranch'?: string; // present in 511/2306011 samples
  'toolUseResult.worktreePath'?: string; // present in 3532/2306011 samples
  'toolUseResult.written'?: object; // present in 6/2306011 samples
  'toolUseResult.written.url'?: string; // present in 6/2306011 samples
  turnAttributionKey?: string; // present in 16394/2306011 samples
  turnCompanion?: boolean; // present in 19272/2306011 samples
  turnOrigin?: string; // present in 84168/2306011 samples
  turnPosition?: object; // present in 75667/2306011 samples
  'turnPosition.promptIndex'?: number; // present in 75667/2306011 samples
  'turnPosition.turnIndex'?: number; // present in 75667/2306011 samples
  turnPromptId?: string; // present in 33938/2306011 samples
  type: string;
  usageLimitNote?: string; // present in 6/2306011 samples
  userType: string;
  uuid: string;
  version: string;
  viewContextUnanswered?: boolean; // present in 6/2306011 samples
  wakeupSource?: string; // present in 102/2306011 samples
  wakeupText?: string; // present in 96/2306011 samples
}

/**
 * Transcript type `"worktree-state"`. Observed 192387 time(s), CLI "(unknown)".
 */
export interface WorktreeState {
  sessionId: string;
  type: string;
  worktreeSession: object;
  'worktreeSession.enteredExisting'?: boolean; // present in 23687/192387 samples
  'worktreeSession.extensionRoot'?: string; // present in 68881/192387 samples
  'worktreeSession.hookBased'?: boolean; // present in 148466/192387 samples
  'worktreeSession.madeAt'?: string; // present in 10332/192387 samples
  'worktreeSession.originalBranch'?: string; // present in 539/192387 samples
  'worktreeSession.originalCwd'?: string; // present in 172692/192387 samples
  'worktreeSession.originalHeadCommit'?: string; // present in 539/192387 samples
  'worktreeSession.preEnterOriginalCwd'?: string; // present in 172692/192387 samples
  'worktreeSession.sessionId'?: string; // present in 172692/192387 samples
  'worktreeSession.worktreeBranch'?: string; // present in 24221/192387 samples
  'worktreeSession.worktreeName'?: string; // present in 172692/192387 samples
  'worktreeSession.worktreePath'?: string; // present in 172692/192387 samples
}
