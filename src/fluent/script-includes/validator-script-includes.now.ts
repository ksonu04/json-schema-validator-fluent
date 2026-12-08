/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['json-schema-ref-resolver'],
    name: 'SchemaRefResolver',
    active: true,
    accessibleFrom: 'package_private',
    script: Now.include('../../server/ScriptInclude/SchemaRefResolver.server.js'),
})

ScriptInclude({
    $id: Now.ID['openapi-schema-engine'],
    name: 'OpenAPISchemaEngine',
    active: true,
    accessibleFrom: 'package_private',
    script: Now.include('../../server/ScriptInclude/OpenAPISchemaEngine.server.js'),
})

ScriptInclude({
    $id: Now.ID['json-schema-validator'],
    name: 'JSONSchemaValidator',
    active: true,
    accessibleFrom: 'package_private',
    script: Now.include('../../server/ScriptInclude/JSONSchemaValidator.server.js'),
})

ScriptInclude({
    $id: Now.ID['payload-validator'],
    name: 'PayloadValidator',
    active: true,
    accessibleFrom: 'package_private',
    script: Now.include('../../server/ScriptInclude/PayloadValidator.server.js'),
})
