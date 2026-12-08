/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
var JSONSchemaValidator = Class.create();
JSONSchemaValidator.prototype = {

    initialize: function() {},

    /**
     * Validate data against a standalone schema (no $ref resolution)
     * Use this for simple/inline schemas
     */
    validate: function(schema, data) {
        var engine = new OpenAPISchemaEngine(null);
        var errors = engine.validate(schema, data, '');
        return this._buildResult(errors);
    },

    /**
     * Validate data against a schema within a full OpenAPI spec
     * Use this when your schema uses $ref, allOf, $definitions etc.
     *
     * @param {Object} fullSpec    - The complete parsed OpenAPI/Swagger spec
     * @param {String} schemaRef   - e.g. "#/definitions/Incident"
     *                               or "#/components/schemas/Incident"
     * @param {Object} data        - The data to validate
     */
    validateWithSpec: function(fullSpec, schemaRef, data) {
        var resolver;
        var schema;
        try {
            resolver = new SchemaRefResolver(fullSpec);
            schema = resolver.resolve(schemaRef);
        } catch(e) {
            return {
                valid: false,
                errors: [{ field: '(root)', message: e.message, keyword: 'ref' }],
                message: 'Could not resolve schema reference.'
            };
        }

        var engine = new OpenAPISchemaEngine(resolver);
        return this._buildResult(engine.validate(schema, data, ''));
    },

    /**
     * Validate a raw JSON string — parses first then validates
     */
    validateString: function(schema, jsonString) {
        try {
            return this.validate(schema, JSON.parse(jsonString));
        } catch(e) {
            return {
                valid:   false,
                errors:  [{ field: '(root)', message: 'Invalid JSON: ' + e.message, keyword: 'parse' }],
                message: 'JSON parsing failed.'
            };
        }
    },

    /**
     * Validate a raw JSON string against a full spec + $ref
     */
    validateStringWithSpec: function(fullSpec, schemaRef, jsonString) {
        try {
            return this.validateWithSpec(fullSpec, schemaRef, JSON.parse(jsonString));
        } catch(e) {
            return {
                valid:   false,
                errors:  [{ field: '(root)', message: 'Invalid JSON: ' + e.message, keyword: 'parse' }],
                message: 'JSON parsing failed.'
            };
        }
    },

    _buildResult: function(errors) {
        return {
            valid:   errors.length === 0,
            errors:  errors,
            message: errors.length === 0
                ? 'Validation passed successfully.'
                : errors.length + ' validation error(s) found.'
        };
    },

    type: 'JSONSchemaValidator'
};