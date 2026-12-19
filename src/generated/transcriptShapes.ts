/**
 * AUTO-GENERATED — regenerate via `npm run schema:generate`; observational reference only, not a runtime contract, do not hand-edit, do not import from runtime parsing code.
 *
 * Generated: 2026-12-19T05:41:27.320Z
 * CLI versions observed: "2.1.215", "2.1.218", "2.1.219", "2.1.220", "2.1.221", "2.1.222", "2.1.223", "2.1.224", "2.1.226", "2.1.227", "2.1.228", "2.1.229", "2.1.231", "2.1.232", "2.1.233", "2.1.234", "2.1.235", "2.1.237", "2.1.238", "2.1.239", "2.1.240", "2.1.241", "2.1.245", "2.1.246", "2.1.247", "2.1.250", "2.1.251", "2.1.252", "2.1.257", "2.1.258", "2.1.259", "2.1.260", "2.1.261", "2.1.263", "2.1.266", "2.1.267", "2.1.269", "2.1.270", "2.1.272", "2.1.275", "2.1.276", "2.1.278", "2.1.280", "2.1.281", "2.1.282", "2.1.283", "2.1.284", "2.1.285", "2.1.286", "2.1.287", "2.1.288", "2.1.289", "2.1.290", "2.1.292", "2.1.293", "2.1.294", "2.1.295", "2.1.296", "2.1.300", "2.1.301", "2.1.302", "2.1.303", "2.1.304", "2.1.305", "2.1.306", "2.1.308", "2.1.309", "2.1.310", "2.1.311", "2.1.312", "2.1.314", "2.1.316", "2.1.317", "2.1.318", "2.1.319", "2.1.321", "2.1.322", "2.1.323", "2.1.325", "2.1.326", "2.1.327", "2.1.328", "2.1.329", "2.1.330", "2.1.331", "2.1.332", "2.1.333", "2.1.334", "2.1.336", "2.1.337", "2.1.340", "2.1.345", "2.1.346", "2.1.347", "2.1.348", "2.1.349", "2.1.351", "2.1.352", "2.1.353"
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
 * Transcript type `"agent-name"`. Observed 113345 time(s), CLI "(unknown)".
 */
export interface AgentName {
  agentName: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"ai-title"`. Observed 167104 time(s), CLI "(unknown)".
 */
export interface AiTitle {
  aiTitle: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"api-request"`. Observed 391321 time(s), CLI "2.1.301–2.1.353".
 */
export interface ApiRequest {
  account?: string; // present in 34447/391321 samples
  agentId?: string; // present in 236965/391321 samples
  base?: string; // present in 373295/391321 samples
  cacheControl: object;
  'cacheControl.[]': object;
  'cacheControl.[].path': object;
  'cacheControl.[].path.[]': number | string;
  'cacheControl.[].value': object;
  'cacheControl.[].value.scope'?: string; // present in 154355/391321 samples
  'cacheControl.[].value.ttl'?: string; // present in 154353/391321 samples
  'cacheControl.[].value.type': string;
  echoWireToolInputs?: boolean; // present in 138036/391321 samples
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
  'params.thinking.budget_tokens'?: number; // present in 35/391321 samples
  'params.thinking.display': string;
  'params.thinking.type': string;
  querySource: string;
  requestDigest: string;
  sessionId: string;
  shapeHash: string;
  tail: object;
  'tail.[]'?: string; // present in 387622/391321 samples
  thread?: object; // present in 138036/391321 samples
  'thread.previous_message_id'?: string; // present in 129952/391321 samples
  'thread.type'?: string; // present in 138036/391321 samples
  timestamp: string;
  type: string;
  version: string;
}

/**
 * Transcript type `"api-request-blob"`. Observed 430142 time(s), CLI "(unknown)".
 */
export interface ApiRequestBlob {
  agentId?: string; // present in 300656/430142 samples
  hash: string;
  message: object;
  'message.clear_at'?: string; // present in 41/430142 samples
  'message.content': object | string;
  'message.content.[]'?: object; // present in 406544/430142 samples
  'message.content.[].caller'?: object; // present in 107792/430142 samples
  'message.content.[].caller.type'?: string; // present in 107792/430142 samples
  'message.content.[].citations'?: object; // present in 1/430142 samples
  'message.content.[].content'?: object | string; // present in 84589/430142 samples
  'message.content.[].content.[]'?: object; // present in 11717/430142 samples
  'message.content.[].id'?: string; // present in 190822/430142 samples
  'message.content.[].input'?: object; // present in 190822/430142 samples
  'message.content.[].input.[dynamic-key]'?: boolean | number | object | string; // present in 6625/430142 samples
  'message.content.[].input.action'?: string; // present in 44/430142 samples
  'message.content.[].input.allow_large'?: boolean; // present in 1323/430142 samples
  'message.content.[].input.allowed_domains'?: object; // present in 2/430142 samples
  'message.content.[].input.args'?: string; // present in 441/430142 samples
  'message.content.[].input.command'?: string; // present in 141708/430142 samples
  'message.content.[].input.content'?: string; // present in 5088/430142 samples
  'message.content.[].input.dangerouslyDisableSandbox'?: boolean; // present in 51/430142 samples
  'message.content.[].input.delaySeconds'?: number; // present in 28/430142 samples
  'message.content.[].input.description'?: string; // present in 65412/430142 samples
  'message.content.[].input.discard_changes'?: boolean; // present in 3/430142 samples
  'message.content.[].input.effort'?: string; // present in 20/430142 samples
  'message.content.[].input.file_path'?: string; // present in 64938/430142 samples
  'message.content.[].input.file_text'?: string; // present in 6/430142 samples
  'message.content.[].input.glob'?: string; // present in 575/430142 samples
  'message.content.[].input.head_limit'?: number | string; // present in 280/430142 samples
  'message.content.[].input.isolation'?: string; // present in 13/430142 samples
  'message.content.[].input.limit'?: number; // present in 30103/430142 samples
  'message.content.[].input.max_results'?: number | string; // present in 543/430142 samples
  'message.content.[].input.message'?: string; // present in 1657/430142 samples
  'message.content.[].input.mode'?: string; // present in 45/430142 samples
  'message.content.[].input.model'?: string; // present in 4836/430142 samples
  'message.content.[].input.multiline'?: boolean; // present in 1/430142 samples
  'message.content.[].input.name'?: string; // present in 191/430142 samples
  'message.content.[].input.new_often'?: string; // present in 2/430142 samples
  'message.content.[].input.new_str'?: string; // present in 87/430142 samples
  'message.content.[].input.new_string'?: string; // present in 9991/430142 samples
  'message.content.[].input.new_text'?: string; // present in 2/430142 samples
  'message.content.[].input.noop'?: boolean; // present in 28/430142 samples
  'message.content.[].input.notify_when_idle'?: boolean; // present in 12/430142 samples
  'message.content.[].input.offset'?: number; // present in 19176/430142 samples
  'message.content.[].input.old_str'?: string; // present in 27/430142 samples
  'message.content.[].input.old_string'?: string; // present in 10047/430142 samples
  'message.content.[].input.output_mode'?: string; // present in 1168/430142 samples
  'message.content.[].input.path'?: string; // present in 1199/430142 samples
  'message.content.[].input.pattern'?: string; // present in 1186/430142 samples
  'message.content.[].input.persistent'?: string; // present in 76/430142 samples
  'message.content.[].input.prompt'?: string; // present in 5011/430142 samples
  'message.content.[].input.query'?: string; // present in 911/430142 samples
  'message.content.[].input.questions'?: object; // present in 109/430142 samples
  'message.content.[].input.reason'?: string; // present in 28/430142 samples
  'message.content.[].input.replace_all'?: boolean; // present in 22/430142 samples
  'message.content.[].input.run_in_background'?: boolean | string; // present in 4712/430142 samples
  'message.content.[].input.skill'?: string; // present in 897/430142 samples
  'message.content.[].input.stop'?: boolean; // present in 1/430142 samples
  'message.content.[].input.subagent_type'?: string; // present in 4836/430142 samples
  'message.content.[].input.summary'?: string; // present in 1625/430142 samples
  'message.content.[].input.task_id'?: string; // present in 887/430142 samples
  'message.content.[].input.timeout'?: number; // present in 9736/430142 samples
  'message.content.[].input.timeout_ms'?: number | string; // present in 214/430142 samples
  'message.content.[].input.to'?: string; // present in 1660/430142 samples
  'message.content.[].input.url'?: string; // present in 138/430142 samples
  'message.content.[].is_error'?: boolean; // present in 50723/430142 samples
  'message.content.[].name'?: string; // present in 190822/430142 samples
  'message.content.[].signature'?: string; // present in 109526/430142 samples
  'message.content.[].source'?: object; // present in 472/430142 samples
  'message.content.[].source.data'?: string; // present in 472/430142 samples
  'message.content.[].source.media_type'?: string; // present in 472/430142 samples
  'message.content.[].source.type'?: string; // present in 472/430142 samples
  'message.content.[].text'?: string; // present in 183390/430142 samples
  'message.content.[].thinking'?: string; // present in 109526/430142 samples
  'message.content.[].title'?: string; // present in 2/430142 samples
  'message.content.[].tool'?: object; // present in 3781/430142 samples
  'message.content.[].tool.definition'?: object; // present in 3777/430142 samples
  'message.content.[].tool.name'?: string; // present in 5/430142 samples
  'message.content.[].tool.type'?: string; // present in 3781/430142 samples
  'message.content.[].tool_use_id'?: string; // present in 84589/430142 samples
  'message.content.[].type'?: string; // present in 406544/430142 samples
  'message.output_config'?: object; // present in 16922/430142 samples
  'message.output_config.effort'?: string; // present in 16922/430142 samples
  'message.role': string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"api-request-route"`. Observed 19075 time(s), CLI "(unknown)".
 */
export interface ApiRequestRoute {
  credential: string;
  provider: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"api-request-shape"`. Observed 19394 time(s), CLI "2.1.301–2.1.353".
 */
export interface ApiRequestShape {
  agentId?: string; // present in 15955/19394 samples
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
  'shape.tools.[].input_schema.$schema'?: string; // present in 19393/19394 samples
  'shape.tools.[].input_schema.additionalProperties'?: boolean | object; // present in 19393/19394 samples
  'shape.tools.[].input_schema.properties': object;
  'shape.tools.[].input_schema.required': object;
  'shape.tools.[].input_schema.type': string;
  'shape.tools.[].model'?: string; // present in 19377/19394 samples
  'shape.tools.[].name': string;
  'shape.tools.[].type'?: string; // present in 19377/19394 samples
  shapeHash: string;
  timestamp: string;
  type: string;
  version: string;
}

/**
 * Transcript type `"artifact-autoreact-ledger"`. Observed 276 time(s), CLI "(unknown)".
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
 * Transcript type `"artifact-comment-monitor"`. Observed 237 time(s), CLI "(unknown)".
 */
export interface ArtifactCommentMonitor {
  artifacts: object;
  'artifacts.[dynamic-key]': object;
  sessionId: string;
  type: string;
  v: number;
}

/**
 * Transcript type `"assistant"`. Observed 2812214 time(s), CLI "2.1.215–2.1.353".
 */
export interface Assistant {
  advisorModel?: string; // present in 1177998/2812214 samples
  agentId?: string; // present in 1973473/2812214 samples
  apiBlockIndex?: number; // present in 1924918/2812214 samples
  apiError?: string; // present in 55/2812214 samples
  apiErrorCode?: string; // present in 1/2812214 samples
  apiErrorParams?: object; // present in 24/2812214 samples
  'apiErrorParams.media'?: string; // present in 2/2812214 samples
  'apiErrorParams.media_reason'?: string; // present in 2/2812214 samples
  'apiErrorParams.rate_limit_info'?: object; // present in 15/2812214 samples
  'apiErrorParams.rate_limit_info.isUsingOverage'?: boolean; // present in 15/2812214 samples
  'apiErrorParams.rate_limit_info.overageDisabledReason'?: string; // present in 15/2812214 samples
  'apiErrorParams.rate_limit_info.overageStatus'?: string; // present in 15/2812214 samples
  'apiErrorParams.rate_limit_info.rateLimitType'?: string; // present in 15/2812214 samples
  'apiErrorParams.rate_limit_info.resetsAt'?: number; // present in 15/2812214 samples
  'apiErrorParams.rate_limit_info.status'?: string; // present in 15/2812214 samples
  'apiErrorParams.stream_cut_line'?: string; // present in 7/2812214 samples
  apiErrorStatus?: number; // present in 208/2812214 samples
  attributionAgent?: string; // present in 1957479/2812214 samples
  attributionMcpServer?: string; // present in 151309/2812214 samples
  attributionMcpTool?: string; // present in 151309/2812214 samples
  attributionPlugin?: string; // present in 432224/2812214 samples
  attributionSkill?: string; // present in 869117/2812214 samples
  closesQuietTurn?: boolean; // present in 188/2812214 samples
  cwd: string;
  dataFlowOn?: boolean; // present in 406272/2812214 samples
  effort?: string; // present in 2719018/2812214 samples
  entrypoint: string;
  error?: string; // present in 438/2812214 samples
  errorDetails?: string; // present in 4/2812214 samples
  failedResponseHadNoToolCall?: boolean; // present in 24/2812214 samples
  gitBranch: string;
  healsDistinctCarrier?: boolean; // present in 2/2812214 samples
  isAbortedMidStream?: boolean; // present in 41/2812214 samples
  isApiErrorMessage?: boolean; // present in 557/2812214 samples
  isSidechain: boolean;
  isVirtual?: boolean; // present in 13/2812214 samples
  madeBy?: string; // present in 525845/2812214 samples
  message: object;
  'message.container'?: object; // present in 1697773/2812214 samples
  'message.content': object;
  'message.content.[]': object;
  'message.content.[].caller'?: object; // present in 1613649/2812214 samples
  'message.content.[].caller.type'?: string; // present in 1613649/2812214 samples
  'message.content.[].citations'?: object; // present in 46/2812214 samples
  'message.content.[].from'?: object; // present in 2/2812214 samples
  'message.content.[].from.model'?: string; // present in 2/2812214 samples
  'message.content.[].id'?: string; // present in 1613663/2812214 samples
  'message.content.[].input'?: object; // present in 1613663/2812214 samples
  'message.content.[].input.[dynamic-key]'?: boolean | number | object | string; // present in 87469/2812214 samples
  'message.content.[].input.__unparsedToolInput'?: object; // present in 159/2812214 samples
  'message.content.[].input.action'?: string; // present in 1152/2812214 samples
  'message.content.[].input.allow_large'?: boolean; // present in 1808/2812214 samples
  'message.content.[].input.allowed_domains'?: object; // present in 25/2812214 samples
  'message.content.[].input.args'?: object | string; // present in 5264/2812214 samples
  'message.content.[].input.body'?: string; // present in 1/2812214 samples
  'message.content.[].input.command'?: string; // present in 901273/2812214 samples
  'message.content.[].input.content'?: string; // present in 49686/2812214 samples
  'message.content.[].input.cwd'?: string; // present in 5/2812214 samples
  'message.content.[].input.dangerouslyDisableSandbox'?: boolean; // present in 286/2812214 samples
  'message.content.[].input.delaySeconds'?: number; // present in 280/2812214 samples
  'message.content.[].input.description'?: string; // present in 747824/2812214 samples
  'message.content.[].input.discard_changes'?: boolean; // present in 107/2812214 samples
  'message.content.[].input.effort'?: string; // present in 56/2812214 samples
  'message.content.[].input.file_path'?: string; // present in 525717/2812214 samples
  'message.content.[].input.file_text'?: string; // present in 15/2812214 samples
  'message.content.[].input.glob'?: string; // present in 2207/2812214 samples
  'message.content.[].input.head_limit'?: number | string; // present in 2675/2812214 samples
  'message.content.[].input.isolation'?: string; // present in 83/2812214 samples
  'message.content.[].input.limit'?: number; // present in 115879/2812214 samples
  'message.content.[].input.max_results'?: number | string; // present in 11657/2812214 samples
  'message.content.[].input.message'?: string; // present in 5999/2812214 samples
  'message.content.[].input.mode'?: string; // present in 347/2812214 samples
  'message.content.[].input.model'?: string; // present in 42684/2812214 samples
  'message.content.[].input.multiline'?: boolean; // present in 39/2812214 samples
  'message.content.[].input.name'?: string; // present in 10134/2812214 samples
  'message.content.[].input.new_often'?: string; // present in 2/2812214 samples
  'message.content.[].input.new_string'?: string; // present in 119087/2812214 samples
  'message.content.[].input.new_text'?: string; // present in 11/2812214 samples
  'message.content.[].input.noop'?: boolean; // present in 208/2812214 samples
  'message.content.[].input.notify_when_idle'?: boolean; // present in 13/2812214 samples
  'message.content.[].input.offset'?: number | object; // present in 90927/2812214 samples
  'message.content.[].input.old_string'?: string; // present in 119099/2812214 samples
  'message.content.[].input.output_mode'?: string; // present in 15336/2812214 samples
  'message.content.[].input.path'?: string; // present in 13715/2812214 samples
  'message.content.[].input.pattern'?: string; // present in 17823/2812214 samples
  'message.content.[].input.persistent'?: boolean | string; // present in 591/2812214 samples
  'message.content.[].input.prompt'?: string; // present in 47645/2812214 samples
  'message.content.[].input.query'?: string; // present in 15229/2812214 samples
  'message.content.[].input.questions'?: object; // present in 4052/2812214 samples
  'message.content.[].input.reason'?: string; // present in 280/2812214 samples
  'message.content.[].input.recipient'?: string; // present in 5990/2812214 samples
  'message.content.[].input.recipient_kind'?: string; // present in 2084/2812214 samples
  'message.content.[].input.replace_all'?: boolean | string; // present in 119035/2812214 samples
  'message.content.[].input.run_in_background'?: boolean | string; // present in 37723/2812214 samples
  'message.content.[].input.skill'?: string; // present in 8989/2812214 samples
  'message.content.[].input.stop'?: boolean; // present in 97/2812214 samples
  'message.content.[].input.subagent_type'?: string; // present in 45144/2812214 samples
  'message.content.[].input.summary'?: string; // present in 5925/2812214 samples
  'message.content.[].input.task_id'?: string; // present in 1718/2812214 samples
  'message.content.[].input.timeout'?: number | string; // present in 86589/2812214 samples
  'message.content.[].input.timeoutMs'?: string; // present in 5/2812214 samples
  'message.content.[].input.timeout_ms'?: number | string; // present in 1185/2812214 samples
  'message.content.[].input.to'?: string; // present in 5995/2812214 samples
  'message.content.[].input.type'?: string; // present in 6005/2812214 samples
  'message.content.[].input.url'?: string; // present in 2107/2812214 samples
  'message.content.[].name'?: string; // present in 1613663/2812214 samples
  'message.content.[].signature'?: string; // present in 856598/2812214 samples
  'message.content.[].text'?: string; // present in 342089/2812214 samples
  'message.content.[].thinking'?: string; // present in 856598/2812214 samples
  'message.content.[].to'?: object; // present in 2/2812214 samples
  'message.content.[].to.model'?: string; // present in 2/2812214 samples
  'message.content.[].type': string;
  'message.context_management'?: object; // present in 1697881/2812214 samples
  'message.context_management.applied_edits'?: object; // present in 188/2812214 samples
  'message.diagnostics'?: object; // present in 2812133/2812214 samples
  'message.diagnostics.cache_miss_reason'?: object; // present in 17576/2812214 samples
  'message.diagnostics.cache_miss_reason.cache_missed_input_tokens'?: number; // present in 12319/2812214 samples
  'message.diagnostics.cache_miss_reason.type'?: string; // present in 17576/2812214 samples
  'message.id': string;
  'message.input_transformations'?: object; // present in 1489494/2812214 samples
  'message.input_transformations.[]'?: object; // present in 11780/2812214 samples
  'message.input_transformations.[].path'?: string; // present in 11780/2812214 samples
  'message.input_transformations.[].reason'?: string; // present in 11780/2812214 samples
  'message.input_transformations.[].type'?: string; // present in 11780/2812214 samples
  'message.model': string;
  'message.role': string;
  'message.stop_details': object;
  'message.stop_details.category'?: string; // present in 20/2812214 samples
  'message.stop_details.explanation'?: string; // present in 20/2812214 samples
  'message.stop_details.fallback_has_prefill_claim'?: boolean; // present in 1/2812214 samples
  'message.stop_details.type'?: string; // present in 20/2812214 samples
  'message.stop_reason': object | string;
  'message.stop_sequence': object | string;
  'message.type': string;
  'message.usage': object;
  'message.usage.cache_creation': object;
  'message.usage.cache_creation.ephemeral_1h_input_tokens': number;
  'message.usage.cache_creation.ephemeral_5m_input_tokens': number;
  'message.usage.cache_creation_input_tokens': number;
  'message.usage.cache_read_input_tokens': number;
  'message.usage.fallback_credit'?: object; // present in 978150/2812214 samples
  'message.usage.inference_geo': object | string;
  'message.usage.input_tokens': number;
  'message.usage.iterations'?: object; // present in 1873881/2812214 samples
  'message.usage.iterations.[]'?: object; // present in 1873164/2812214 samples
  'message.usage.iterations.[].cache_creation'?: object; // present in 1873164/2812214 samples
  'message.usage.iterations.[].cache_creation_input_tokens'?: number; // present in 1873164/2812214 samples
  'message.usage.iterations.[].cache_read_input_tokens'?: number; // present in 1873164/2812214 samples
  'message.usage.iterations.[].input_tokens'?: number; // present in 1873164/2812214 samples
  'message.usage.iterations.[].model'?: object | string; // present in 48/2812214 samples
  'message.usage.iterations.[].output_tokens'?: number; // present in 1873164/2812214 samples
  'message.usage.iterations.[].type'?: string; // present in 1873164/2812214 samples
  'message.usage.output_tokens': number;
  'message.usage.output_tokens_details'?: object; // present in 1680267/2812214 samples
  'message.usage.output_tokens_details.thinking_tokens'?: number; // present in 1679791/2812214 samples
  'message.usage.server_tool_use'?: object; // present in 1873881/2812214 samples
  'message.usage.server_tool_use.web_fetch_requests'?: number; // present in 1873881/2812214 samples
  'message.usage.server_tool_use.web_search_requests'?: number; // present in 1873881/2812214 samples
  'message.usage.service_tier': object | string;
  'message.usage.speed'?: object | string; // present in 1901894/2812214 samples
  parentUuid: string;
  perTurnEffort?: object | string; // present in 1604374/2812214 samples
  promptCacheRequested?: string; // present in 620299/2812214 samples
  quotaLimits?: object; // present in 122/2812214 samples
  'quotaLimits.isUsingOverage'?: boolean; // present in 122/2812214 samples
  'quotaLimits.overageDisabledReason'?: string; // present in 122/2812214 samples
  'quotaLimits.overageStatus'?: string; // present in 122/2812214 samples
  'quotaLimits.rateLimitType'?: string; // present in 122/2812214 samples
  'quotaLimits.resetsAt'?: number; // present in 122/2812214 samples
  'quotaLimits.status'?: string; // present in 122/2812214 samples
  'quotaLimits.unifiedRateLimitFallbackAvailable'?: boolean; // present in 122/2812214 samples
  requestId?: string; // present in 2811863/2812214 samples
  requestRef?: string; // present in 796464/2812214 samples
  requestedModel?: string; // present in 864611/2812214 samples
  serverClassifierRequest?: string; // present in 128521/2812214 samples
  sessionId: string;
  session_id?: string; // present in 18817/2812214 samples
  slug?: string; // present in 659120/2812214 samples
  staysIfReplyIsCut?: boolean; // present in 1232/2812214 samples
  streamCutCause?: string; // present in 14/2812214 samples
  supersedesUuids?: object; // present in 10/2812214 samples
  'supersedesUuids.[]'?: string; // present in 10/2812214 samples
  thinkingDisplay?: string; // present in 204797/2812214 samples
  thinkingDurationMs?: number; // present in 299820/2812214 samples
  timestamp: string;
  toolInputStreamMs?: number; // present in 364106/2812214 samples
  toolLimits?: object; // present in 106137/2812214 samples
  'toolLimits.disallowedTools'?: object; // present in 961/2812214 samples
  'toolLimits.disallowedTools.[]'?: string; // present in 961/2812214 samples
  'toolLimits.tools'?: object; // present in 45694/2812214 samples
  'toolLimits.tools.[]'?: string; // present in 45694/2812214 samples
  truncatedAfterOutput?: boolean; // present in 4/2812214 samples
  type: string;
  userType: string;
  uuid: string;
  version: string;
  wireIngestContext?: object; // present in 167812/2812214 samples
  'wireIngestContext.[dynamic-key]'?: object; // present in 167812/2812214 samples
  wireToolInputs?: object; // present in 911187/2812214 samples
  'wireToolInputs.[dynamic-key]'?: object; // present in 911187/2812214 samples
}

/**
 * Transcript type `"atis-latch"`. Observed 206475 time(s), CLI "(unknown)".
 */
export interface AtisLatch {
  atis: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"attachment"`. Observed 7161320 time(s), CLI "2.1.215–2.1.353".
 */
export interface Attachment {
  agentId?: string; // present in 4604936/7161320 samples
  attachment: object;
  'attachment.accountMemoryBatch'?: boolean; // present in 12/7161320 samples
  'attachment.accountUuid'?: string; // present in 326/7161320 samples
  'attachment.addedBlocks'?: object; // present in 31435/7161320 samples
  'attachment.addedBlocks.[]'?: string; // present in 31293/7161320 samples
  'attachment.addedLines'?: object; // present in 71554/7161320 samples
  'attachment.addedLines.[]'?: string; // present in 55456/7161320 samples
  'attachment.addedNames'?: object; // present in 80745/7161320 samples
  'attachment.addedNames.[]'?: string; // present in 64617/7161320 samples
  'attachment.addedServerInstructions'?: object; // present in 914/7161320 samples
  'attachment.addedServerInstructions.[]'?: string; // present in 907/7161320 samples
  'attachment.addedTypes'?: object; // present in 22244/7161320 samples
  'attachment.addedTypes.[]'?: string; // present in 22206/7161320 samples
  'attachment.allowedTools'?: object; // present in 10353/7161320 samples
  'attachment.allowedTools.[]'?: string; // present in 389/7161320 samples
  'attachment.approvalWording'?: boolean; // present in 1/7161320 samples
  'attachment.autoModeConsentFlow'?: boolean; // present in 15404/7161320 samples
  'attachment.availableCommandCount'?: number; // present in 3/7161320 samples
  'attachment.availableCommandNames'?: object; // present in 3/7161320 samples
  'attachment.availableCommandNames.[]'?: string; // present in 3/7161320 samples
  'attachment.banner'?: string; // present in 1516/7161320 samples
  'attachment.bashFirst'?: boolean; // present in 15409/7161320 samples
  'attachment.bashFirstSteer'?: string; // present in 14515/7161320 samples
  'attachment.blockHashes'?: object; // present in 219/7161320 samples
  'attachment.blockHashes.[]'?: string; // present in 219/7161320 samples
  'attachment.blockingError'?: object; // present in 7029/7161320 samples
  'attachment.blockingError.blockingError'?: string; // present in 7029/7161320 samples
  'attachment.blockingError.command'?: string; // present in 7029/7161320 samples
  'attachment.builtInPluginTypes'?: object; // present in 6427/7161320 samples
  'attachment.builtInTypes'?: object; // present in 9692/7161320 samples
  'attachment.builtInTypes.[]'?: string; // present in 9554/7161320 samples
  'attachment.bypass'?: boolean; // present in 15404/7161320 samples
  'attachment.canContinueAgent'?: boolean; // present in 292/7161320 samples
  'attachment.carried'?: boolean; // present in 1/7161320 samples
  'attachment.causeNeutral'?: boolean; // present in 85/7161320 samples
  'attachment.changed'?: boolean; // present in 872/7161320 samples
  'attachment.changes'?: object; // present in 1870/7161320 samples
  'attachment.changes.[]'?: object; // present in 1870/7161320 samples
  'attachment.changes.[].added'?: object; // present in 17/7161320 samples
  'attachment.changes.[].added.[]'?: string; // present in 13/7161320 samples
  'attachment.changes.[].field'?: string; // present in 1870/7161320 samples
  'attachment.changes.[].from'?: string; // present in 1815/7161320 samples
  'attachment.changes.[].removed'?: object; // present in 17/7161320 samples
  'attachment.changes.[].removed.[]'?: string; // present in 4/7161320 samples
  'attachment.clearAt'?: string; // present in 1152/7161320 samples
  'attachment.cliPrefix'?: string; // present in 27174/7161320 samples
  'attachment.clientChange'?: object; // present in 219/7161320 samples
  'attachment.clientChange.baseline'?: string; // present in 219/7161320 samples
  'attachment.clientChange.callNumber'?: number; // present in 219/7161320 samples
  'attachment.clientChange.firstChangedMessageIndex'?: number; // present in 219/7161320 samples
  'attachment.clientChange.kinds'?: string; // present in 219/7161320 samples
  'attachment.command'?: string; // present in 4952534/7161320 samples
  'attachment.commandMode'?: string; // present in 18545/7161320 samples
  'attachment.commandName'?: string; // present in 3/7161320 samples
  'attachment.commit'?: string; // present in 27301/7161320 samples
  'attachment.condition'?: string; // present in 2495/7161320 samples
  'attachment.content'?: object | string; // present in 5743146/7161320 samples
  'attachment.content.[]'?: object | string; // present in 467780/7161320 samples
  'attachment.content.[].activeForm'?: string; // present in 3008/7161320 samples
  'attachment.content.[].content'?: string; // present in 3008/7161320 samples
  'attachment.content.[].status'?: string; // present in 3008/7161320 samples
  'attachment.content.content'?: string; // present in 264924/7161320 samples
  'attachment.content.contentDiffersFromDisk'?: boolean; // present in 264924/7161320 samples
  'attachment.content.file'?: object; // present in 1497/7161320 samples
  'attachment.content.file.content'?: string; // present in 1495/7161320 samples
  'attachment.content.file.filePath'?: string; // present in 1497/7161320 samples
  'attachment.content.file.numLines'?: number; // present in 1495/7161320 samples
  'attachment.content.file.startLine'?: number; // present in 1495/7161320 samples
  'attachment.content.file.totalLines'?: number; // present in 1495/7161320 samples
  'attachment.content.globs'?: object; // present in 216504/7161320 samples
  'attachment.content.globs.[]'?: string; // present in 216504/7161320 samples
  'attachment.content.isRule'?: boolean; // present in 131619/7161320 samples
  'attachment.content.parent'?: string; // present in 1430/7161320 samples
  'attachment.content.path'?: string; // present in 264924/7161320 samples
  'attachment.content.rawContent'?: string; // present in 226974/7161320 samples
  'attachment.content.type'?: string; // present in 266421/7161320 samples
  'attachment.contentWithoutServedSkills'?: string; // present in 2076/7161320 samples
  'attachment.context'?: object; // present in 28104/7161320 samples
  'attachment.context.gitStatus'?: string; // present in 26941/7161320 samples
  'attachment.context.userEmail'?: string; // present in 14734/7161320 samples
  'attachment.contextRendering'?: string; // present in 45970/7161320 samples
  'attachment.cutAtBoundary'?: boolean; // present in 830/7161320 samples
  'attachment.data'?: object; // present in 2198/7161320 samples
  'attachment.data.[dynamic-key]'?: boolean | number | object | string; // present in 464/7161320 samples
  'attachment.data.findings'?: object; // present in 1729/7161320 samples
  'attachment.data.findings.[]'?: object; // present in 40/7161320 samples
  'attachment.data.findings.[].category'?: string; // present in 40/7161320 samples
  'attachment.data.findings.[].confidence'?: number; // present in 31/7161320 samples
  'attachment.data.findings.[].explanation'?: string; // present in 40/7161320 samples
  'attachment.data.findings.[].filePath'?: string; // present in 40/7161320 samples
  'attachment.data.findings.[].fix'?: string; // present in 40/7161320 samples
  'attachment.data.findings.[].severity'?: string; // present in 40/7161320 samples
  'attachment.data.findings.[].vulnerableCode'?: string; // present in 40/7161320 samples
  'attachment.data.refuted'?: object; // present in 5/7161320 samples
  'attachment.data.survived'?: object; // present in 5/7161320 samples
  'attachment.data.survived.[]'?: number; // present in 5/7161320 samples
  'attachment.date'?: string; // present in 28870/7161320 samples
  'attachment.deliveredVia'?: string; // present in 3/7161320 samples
  'attachment.delivery_id'?: string; // present in 7799/7161320 samples
  'attachment.deltaSummary'?: object | string; // present in 505/7161320 samples
  'attachment.description'?: string; // present in 505/7161320 samples
  'attachment.digests'?: object; // present in 7495/7161320 samples
  'attachment.digests.[]'?: string; // present in 7495/7161320 samples
  'attachment.disallowedTools'?: object; // present in 6/7161320 samples
  'attachment.disallowedTools.[]'?: string; // present in 6/7161320 samples
  'attachment.displayPath'?: string; // present in 267178/7161320 samples
  'attachment.durationMs'?: number; // present in 4952730/7161320 samples
  'attachment.echoWireToolInputs'?: boolean; // present in 45970/7161320 samples
  'attachment.endsRequest'?: boolean; // present in 2/7161320 samples
  'attachment.entries'?: object; // present in 166103/7161320 samples
  'attachment.entries.[]'?: object; // present in 8174/7161320 samples
  'attachment.entries.[].defer_loading'?: boolean; // present in 8174/7161320 samples
  'attachment.entries.[].description'?: string; // present in 8174/7161320 samples
  'attachment.entries.[].eager_input_streaming'?: boolean; // present in 8174/7161320 samples
  'attachment.entries.[].input_schema'?: object; // present in 8174/7161320 samples
  'attachment.entries.[].input_schema.$schema'?: string; // present in 5945/7161320 samples
  'attachment.entries.[].input_schema.additionalProperties'?: boolean | object; // present in 3054/7161320 samples
  'attachment.entries.[].input_schema.description'?: string; // present in 1/7161320 samples
  'attachment.entries.[].input_schema.properties'?: object; // present in 8172/7161320 samples
  'attachment.entries.[].input_schema.required'?: object; // present in 7386/7161320 samples
  'attachment.entries.[].input_schema.type'?: string; // present in 8174/7161320 samples
  'attachment.entries.[].name'?: string; // present in 8174/7161320 samples
  'attachment.envelopes'?: object; // present in 5/7161320 samples
  'attachment.envelopes.[]'?: string; // present in 2/7161320 samples
  'attachment.exitCode'?: number; // present in 4949146/7161320 samples
  'attachment.exitCommitted'?: boolean; // present in 1/7161320 samples
  'attachment.failed'?: boolean; // present in 21/7161320 samples
  'attachment.failedMcpServers'?: object; // present in 19651/7161320 samples
  'attachment.failedMcpServers.[]'?: object; // present in 14370/7161320 samples
  'attachment.failedMcpServers.[].error'?: string; // present in 14202/7161320 samples
  'attachment.failedMcpServers.[].errorCode'?: string; // present in 14223/7161320 samples
  'attachment.failedMcpServers.[].name'?: string; // present in 14370/7161320 samples
  'attachment.failedMcpServers.[].willRetry'?: string; // present in 3922/7161320 samples
  'attachment.fileSize'?: number; // present in 1/7161320 samples
  'attachment.filename'?: string; // present in 10421/7161320 samples
  'attachment.files'?: object; // present in 32058/7161320 samples
  'attachment.files.[]'?: object; // present in 32058/7161320 samples
  'attachment.files.[].content'?: string; // present in 27080/7161320 samples
  'attachment.files.[].diagnostics'?: object; // present in 4978/7161320 samples
  'attachment.files.[].diagnostics.[]'?: object; // present in 4978/7161320 samples
  'attachment.files.[].path'?: string; // present in 27080/7161320 samples
  'attachment.files.[].type'?: string; // present in 27080/7161320 samples
  'attachment.files.[].uri'?: string; // present in 4978/7161320 samples
  'attachment.finishExposedWork'?: boolean; // present in 5599/7161320 samples
  'attachment.firedAt'?: string; // present in 1/7161320 samples
  'attachment.firstReportForThreadInProcess'?: boolean; // present in 219/7161320 samples
  'attachment.hookEvent'?: string; // present in 5446345/7161320 samples
  'attachment.hookKinds'?: object; // present in 130062/7161320 samples
  'attachment.hookKinds.[]'?: string; // present in 130062/7161320 samples
  'attachment.hookName'?: string; // present in 5446345/7161320 samples
  'attachment.humanTurn'?: boolean; // present in 1079/7161320 samples
  'attachment.ideName'?: string; // present in 7/7161320 samples
  'attachment.identity'?: object; // present in 28510/7161320 samples
  'attachment.identity.knowledgeCutoff'?: object | string; // present in 28510/7161320 samples
  'attachment.identity.marketingName'?: object | string; // present in 28510/7161320 samples
  'attachment.identity.modelId'?: string; // present in 28510/7161320 samples
  'attachment.imagePasteIds'?: object; // present in 1/7161320 samples
  'attachment.imagePasteIds.[]'?: number; // present in 1/7161320 samples
  'attachment.inlineTools'?: boolean; // present in 20597/7161320 samples
  'attachment.inlinedImagePaths'?: object; // present in 4/7161320 samples
  'attachment.inlinedImagePaths.[]'?: string; // present in 4/7161320 samples
  'attachment.isInitial'?: boolean; // present in 58476/7161320 samples
  'attachment.isMeta'?: boolean; // present in 1188/7161320 samples
  'attachment.isNew'?: boolean; // present in 4978/7161320 samples
  'attachment.isOwnText'?: boolean; // present in 548/7161320 samples
  'attachment.isStartup'?: boolean; // present in 102/7161320 samples
  'attachment.isSubAgent'?: boolean; // present in 46/7161320 samples
  'attachment.itemCount'?: number; // present in 8977/7161320 samples
  'attachment.iterations'?: number; // present in 196/7161320 samples
  'attachment.keptReminders'?: boolean; // present in 22288/7161320 samples
  'attachment.kinds'?: object; // present in 5/7161320 samples
  'attachment.kinds.[]'?: string; // present in 2/7161320 samples
  'attachment.language'?: string; // present in 2475/7161320 samples
  'attachment.leadingTools'?: object; // present in 932/7161320 samples
  'attachment.leadingTools.[]'?: string; // present in 932/7161320 samples
  'attachment.lineEnd'?: number; // present in 7/7161320 samples
  'attachment.lineStart'?: number; // present in 7/7161320 samples
  'attachment.listedServers'?: object; // present in 82/7161320 samples
  'attachment.listedServers.[]'?: object; // present in 82/7161320 samples
  'attachment.listedServers.[].plugin_id'?: string; // present in 12/7161320 samples
  'attachment.listedServers.[].plugin_id_hash'?: string; // present in 12/7161320 samples
  'attachment.listedServers.[].transport'?: string; // present in 82/7161320 samples
  'attachment.listedServers.[].type'?: string; // present in 82/7161320 samples
  'attachment.loadedBeforeSummaryNames'?: object; // present in 166/7161320 samples
  'attachment.loadedBeforeSummaryNames.[]'?: string; // present in 166/7161320 samples
  'attachment.loadedNames'?: object; // present in 14/7161320 samples
  'attachment.loadedNames.[]'?: string; // present in 14/7161320 samples
  'attachment.managedCommit'?: boolean; // present in 26949/7161320 samples
  'attachment.managedPr'?: boolean; // present in 26949/7161320 samples
  'attachment.markedAsMcpSkillListing'?: boolean; // present in 82/7161320 samples
  'attachment.maxTurns'?: number; // present in 277/7161320 samples
  'attachment.mentions'?: object; // present in 1/7161320 samples
  'attachment.mentions.[]'?: string; // present in 1/7161320 samples
  'attachment.met'?: boolean; // present in 2495/7161320 samples
  'attachment.model'?: string; // present in 8470/7161320 samples
  'attachment.name'?: string; // present in 1/7161320 samples
  'attachment.nameOnlyAnnouncements'?: object; // present in 3890/7161320 samples
  'attachment.nameOnlyAnnouncements.[]'?: string; // present in 3890/7161320 samples
  'attachment.names'?: object; // present in 36232/7161320 samples
  'attachment.names.[]'?: string; // present in 36232/7161320 samples
  'attachment.needsAuthMcpServers'?: object; // present in 22287/7161320 samples
  'attachment.needsAuthMcpServers.[]'?: string; // present in 16786/7161320 samples
  'attachment.needsAuthRedials'?: object; // present in 369/7161320 samples
  'attachment.needsAuthRedials.[]'?: string; // present in 369/7161320 samples
  'attachment.newDate'?: string; // present in 556/7161320 samples
  'attachment.newlyDropped'?: object; // present in 219/7161320 samples
  'attachment.newlyDropped.blockCount'?: number; // present in 219/7161320 samples
  'attachment.newlyDropped.first'?: object; // present in 219/7161320 samples
  'attachment.newlyDropped.first.blockIndex'?: number; // present in 219/7161320 samples
  'attachment.newlyDropped.first.messageIndex'?: number; // present in 219/7161320 samples
  'attachment.newlyDropped.last'?: object; // present in 219/7161320 samples
  'attachment.newlyDropped.last.blockIndex'?: number; // present in 219/7161320 samples
  'attachment.newlyDropped.last.messageIndex'?: number; // present in 219/7161320 samples
  'attachment.newlyDropped.reason'?: string; // present in 219/7161320 samples
  'attachment.newlyDropped.reasonCounts'?: object; // present in 214/7161320 samples
  'attachment.newlyDropped.reasonCounts.model_mismatch'?: number; // present in 13/7161320 samples
  'attachment.newlyDropped.reasonCounts.other'?: number; // present in 21/7161320 samples
  'attachment.newlyDropped.reasonCounts.prefix_mismatch'?: number; // present in 182/7161320 samples
  'attachment.newlyDropped.turnCount'?: number; // present in 219/7161320 samples
  'attachment.organizationUuid'?: string; // present in 23758/7161320 samples
  'attachment.origin'?: object; // present in 11197/7161320 samples
  'attachment.origin.body'?: string; // present in 325/7161320 samples
  'attachment.origin.from'?: string; // present in 325/7161320 samples
  'attachment.origin.fromMode'?: string; // present in 33/7161320 samples
  'attachment.origin.hopChain'?: object; // present in 7/7161320 samples
  'attachment.origin.hopChain.[]'?: string; // present in 7/7161320 samples
  'attachment.origin.hostInjected'?: boolean; // present in 4/7161320 samples
  'attachment.origin.kind'?: string; // present in 11197/7161320 samples
  'attachment.origin.mcpTask'?: object; // present in 1/7161320 samples
  'attachment.origin.mcpTask.description'?: string; // present in 1/7161320 samples
  'attachment.origin.msg_id'?: string; // present in 29/7161320 samples
  'attachment.origin.name'?: string; // present in 325/7161320 samples
  'attachment.origin.producer'?: string; // present in 7452/7161320 samples
  'attachment.origin.senderTaskId'?: string; // present in 292/7161320 samples
  'attachment.origin.verifiedPeerPid'?: number; // present in 29/7161320 samples
  'attachment.outputFilePath'?: string; // present in 487/7161320 samples
  'attachment.path'?: string; // present in 264925/7161320 samples
  'attachment.pathOnly'?: boolean; // present in 350/7161320 samples
  'attachment.pendingMcpServers'?: object; // present in 22922/7161320 samples
  'attachment.pendingMcpServers.[]'?: string; // present in 717/7161320 samples
  'attachment.planExists'?: boolean; // present in 58/7161320 samples
  'attachment.planFilePath'?: string; // present in 58/7161320 samples
  'attachment.pollCall'?: string; // present in 3/7161320 samples
  'attachment.pr'?: string; // present in 27301/7161320 samples
  'attachment.processId'?: string; // present in 519/7161320 samples
  'attachment.prompt'?: object | string; // present in 19553/7161320 samples
  'attachment.prompt.[]'?: object; // present in 2407/7161320 samples
  'attachment.prompt.[].source'?: object; // present in 95/7161320 samples
  'attachment.prompt.[].source.data'?: string; // present in 95/7161320 samples
  'attachment.prompt.[].source.media_type'?: string; // present in 95/7161320 samples
  'attachment.prompt.[].source.type'?: string; // present in 95/7161320 samples
  'attachment.prompt.[].text'?: string; // present in 2400/7161320 samples
  'attachment.prompt.[].title'?: string; // present in 1/7161320 samples
  'attachment.prompt.[].type'?: string; // present in 2407/7161320 samples
  'attachment.promptRewritten'?: boolean; // present in 7/7161320 samples
  'attachment.provenance'?: object; // present in 5/7161320 samples
  'attachment.provenance.[]'?: object; // present in 5/7161320 samples
  'attachment.querySource'?: string; // present in 219/7161320 samples
  'attachment.readdedNames'?: object; // present in 49310/7161320 samples
  'attachment.readdedNames.[]'?: string; // present in 82/7161320 samples
  'attachment.reason'?: string; // present in 2475/7161320 samples
  'attachment.remainingWakeCount'?: number; // present in 5/7161320 samples
  'attachment.reminderFold'?: boolean; // present in 47334/7161320 samples
  'attachment.reminderId'?: string; // present in 577/7161320 samples
  'attachment.reminderType'?: string; // present in 46/7161320 samples
  'attachment.removed'?: object; // present in 173/7161320 samples
  'attachment.removed.[]'?: string; // present in 173/7161320 samples
  'attachment.removedByBlock'?: object; // present in 5/7161320 samples
  'attachment.removedByBlock.[]'?: string; // present in 5/7161320 samples
  'attachment.removedNames'?: object; // present in 80745/7161320 samples
  'attachment.removedNames.[]'?: string; // present in 701/7161320 samples
  'attachment.removedTypes'?: object; // present in 22244/7161320 samples
  'attachment.removedTypes.[]'?: string; // present in 47/7161320 samples
  'attachment.replacedNames'?: object; // present in 3/7161320 samples
  'attachment.replacedNames.[]'?: string; // present in 3/7161320 samples
  'attachment.replacesPath'?: string; // present in 8/7161320 samples
  'attachment.requestId'?: string; // present in 219/7161320 samples
  'attachment.rereadEntry'?: object; // present in 2890/7161320 samples
  'attachment.rereadEntry.contentHash'?: string; // present in 2890/7161320 samples
  'attachment.rereadEntry.contentLength'?: number; // present in 2890/7161320 samples
  'attachment.rereadEntry.isPartialView'?: boolean; // present in 438/7161320 samples
  'attachment.rereadEntry.timestamp'?: number; // present in 2890/7161320 samples
  'attachment.response'?: object; // present in 519/7161320 samples
  'attachment.restoredNames'?: object; // present in 1/7161320 samples
  'attachment.restoredNames.[]'?: string; // present in 1/7161320 samples
  'attachment.retractedTools'?: object; // present in 16/7161320 samples
  'attachment.retractedTools.[]'?: object; // present in 16/7161320 samples
  'attachment.retractedTools.[].cause'?: string; // present in 16/7161320 samples
  'attachment.retractedTools.[].name'?: string; // present in 16/7161320 samples
  'attachment.rowSource'?: string; // present in 1881/7161320 samples
  'attachment.runId'?: string; // present in 5454/7161320 samples
  'attachment.savedCopyFraming'?: object; // present in 707/7161320 samples
  'attachment.savedCopyFraming.enveloped'?: boolean; // present in 707/7161320 samples
  'attachment.savedCopyFraming.lead'?: string; // present in 2/7161320 samples
  'attachment.savedCopyFraming.notice'?: string; // present in 2/7161320 samples
  'attachment.savedCopyFraming.tail'?: string; // present in 2/7161320 samples
  'attachment.scope'?: string; // present in 16/7161320 samples
  'attachment.searchMayBeAbsent'?: boolean; // present in 2/7161320 samples
  'attachment.sendAgain'?: boolean; // present in 1/7161320 samples
  'attachment.sendMessageToolAbsent'?: boolean; // present in 1/7161320 samples
  'attachment.sendUserFileHint'?: boolean; // present in 27301/7161320 samples
  'attachment.sentAtMs'?: number; // present in 2/7161320 samples
  'attachment.sentinel'?: boolean; // present in 430/7161320 samples
  'attachment.servers'?: object; // present in 2/7161320 samples
  'attachment.servers.[]'?: object; // present in 2/7161320 samples
  'attachment.servers.[].authTool'?: string; // present in 2/7161320 samples
  'attachment.servers.[].name'?: string; // present in 2/7161320 samples
  'attachment.shell'?: object; // present in 57/7161320 samples
  'attachment.shell.command'?: string; // present in 57/7161320 samples
  'attachment.shell.kind'?: string; // present in 57/7161320 samples
  'attachment.shell.toolUseId'?: string; // present in 57/7161320 samples
  'attachment.showConcurrencyNote'?: boolean; // present in 22244/7161320 samples
  'attachment.showsHookName'?: boolean; // present in 519/7161320 samples
  'attachment.skillCount'?: number; // present in 36232/7161320 samples
  'attachment.skillDir'?: string; // present in 65/7161320 samples
  'attachment.skillName'?: string; // present in 355/7161320 samples
  'attachment.skillNames'?: object; // present in 65/7161320 samples
  'attachment.skillNames.[]'?: string; // present in 65/7161320 samples
  'attachment.skills'?: object; // present in 380/7161320 samples
  'attachment.skills.[]'?: object; // present in 380/7161320 samples
  'attachment.skills.[].content'?: string; // present in 380/7161320 samples
  'attachment.skills.[].name'?: string; // present in 380/7161320 samples
  'attachment.skills.[].path'?: string; // present in 380/7161320 samples
  'attachment.snapshot'?: object; // present in 29510/7161320 samples
  'attachment.snapshot.additionalWorkingDirectories'?: object; // present in 29510/7161320 samples
  'attachment.snapshot.additionalWorkingDirectories.[]'?: string; // present in 28787/7161320 samples
  'attachment.snapshot.isGitRepo'?: boolean; // present in 29510/7161320 samples
  'attachment.snapshot.isWorktree'?: boolean; // present in 29510/7161320 samples
  'attachment.snapshot.osVersion'?: string; // present in 29510/7161320 samples
  'attachment.snapshot.platform'?: string; // present in 29510/7161320 samples
  'attachment.snapshot.scratchpadDirectory'?: string; // present in 28176/7161320 samples
  'attachment.snapshot.shell'?: string; // present in 29510/7161320 samples
  'attachment.snapshot.workingDirectory'?: string; // present in 29510/7161320 samples
  'attachment.snippet'?: string; // present in 8208/7161320 samples
  'attachment.source_uuid'?: string; // present in 12782/7161320 samples
  'attachment.status'?: string; // present in 505/7161320 samples
  'attachment.stderr'?: string; // present in 4949146/7161320 samples
  'attachment.stdout'?: string; // present in 4949146/7161320 samples
  'attachment.steerOnly'?: boolean; // present in 15409/7161320 samples
  'attachment.stopOwnProgramsOnly'?: boolean; // present in 1/7161320 samples
  'attachment.style'?: object | string; // present in 284834/7161320 samples
  'attachment.style.name'?: string; // present in 2470/7161320 samples
  'attachment.style.prompt'?: string; // present in 2470/7161320 samples
  'attachment.suggestion'?: string; // present in 1/7161320 samples
  'attachment.surfacedDefinitions'?: object; // present in 4860/7161320 samples
  'attachment.surfacedDefinitions.[]'?: object; // present in 4860/7161320 samples
  'attachment.surfacedDefinitions.[].definition'?: object; // present in 4859/7161320 samples
  'attachment.surfacedDefinitions.[].definition.description'?: string; // present in 4859/7161320 samples
  'attachment.surfacedDefinitions.[].definition.eager_input_streaming'?: boolean; // present in 4859/7161320 samples
  'attachment.surfacedDefinitions.[].definition.input_schema'?: object; // present in 4859/7161320 samples
  'attachment.surfacedDefinitions.[].definition.name'?: string; // present in 4859/7161320 samples
  'attachment.surfacedDefinitions.[].listing'?: string; // present in 4860/7161320 samples
  'attachment.surfacedDefinitions.[].name'?: string; // present in 4860/7161320 samples
  'attachment.surfacedDefinitions.[].sameAs'?: string; // present in 1/7161320 samples
  'attachment.surfacedNames'?: object; // present in 10575/7161320 samples
  'attachment.surfacedNames.[]'?: string; // present in 10575/7161320 samples
  'attachment.systemPrompt'?: object; // present in 54628/7161320 samples
  'attachment.systemPrompt.[]'?: string; // present in 54628/7161320 samples
  'attachment.systemTurns'?: boolean; // present in 22288/7161320 samples
  'attachment.taskId'?: string; // present in 505/7161320 samples
  'attachment.taskType'?: string; // present in 505/7161320 samples
  'attachment.tasks'?: object; // present in 1/7161320 samples
  'attachment.tellsReplacedAreGone'?: boolean; // present in 4/7161320 samples
  'attachment.text'?: string; // present in 558356/7161320 samples
  'attachment.textAuthors'?: object; // present in 1/7161320 samples
  'attachment.textAuthors.[]'?: object; // present in 1/7161320 samples
  'attachment.textAuthors.[].author'?: string; // present in 1/7161320 samples
  'attachment.textAuthors.[].block'?: number; // present in 1/7161320 samples
  'attachment.textAuthors.[].from'?: number; // present in 1/7161320 samples
  'attachment.textAuthors.[].sum'?: string; // present in 1/7161320 samples
  'attachment.textAuthors.[].to'?: number; // present in 1/7161320 samples
  'attachment.textNotTyped'?: boolean; // present in 6/7161320 samples
  'attachment.thinkingBlocksSent'?: number; // present in 219/7161320 samples
  'attachment.thinkingTurnsSent'?: number; // present in 219/7161320 samples
  'attachment.timedOut'?: boolean; // present in 3907/7161320 samples
  'attachment.timeoutMs'?: number; // present in 3907/7161320 samples
  'attachment.timestamp'?: string; // present in 18547/7161320 samples
  'attachment.tokens'?: number; // present in 196/7161320 samples
  'attachment.toolChangeHeader'?: boolean; // present in 20597/7161320 samples
  'attachment.toolInputCopies'?: object; // present in 154393/7161320 samples
  'attachment.toolInputCopies.[]'?: object; // present in 154393/7161320 samples
  'attachment.toolInputCopies.[].copy'?: string; // present in 154393/7161320 samples
  'attachment.toolInputCopies.[].id'?: string; // present in 154393/7161320 samples
  'attachment.toolName'?: string; // present in 499/7161320 samples
  'attachment.toolSearchAbsent'?: boolean; // present in 9/7161320 samples
  'attachment.toolUseID'?: string; // present in 5449618/7161320 samples
  'attachment.tools'?: object; // present in 27263/7161320 samples
  'attachment.tools.[]'?: object; // present in 26872/7161320 samples
  'attachment.tools.[].description'?: string; // present in 26872/7161320 samples
  'attachment.tools.[].name'?: string; // present in 26872/7161320 samples
  'attachment.tools.[].schema'?: object; // present in 26872/7161320 samples
  'attachment.tools.[].schema.description'?: string; // present in 26872/7161320 samples
  'attachment.tools.[].schema.eager_input_streaming'?: boolean; // present in 26872/7161320 samples
  'attachment.tools.[].schema.input_schema'?: object; // present in 26872/7161320 samples
  'attachment.tools.[].schema.name'?: string; // present in 26872/7161320 samples
  'attachment.tools.[].server'?: string; // present in 5044/7161320 samples
  'attachment.toolsUsed'?: object; // present in 2/7161320 samples
  'attachment.toolsUsed.[]'?: string; // present in 2/7161320 samples
  'attachment.toolsUsedDelta'?: object; // present in 72/7161320 samples
  'attachment.toolsUsedDelta.[]'?: string; // present in 72/7161320 samples
  'attachment.triggerId'?: string; // present in 1/7161320 samples
  'attachment.turnCount'?: number; // present in 277/7161320 samples
  'attachment.turnReminder'?: string; // present in 282362/7161320 samples
  'attachment.type': string;
  'attachment.unread'?: string; // present in 1/7161320 samples
  'attachment.url'?: object; // present in 27301/7161320 samples
  'attachment.usage'?: object; // present in 3419/7161320 samples
  'attachment.usage.durationMs'?: number; // present in 3419/7161320 samples
  'attachment.usage.toolUses'?: number; // present in 3419/7161320 samples
  'attachment.usage.totalTokens'?: number; // present in 3419/7161320 samples
  'attachment.wakeup'?: object; // present in 1/7161320 samples
  'attachment.wakeup.prompt'?: string; // present in 1/7161320 samples
  'attachment.wakeup.reason'?: string; // present in 1/7161320 samples
  'attachment.wakeup.scheduledFor'?: number; // present in 1/7161320 samples
  'attachment.wireHiddenNames'?: object; // present in 37184/7161320 samples
  cwd: string;
  dataFlowOn?: boolean; // present in 1265042/7161320 samples
  entrypoint: string;
  gitBranch: string;
  isSidechain: boolean;
  outsideTextTurn?: boolean; // present in 262/7161320 samples
  parentUuid: object | string;
  placement?: string; // present in 1/7161320 samples
  rendered?: object; // present in 1539254/7161320 samples
  'rendered.[]'?: object; // present in 1539254/7161320 samples
  'rendered.[].content'?: object | string; // present in 1539254/7161320 samples
  'rendered.[].content.[]'?: object; // present in 1866/7161320 samples
  'rendered.[].content.[].text'?: string; // present in 1866/7161320 samples
  'rendered.[].content.[].type'?: string; // present in 1866/7161320 samples
  renderedBesideToolResult?: boolean; // present in 20295/7161320 samples
  renderedInHumanTurn?: object; // present in 9952/7161320 samples
  'renderedInHumanTurn.[]'?: object; // present in 9952/7161320 samples
  'renderedInHumanTurn.[].content'?: string; // present in 9952/7161320 samples
  renderedRole?: string; // present in 1119932/7161320 samples
  sessionId: string;
  session_id?: string; // present in 69979/7161320 samples
  skillDenies?: object; // present in 266/7161320 samples
  'skillDenies.[]'?: string; // present in 21/7161320 samples
  slug?: string; // present in 2034106/7161320 samples
  timestamp: string;
  toolLimits?: object; // present in 315658/7161320 samples
  'toolLimits.disallowedTools'?: object; // present in 3123/7161320 samples
  'toolLimits.disallowedTools.[]'?: string; // present in 3123/7161320 samples
  'toolLimits.tools'?: object; // present in 150882/7161320 samples
  'toolLimits.tools.[]'?: string; // present in 150882/7161320 samples
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"bridge-session"`. Observed 211 time(s), CLI "(unknown)".
 */
export interface BridgeSession {
  bridgeSessionId: string;
  lastSequenceNum: number;
  ownerAccountUuid?: string; // present in 35/211 samples
  ownerOrganizationUuid?: string; // present in 35/211 samples
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"call-started"`. Observed 7660 time(s), CLI "(unknown)".
 */
export interface CallStarted {
  input: object;
  'input.[dynamic-key]'?: boolean | number | object | string; // present in 404/7660 samples
  'input.action'?: string; // present in 49/7660 samples
  'input.args'?: string; // present in 88/7660 samples
  'input.command'?: string; // present in 6465/7660 samples
  'input.content'?: string; // present in 405/7660 samples
  'input.description'?: string; // present in 5682/7660 samples
  'input.discard_changes'?: boolean; // present in 2/7660 samples
  'input.file_path'?: string; // present in 525/7660 samples
  'input.name'?: string; // present in 48/7660 samples
  'input.new_string'?: string; // present in 120/7660 samples
  'input.old_string'?: string; // present in 120/7660 samples
  'input.path'?: string; // present in 2/7660 samples
  'input.replace_all'?: boolean; // present in 120/7660 samples
  'input.run_in_background'?: boolean; // present in 405/7660 samples
  'input.skill'?: string; // present in 124/7660 samples
  'input.task_id'?: string; // present in 40/7660 samples
  'input.timeout'?: number; // present in 582/7660 samples
  'input.timeout_ms'?: number; // present in 2/7660 samples
  lastRowUuid: string;
  name: string;
  promptUuid: string;
  sessionId: string;
  timestamp: string;
  toolUseId: string;
  type: string;
}

/**
 * Transcript type `"cost-state"`. Observed 2437 time(s), CLI "(unknown)".
 */
export interface CostState {
  hasUnknownModelCost: boolean;
  modelUsage: object;
  'modelUsage.[dynamic-key]'?: object; // present in 2245/2437 samples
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
 * Transcript type `"custom-title"`. Observed 116087 time(s), CLI "(unknown)".
 */
export interface CustomTitle {
  customTitle: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"data-flow-incomplete"`. Observed 48 time(s), CLI "(unknown)".
 */
export interface DataFlowIncomplete {
  codes: object;
  'codes.[]': number;
  sessionId: string;
  type: string;
  v: number;
}

/**
 * Transcript type `"data-flow-records"`. Observed 206790 time(s), CLI "(unknown)".
 */
export interface DataFlowRecords {
  agentId?: string; // present in 21215/206790 samples
  records: object;
  'records.[]'?: object; // present in 199969/206790 samples
  'records.[].event_id'?: string; // present in 4442/206790 samples
  'records.[].inner_call_index'?: number; // present in 7/206790 samples
  'records.[].listed'?: object; // present in 168842/206790 samples
  'records.[].listed.[]'?: string; // present in 168842/206790 samples
  'records.[].mark_sent_by'?: string; // present in 4798/206790 samples
  'records.[].mcp_tool_name'?: string; // present in 19317/206790 samples
  'records.[].no_message'?: boolean; // present in 444/206790 samples
  'records.[].plugin_id'?: string; // present in 726/206790 samples
  'records.[].response_id'?: string; // present in 181836/206790 samples
  'records.[].server'?: object; // present in 21163/206790 samples
  'records.[].server.directory_id'?: object | string; // present in 28/206790 samples
  'records.[].server.id'?: string; // present in 4146/206790 samples
  'records.[].server.plugin_id'?: string; // present in 13244/206790 samples
  'records.[].server.plugin_id_hash'?: string; // present in 13833/206790 samples
  'records.[].server.transport'?: string; // present in 15323/206790 samples
  'records.[].server.type'?: string; // present in 21163/206790 samples
  'records.[].source'?: object; // present in 431/206790 samples
  'records.[].source.id'?: object | string; // present in 431/206790 samples
  'records.[].source.type'?: string; // present in 431/206790 samples
  'records.[].tool_name'?: string; // present in 22132/206790 samples
  'records.[].tool_use_id'?: string; // present in 20521/206790 samples
  'records.[].touched'?: object; // present in 2278/206790 samples
  'records.[].touched.action'?: string; // present in 2278/206790 samples
  'records.[].touched.id'?: object | string; // present in 2278/206790 samples
  'records.[].touched.kind'?: string; // present in 2278/206790 samples
  'records.[].web'?: object; // present in 175/206790 samples
  'records.[].web.[]'?: object; // present in 175/206790 samples
  'records.[].web.[].[]'?: number; // present in 175/206790 samples
  sessionId: string;
  snapshot?: boolean; // present in 2319/206790 samples
  type: string;
  v: number;
}

/**
 * Transcript type `"denial-counts"`. Observed 10 time(s), CLI "(unknown)".
 */
export interface DenialCounts {
  consecutive: number;
  sessionId: string;
  total: number;
  type: string;
}

/**
 * Transcript type `"derived-from"`. Observed 351 time(s), CLI "(unknown)".
 */
export interface DerivedFrom {
  sessionId: string;
  sessions: object;
  'sessions.[]': object;
  'sessions.[].id': object | string;
  'sessions.[].started'?: string; // present in 158/351 samples
  'sessions.[].type': string;
  'sessions.[].via': string;
  type: string;
  v: number;
}

/**
 * Transcript type `"file-history-delta"`. Observed 18883 time(s), CLI "(unknown)".
 */
export interface FileHistoryDelta {
  backup: object;
  'backup.backupFileName': object | string;
  'backup.backupTime': string;
  'backup.realParentDir'?: string; // present in 18877/18883 samples
  'backup.version': number;
  messageId: string;
  snapshotMessageId: string;
  timestamp: string;
  trackingPath: string;
  type: string;
}

/**
 * Transcript type `"file-history-snapshot"`. Observed 23908 time(s), CLI "(unknown)".
 */
export interface FileHistorySnapshot {
  isSnapshotUpdate: boolean;
  messageId: string;
  snapshot: object;
  'snapshot.hasSkippedDiff'?: boolean; // present in 6/23908 samples
  'snapshot.hasUntrackedChanges'?: boolean; // present in 7/23908 samples
  'snapshot.messageId': string;
  'snapshot.preCheckpoint'?: boolean; // present in 12/23908 samples
  'snapshot.timestamp': string;
  'snapshot.trackedFileBackups': object;
  'snapshot.trackedFileBackups.[dynamic-key]'?: object; // present in 12722/23908 samples
  type: string;
}

/**
 * Transcript type `"frame-link"`. Observed 3615 time(s), CLI "(unknown)".
 */
export interface FrameLink {
  artifactCount?: number; // present in 3605/3615 samples
  frameUrl?: string; // present in 206/3615 samples
  path?: string; // present in 206/3615 samples
  sessionId: string;
  timestamp: string;
  title?: string; // present in 206/3615 samples
  type: string;
}

/**
 * Transcript type `"last-prompt"`. Observed 243165 time(s), CLI "(unknown)".
 */
export interface LastPrompt {
  lastPrompt?: string; // present in 229360/243165 samples
  leafUuid: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"mode"`. Observed 49563 time(s), CLI "(unknown)".
 */
export interface Mode {
  mode: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"permission-mode"`. Observed 7478 time(s), CLI "(unknown)".
 */
export interface PermissionMode {
  permissionMode: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"pr-link"`. Observed 117118 time(s), CLI "(unknown)".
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
 * Transcript type `"queue-operation"`. Observed 180274 time(s), CLI "(unknown)".
 */
export interface QueueOperation {
  commandUuid?: string; // present in 7988/180274 samples
  content?: string; // present in 84591/180274 samples
  deliveryId?: string; // present in 7535/180274 samples
  operation: string;
  reason?: string; // present in 14009/180274 samples
  sessionId: string;
  timestamp: string;
  type: string;
}

/**
 * Transcript type `"relocated"`. Observed 43108 time(s), CLI "(unknown)".
 */
export interface Relocated {
  relocatedCwd: string;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"repl-mode"`. Observed 11 time(s), CLI "(unknown)".
 */
export interface ReplMode {
  replMode: boolean;
  sessionId: string;
  type: string;
}

/**
 * Transcript type `"session-owner"`. Observed 63283 time(s), CLI "(unknown)".
 */
export interface SessionOwner {
  accountUuid: string;
  organizationUuid: string;
  sessionId: string;
  type: string;
  via?: string; // present in 17487/63283 samples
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
 * Transcript type `"system:api_error"`. Observed 1566 time(s), CLI "2.1.218–2.1.348".
 */
export interface SystemApiError {
  cwd: string;
  dataFlowOn?: boolean; // present in 131/1566 samples
  entrypoint: string;
  error: object;
  'error.connection': object;
  'error.connection.code'?: string; // present in 1174/1566 samples
  'error.connection.isSSLError'?: boolean; // present in 1174/1566 samples
  'error.connection.message'?: string; // present in 1174/1566 samples
  'error.formatted': string;
  'error.isNetworkDown': boolean;
  'error.message': string;
  'error.noResponse'?: object; // present in 970/1566 samples
  'error.noResponse.retryWaitMs'?: number; // present in 8/1566 samples
  'error.noResponse.waitedMs'?: number; // present in 8/1566 samples
  'error.rateLimits': object;
  'error.requestId'?: string; // present in 365/1566 samples
  'error.status'?: number; // present in 369/1566 samples
  gitBranch: string;
  isSidechain: boolean;
  level: string;
  maxRetries: number;
  parentUuid: string;
  retryAttempt: number;
  retryInMs: number;
  sessionId: string;
  slug?: string; // present in 221/1566 samples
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
 * Transcript type `"system:compact_boundary"`. Observed 450 time(s), CLI "2.1.220–2.1.353".
 */
export interface SystemCompactBoundary {
  agentId?: string; // present in 40/450 samples
  compactMetadata: object;
  'compactMetadata.cumulativeDroppedTokens': number;
  'compactMetadata.durationMs': number;
  'compactMetadata.postTokens': number;
  'compactMetadata.preCompactArtifactReadVersions'?: object; // present in 25/450 samples
  'compactMetadata.preCompactArtifactReadVersions.[]'?: object; // present in 9/450 samples
  'compactMetadata.preCompactArtifactReadVersions.[].slug'?: string; // present in 9/450 samples
  'compactMetadata.preCompactArtifactReadVersions.[].ver'?: string; // present in 9/450 samples
  'compactMetadata.preCompactDiscoveredTools'?: object; // present in 418/450 samples
  'compactMetadata.preCompactDiscoveredTools.[]'?: string; // present in 418/450 samples
  'compactMetadata.preCompactOrganizations'?: object; // present in 214/450 samples
  'compactMetadata.preCompactOrganizations.[]'?: string; // present in 214/450 samples
  'compactMetadata.preCompactOrganizationsCoverStart'?: boolean; // present in 214/450 samples
  'compactMetadata.preTokens': number;
  'compactMetadata.precomputed'?: boolean; // present in 106/450 samples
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
  'compactMetadata.runningTurnPrompt'?: object; // present in 222/450 samples
  'compactMetadata.runningTurnPrompt.clientPlatform'?: string; // present in 46/450 samples
  'compactMetadata.runningTurnSends'?: object; // present in 151/450 samples
  'compactMetadata.runningTurnSends.openerUuid'?: string; // present in 146/450 samples
  'compactMetadata.runningTurnSends.summarisedOnly'?: object; // present in 114/450 samples
  'compactMetadata.runningTurnSends.summarisedOnly.[]'?: string; // present in 114/450 samples
  'compactMetadata.runningTurnSends.uuids'?: object; // present in 151/450 samples
  'compactMetadata.runningTurnSends.uuids.[]'?: string; // present in 41/450 samples
  'compactMetadata.skillDenies'?: object; // present in 4/450 samples
  'compactMetadata.skillDenies.[]'?: string; // present in 2/450 samples
  'compactMetadata.trigger': string;
  content: string;
  cwd: string;
  dataFlowOn?: boolean; // present in 213/450 samples
  entrypoint: string;
  gitBranch: string;
  isMeta?: boolean; // present in 81/450 samples
  isSidechain: boolean;
  level: string;
  logicalParentUuid: string;
  parentUuid: object;
  sessionId: string;
  slug: string;
  subtype: string;
  timestamp: string;
  toolLimits?: object; // present in 7/450 samples
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:informational"`. Observed 222 time(s), CLI "2.1.223–2.1.351".
 */
export interface SystemInformational {
  content: string;
  cwd: string;
  dataFlowOn?: boolean; // present in 62/222 samples
  entrypoint: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  level: string;
  parentUuid: object | string;
  sessionId: string;
  slug?: string; // present in 127/222 samples
  subtype: string;
  tag?: string; // present in 25/222 samples
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:local_command"`. Observed 647 time(s), CLI "2.1.218–2.1.351".
 */
export interface SystemLocalCommand {
  commandOutcome?: object; // present in 1/647 samples
  'commandOutcome.kind'?: string; // present in 1/647 samples
  commandRun?: object; // present in 459/647 samples
  'commandRun.args'?: string; // present in 459/647 samples
  'commandRun.command'?: string; // present in 459/647 samples
  'commandRun.form'?: string; // present in 1/647 samples
  'commandRun.plugin'?: string; // present in 8/647 samples
  content: string;
  contextUsage?: object; // present in 1/647 samples
  'contextUsage.agents'?: object; // present in 1/647 samples
  'contextUsage.agents.[]'?: object; // present in 1/647 samples
  'contextUsage.agents.[].agent_type'?: string; // present in 1/647 samples
  'contextUsage.agents.[].source'?: string; // present in 1/647 samples
  'contextUsage.agents.[].tokens'?: number; // present in 1/647 samples
  'contextUsage.categories'?: object; // present in 1/647 samples
  'contextUsage.categories.[]'?: object; // present in 1/647 samples
  'contextUsage.categories.[].kind'?: string; // present in 1/647 samples
  'contextUsage.categories.[].name'?: string; // present in 1/647 samples
  'contextUsage.categories.[].tokens'?: number; // present in 1/647 samples
  'contextUsage.mcp_tools'?: object; // present in 1/647 samples
  'contextUsage.mcp_tools.[]'?: object; // present in 1/647 samples
  'contextUsage.mcp_tools.[].name'?: string; // present in 1/647 samples
  'contextUsage.mcp_tools.[].server_name'?: string; // present in 1/647 samples
  'contextUsage.mcp_tools.[].tokens'?: number; // present in 1/647 samples
  'contextUsage.memory_files'?: object; // present in 1/647 samples
  'contextUsage.memory_files.[]'?: object; // present in 1/647 samples
  'contextUsage.memory_files.[].path'?: string; // present in 1/647 samples
  'contextUsage.memory_files.[].tokens'?: number; // present in 1/647 samples
  'contextUsage.memory_files.[].type'?: string; // present in 1/647 samples
  'contextUsage.model'?: string; // present in 1/647 samples
  'contextUsage.percentage'?: number; // present in 1/647 samples
  'contextUsage.raw_max_tokens'?: number; // present in 1/647 samples
  'contextUsage.skills'?: object; // present in 1/647 samples
  'contextUsage.skills.[]'?: object; // present in 1/647 samples
  'contextUsage.skills.[].name'?: string; // present in 1/647 samples
  'contextUsage.skills.[].plugin_name'?: string; // present in 1/647 samples
  'contextUsage.skills.[].source'?: string; // present in 1/647 samples
  'contextUsage.skills.[].tokens'?: number; // present in 1/647 samples
  'contextUsage.total_tokens'?: number; // present in 1/647 samples
  cwd: string;
  dataFlowOn?: boolean; // present in 110/647 samples
  entrypoint: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  level: string;
  parentUuid: string;
  sessionId: string;
  slug?: string; // present in 69/647 samples
  submitUuid?: string; // present in 1/647 samples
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
 * Transcript type `"system:stop_hook_summary"`. Observed 68261 time(s), CLI "2.1.215–2.1.353".
 */
export interface SystemStopHookSummary {
  cwd: string;
  dataFlowOn?: boolean; // present in 16550/68261 samples
  entrypoint: string;
  failedHookErrorIndexes?: object; // present in 16817/68261 samples
  'failedHookErrorIndexes.[]'?: number; // present in 3/68261 samples
  gitBranch: string;
  hasOutput: boolean;
  hookAdditionalContext: object;
  'hookAdditionalContext.[]'?: string; // present in 171/68261 samples
  hookCount: number;
  hookErrors: object;
  'hookErrors.[]'?: string; // present in 1850/68261 samples
  hookInfos: object;
  'hookInfos.[]': object;
  'hookInfos.[].command': string;
  'hookInfos.[].durationMs': number;
  'hookInfos.[].promptText'?: string; // present in 2000/68261 samples
  isSidechain: boolean;
  level: string;
  parentUuid: string;
  preventedContinuation: boolean;
  sessionId: string;
  session_id?: string; // present in 1569/68261 samples
  slug?: string; // present in 16839/68261 samples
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
 * Transcript type `"system:subagent_file_changes"`. Observed 121 time(s), CLI "2.1.345".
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
  slug?: string; // present in 36/121 samples
  subtype: string;
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"system:turn_duration"`. Observed 1480 time(s), CLI "2.1.220–2.1.334".
 */
export interface SystemTurnDuration {
  cwd: string;
  dataFlowOn?: boolean; // present in 2/1480 samples
  durationMs: number;
  entrypoint: string;
  gitBranch: string;
  isMeta: boolean;
  isSidechain: boolean;
  messageCount: number;
  parentUuid: string;
  pendingBackgroundAgentCount?: number; // present in 831/1480 samples
  sessionId: string;
  slug?: string; // present in 494/1480 samples
  subtype: string;
  timestamp: string;
  type: string;
  userType: string;
  uuid: string;
  version: string;
}

/**
 * Transcript type `"tools-used"`. Observed 9118 time(s), CLI "(unknown)".
 */
export interface ToolsUsed {
  sessionId: string;
  tools: object;
  'tools.[]': string;
  type: string;
}

/**
 * Transcript type `"user"`. Observed 1761772 time(s), CLI "2.1.215–2.1.353".
 */
export interface User {
  agentId?: string; // present in 1211509/1761772 samples
  bashEditDiff?: object; // present in 3/1761772 samples
  'bashEditDiff.changedFiles'?: object; // present in 1/1761772 samples
  'bashEditDiff.changedFiles.[]'?: string; // present in 1/1761772 samples
  'bashEditDiff.changedLines'?: object; // present in 1/1761772 samples
  'bashEditDiff.changedLines.[]'?: object; // present in 1/1761772 samples
  'bashEditDiff.changedLines.[].added'?: number; // present in 1/1761772 samples
  'bashEditDiff.changedLines.[].removed'?: number; // present in 1/1761772 samples
  'bashEditDiff.files'?: object; // present in 3/1761772 samples
  'bashEditDiff.moreFiles'?: number; // present in 3/1761772 samples
  'bashEditDiff.screened'?: boolean; // present in 3/1761772 samples
  'bashEditDiff.shared'?: boolean; // present in 1/1761772 samples
  'bashEditDiff.unavailable'?: boolean; // present in 1/1761772 samples
  brief?: string; // present in 2024/1761772 samples
  carriesOnTurnOf?: string; // present in 2/1761772 samples
  classifierBoundary?: boolean; // present in 1/1761772 samples
  classifierMetaLines?: string; // present in 3/1761772 samples
  clientPlatform?: string; // present in 3038/1761772 samples
  commandTextBlocks?: object; // present in 5/1761772 samples
  'commandTextBlocks.all'?: number; // present in 5/1761772 samples
  'commandTextBlocks.own'?: number; // present in 5/1761772 samples
  cwd: string;
  dataFlowOn?: boolean; // present in 288084/1761772 samples
  detachedToolUseIds?: object; // present in 5/1761772 samples
  'detachedToolUseIds.[]'?: string; // present in 5/1761772 samples
  droppedPromptUuids?: object; // present in 1/1761772 samples
  'droppedPromptUuids.[]'?: string; // present in 1/1761772 samples
  entrypoint: string;
  executedInput?: object; // present in 28419/1761772 samples
  'executedInput.sources'?: object; // present in 28419/1761772 samples
  'executedInput.sources.[]'?: string; // present in 28419/1761772 samples
  gitBranch: string;
  hookFeedback?: object; // present in 3/1761772 samples
  'hookFeedback.event'?: string; // present in 3/1761772 samples
  'hookFeedback.text_at'?: number; // present in 3/1761772 samples
  hookKinds?: object; // present in 145/1761772 samples
  'hookKinds.[]'?: string; // present in 145/1761772 samples
  hookText?: boolean; // present in 1017/1761772 samples
  hookTextLead?: string; // present in 1017/1761772 samples
  imagePasteIds?: object; // present in 515/1761772 samples
  'imagePasteIds.[]'?: number; // present in 515/1761772 samples
  interruptedByCancel?: boolean; // present in 9/1761772 samples
  interruptedByShutdown?: boolean; // present in 713/1761772 samples
  interruptedBySystem?: boolean; // present in 1/1761772 samples
  interruptedMessageId?: string; // present in 2/1761772 samples
  invokedSkill?: object; // present in 440/1761772 samples
  'invokedSkill.name'?: string; // present in 440/1761772 samples
  'invokedSkill.path'?: string; // present in 440/1761772 samples
  isCompactSummary?: boolean; // present in 450/1761772 samples
  isMeta?: boolean; // present in 34013/1761772 samples
  isSidechain: boolean;
  isVirtual?: boolean; // present in 13/1761772 samples
  isVisibleInTranscriptOnly?: boolean; // present in 450/1761772 samples
  joinedNoticeLengths?: object; // present in 107/1761772 samples
  'joinedNoticeLengths.[]'?: number; // present in 107/1761772 samples
  joinedNoticeOwn?: object; // present in 107/1761772 samples
  'joinedNoticeOwn.[]'?: boolean; // present in 107/1761772 samples
  joinedNoticeRunIds?: object; // present in 107/1761772 samples
  'joinedNoticeRunIds.[]'?: object | string; // present in 107/1761772 samples
  mayBeFromLink?: boolean; // present in 16/1761772 samples
  mcpCallNotReadOnly?: string; // present in 22869/1761772 samples
  mcpMeta?: object; // present in 32716/1761772 samples
  'mcpMeta.[dynamic-key]'?: object | string; // present in 25/1761772 samples
  'mcpMeta._meta'?: object; // present in 25115/1761772 samples
  'mcpMeta._meta.[dynamic-key]'?: number | object | string; // present in 25115/1761772 samples
  'mcpMeta.structuredContent'?: object; // present in 7809/1761772 samples
  'mcpMeta.structuredContent.[]'?: object; // present in 1/1761772 samples
  'mcpMeta.structuredContent.[].[dynamic-key]'?: string; // present in 1/1761772 samples
  'mcpMeta.structuredContent.[dynamic-key]'?: boolean | number | object | string; // present in 30335/1761772 samples
  'mcpMeta.structuredContentOmitted'?: boolean; // present in 87/1761772 samples
  mcpOutputReplaced?: boolean; // present in 176/1761772 samples
  mergedSendUuids?: object; // present in 4/1761772 samples
  'mergedSendUuids.[]'?: string; // present in 4/1761772 samples
  message: object;
  'message.content': object | string;
  'message.content.[]'?: object; // present in 1642571/1761772 samples
  'message.content.[].content'?: object | string; // present in 1614167/1761772 samples
  'message.content.[].content.[]'?: object; // present in 123235/1761772 samples
  'message.content.[].is_error'?: boolean; // present in 914380/1761772 samples
  'message.content.[].source'?: object; // present in 811/1761772 samples
  'message.content.[].source.data'?: string; // present in 811/1761772 samples
  'message.content.[].source.media_type'?: string; // present in 811/1761772 samples
  'message.content.[].source.type'?: string; // present in 811/1761772 samples
  'message.content.[].text'?: string; // present in 28367/1761772 samples
  'message.content.[].title'?: string; // present in 23/1761772 samples
  'message.content.[].tool_use_id'?: string; // present in 1614167/1761772 samples
  'message.content.[].type'?: string; // present in 1642571/1761772 samples
  'message.role': string;
  noCommandRan?: boolean; // present in 2/1761772 samples
  origin?: object; // present in 68790/1761772 samples
  'origin.body'?: string; // present in 1069/1761772 samples
  'origin.failure'?: object; // present in 9/1761772 samples
  'origin.failure.details'?: string; // present in 9/1761772 samples
  'origin.failure.message'?: string; // present in 9/1761772 samples
  'origin.from'?: string; // present in 1069/1761772 samples
  'origin.fromMode'?: string; // present in 289/1761772 samples
  'origin.hopChain'?: object; // present in 7/1761772 samples
  'origin.hopChain.[]'?: string; // present in 7/1761772 samples
  'origin.hostInjected'?: boolean; // present in 263/1761772 samples
  'origin.kind'?: string; // present in 68790/1761772 samples
  'origin.mcpTask'?: object; // present in 1/1761772 samples
  'origin.mcpTask.description'?: string; // present in 1/1761772 samples
  'origin.mcpTask.reason'?: string; // present in 1/1761772 samples
  'origin.msg_id'?: string; // present in 26/1761772 samples
  'origin.name'?: string; // present in 1505/1761772 samples
  'origin.producer'?: string; // present in 31168/1761772 samples
  'origin.runId'?: string; // present in 28523/1761772 samples
  'origin.senderTaskId'?: string; // present in 780/1761772 samples
  'origin.subkind'?: string; // present in 1/1761772 samples
  'origin.verifiedLocal'?: boolean; // present in 1/1761772 samples
  'origin.verifiedPeerPid'?: number; // present in 26/1761772 samples
  outsideTextTurn?: boolean; // present in 56/1761772 samples
  outsideTextUnanswered?: boolean; // present in 2/1761772 samples
  ownNote?: boolean; // present in 21/1761772 samples
  parentUuid: object | string;
  permissionDecision?: object; // present in 538358/1761772 samples
  'permissionDecision.circuitBreaker'?: string; // present in 11/1761772 samples
  'permissionDecision.classifierCategory'?: string; // present in 1/1761772 samples
  'permissionDecision.decision'?: string; // present in 538358/1761772 samples
  'permissionDecision.grantScope'?: string; // present in 1340/1761772 samples
  'permissionDecision.hookFraming'?: object; // present in 3/1761772 samples
  'permissionDecision.hookFraming.lead'?: string; // present in 3/1761772 samples
  'permissionDecision.reasonCode'?: string; // present in 3428/1761772 samples
  'permissionDecision.reasonType'?: string; // present in 536297/1761772 samples
  'permissionDecision.ruleSource'?: string; // present in 656/1761772 samples
  'permissionDecision.source'?: string; // present in 538358/1761772 samples
  permissionMode?: string; // present in 70203/1761772 samples
  promptId?: string; // present in 1761443/1761772 samples
  promptSource?: string; // present in 70205/1761772 samples
  queueOrigin?: object; // present in 5/1761772 samples
  'queueOrigin.kind'?: string; // present in 5/1761772 samples
  'queueOrigin.source'?: string; // present in 5/1761772 samples
  queuePriority?: string; // present in 10/1761772 samples
  queueSkipAttachments?: boolean; // present in 42505/1761772 samples
  queueSkipSlashCommands?: boolean; // present in 517/1761772 samples
  queueTranscriptOnly?: boolean; // present in 48/1761772 samples
  refusedMessageId?: string; // present in 7/1761772 samples
  repeatsCompactSummary?: boolean; // present in 13/1761772 samples
  retractedMessageUuids?: object; // present in 1/1761772 samples
  rowSource?: string; // present in 23533/1761772 samples
  sandboxed?: boolean; // present in 249715/1761772 samples
  senderMarks?: object; // present in 24/1761772 samples
  'senderMarks.[]'?: string; // present in 24/1761772 samples
  sentAtMs?: number; // present in 11350/1761772 samples
  serverClassifierContext?: object; // present in 1245/1761772 samples
  'serverClassifierContext.context'?: object; // present in 1245/1761772 samples
  'serverClassifierContext.context.chrome_navigation'?: object; // present in 11/1761772 samples
  'serverClassifierContext.context.chrome_navigation.baselines'?: object; // present in 11/1761772 samples
  'serverClassifierContext.context.chrome_navigation.baselines.[dynamic-key]'?: string; // present in 11/1761772 samples
  'serverClassifierContext.context.chrome_navigation.enabled'?: boolean; // present in 11/1761772 samples
  'serverClassifierContext.context.chrome_navigation.tabs'?: object; // present in 11/1761772 samples
  'serverClassifierContext.context.chrome_navigation.tabs.[dynamic-key]'?: object; // present in 11/1761772 samples
  'serverClassifierContext.context.git_state'?: object; // present in 1245/1761772 samples
  'serverClassifierContext.context.git_state.branch'?: object; // present in 1245/1761772 samples
  'serverClassifierContext.context.git_state.cwd'?: string; // present in 1245/1761772 samples
  'serverClassifierContext.context.git_state.default_branch'?: object; // present in 1245/1761772 samples
  'serverClassifierContext.context.git_state.error'?: string; // present in 18/1761772 samples
  'serverClassifierContext.context.git_state.root'?: object; // present in 1245/1761772 samples
  'serverClassifierContext.context.git_state.status'?: object; // present in 1245/1761772 samples
  'serverClassifierContext.context.git_state.visibility'?: object; // present in 1245/1761772 samples
  'serverClassifierContext.context.git_state.visibility.origin'?: object; // present in 18/1761772 samples
  'serverClassifierContext.context.git_state.visibility.push_remote'?: object; // present in 18/1761772 samples
  'serverClassifierContext.context.git_state.visibility.remotes'?: object; // present in 18/1761772 samples
  'serverClassifierContext.context.git_state.visibility.visibility_cache'?: object; // present in 18/1761772 samples
  'serverClassifierContext.context.live_cwd'?: string; // present in 1245/1761772 samples
  'serverClassifierContext.context.platform'?: string; // present in 1245/1761772 samples
  'serverClassifierContext.request'?: string; // present in 1245/1761772 samples
  sessionId: string;
  session_id?: string; // present in 10447/1761772 samples
  skillDenies?: object; // present in 993/1761772 samples
  'skillDenies.[]'?: string; // present in 416/1761772 samples
  slug?: string; // present in 413995/1761772 samples
  sourceToolAssistantUUID?: string; // present in 1614154/1761772 samples
  sourceToolUseID?: string; // present in 9627/1761772 samples
  summarizedTurnPromptUuids?: object; // present in 147/1761772 samples
  'summarizedTurnPromptUuids.[]'?: string; // present in 147/1761772 samples
  textAuthors?: object; // present in 141/1761772 samples
  'textAuthors.[]'?: object; // present in 140/1761772 samples
  'textAuthors.[].author'?: string; // present in 140/1761772 samples
  'textAuthors.[].block'?: number; // present in 140/1761772 samples
  'textAuthors.[].from'?: number; // present in 140/1761772 samples
  'textAuthors.[].sum'?: string; // present in 140/1761772 samples
  'textAuthors.[].to'?: number; // present in 140/1761772 samples
  textNotTyped?: boolean; // present in 167/1761772 samples
  timestamp: string;
  toolCallEnded?: string; // present in 208/1761772 samples
  toolDenialBeforeRun?: boolean; // present in 1/1761772 samples
  toolDenialKind?: string; // present in 6381/1761772 samples
  toolDenialUnanswered?: string; // present in 2/1761772 samples
  toolEndsTurn?: boolean; // present in 2198/1761772 samples
  toolInputInvalid?: boolean; // present in 3/1761772 samples
  toolLimits?: object; // present in 73614/1761772 samples
  'toolLimits.disallowedTools'?: object; // present in 681/1761772 samples
  'toolLimits.disallowedTools.[]'?: string; // present in 681/1761772 samples
  'toolLimits.tools'?: object; // present in 33536/1761772 samples
  'toolLimits.tools.[]'?: string; // present in 33536/1761772 samples
  toolRefusal?: object; // present in 1/1761772 samples
  'toolRefusal.advice'?: string; // present in 1/1761772 samples
  toolResultFileRefusal?: object; // present in 127/1761772 samples
  'toolResultFileRefusal.matches'?: number; // present in 3/1761772 samples
  'toolResultFileRefusal.reason'?: string; // present in 127/1761772 samples
  'toolResultFileRefusal.suggestion'?: string; // present in 4/1761772 samples
  toolResultForClaude?: object; // present in 45/1761772 samples
  'toolResultForClaude.[]'?: string; // present in 45/1761772 samples
  toolResultParts?: object; // present in 58/1761772 samples
  'toolResultParts.[]'?: object; // present in 58/1761772 samples
  'toolResultParts.[].kind'?: string; // present in 58/1761772 samples
  'toolResultParts.[].length'?: number; // present in 58/1761772 samples
  toolResultRemedy?: object; // present in 27/1761772 samples
  'toolResultRemedy.kind'?: string; // present in 27/1761772 samples
  'toolResultRemedy.long_sleep'?: boolean; // present in 12/1761772 samples
  'toolResultRemedy.removal_risk'?: string; // present in 4/1761772 samples
  toolResultScreened?: boolean; // present in 49470/1761772 samples
  toolResultWriteKind?: string; // present in 147/1761772 samples
  toolUseResult?: object | string; // present in 558872/1761772 samples
  'toolUseResult.[]'?: object; // present in 12989/1761772 samples
  'toolUseResult.[].about'?: string; // present in 1/1761772 samples
  'toolUseResult.[].description'?: string; // present in 3/1761772 samples
  'toolUseResult.[].input'?: string; // present in 1/1761772 samples
  'toolUseResult.[].mimeType'?: string; // present in 3/1761772 samples
  'toolUseResult.[].name'?: string; // present in 4/1761772 samples
  'toolUseResult.[].server'?: string; // present in 3/1761772 samples
  'toolUseResult.[].size'?: number; // present in 1/1761772 samples
  'toolUseResult.[].source'?: object; // present in 324/1761772 samples
  'toolUseResult.[].source.data'?: string; // present in 324/1761772 samples
  'toolUseResult.[].source.media_type'?: string; // present in 324/1761772 samples
  'toolUseResult.[].source.type'?: string; // present in 324/1761772 samples
  'toolUseResult.[].text'?: string; // present in 12985/1761772 samples
  'toolUseResult.[].title'?: string; // present in 1/1761772 samples
  'toolUseResult.[].type'?: string; // present in 12985/1761772 samples
  'toolUseResult.[].uri'?: string; // present in 3/1761772 samples
  'toolUseResult.action'?: string; // present in 1021/1761772 samples
  'toolUseResult.adviceNotes'?: object; // present in 11/1761772 samples
  'toolUseResult.adviceNotes.[]'?: string; // present in 1/1761772 samples
  'toolUseResult.after_quickstart'?: object; // present in 1/1761772 samples
  'toolUseResult.after_quickstart.design_system'?: string; // present in 1/1761772 samples
  'toolUseResult.agentId'?: string; // present in 43595/1761772 samples
  'toolUseResult.agentType'?: string; // present in 7235/1761772 samples
  'toolUseResult.agent_id'?: string; // present in 10/1761772 samples
  'toolUseResult.agent_type'?: string; // present in 10/1761772 samples
  'toolUseResult.allowedTools'?: object; // present in 161/1761772 samples
  'toolUseResult.allowedTools.[]'?: string; // present in 161/1761772 samples
  'toolUseResult.annotations'?: object; // present in 46/1761772 samples
  'toolUseResult.annotations.[dynamic-key]'?: object; // present in 3/1761772 samples
  'toolUseResult.answers'?: object; // present in 3987/1761772 samples
  'toolUseResult.answers.[dynamic-key]'?: object | string; // present in 3987/1761772 samples
  'toolUseResult.appliedLimit'?: number; // present in 745/1761772 samples
  'toolUseResult.artifactRead'?: object; // present in 10/1761772 samples
  'toolUseResult.artifactRead.slug'?: string; // present in 10/1761772 samples
  'toolUseResult.artifactRead.ver'?: string; // present in 10/1761772 samples
  'toolUseResult.artifact_id'?: string; // present in 197/1761772 samples
  'toolUseResult.artifacts'?: object; // present in 10/1761772 samples
  'toolUseResult.artifacts.[]'?: object; // present in 10/1761772 samples
  'toolUseResult.artifacts.[].[dynamic-key]'?: boolean | string; // present in 14/1761772 samples
  'toolUseResult.asset_upload'?: object; // present in 2/1761772 samples
  'toolUseResult.asset_upload.content_type'?: string; // present in 2/1761772 samples
  'toolUseResult.asset_upload.file_name'?: string; // present in 2/1761772 samples
  'toolUseResult.asset_upload.id'?: string; // present in 2/1761772 samples
  'toolUseResult.asset_upload.sha256'?: string; // present in 2/1761772 samples
  'toolUseResult.asset_upload.size_bytes'?: number; // present in 2/1761772 samples
  'toolUseResult.asset_upload.url'?: string; // present in 2/1761772 samples
  'toolUseResult.asset_uploads'?: object; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results'?: object; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results.[]'?: object; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results.[].content_type'?: string; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results.[].file_name'?: string; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results.[].file_path'?: string; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results.[].id'?: string; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results.[].sha256'?: string; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results.[].size_bytes'?: number; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results.[].status'?: string; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.results.[].url'?: string; // present in 1/1761772 samples
  'toolUseResult.asset_uploads.url'?: string; // present in 1/1761772 samples
  'toolUseResult.asyncDispatched'?: boolean; // present in 5/1761772 samples
  'toolUseResult.attachments'?: object; // present in 1/1761772 samples
  'toolUseResult.attachments.[]'?: object; // present in 1/1761772 samples
  'toolUseResult.attachments.[].isImage'?: boolean; // present in 1/1761772 samples
  'toolUseResult.attachments.[].media_type'?: string; // present in 1/1761772 samples
  'toolUseResult.attachments.[].path'?: string; // present in 1/1761772 samples
  'toolUseResult.attachments.[].pathValidated'?: boolean; // present in 1/1761772 samples
  'toolUseResult.attachments.[].size'?: number; // present in 1/1761772 samples
  'toolUseResult.audience'?: string; // present in 184/1761772 samples
  'toolUseResult.auto_open'?: string; // present in 4/1761772 samples
  'toolUseResult.background'?: boolean; // present in 11/1761772 samples
  'toolUseResult.backgroundCwdHint'?: string; // present in 592/1761772 samples
  'toolUseResult.backgroundOutputPath'?: string; // present in 2718/1761772 samples
  'toolUseResult.backgroundTaskId'?: string; // present in 18634/1761772 samples
  'toolUseResult.backgroundedAfterJob'?: boolean; // present in 1/1761772 samples
  'toolUseResult.backgroundedByUser'?: boolean; // present in 17/1761772 samples
  'toolUseResult.backgroundedForAgentReport'?: boolean; // present in 37/1761772 samples
  'toolUseResult.backgroundedToDeliverMessage'?: boolean; // present in 43/1761772 samples
  'toolUseResult.bashEditDiff'?: object; // present in 14293/1761772 samples
  'toolUseResult.bashEditDiff.changedFiles'?: object; // present in 5177/1761772 samples
  'toolUseResult.bashEditDiff.changedFiles.[]'?: string; // present in 5177/1761772 samples
  'toolUseResult.bashEditDiff.changedLines'?: object; // present in 61/1761772 samples
  'toolUseResult.bashEditDiff.changedLines.[]'?: object; // present in 61/1761772 samples
  'toolUseResult.bashEditDiff.changedLines.[].added'?: number; // present in 61/1761772 samples
  'toolUseResult.bashEditDiff.changedLines.[].removed'?: number; // present in 61/1761772 samples
  'toolUseResult.bashEditDiff.createdFiles'?: object; // present in 356/1761772 samples
  'toolUseResult.bashEditDiff.createdFiles.[]'?: string; // present in 356/1761772 samples
  'toolUseResult.bashEditDiff.deletedFiles'?: object; // present in 136/1761772 samples
  'toolUseResult.bashEditDiff.deletedFiles.[]'?: string; // present in 136/1761772 samples
  'toolUseResult.bashEditDiff.files'?: object; // present in 14293/1761772 samples
  'toolUseResult.bashEditDiff.files.[]'?: object; // present in 5042/1761772 samples
  'toolUseResult.bashEditDiff.files.[].created'?: boolean; // present in 1249/1761772 samples
  'toolUseResult.bashEditDiff.files.[].deleted'?: boolean; // present in 569/1761772 samples
  'toolUseResult.bashEditDiff.files.[].filePath'?: string; // present in 5042/1761772 samples
  'toolUseResult.bashEditDiff.files.[].hunks'?: object; // present in 5042/1761772 samples
  'toolUseResult.bashEditDiff.moreFiles'?: number; // present in 14293/1761772 samples
  'toolUseResult.bashEditDiff.screened'?: boolean; // present in 1213/1761772 samples
  'toolUseResult.bashEditDiff.shared'?: boolean; // present in 8714/1761772 samples
  'toolUseResult.bashEditDiff.skipped'?: boolean; // present in 38/1761772 samples
  'toolUseResult.bashEditDiff.unavailable'?: boolean; // present in 730/1761772 samples
  'toolUseResult.bytes'?: number; // present in 271/1761772 samples
  'toolUseResult.canContinueAgent'?: boolean; // present in 22068/1761772 samples
  'toolUseResult.canEdit'?: boolean; // present in 1/1761772 samples
  'toolUseResult.canReadOutputFile'?: boolean; // present in 36258/1761772 samples
  'toolUseResult.cancelledWakeups'?: number; // present in 97/1761772 samples
  'toolUseResult.capabilities'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.artifact'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.assets'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.comments'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.comments.composer_only'?: boolean; // present in 155/1761772 samples
  'toolUseResult.capabilities.comments.customAnchors'?: boolean; // present in 155/1761772 samples
  'toolUseResult.capabilities.db'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.db.rules'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.db.rules.[]'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.downloads'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.flags'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.flags.keys'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.flags.keys.[]'?: string; // present in 155/1761772 samples
  'toolUseResult.capabilities.paste'?: object; // present in 114/1761772 samples
  'toolUseResult.capabilities.room'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.sample'?: object; // present in 1/1761772 samples
  'toolUseResult.capabilities.user'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.user.scopes'?: object; // present in 155/1761772 samples
  'toolUseResult.capabilities.user.scopes.[]'?: string; // present in 155/1761772 samples
  'toolUseResult.caption'?: string; // present in 1/1761772 samples
  'toolUseResult.clampedDelaySeconds'?: number; // present in 340/1761772 samples
  'toolUseResult.code'?: number | string; // present in 276/1761772 samples
  'toolUseResult.codeText'?: string; // present in 271/1761772 samples
  'toolUseResult.color'?: string; // present in 10/1761772 samples
  'toolUseResult.command'?: string; // present in 1331/1761772 samples
  'toolUseResult.commandName'?: string; // present in 7192/1761772 samples
  'toolUseResult.content'?: object | string; // present in 31811/1761772 samples
  'toolUseResult.content.[]'?: object; // present in 7235/1761772 samples
  'toolUseResult.content.[].text'?: string; // present in 7235/1761772 samples
  'toolUseResult.content.[].type'?: string; // present in 7235/1761772 samples
  'toolUseResult.contentNotInModelContext'?: boolean; // present in 4756/1761772 samples
  'toolUseResult.contract'?: string; // present in 184/1761772 samples
  'toolUseResult.copied'?: object; // present in 10/1761772 samples
  'toolUseResult.copied.[]'?: object; // present in 10/1761772 samples
  'toolUseResult.copied.[].from_path'?: string; // present in 10/1761772 samples
  'toolUseResult.copied.[].from_url'?: string; // present in 10/1761772 samples
  'toolUseResult.copied.[].path'?: string; // present in 10/1761772 samples
  'toolUseResult.countIsComplete'?: boolean; // present in 1485/1761772 samples
  'toolUseResult.created_from_type'?: boolean; // present in 4/1761772 samples
  'toolUseResult.dangerouslyDisableSandbox'?: boolean; // present in 174/1761772 samples
  'toolUseResult.description'?: string; // present in 36258/1761772 samples
  'toolUseResult.disabledReason'?: string; // present in 12/1761772 samples
  'toolUseResult.discardedCommits'?: number; // present in 110/1761772 samples
  'toolUseResult.discardedFiles'?: number; // present in 110/1761772 samples
  'toolUseResult.display'?: string; // present in 330/1761772 samples
  'toolUseResult.durable'?: boolean; // present in 6/1761772 samples
  'toolUseResult.durationMs'?: number; // present in 1756/1761772 samples
  'toolUseResult.durationSeconds'?: number; // present in 300/1761772 samples
  'toolUseResult.evalId'?: number; // present in 5/1761772 samples
  'toolUseResult.eventCount'?: number; // present in 3/1761772 samples
  'toolUseResult.exitMeaning'?: string; // present in 2/1761772 samples
  'toolUseResult.external_listed'?: boolean; // present in 1/1761772 samples
  'toolUseResult.failed_mcp_servers'?: object; // present in 75/1761772 samples
  'toolUseResult.failed_mcp_servers.[]'?: object; // present in 75/1761772 samples
  'toolUseResult.failed_mcp_servers.[].error'?: string; // present in 66/1761772 samples
  'toolUseResult.failed_mcp_servers.[].errorCode'?: string; // present in 75/1761772 samples
  'toolUseResult.failed_mcp_servers.[].name'?: string; // present in 75/1761772 samples
  'toolUseResult.file'?: object; // present in 52812/1761772 samples
  'toolUseResult.file.base64'?: string; // present in 668/1761772 samples
  'toolUseResult.file.content'?: string; // present in 52125/1761772 samples
  'toolUseResult.file.dimensions'?: object; // present in 668/1761772 samples
  'toolUseResult.file.dimensions.displayHeight'?: number; // present in 668/1761772 samples
  'toolUseResult.file.dimensions.displayWidth'?: number; // present in 668/1761772 samples
  'toolUseResult.file.dimensions.originalHeight'?: number; // present in 668/1761772 samples
  'toolUseResult.file.dimensions.originalWidth'?: number; // present in 668/1761772 samples
  'toolUseResult.file.filePath'?: string; // present in 52144/1761772 samples
  'toolUseResult.file.numLines'?: number; // present in 52125/1761772 samples
  'toolUseResult.file.originalSize'?: number; // present in 668/1761772 samples
  'toolUseResult.file.startLine'?: number; // present in 52125/1761772 samples
  'toolUseResult.file.totalLines'?: number; // present in 52125/1761772 samples
  'toolUseResult.file.truncatedByTokenCap'?: boolean; // present in 137/1761772 samples
  'toolUseResult.file.type'?: string; // present in 668/1761772 samples
  'toolUseResult.fileCount'?: number; // present in 46/1761772 samples
  'toolUseResult.filePath'?: string; // present in 36620/1761772 samples
  'toolUseResult.file_list'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.audience'?: string; // present in 13/1761772 samples
  'toolUseResult.file_list.can_publish'?: boolean; // present in 13/1761772 samples
  'toolUseResult.file_list.cowritten'?: boolean; // present in 14/1761772 samples
  'toolUseResult.file_list.files'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.files.[]'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.files.[].content_type'?: string; // present in 14/1761772 samples
  'toolUseResult.file_list.files.[].path'?: string; // present in 14/1761772 samples
  'toolUseResult.file_list.files.[].sha256'?: string; // present in 14/1761772 samples
  'toolUseResult.file_list.files.[].size_bytes'?: number; // present in 14/1761772 samples
  'toolUseResult.file_list.foreign'?: boolean; // present in 14/1761772 samples
  'toolUseResult.file_list.from_type'?: boolean; // present in 14/1761772 samples
  'toolUseResult.file_list.owned'?: boolean; // present in 13/1761772 samples
  'toolUseResult.file_list.stored'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.stored.capabilities'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.stored.capabilities.artifact'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.stored.capabilities.assets'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.stored.capabilities.comments'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.stored.capabilities.db'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.stored.capabilities.downloads'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.stored.capabilities.flags'?: object; // present in 13/1761772 samples
  'toolUseResult.file_list.stored.capabilities.paste'?: object; // present in 8/1761772 samples
  'toolUseResult.file_list.stored.capabilities.room'?: object; // present in 13/1761772 samples
  'toolUseResult.file_list.stored.capabilities.user'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.stored.contract'?: string; // present in 14/1761772 samples
  'toolUseResult.file_list.type'?: object; // present in 14/1761772 samples
  'toolUseResult.file_list.type.title'?: string; // present in 14/1761772 samples
  'toolUseResult.file_list.type.url'?: string; // present in 14/1761772 samples
  'toolUseResult.file_list.url'?: string; // present in 14/1761772 samples
  'toolUseResult.file_list.ver'?: string; // present in 14/1761772 samples
  'toolUseResult.file_read'?: object; // present in 37/1761772 samples
  'toolUseResult.file_read.content_type'?: string; // present in 37/1761772 samples
  'toolUseResult.file_read.cowritten'?: boolean; // present in 37/1761772 samples
  'toolUseResult.file_read.foreign'?: boolean; // present in 37/1761772 samples
  'toolUseResult.file_read.from_type'?: boolean; // present in 37/1761772 samples
  'toolUseResult.file_read.path'?: string; // present in 37/1761772 samples
  'toolUseResult.file_read.saved_to'?: string; // present in 37/1761772 samples
  'toolUseResult.file_read.sha256'?: string; // present in 37/1761772 samples
  'toolUseResult.file_read.size_bytes'?: number; // present in 37/1761772 samples
  'toolUseResult.file_read.source'?: boolean; // present in 37/1761772 samples
  'toolUseResult.file_read.title'?: string; // present in 37/1761772 samples
  'toolUseResult.file_read.type'?: object; // present in 37/1761772 samples
  'toolUseResult.file_read.type.title'?: string; // present in 37/1761772 samples
  'toolUseResult.file_read.type.url'?: string; // present in 37/1761772 samples
  'toolUseResult.file_read.url'?: string; // present in 37/1761772 samples
  'toolUseResult.file_read.ver'?: string; // present in 37/1761772 samples
  'toolUseResult.filenames'?: object; // present in 11561/1761772 samples
  'toolUseResult.filenames.[]'?: string; // present in 4882/1761772 samples
  'toolUseResult.files_read'?: object; // present in 30/1761772 samples
  'toolUseResult.files_read.cowritten'?: boolean; // present in 30/1761772 samples
  'toolUseResult.files_read.files'?: object; // present in 30/1761772 samples
  'toolUseResult.files_read.files.[]'?: object; // present in 30/1761772 samples
  'toolUseResult.files_read.files.[].content_type'?: string; // present in 30/1761772 samples
  'toolUseResult.files_read.files.[].foreign'?: boolean; // present in 30/1761772 samples
  'toolUseResult.files_read.files.[].path'?: string; // present in 30/1761772 samples
  'toolUseResult.files_read.files.[].saved_to'?: string; // present in 30/1761772 samples
  'toolUseResult.files_read.files.[].sha256'?: string; // present in 30/1761772 samples
  'toolUseResult.files_read.files.[].size_bytes'?: number; // present in 30/1761772 samples
  'toolUseResult.files_read.files.[].source'?: boolean; // present in 30/1761772 samples
  'toolUseResult.files_read.foreign'?: boolean; // present in 30/1761772 samples
  'toolUseResult.files_read.from_type'?: boolean; // present in 30/1761772 samples
  'toolUseResult.files_read.saved_dir'?: string; // present in 30/1761772 samples
  'toolUseResult.files_read.title'?: string; // present in 30/1761772 samples
  'toolUseResult.files_read.type'?: object; // present in 30/1761772 samples
  'toolUseResult.files_read.type.title'?: string; // present in 30/1761772 samples
  'toolUseResult.files_read.type.url'?: string; // present in 30/1761772 samples
  'toolUseResult.files_read.url'?: string; // present in 30/1761772 samples
  'toolUseResult.files_read.ver'?: string; // present in 30/1761772 samples
  'toolUseResult.files_written'?: object; // present in 155/1761772 samples
  'toolUseResult.files_written.[]'?: object; // present in 155/1761772 samples
  'toolUseResult.files_written.[].path'?: string; // present in 155/1761772 samples
  'toolUseResult.files_written.[].sha256'?: string; // present in 155/1761772 samples
  'toolUseResult.ghRateLimitHint'?: string; // present in 5/1761772 samples
  'toolUseResult.gitOperation'?: object; // present in 15618/1761772 samples
  'toolUseResult.gitOperation.branch'?: object; // present in 884/1761772 samples
  'toolUseResult.gitOperation.branch.action'?: string; // present in 884/1761772 samples
  'toolUseResult.gitOperation.branch.ref'?: string; // present in 884/1761772 samples
  'toolUseResult.gitOperation.commit'?: object; // present in 4835/1761772 samples
  'toolUseResult.gitOperation.commit.branch'?: string; // present in 4109/1761772 samples
  'toolUseResult.gitOperation.commit.kind'?: string; // present in 4835/1761772 samples
  'toolUseResult.gitOperation.commit.sha'?: string; // present in 4835/1761772 samples
  'toolUseResult.gitOperation.pr'?: object; // present in 4998/1761772 samples
  'toolUseResult.gitOperation.pr.action'?: string; // present in 4998/1761772 samples
  'toolUseResult.gitOperation.pr.changed'?: boolean; // present in 2/1761772 samples
  'toolUseResult.gitOperation.pr.number'?: number; // present in 4998/1761772 samples
  'toolUseResult.gitOperation.pr.url'?: string; // present in 3102/1761772 samples
  'toolUseResult.gitOperation.push'?: object; // present in 5082/1761772 samples
  'toolUseResult.gitOperation.push.branch'?: string; // present in 5082/1761772 samples
  'toolUseResult.harnessNoteCount'?: number; // present in 4228/1761772 samples
  'toolUseResult.harnessSectionHash'?: string; // present in 4228/1761772 samples
  'toolUseResult.harnessTailCount'?: number; // present in 4228/1761772 samples
  'toolUseResult.hasTaskTool'?: boolean; // present in 5/1761772 samples
  'toolUseResult.hiddenRunFailure'?: string; // present in 15/1761772 samples
  'toolUseResult.humanSchedule'?: string; // present in 6/1761772 samples
  'toolUseResult.icon'?: string; // present in 7/1761772 samples
  'toolUseResult.id'?: string; // present in 7/1761772 samples
  'toolUseResult.init_references'?: object; // present in 3/1761772 samples
  'toolUseResult.init_references.docs'?: object; // present in 3/1761772 samples
  'toolUseResult.init_references.docs.[]'?: object; // present in 3/1761772 samples
  'toolUseResult.init_references.docs.[].chars'?: number; // present in 3/1761772 samples
  'toolUseResult.init_references.docs.[].path'?: string; // present in 3/1761772 samples
  'toolUseResult.init_references.docs.[].text'?: string; // present in 3/1761772 samples
  'toolUseResult.inlineHandback'?: object; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.content'?: object; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.content.[]'?: object; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.content.[].text'?: string; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.content.[].type'?: string; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.displayName'?: string; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.harnessNoteCount'?: number; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.harnessSectionHash'?: string; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.harnessTailCount'?: number; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.toolsUsed'?: object; // present in 1/1761772 samples
  'toolUseResult.inlineHandback.toolsUsed.[]'?: string; // present in 1/1761772 samples
  'toolUseResult.instructions'?: string; // present in 4/1761772 samples
  'toolUseResult.instructions_chars'?: number; // present in 4/1761772 samples
  'toolUseResult.interrupted'?: boolean; // present in 287795/1761772 samples
  'toolUseResult.isAgent'?: boolean; // present in 5/1761772 samples
  'toolUseResult.isAsync'?: boolean; // present in 36258/1761772 samples
  'toolUseResult.isImage'?: boolean; // present in 287795/1761772 samples
  'toolUseResult.is_splitpane'?: boolean; // present in 10/1761772 samples
  'toolUseResult.jobs'?: object; // present in 2/1761772 samples
  'toolUseResult.jobs.[]'?: object; // present in 2/1761772 samples
  'toolUseResult.jobs.[].cron'?: string; // present in 2/1761772 samples
  'toolUseResult.jobs.[].durable'?: boolean; // present in 2/1761772 samples
  'toolUseResult.jobs.[].humanSchedule'?: string; // present in 2/1761772 samples
  'toolUseResult.jobs.[].id'?: string; // present in 2/1761772 samples
  'toolUseResult.jobs.[].nextFireAt'?: number; // present in 2/1761772 samples
  'toolUseResult.jobs.[].prompt'?: string; // present in 2/1761772 samples
  'toolUseResult.jobs.[].recurring'?: boolean; // present in 2/1761772 samples
  'toolUseResult.json'?: string; // present in 3/1761772 samples
  'toolUseResult.listing'?: string; // present in 7703/1761772 samples
  'toolUseResult.liveSubscription'?: string; // present in 210/1761772 samples
  'toolUseResult.localSent'?: boolean; // present in 13/1761772 samples
  'toolUseResult.matches'?: object; // present in 6523/1761772 samples
  'toolUseResult.matches.[]'?: string; // present in 6416/1761772 samples
  'toolUseResult.maxAgeMs'?: number; // present in 1/1761772 samples
  'toolUseResult.memdirStamped'?: boolean; // present in 92/1761772 samples
  'toolUseResult.message'?: string; // present in 8242/1761772 samples
  'toolUseResult.method'?: string; // present in 5/1761772 samples
  'toolUseResult.mode'?: string; // present in 10076/1761772 samples
  'toolUseResult.model'?: string; // present in 1036/1761772 samples
  'toolUseResult.msg_id'?: string; // present in 79/1761772 samples
  'toolUseResult.name'?: string; // present in 11/1761772 samples
  'toolUseResult.namesPublishedHere'?: boolean; // present in 47/1761772 samples
  'toolUseResult.newString'?: string; // present in 18256/1761772 samples
  'toolUseResult.newTodos'?: object; // present in 2610/1761772 samples
  'toolUseResult.newTodos.[]'?: object; // present in 2610/1761772 samples
  'toolUseResult.newTodos.[].activeForm'?: string; // present in 2610/1761772 samples
  'toolUseResult.newTodos.[].content'?: string; // present in 2610/1761772 samples
  'toolUseResult.newTodos.[].status'?: string; // present in 2610/1761772 samples
  'toolUseResult.new_files'?: object; // present in 155/1761772 samples
  'toolUseResult.new_files.[]'?: string; // present in 54/1761772 samples
  'toolUseResult.nextFireAt'?: number; // present in 2/1761772 samples
  'toolUseResult.next_page_token'?: string; // present in 4/1761772 samples
  'toolUseResult.noOutputExpected'?: boolean; // present in 287795/1761772 samples
  'toolUseResult.notes'?: object; // present in 208/1761772 samples
  'toolUseResult.numFiles'?: number; // present in 11561/1761772 samples
  'toolUseResult.numLines'?: number; // present in 6188/1761772 samples
  'toolUseResult.numMatches'?: number; // present in 74/1761772 samples
  'toolUseResult.oldString'?: string; // present in 18256/1761772 samples
  'toolUseResult.oldTodos'?: object; // present in 2610/1761772 samples
  'toolUseResult.oldTodos.[]'?: object; // present in 2209/1761772 samples
  'toolUseResult.oldTodos.[].activeForm'?: string; // present in 2209/1761772 samples
  'toolUseResult.oldTodos.[].content'?: string; // present in 2209/1761772 samples
  'toolUseResult.oldTodos.[].status'?: string; // present in 2209/1761772 samples
  'toolUseResult.opened'?: boolean; // present in 1/1761772 samples
  'toolUseResult.operation'?: string; // present in 48/1761772 samples
  'toolUseResult.originalCwd'?: string; // present in 1021/1761772 samples
  'toolUseResult.originalCwdMissing'?: boolean; // present in 726/1761772 samples
  'toolUseResult.originalFile'?: object | string; // present in 36567/1761772 samples
  'toolUseResult.outputFile'?: string; // present in 36258/1761772 samples
  'toolUseResult.own_files'?: object; // present in 159/1761772 samples
  'toolUseResult.own_files.[]'?: string; // present in 155/1761772 samples
  'toolUseResult.owned'?: boolean; // present in 184/1761772 samples
  'toolUseResult.ownerDisplayName'?: string; // present in 1/1761772 samples
  'toolUseResult.path'?: string; // present in 206/1761772 samples
  'toolUseResult.paths'?: object; // present in 3/1761772 samples
  'toolUseResult.pending_mcp_servers'?: object; // present in 1/1761772 samples
  'toolUseResult.pending_mcp_servers.[]'?: string; // present in 1/1761772 samples
  'toolUseResult.persistedOutputPath'?: string; // present in 728/1761772 samples
  'toolUseResult.persistedOutputSize'?: number; // present in 728/1761772 samples
  'toolUseResult.persistent'?: boolean; // present in 287/1761772 samples
  'toolUseResult.pin'?: object; // present in 4306/1761772 samples
  'toolUseResult.pin.id'?: string; // present in 4306/1761772 samples
  'toolUseResult.pin.name'?: string; // present in 4306/1761772 samples
  'toolUseResult.pin.ref'?: string; // present in 4306/1761772 samples
  'toolUseResult.pins_enabled'?: boolean; // present in 8/1761772 samples
  'toolUseResult.plan'?: string; // present in 5/1761772 samples
  'toolUseResult.plan_mode_required'?: boolean; // present in 10/1761772 samples
  'toolUseResult.projectId'?: string; // present in 1/1761772 samples
  'toolUseResult.projects'?: object; // present in 1/1761772 samples
  'toolUseResult.projects.[]'?: object; // present in 1/1761772 samples
  'toolUseResult.projects.[].isOwned'?: boolean; // present in 1/1761772 samples
  'toolUseResult.projects.[].name'?: string; // present in 1/1761772 samples
  'toolUseResult.projects.[].ownerDisplayName'?: string; // present in 1/1761772 samples
  'toolUseResult.projects.[].projectId'?: string; // present in 1/1761772 samples
  'toolUseResult.projects.[].updatedAt'?: string; // present in 1/1761772 samples
  'toolUseResult.prompt'?: string; // present in 43503/1761772 samples
  'toolUseResult.provenance'?: object; // present in 3/1761772 samples
  'toolUseResult.provenance.[]'?: object; // present in 3/1761772 samples
  'toolUseResult.pushSent'?: boolean; // present in 13/1761772 samples
  'toolUseResult.query'?: string; // present in 6823/1761772 samples
  'toolUseResult.questions'?: object; // present in 3987/1761772 samples
  'toolUseResult.questions.[]'?: object; // present in 3987/1761772 samples
  'toolUseResult.questions.[].header'?: string; // present in 3987/1761772 samples
  'toolUseResult.questions.[].multiSelect'?: boolean; // present in 3987/1761772 samples
  'toolUseResult.questions.[].options'?: object; // present in 3987/1761772 samples
  'toolUseResult.questions.[].options.[]'?: object; // present in 3987/1761772 samples
  'toolUseResult.questions.[].question'?: string; // present in 3987/1761772 samples
  'toolUseResult.queuedForAgent'?: boolean; // present in 152/1761772 samples
  'toolUseResult.quickstart'?: object; // present in 13/1761772 samples
  'toolUseResult.quickstart.dashboard_type'?: object; // present in 4/1761772 samples
  'toolUseResult.quickstart.dashboard_type.description'?: string; // present in 4/1761772 samples
  'toolUseResult.quickstart.dashboard_type.tier'?: string; // present in 4/1761772 samples
  'toolUseResult.quickstart.dashboard_type.title'?: string; // present in 4/1761772 samples
  'toolUseResult.quickstart.dashboard_type.type_url'?: string; // present in 4/1761772 samples
  'toolUseResult.quickstart.design_guidance'?: boolean; // present in 6/1761772 samples
  'toolUseResult.quickstart.design_system'?: object; // present in 3/1761772 samples
  'toolUseResult.quickstart.design_system.default'?: string; // present in 3/1761772 samples
  'toolUseResult.quickstart.design_system.docs'?: object; // present in 3/1761772 samples
  'toolUseResult.quickstart.design_system.docs.[]'?: object; // present in 3/1761772 samples
  'toolUseResult.quickstart.design_system.title'?: string; // present in 3/1761772 samples
  'toolUseResult.quickstart.design_system.token_files'?: object; // present in 1/1761772 samples
  'toolUseResult.quickstart.design_system.token_files.[]'?: string; // present in 1/1761772 samples
  'toolUseResult.quickstart.design_system.url'?: string; // present in 3/1761772 samples
  'toolUseResult.quickstart.design_systems'?: object; // present in 5/1761772 samples
  'toolUseResult.quickstart.design_systems.instances'?: object; // present in 5/1761772 samples
  'toolUseResult.quickstart.design_systems.instances.[]'?: object; // present in 4/1761772 samples
  'toolUseResult.quickstart.design_systems.scope'?: string; // present in 5/1761772 samples
  'toolUseResult.quickstart.design_systems.type'?: string; // present in 5/1761772 samples
  'toolUseResult.quickstart.design_systems.type_url'?: string; // present in 5/1761772 samples
  'toolUseResult.quickstart.design_systems_off'?: boolean; // present in 4/1761772 samples
  'toolUseResult.quickstart.intent'?: string; // present in 13/1761772 samples
  'toolUseResult.quickstart.match'?: object; // present in 7/1761772 samples
  'toolUseResult.quickstart.match.description'?: string; // present in 7/1761772 samples
  'toolUseResult.quickstart.match.tier'?: string; // present in 7/1761772 samples
  'toolUseResult.quickstart.match.title'?: string; // present in 7/1761772 samples
  'toolUseResult.quickstart.match.type_url'?: string; // present in 7/1761772 samples
  'toolUseResult.quickstart.types'?: object; // present in 4/1761772 samples
  'toolUseResult.quickstart.types.[]'?: object; // present in 4/1761772 samples
  'toolUseResult.quickstart.types.[].description'?: string; // present in 4/1761772 samples
  'toolUseResult.quickstart.types.[].tier'?: string; // present in 4/1761772 samples
  'toolUseResult.quickstart.types.[].title'?: string; // present in 4/1761772 samples
  'toolUseResult.quickstart.types.[].type_url'?: string; // present in 4/1761772 samples
  'toolUseResult.quickstart.types_hooked'?: boolean; // present in 2/1761772 samples
  'toolUseResult.quickstart.types_note'?: string; // present in 2/1761772 samples
  'toolUseResult.quickstart.whiteboard_type'?: object; // present in 5/1761772 samples
  'toolUseResult.quickstart.whiteboard_type.description'?: string; // present in 5/1761772 samples
  'toolUseResult.quickstart.whiteboard_type.tier'?: string; // present in 5/1761772 samples
  'toolUseResult.quickstart.whiteboard_type.title'?: string; // present in 5/1761772 samples
  'toolUseResult.quickstart.whiteboard_type.type_url'?: string; // present in 5/1761772 samples
  'toolUseResult.read'?: object; // present in 10/1761772 samples
  'toolUseResult.read.bytes'?: number; // present in 10/1761772 samples
  'toolUseResult.read.code'?: number; // present in 10/1761772 samples
  'toolUseResult.read.codeText'?: string; // present in 10/1761772 samples
  'toolUseResult.read.durationMs'?: number; // present in 10/1761772 samples
  'toolUseResult.read.result'?: string; // present in 10/1761772 samples
  'toolUseResult.read.title'?: string; // present in 10/1761772 samples
  'toolUseResult.read.url'?: string; // present in 10/1761772 samples
  'toolUseResult.recurring'?: boolean; // present in 6/1761772 samples
  'toolUseResult.remainingWakeCount'?: number; // present in 3/1761772 samples
  'toolUseResult.replaceAll'?: boolean; // present in 18256/1761772 samples
  'toolUseResult.resolvedModel'?: string; // present in 43493/1761772 samples
  'toolUseResult.restoredCwd'?: string; // present in 726/1761772 samples
  'toolUseResult.result'?: string; // present in 426/1761772 samples
  'toolUseResult.resultCount'?: number; // present in 46/1761772 samples
  'toolUseResult.results'?: object; // present in 300/1761772 samples
  'toolUseResult.results.[]'?: object | string; // present in 300/1761772 samples
  'toolUseResult.results.[].content'?: object; // present in 300/1761772 samples
  'toolUseResult.results.[].content.[]'?: object; // present in 300/1761772 samples
  'toolUseResult.results.[].tool_use_id'?: string; // present in 300/1761772 samples
  'toolUseResult.resumedAgentId'?: string; // present in 2858/1761772 samples
  'toolUseResult.retrieval_status'?: string; // present in 159/1761772 samples
  'toolUseResult.returnCodeInterpretation'?: string; // present in 458/1761772 samples
  'toolUseResult.revivedAgentId'?: string; // present in 996/1761772 samples
  'toolUseResult.routing'?: object; // present in 24/1761772 samples
  'toolUseResult.routing.content'?: string; // present in 24/1761772 samples
  'toolUseResult.routing.sender'?: string; // present in 24/1761772 samples
  'toolUseResult.routing.senderColor'?: string; // present in 22/1761772 samples
  'toolUseResult.routing.summary'?: string; // present in 24/1761772 samples
  'toolUseResult.routing.target'?: string; // present in 24/1761772 samples
  'toolUseResult.routing.targetColor'?: string; // present in 24/1761772 samples
  'toolUseResult.runId'?: string; // present in 12/1761772 samples
  'toolUseResult.savedFilesNote'?: string; // present in 11/1761772 samples
  'toolUseResult.scheduledFor'?: number; // present in 340/1761772 samples
  'toolUseResult.scope'?: string; // present in 4/1761772 samples
  'toolUseResult.scriptPath'?: string; // present in 12/1761772 samples
  'toolUseResult.searchCount'?: number; // present in 300/1761772 samples
  'toolUseResult.sections'?: object; // present in 208/1761772 samples
  'toolUseResult.sections.[]'?: object; // present in 208/1761772 samples
  'toolUseResult.sections.[].kind'?: string; // present in 208/1761772 samples
  'toolUseResult.sections.[].rows'?: object; // present in 208/1761772 samples
  'toolUseResult.sections.[].rows.[]'?: object; // present in 208/1761772 samples
  'toolUseResult.sections.[].source'?: string; // present in 6/1761772 samples
  'toolUseResult.sections.[].total'?: number; // present in 208/1761772 samples
  'toolUseResult.sentAt'?: string; // present in 13/1761772 samples
  'toolUseResult.seq'?: number; // present in 168/1761772 samples
  'toolUseResult.served_at'?: string; // present in 155/1761772 samples
  'toolUseResult.served_root'?: string; // present in 155/1761772 samples
  'toolUseResult.source'?: string; // present in 2/1761772 samples
  'toolUseResult.staleReadFileStateHint'?: string; // present in 537/1761772 samples
  'toolUseResult.staleRecovered'?: boolean; // present in 184/1761772 samples
  'toolUseResult.status'?: number | string; // present in 43620/1761772 samples
  'toolUseResult.stderr'?: string; // present in 287800/1761772 samples
  'toolUseResult.stdout'?: string; // present in 287800/1761772 samples
  'toolUseResult.stopped'?: boolean; // present in 97/1761772 samples
  'toolUseResult.stored'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.artifact'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.assets'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.comments'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.comments.composer_only'?: boolean; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.comments.customAnchors'?: boolean; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.db'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.db.rules'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.downloads'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.flags'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.flags.keys'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.paste'?: object; // present in 114/1761772 samples
  'toolUseResult.stored.capabilities.room'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.sample'?: object; // present in 1/1761772 samples
  'toolUseResult.stored.capabilities.user'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.capabilities.user.scopes'?: object; // present in 155/1761772 samples
  'toolUseResult.stored.carried'?: boolean; // present in 155/1761772 samples
  'toolUseResult.stored.contract'?: string; // present in 155/1761772 samples
  'toolUseResult.stored.preferredContract'?: string; // present in 155/1761772 samples
  'toolUseResult.stored.read'?: string; // present in 155/1761772 samples
  'toolUseResult.structuredPatch'?: object; // present in 36567/1761772 samples
  'toolUseResult.structuredPatch.[]'?: object; // present in 19975/1761772 samples
  'toolUseResult.structuredPatch.[].lines'?: object; // present in 19975/1761772 samples
  'toolUseResult.structuredPatch.[].lines.[]'?: string; // present in 19975/1761772 samples
  'toolUseResult.structuredPatch.[].newLines'?: number; // present in 19975/1761772 samples
  'toolUseResult.structuredPatch.[].newStart'?: number; // present in 19975/1761772 samples
  'toolUseResult.structuredPatch.[].oldLines'?: number; // present in 19975/1761772 samples
  'toolUseResult.structuredPatch.[].oldStart'?: number; // present in 19975/1761772 samples
  'toolUseResult.success'?: boolean; // present in 11863/1761772 samples
  'toolUseResult.summary'?: string; // present in 13/1761772 samples
  'toolUseResult.task'?: object; // present in 159/1761772 samples
  'toolUseResult.task.description'?: string; // present in 159/1761772 samples
  'toolUseResult.task.exitCode'?: number | object; // present in 52/1761772 samples
  'toolUseResult.task.isRawTranscript'?: boolean; // present in 107/1761772 samples
  'toolUseResult.task.output'?: string; // present in 159/1761772 samples
  'toolUseResult.task.prompt'?: string; // present in 107/1761772 samples
  'toolUseResult.task.result'?: string; // present in 107/1761772 samples
  'toolUseResult.task.status'?: string; // present in 159/1761772 samples
  'toolUseResult.task.task_id'?: string; // present in 159/1761772 samples
  'toolUseResult.task.task_type'?: string; // present in 159/1761772 samples
  'toolUseResult.taskId'?: string; // present in 299/1761772 samples
  'toolUseResult.taskType'?: string; // present in 12/1761772 samples
  'toolUseResult.task_id'?: string; // present in 1331/1761772 samples
  'toolUseResult.task_type'?: string; // present in 1331/1761772 samples
  'toolUseResult.tasks'?: object; // present in 2/1761772 samples
  'toolUseResult.team_name'?: string; // present in 10/1761772 samples
  'toolUseResult.teammate_id'?: string; // present in 10/1761772 samples
  'toolUseResult.timedOutAfterMs'?: number; // present in 432/1761772 samples
  'toolUseResult.timeoutMs'?: number; // present in 287/1761772 samples
  'toolUseResult.title'?: string; // present in 211/1761772 samples
  'toolUseResult.tmux_pane_id'?: string; // present in 10/1761772 samples
  'toolUseResult.tmux_session_name'?: string; // present in 10/1761772 samples
  'toolUseResult.tmux_window_name'?: string; // present in 10/1761772 samples
  'toolUseResult.toolStats'?: object; // present in 7210/1761772 samples
  'toolUseResult.toolStats.bashCount'?: number; // present in 7210/1761772 samples
  'toolUseResult.toolStats.editFileCount'?: number; // present in 7210/1761772 samples
  'toolUseResult.toolStats.linesAdded'?: number; // present in 7210/1761772 samples
  'toolUseResult.toolStats.linesRemoved'?: number; // present in 7210/1761772 samples
  'toolUseResult.toolStats.otherToolCount'?: number; // present in 7210/1761772 samples
  'toolUseResult.toolStats.readCount'?: number; // present in 7210/1761772 samples
  'toolUseResult.toolStats.searchCount'?: number; // present in 7210/1761772 samples
  'toolUseResult.toolsUsed'?: object; // present in 24/1761772 samples
  'toolUseResult.toolsUsed.[]'?: string; // present in 24/1761772 samples
  'toolUseResult.toolsUsedLine'?: string; // present in 6/1761772 samples
  'toolUseResult.total'?: number; // present in 8/1761772 samples
  'toolUseResult.totalDurationMs'?: number; // present in 7235/1761772 samples
  'toolUseResult.totalFiles'?: number; // present in 3814/1761772 samples
  'toolUseResult.totalLines'?: number; // present in 6188/1761772 samples
  'toolUseResult.totalMatches'?: number; // present in 1485/1761772 samples
  'toolUseResult.totalTokens'?: number; // present in 7235/1761772 samples
  'toolUseResult.totalToolUseCount'?: number; // present in 7235/1761772 samples
  'toolUseResult.total_at_least'?: boolean; // present in 4/1761772 samples
  'toolUseResult.total_deferred_tools'?: number; // present in 6523/1761772 samples
  'toolUseResult.transcriptDir'?: string; // present in 12/1761772 samples
  'toolUseResult.truncated'?: boolean; // present in 1491/1761772 samples
  'toolUseResult.turnLimit'?: object; // present in 1/1761772 samples
  'toolUseResult.turnLimit.note'?: string; // present in 1/1761772 samples
  'toolUseResult.turnLimit.turns'?: number; // present in 1/1761772 samples
  'toolUseResult.type'?: object | string; // present in 71283/1761772 samples
  'toolUseResult.type.latest'?: string; // present in 155/1761772 samples
  'toolUseResult.type.release'?: string; // present in 159/1761772 samples
  'toolUseResult.type.url'?: string; // present in 159/1761772 samples
  'toolUseResult.type_files'?: object; // present in 159/1761772 samples
  'toolUseResult.type_files.[]'?: string; // present in 159/1761772 samples
  'toolUseResult.unchanged_files'?: object; // present in 2/1761772 samples
  'toolUseResult.unchanged_files.[]'?: string; // present in 2/1761772 samples
  'toolUseResult.updated'?: boolean; // present in 206/1761772 samples
  'toolUseResult.url'?: string; // present in 482/1761772 samples
  'toolUseResult.usage'?: object; // present in 7235/1761772 samples
  'toolUseResult.usage.cache_creation'?: object; // present in 7235/1761772 samples
  'toolUseResult.usage.cache_creation.ephemeral_1h_input_tokens'?: number; // present in 7235/1761772 samples
  'toolUseResult.usage.cache_creation.ephemeral_5m_input_tokens'?: number; // present in 7235/1761772 samples
  'toolUseResult.usage.cache_creation_input_tokens'?: number; // present in 7235/1761772 samples
  'toolUseResult.usage.cache_read_input_tokens'?: number; // present in 7235/1761772 samples
  'toolUseResult.usage.fallback_credit'?: object; // present in 1322/1761772 samples
  'toolUseResult.usage.inference_geo'?: string; // present in 7235/1761772 samples
  'toolUseResult.usage.input_tokens'?: number; // present in 7235/1761772 samples
  'toolUseResult.usage.iterations'?: object; // present in 7235/1761772 samples
  'toolUseResult.usage.iterations.[]'?: object; // present in 7230/1761772 samples
  'toolUseResult.usage.iterations.[].cache_creation'?: object; // present in 7230/1761772 samples
  'toolUseResult.usage.iterations.[].cache_creation_input_tokens'?: number; // present in 7230/1761772 samples
  'toolUseResult.usage.iterations.[].cache_read_input_tokens'?: number; // present in 7230/1761772 samples
  'toolUseResult.usage.iterations.[].input_tokens'?: number; // present in 7230/1761772 samples
  'toolUseResult.usage.iterations.[].output_tokens'?: number; // present in 7230/1761772 samples
  'toolUseResult.usage.iterations.[].type'?: string; // present in 7230/1761772 samples
  'toolUseResult.usage.output_tokens'?: number; // present in 7235/1761772 samples
  'toolUseResult.usage.output_tokens_details'?: object; // present in 5107/1761772 samples
  'toolUseResult.usage.output_tokens_details.thinking_tokens'?: number; // present in 5107/1761772 samples
  'toolUseResult.usage.server_tool_use'?: object; // present in 7235/1761772 samples
  'toolUseResult.usage.server_tool_use.web_fetch_requests'?: number; // present in 7235/1761772 samples
  'toolUseResult.usage.server_tool_use.web_search_requests'?: number; // present in 7235/1761772 samples
  'toolUseResult.usage.service_tier'?: string; // present in 7235/1761772 samples
  'toolUseResult.usage.speed'?: string; // present in 7235/1761772 samples
  'toolUseResult.userModified'?: boolean; // present in 36567/1761772 samples
  'toolUseResult.version'?: string; // present in 210/1761772 samples
  'toolUseResult.warnings'?: object; // present in 1/1761772 samples
  'toolUseResult.warnings.[]'?: string; // present in 1/1761772 samples
  'toolUseResult.wasClamped'?: boolean; // present in 340/1761772 samples
  'toolUseResult.workflowName'?: string; // present in 12/1761772 samples
  'toolUseResult.worktreeBranch'?: string; // present in 334/1761772 samples
  'toolUseResult.worktreePath'?: string; // present in 2229/1761772 samples
  'toolUseResult.written'?: object; // present in 3/1761772 samples
  'toolUseResult.written.url'?: string; // present in 3/1761772 samples
  turnAttributionKey?: string; // present in 7860/1761772 samples
  turnCompanion?: boolean; // present in 12027/1761772 samples
  turnOrigin?: string; // present in 47891/1761772 samples
  turnPosition?: object; // present in 41009/1761772 samples
  'turnPosition.promptIndex'?: number; // present in 41009/1761772 samples
  'turnPosition.turnIndex'?: number; // present in 41009/1761772 samples
  turnPromptId?: string; // present in 15980/1761772 samples
  type: string;
  usageLimitNote?: string; // present in 6/1761772 samples
  userType: string;
  uuid: string;
  version: string;
  viewContextUnanswered?: boolean; // present in 3/1761772 samples
  wakeupSource?: string; // present in 44/1761772 samples
  wakeupText?: string; // present in 41/1761772 samples
}

/**
 * Transcript type `"worktree-state"`. Observed 127831 time(s), CLI "(unknown)".
 */
export interface WorktreeState {
  sessionId: string;
  type: string;
  worktreeSession: object;
  'worktreeSession.enteredExisting'?: boolean; // present in 19119/127831 samples
  'worktreeSession.extensionRoot'?: string; // present in 32117/127831 samples
  'worktreeSession.hookBased'?: boolean; // present in 96336/127831 samples
  'worktreeSession.madeAt'?: string; // present in 4475/127831 samples
  'worktreeSession.originalBranch'?: string; // present in 325/127831 samples
  'worktreeSession.originalCwd'?: string; // present in 115780/127831 samples
  'worktreeSession.originalHeadCommit'?: string; // present in 325/127831 samples
  'worktreeSession.preEnterOriginalCwd'?: string; // present in 115780/127831 samples
  'worktreeSession.sessionId'?: string; // present in 115780/127831 samples
  'worktreeSession.worktreeBranch'?: string; // present in 19444/127831 samples
  'worktreeSession.worktreeName'?: string; // present in 115780/127831 samples
  'worktreeSession.worktreePath'?: string; // present in 115780/127831 samples
}
