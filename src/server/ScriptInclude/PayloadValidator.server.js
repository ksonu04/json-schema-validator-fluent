/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
var PayloadValidator = Class.create();
PayloadValidator.prototype = {

    initialize: function() {
        this.validator = new JSONSchemaValidator();
    },

    /**
     * Main method — validates a JSON Payload record
     * Reads schema config from the linked JSON Schema record
     *
     * @param   {GlideRecord} payloadGr - GlideRecord of JSON Payloads table
     * @returns {Object}  { valid, errors, message }
     */
    validateRecord: function(payloadGr) {

        // ── 1. Get the raw payload string ──────────────────────────────
        var rawPayload = payloadGr.getValue('payload');

        if (!rawPayload || rawPayload.trim() === '') {
            return this._buildResult(false, [{
                field: '(root)',
                message: 'JSON Payload field is empty. Nothing to validate.',
                keyword: 'empty'
            }]);
        }

        // ── 2. Parse the payload ────────────────────────────────────────
        var parsedPayload;
        try {
            parsedPayload = JSON.parse(rawPayload);
        } catch (e) {
            return this._buildResult(false, [{
                field: '(root)',
                message: e.message === 'Empty JSON string'
                    ? 'Payload is not valid JSON.'
                    : 'Payload is not valid JSON: ' + e.message,
                keyword: 'parse'
            }]);
        }

        // ── 3. Get the linked JSON Schema record ────────────────────────
        var schemaRef = payloadGr.getValue('json_schema');
        if (!schemaRef) {
            return this._buildResult(false, [{
                field: '(root)',
                message: 'No JSON Schema linked to this payload record.',
                keyword: 'config'
            }]);
        }

        var schemaGr = new GlideRecord('x_724654_json_val_json_schema');
        if (!schemaGr.get(schemaRef)) {
            return this._buildResult(false, [{
                field: '(root)',
                message: 'Linked JSON Schema record not found: ' + schemaRef,
                keyword: 'config'
            }]);
        }

        // ── 4. Read schema config ───────────────────────────────────────
        var schemaType = schemaGr.getValue('type') || 'schema';
        var schemaRaw = schemaGr.getValue('schema'); // plain JSON Schema
        var swaggerRaw = schemaGr.getValue('json_swagger'); // full OpenAPI spec
        var schemaPath = schemaGr.getValue('schema_path'); // e.g. "definitions/Incident"

        // ── 5. Route to correct validation method ───────────────────────
        if (schemaType === 'swagger') {
            return this._validateWithSwagger(parsedPayload, swaggerRaw, schemaPath);
        } else if (schemaType === 'schema') {
            return this._validateWithSchema(parsedPayload, schemaRaw);
        }
        return this._buildResult(false, [{
            field: '(root)',
            message: 'Unsupported schema type: ' + schemaType,
            keyword: 'config'
        }]);
    },

    // ─── Swagger / OpenAPI Path ──────────────────────────────────────────────

    _validateWithSwagger: function(parsedPayload, swaggerRaw, schemaPath) {

        // Parse the Swagger spec
        var swaggerSpec;
        if (!swaggerRaw || swaggerRaw.trim() === '') {
            return this._buildResult(false, [{
                field: '(root)',
                message: 'Swagger / OpenAPI specification is empty.',
                keyword: 'config'
            }]);
        }

        try {
            swaggerSpec = JSON.parse(swaggerRaw);
        } catch (e) {
            return this._buildResult(false, [{
                field: '(root)',
                message: 'Swagger spec is not valid JSON: ' + e.message,
                keyword: 'config'
            }]);
        }

        // Validate schema path exists
        if (!schemaPath || schemaPath.trim() === '') {
            return this._buildResult(false, [{
                field: '(root)',
                message: 'Schema Path is required when Type is Swagger.',
                keyword: 'config'
            }]);
        }

        // Build the full $ref — user stores "definitions/Incident"
        // We prepend "#/" to make it "#/definitions/Incident"
        var fullRef = schemaPath.trim();
        if (fullRef.indexOf('#/') !== 0) {
            fullRef = '#/' + fullRef.replace(/^\/+/, '');
        }

        return this.validator.validateWithSpec(swaggerSpec, fullRef, parsedPayload);
    },

    // ─── Plain JSON Schema Path ──────────────────────────────────────────────

    _validateWithSchema: function(parsedPayload, schemaRaw) {

        if (!schemaRaw || schemaRaw.trim() === '') {
            return this._buildResult(false, [{
                field: '(root)',
                message: 'Schema definition is empty.',
                keyword: 'config'
            }]);
        }

        var schemaObj;
        try {
            schemaObj = JSON.parse(schemaRaw);
        } catch (e) {
            return this._buildResult(false, [{
                field: '(root)',
                message: 'Schema is not valid JSON: ' + e.message,
                keyword: 'config'
            }]);
        }

        return this.validator.validate(schemaObj, parsedPayload);
    },

    // ─── Write result back to the GlideRecord ───────────────────────────────

    /**
     * Validates and immediately writes results back to the payload record
     * Does NOT call gr.update() — caller controls that
     *
     * @param {GlideRecord} payloadGr
     */
    validateAndUpdate: function(payloadGr) {
        var result = this.validateRecord(payloadGr);

        // Set validation status
        payloadGr.setValue(
            'validation_status',
            result.valid ? 'valid' : 'invalid'
        );

        payloadGr.setValue('validation_date', new GlideDateTime());
        if (result.valid) {
            payloadGr.setValue('validation_errors', '');
        } else {
            payloadGr.setValue('validation_errors', JSON.stringify(result.errors, null, 4));
        }

        return result;
    },

    // ─── Helpers ─────────────────────────────────────────────────────────────

    _formatErrorsForField: function(errors) {
        var lines = [];
        for (var i = 0; i < errors.length; i++) {
            var err = errors[i];
            lines.push((i + 1) + '. [' + err.field + '] ' + err.message);
        }
        return lines.join('\n');
    },

    _buildResult: function(valid, errors) {
        return {
            valid: valid,
            errors: errors || [],
            message: valid ?
                'Validation passed successfully.' :
                (errors.length + ' error(s) found.')
        };
    },

    type: 'PayloadValidator'
};