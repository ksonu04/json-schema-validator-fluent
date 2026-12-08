/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
import { Acl, Role } from '@servicenow/sdk/core'

export const validatorRole = Role({
    name: 'x_724654_json_val.validator',
    description: 'Can manage JSON schemas and payloads and run payload validation.',
})

Acl({
    $id: Now.ID['json-schema-read'],
    type: 'record',
    table: 'x_724654_json_val_json_schema',
    operation: 'read',
    roles: [validatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['json-schema-create'],
    type: 'record',
    table: 'x_724654_json_val_json_schema',
    operation: 'create',
    roles: [validatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['json-schema-write'],
    type: 'record',
    table: 'x_724654_json_val_json_schema',
    operation: 'write',
    roles: [validatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['json-payload-read'],
    type: 'record',
    table: 'x_724654_json_val_json_payloads',
    operation: 'read',
    roles: [validatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['json-payload-create'],
    type: 'record',
    table: 'x_724654_json_val_json_payloads',
    operation: 'create',
    roles: [validatorRole],
    adminOverrides: true,
})

Acl({
    $id: Now.ID['json-payload-write'],
    type: 'record',
    table: 'x_724654_json_val_json_payloads',
    operation: 'write',
    roles: [validatorRole],
    adminOverrides: true,
})
