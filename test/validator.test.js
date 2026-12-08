/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const test = require('node:test')
const vm = require('node:vm')

function createContext() {
    const root = path.resolve(__dirname, '../src/server/ScriptInclude')
    const context = {
        schemaRecords: {},
        Class: {
            create: function() {
                return function() {
                    if (typeof this.initialize === 'function') {
                        this.initialize.apply(this, arguments)
                    }
                }
            },
        },
        gs: {
            warn: function() {},
        },
        GlideDateTime: function() {
            return 'test-date'
        },
    }
    context.GlideRecord = function() {
        let currentRecord = null
        this.get = function(sysId) {
            currentRecord = context.schemaRecords[sysId] || null
            return currentRecord !== null
        }
        this.getValue = function(field) {
            return currentRecord ? currentRecord[field] : null
        }
    }

    vm.createContext(context)
    for (const file of [
        'SchemaRefResolver.server.js',
        'OpenAPISchemaEngine.server.js',
        'JSONSchemaValidator.server.js',
        'PayloadValidator.server.js',
    ]) {
        const source = fs.readFileSync(path.join(root, file), 'utf8')
        vm.runInContext(source, context, { filename: file })
    }

    return context
}

function createValidator() {
    const context = createContext()
    return new context.JSONSchemaValidator()
}

test('validates a payload against a standalone schema', function() {
    const validator = createValidator()
    const schema = {
        type: 'object',
        required: ['name'],
        properties: { name: { type: 'string', minLength: 2 } },
    }

    assert.equal(validator.validate(schema, { name: 'Ada' }).valid, true)

    const result = validator.validate(schema, { name: 7 })
    assert.equal(result.valid, false)
    assert.ok(result.errors.some(function(error) {
        return error.keyword === 'type'
    }))
})

test('resolves Swagger/OpenAPI local references and allOf schemas', function() {
    const validator = createValidator()
    const spec = {
        openapi: '3.0.0',
        components: {
            schemas: {
                Base: {
                    type: 'object',
                    required: ['name'],
                    properties: { name: { type: 'string' } },
                },
                Item: {
                    allOf: [
                        { $ref: '#/components/schemas/Base' },
                        {
                            type: 'object',
                            required: ['id'],
                            properties: { id: { type: 'integer' } },
                        },
                    ],
                },
            },
        },
    }

    assert.equal(
        validator.validateWithSpec(spec, '#/components/schemas/Item', { name: 'book', id: 2 }).valid,
        true
    )

    const result = validator.validateWithSpec(spec, '#/components/schemas/Item', { name: 'book' })
    assert.equal(result.valid, false)
    assert.ok(result.errors.some(function(error) {
        return error.keyword === 'required'
    }))
})

test('reports unresolved references rather than treating them as valid', function() {
    const validator = createValidator()
    const spec = {
        definitions: {
            Item: {
                type: 'object',
                properties: { detail: { $ref: '#/definitions/Missing' } },
            },
        },
    }

    const result = validator.validateWithSpec(spec, '#/definitions/Item', { detail: {} })
    assert.equal(result.valid, false)
    assert.ok(result.errors.some(function(error) {
        return error.keyword === 'ref'
    }))

    const standaloneResult = validator.validate({ $ref: '#/definitions/Missing' }, {})
    assert.equal(standaloneResult.valid, false)
    assert.equal(standaloneResult.errors[0].keyword, 'ref')
})

test('reports invalid JSON and missing root schema references', function() {
    const validator = createValidator()
    const parseResult = validator.validateString({ type: 'string' }, '{')
    assert.equal(parseResult.valid, false)
    assert.equal(parseResult.errors[0].keyword, 'parse')

    const refResult = validator.validateWithSpec({}, '#/definitions/Missing', {})
    assert.equal(refResult.valid, false)
    assert.equal(refResult.errors[0].keyword, 'ref')
})

test('validates a payload record and writes the configured result fields', function() {
    const context = createContext()
    context.schemaRecords.schema1 = {
        type: 'schema',
        schema: JSON.stringify({
            type: 'object',
            required: ['id'],
            properties: { id: { type: 'integer' } },
        }),
    }

    const values = {
        payload: JSON.stringify({ id: 5 }),
        json_schema: 'schema1',
    }
    const record = {
        getValue: function(field) {
            return values[field] || ''
        },
        setValue: function(field, value) {
            values[field] = value
        },
    }

    const result = new context.PayloadValidator().validateAndUpdate(record)
    assert.equal(result.valid, true)
    assert.equal(values.validation_status, 'valid')
    assert.ok(values.validation_date)
    assert.equal(values.validation_errors, '')
})

/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-6.1 Terra
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
test('reports malformed nonempty payloads without a misleading empty-string error', function() {
    const context = createContext()
    vm.runInContext("JSON.parse = function() { throw new Error('Empty JSON string') }", context)
    const validator = new context.PayloadValidator()
    const record = {
        getValue: function() { return '{"name":' },
    }

    const result = validator.validateRecord(record)
    assert.equal(result.valid, false)
    assert.equal(result.errors[0].keyword, 'parse')
    assert.equal(result.errors[0].message, 'Payload is not valid JSON.')
})
