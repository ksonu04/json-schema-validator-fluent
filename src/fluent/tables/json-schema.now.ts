/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
import {
    ChoiceColumn,
    DateTimeColumn,
    Form,
    List,
    ReferenceColumn,
    StringColumn,
    Table,
    default_view,
} from '@servicenow/sdk/core'

export const x_724654_json_val_json_schema = Table({
    name: 'x_724654_json_val_json_schema',
    label: 'JSON Schema',
    display: 'name',
    accessibleFrom: 'package_private',
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 100, unique: true }),
        type: ChoiceColumn({
            label: 'Type',
            default: 'schema',
            choices: {
                schema: { label: 'JSON Schema', sequence: 1 },
                swagger: { label: 'Swagger / OpenAPI', sequence: 2 },
            },
        }),
        schema: StringColumn({
            label: 'Schema',
            maxLength: 4000,
            help: 'JSON Schema document used when Type is JSON Schema.',
        }),
        json_swagger: StringColumn({
            label: 'Swagger / OpenAPI specification',
            maxLength: 4000,
            help: 'JSON-encoded Swagger 2.0 or OpenAPI specification.',
        }),
        schema_path: StringColumn({
            label: 'Schema path',
            maxLength: 255,
            help: 'Slash-delimited path such as definitions/Incident or components/schemas/Incident.',
        }),
    },
})

export const x_724654_json_val_json_payloads = Table({
    name: 'x_724654_json_val_json_payloads',
    label: 'JSON Payloads',
    display: 'name',
    accessibleFrom: 'package_private',
    schema: {
        name: StringColumn({ label: 'Name', mandatory: true, maxLength: 100 }),
        payload: StringColumn({
            label: 'Payload',
            maxLength: 4000,
            mandatory: true,
        }),
        json_schema: ReferenceColumn({
            label: 'JSON Schema',
            referenceTable: 'x_724654_json_val_json_schema',
            cascadeRule: 'restrict',
        }),
        validation_status: ChoiceColumn({
            label: 'Validation status',
            default: 'not_validated',
            choices: {
                not_validated: { label: 'Not Validated', sequence: 1 },
                valid: { label: 'Valid', sequence: 2 },
                invalid: { label: 'Invalid', sequence: 3 },
            },
        }),
        validation_date: DateTimeColumn({ label: 'Last validated' }),
        validation_errors: StringColumn({
            label: 'Validation errors',
            maxLength: 4000,
        }),
    },
})

Form({
    table: 'x_724654_json_val_json_schema',
    view: default_view,
    sections: [
        {
            caption: 'Schema',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'type', type: 'table_field' },
                        { field: 'schema', type: 'table_field' },
                        { field: 'json_swagger', type: 'table_field' },
                        { field: 'schema_path', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

List({
    table: 'x_724654_json_val_json_schema',
    view: default_view,
    columns: [
        { element: 'name', position: 0 },
        { element: 'type', position: 1 },
        { element: 'schema_path', position: 2 },
    ],
})

Form({
    table: 'x_724654_json_val_json_payloads',
    view: default_view,
    sections: [
        {
            caption: 'Payload',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'json_schema', type: 'table_field' },
                        { field: 'payload', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Validation result',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'validation_status', type: 'table_field' },
                        { field: 'validation_date', type: 'table_field' },
                        { field: 'validation_errors', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

List({
    table: 'x_724654_json_val_json_payloads',
    view: default_view,
    columns: [
        { element: 'name', position: 0 },
        { element: 'json_schema', position: 1 },
        { element: 'validation_status', position: 2 },
        { element: 'validation_date', position: 3 },
    ],
})
