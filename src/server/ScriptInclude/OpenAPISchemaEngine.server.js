/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
var OpenAPISchemaEngine = Class.create();
OpenAPISchemaEngine.prototype = {

    initialize: function(resolver) {
        // resolver = SchemaRefResolver instance (passed in for $ref support)
        this.resolver = resolver || null;
        this.errors   = [];
    },

    /**
     * Main entry — validates data against a schema node
     * @param {Object} schema  - Schema node (may contain $ref)
     * @param {Object} data    - Data to validate
     * @param {String} path    - Current field path for error reporting
     */
    validate: function(schema, data, path) {
        this.errors = [];
        this._validateNode(schema, data, path || '');
        return this.errors;
    },

    // ─── Core Dispatcher ─────────────────────────────────────────────────

    _validateNode: function(schema, data, path) {
        if (schema === true) return;
        if (schema === false) {
            this._addError(path, 'Schema rejects all values', 'falseSchema');
            return;
        }
        if (!schema || typeof schema !== 'object' || Array.isArray(schema)) {
            this._addError(path, 'Schema must be an object or boolean', 'schema');
            return;
        }
        if (schema.$ref && !this.resolver) {
            this._addError(path, 'Schema reference requires a full Swagger / OpenAPI specification', 'ref');
            return;
        }

        // Expand $ref and allOf (OpenAPI inheritance)
        var resolvedSchema;
        try {
            resolvedSchema = this.resolver
                ? this.resolver.expand(schema)
                : schema;
        } catch (e) {
            this._addError(path, e.message, 'ref');
            return;
        }

        if (!resolvedSchema) {
            this._addError(path, 'Could not resolve schema reference', 'ref');
            return;
        }

        // OpenAPI 3.x: nullable support
        // { type: "string", nullable: true } means null is also valid
        if (data === null || data === undefined) {
            var nullAllowed = resolvedSchema.nullable === true ||
                resolvedSchema.type === 'null' ||
                (Array.isArray(resolvedSchema.type) && resolvedSchema.type.indexOf('null') !== -1);
            if (nullAllowed) return;
            if (resolvedSchema.type) {
                // Only error if type is declared and doesn't include null
                this._addError(path, 'Value is required and cannot be null', 'nullable');
            }
            return;
        }

        // Type
        if (resolvedSchema.type) {
            this._checkType(resolvedSchema.type, data, path);
        }

        // Enum
        if (resolvedSchema['enum']) {
            this._checkEnum(resolvedSchema['enum'], data, path);
        }

        // String
        if (typeof data === 'string') {
            this._checkString(resolvedSchema, data, path);
        }

        // Number / Integer
        if (typeof data === 'number') {
            this._checkNumber(resolvedSchema, data, path);
        }

        // Object
        if (data !== null && typeof data === 'object' && !Array.isArray(data)) {
            this._checkObject(resolvedSchema, data, path);
        }

        // Array
        if (Array.isArray(data)) {
            this._checkArray(resolvedSchema, data, path);
        }

        // Combiners
        if (resolvedSchema.allOf) this._checkAllOf(resolvedSchema.allOf, data, path);
        if (resolvedSchema.anyOf) this._checkAnyOf(resolvedSchema.anyOf, data, path);
        if (resolvedSchema.oneOf) this._checkOneOf(resolvedSchema.oneOf, data, path);
        if (resolvedSchema.not)   this._checkNot(resolvedSchema.not, data, path);

        // Const — exact value match
        if (resolvedSchema.hasOwnProperty('const')) this._checkConst(resolvedSchema['const'], data, path);

        // Conditional — if / then / else
        if (resolvedSchema['if']) this._checkIfThenElse(resolvedSchema, data, path);
    },

    // ─── Type ─────────────────────────────────────────────────────────────

    _checkType: function(type, data, path) {
        var actual = this._getType(data);
        var expected = Array.isArray(type) ? type : [type];
        var matched = false;

        for (var i = 0; i < expected.length; i++) {
            if (expected[i] === actual) { matched = true; break; }
            // "number" type accepts integers too
            if (expected[i] === 'number' && actual === 'integer') { matched = true; break; }
        }

        if (!matched) {
            this._addError(path,
                'Expected type "' + type + '" but received "' + actual + '"',
                'type'
            );
        }
    },

    _getType: function(data) {
        if (data === null) return 'null';
        if (Array.isArray(data)) return 'array';
        if (typeof data === 'number') return (data % 1 === 0) ? 'integer' : 'number';
        return typeof data;
    },

    // ─── Enum ─────────────────────────────────────────────────────────────

    _checkEnum: function(enumValues, data, path) {
        for (var i = 0; i < enumValues.length; i++) {
            if (JSON.stringify(enumValues[i]) === JSON.stringify(data)) return;
        }
        this._addError(path,
            '"' + data + '" must be one of: [' + enumValues.join(', ') + ']',
            'enum'
        );
    },

    // ─── String ───────────────────────────────────────────────────────────

    _checkString: function(schema, data, path) {
        if (schema.minLength !== undefined && data.length < schema.minLength) {
            this._addError(path,
                'Minimum length is ' + schema.minLength + ', got ' + data.length,
                'minLength'
            );
        }
        if (schema.maxLength !== undefined && data.length > schema.maxLength) {
            this._addError(path,
                'Maximum length is ' + schema.maxLength + ', got ' + data.length,
                'maxLength'
            );
        }
        if (schema.pattern) {
            if (!(new RegExp(schema.pattern).test(data))) {
                this._addError(path,
                    '"' + data + '" does not match pattern: ' + schema.pattern,
                    'pattern'
                );
            }
        }
        if (schema.format) {
            this._checkFormat(schema.format, data, path);
        }
    },

    // ─── Format (OpenAPI common formats) ──────────────────────────────────

    _checkFormat: function(format, data, path) {
        var formats = {
            'email':      /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            'uri':        /^https?:\/\/.+/,
            'url':        /^https?:\/\/.+/,
            'date':       /^\d{4}-\d{2}-\d{2}$/,
            'time':       /^\d{2}:\d{2}:\d{2}(Z|[+-]\d{2}:\d{2})?$/,
            'date-time':  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/,
            'uuid':       /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i,
            'ipv4':       /^(\d{1,3}\.){3}\d{1,3}$/,
            'ipv6':       /^([0-9a-f]{1,4}:){7}[0-9a-f]{1,4}$/i,
            'byte':       /^[A-Za-z0-9+/]*={0,2}$/,   // base64
            'hostname':   /^[a-zA-Z0-9]([a-zA-Z0-9\-]{0,61}[a-zA-Z0-9])?(\.[a-zA-Z]{2,})+$/
        };

        // binary and password formats are not pattern-validatable — skip
        if (format === 'binary' || format === 'password') return;

        if (formats[format] && !formats[format].test(data)) {
            this._addError(path,
                '"' + data + '" is not a valid ' + format,
                'format'
            );
        }
        // Unknown custom formats are silently ignored per spec
    },

    // ─── Number ───────────────────────────────────────────────────────────

    _checkNumber: function(schema, data, path) {
        // minimum / exclusiveMinimum
        // Draft-07+: exclusiveMinimum is a number (standalone)
        // OpenAPI / Draft-04: exclusiveMinimum is a boolean modifier of minimum
        if (typeof schema.exclusiveMinimum === 'number') {
            if (data <= schema.exclusiveMinimum) {
                this._addError(path,
                    'Value ' + data + ' must be > ' + schema.exclusiveMinimum,
                    'exclusiveMinimum'
                );
            }
        } else if (schema.minimum !== undefined) {
            var minExclusive = schema.exclusiveMinimum === true;
            if (minExclusive ? data <= schema.minimum : data < schema.minimum) {
                this._addError(path,
                    'Value ' + data + ' must be ' + (minExclusive ? '>' : '>=') + ' ' + schema.minimum,
                    'minimum'
                );
            }
        }

        // maximum / exclusiveMaximum
        if (typeof schema.exclusiveMaximum === 'number') {
            if (data >= schema.exclusiveMaximum) {
                this._addError(path,
                    'Value ' + data + ' must be < ' + schema.exclusiveMaximum,
                    'exclusiveMaximum'
                );
            }
        } else if (schema.maximum !== undefined) {
            var maxExclusive = schema.exclusiveMaximum === true;
            if (maxExclusive ? data >= schema.maximum : data > schema.maximum) {
                this._addError(path,
                    'Value ' + data + ' must be ' + (maxExclusive ? '<' : '<=') + ' ' + schema.maximum,
                    'maximum'
                );
            }
        }
        if (schema.multipleOf !== undefined && data % schema.multipleOf !== 0) {
            this._addError(path,
                'Value ' + data + ' must be a multiple of ' + schema.multipleOf,
                'multipleOf'
            );
        }
    },

    // ─── Object ───────────────────────────────────────────────────────────

    _checkObject: function(schema, data, path) {

        // Required fields
        if (schema.required && Array.isArray(schema.required)) {
            for (var r = 0; r < schema.required.length; r++) {
                var field = schema.required[r];
                if (data[field] === undefined || data[field] === null) {
                    // Allow null if field schema has nullable:true
                    var fieldSchema = schema.properties && schema.properties[field];
                    var isNullable  = fieldSchema && fieldSchema.nullable === true;
                    if (!isNullable || data[field] === undefined) {
                        this._addError(
                            path ? path + '.' + field : field,
                            'Required field "' + field + '" is missing',
                            'required'
                        );
                    }
                }
            }
        }

        // Validate each property
        if (schema.properties) {
            for (var prop in schema.properties) {
                if (schema.properties.hasOwnProperty(prop) && data.hasOwnProperty(prop)) {
                    var propPath   = path ? path + '.' + prop : prop;
                    var propSchema = schema.properties[prop];
                    this._validateNode(propSchema, data[prop], propPath);
                }
            }
        }

        // Additional properties
        if (schema.additionalProperties === false && schema.properties) {
            for (var key in data) {
                if (data.hasOwnProperty(key) && !schema.properties.hasOwnProperty(key)) {
                    this._addError(
                        path ? path + '.' + key : key,
                        'Property "' + key + '" is not defined in the schema',
                        'additionalProperties'
                    );
                }
            }
        }

        // additionalProperties as a schema (validate extra fields against it)
        if (schema.additionalProperties &&
            typeof schema.additionalProperties === 'object' &&
            schema.properties) {
            for (var extraKey in data) {
                if (data.hasOwnProperty(extraKey) && !schema.properties.hasOwnProperty(extraKey)) {
                    this._validateNode(
                        schema.additionalProperties,
                        data[extraKey],
                        path ? path + '.' + extraKey : extraKey
                    );
                }
            }
        }

        // Property count
        var count = Object.keys(data).length;
        if (schema.minProperties !== undefined && count < schema.minProperties) {
            this._addError(path, 'Object must have at least ' + schema.minProperties + ' properties', 'minProperties');
        }
        if (schema.maxProperties !== undefined && count > schema.maxProperties) {
            this._addError(path, 'Object must have at most ' + schema.maxProperties + ' properties', 'maxProperties');
        }

        // dependentRequired — if property P is present, listed properties must also be present
        if (schema.dependentRequired) {
            for (var dr in schema.dependentRequired) {
                if (schema.dependentRequired.hasOwnProperty(dr) && data.hasOwnProperty(dr)) {
                    var drRequired = schema.dependentRequired[dr];
                    for (var dri = 0; dri < drRequired.length; dri++) {
                        if (!data.hasOwnProperty(drRequired[dri])) {
                            this._addError(
                                path ? path + '.' + drRequired[dri] : drRequired[dri],
                                'Property "' + drRequired[dri] + '" is required when "' + dr + '" is present',
                                'dependentRequired'
                            );
                        }
                    }
                }
            }
        }

        // dependentSchemas — if property P is present, apply subschema to the whole object
        if (schema.dependentSchemas) {
            for (var ds in schema.dependentSchemas) {
                if (schema.dependentSchemas.hasOwnProperty(ds) && data.hasOwnProperty(ds)) {
                    this._validateNode(schema.dependentSchemas[ds], data, path);
                }
            }
        }
    },

    // ─── Array ────────────────────────────────────────────────────────────

    _checkArray: function(schema, data, path) {
        if (schema.minItems !== undefined && data.length < schema.minItems) {
            this._addError(path, 'Array must have at least ' + schema.minItems + ' items', 'minItems');
        }
        if (schema.maxItems !== undefined && data.length > schema.maxItems) {
            this._addError(path, 'Array must have at most ' + schema.maxItems + ' items', 'maxItems');
        }
        if (schema.items) {
            for (var i = 0; i < data.length; i++) {
                this._validateNode(schema.items, data[i], path + '[' + i + ']');
            }
        }
        if (schema.uniqueItems === true) {
            var seen = [];
            for (var j = 0; j < data.length; j++) {
                var s = JSON.stringify(data[j]);
                if (seen.indexOf(s) !== -1) {
                    this._addError(path, 'Array items must be unique (duplicate at index ' + j + ')', 'uniqueItems');
                    break;
                }
                seen.push(s);
            }
        }

        // contains — at least one item must match the subschema
        if (schema.contains) {
            var minContains = schema.minContains !== undefined ? schema.minContains : 1;
            var maxContains = schema.maxContains;
            var containsCount = 0;
            for (var c = 0; c < data.length; c++) {
                var containsEng = new OpenAPISchemaEngine(this.resolver);
                if (containsEng.validate(schema.contains, data[c], path + '[' + c + ']').length === 0) {
                    containsCount++;
                }
            }
            if (containsCount < minContains) {
                this._addError(path,
                    'Array must contain at least ' + minContains + ' item(s) matching the "contains" schema (found ' + containsCount + ')',
                    'contains'
                );
            }
            if (maxContains !== undefined && containsCount > maxContains) {
                this._addError(path,
                    'Array must contain at most ' + maxContains + ' item(s) matching the "contains" schema (found ' + containsCount + ')',
                    'maxContains'
                );
            }
        }
    },

    // ─── Combiners ────────────────────────────────────────────────────────

    _checkAllOf: function(schemas, data, path) {
        for (var i = 0; i < schemas.length; i++) {
            var eng = new OpenAPISchemaEngine(this.resolver);
            var errs = eng.validate(schemas[i], data, path);
            for (var e = 0; e < errs.length; e++) {
                this.errors.push(errs[e]);
            }
        }
    },

    _checkAnyOf: function(schemas, data, path) {
        for (var i = 0; i < schemas.length; i++) {
            var eng = new OpenAPISchemaEngine(this.resolver);
            if (eng.validate(schemas[i], data, path).length === 0) return;
        }
        this._addError(path, 'Value does not match any schema in anyOf', 'anyOf');
    },

    _checkOneOf: function(schemas, data, path) {
        var passed = 0;
        for (var i = 0; i < schemas.length; i++) {
            var eng = new OpenAPISchemaEngine(this.resolver);
            if (eng.validate(schemas[i], data, path).length === 0) passed++;
        }
        if (passed !== 1) {
            this._addError(path,
                'Value must match exactly one schema in oneOf (matched ' + passed + ')',
                'oneOf'
            );
        }
    },

    _checkNot: function(notSchema, data, path) {
        var eng = new OpenAPISchemaEngine(this.resolver);
        if (eng.validate(notSchema, data, path).length === 0) {
            this._addError(path, 'Value must NOT match the "not" schema', 'not');
        }
    },

    // ─── Const ────────────────────────────────────────────────────────────

    _checkConst: function(constValue, data, path) {
        if (JSON.stringify(data) !== JSON.stringify(constValue)) {
            this._addError(path,
                'Value must equal ' + JSON.stringify(constValue),
                'const'
            );
        }
    },

    // ─── If / Then / Else ─────────────────────────────────────────────────

    _checkIfThenElse: function(schema, data, path) {
        var ifSchema   = schema['if'];
        var thenSchema = schema['then'];
        var elseSchema = schema['else'];

        var ifEng    = new OpenAPISchemaEngine(this.resolver);
        var ifPassed = ifEng.validate(ifSchema, data, path).length === 0;

        if (ifPassed) {
            if (thenSchema) {
                var thenEng    = new OpenAPISchemaEngine(this.resolver);
                var thenErrors = thenEng.validate(thenSchema, data, path);
                for (var t = 0; t < thenErrors.length; t++) {
                    this.errors.push(thenErrors[t]);
                }
            }
        } else {
            if (elseSchema) {
                var elseEng    = new OpenAPISchemaEngine(this.resolver);
                var elseErrors = elseEng.validate(elseSchema, data, path);
                for (var e = 0; e < elseErrors.length; e++) {
                    this.errors.push(elseErrors[e]);
                }
            }
        }
    },

    // ─── Error Helper ─────────────────────────────────────────────────────

    _addError: function(path, message, keyword) {
        this.errors.push({
            field:   path || '(root)',
            message: message,
            keyword: keyword
        });
    },

    type: 'OpenAPISchemaEngine'
};