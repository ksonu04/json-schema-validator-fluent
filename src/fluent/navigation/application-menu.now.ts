/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { validatorRole } from '../security/roles-acls.now'

const applicationMenu = ApplicationMenu({
    $id: Now.ID['json-schema-validator-menu'],
    title: 'JSON Schema Validator',
    name: 'JSONSchemaValidator',
    description: 'Manage JSON schemas and validate JSON payloads.',
    active: true,
    roles: [validatorRole, 'admin'],
})

Record({
    $id: Now.ID['json-schema-validator-payloads-module'],
    table: 'sys_app_module',
    data: {
        title: 'JSON Payloads',
        application: applicationMenu,
        link_type: 'LIST',
        name: 'x_724654_json_val_json_payloads',
        hint: 'Manage JSON payloads and validate them against a schema.',
        roles: ['admin', 'x_724654_json_val.validator'],
        active: true,
        order: 100,
    },
})

Record({
    $id: Now.ID['json-schema-validator-schemas-module'],
    table: 'sys_app_module',
    data: {
        title: 'JSON Schemas',
        application: applicationMenu,
        link_type: 'LIST',
        name: 'x_724654_json_val_json_schema',
        hint: 'Manage JSON Schema and Swagger / OpenAPI definitions.',
        roles: ['admin', 'x_724654_json_val.validator'],
        active: true,
        order: 200,
    },
})
