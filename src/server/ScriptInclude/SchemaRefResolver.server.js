/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
var SchemaRefResolver = Class.create();
SchemaRefResolver.prototype = {

    initialize: function(fullSpec) {
        if (!fullSpec || typeof fullSpec !== 'object') {
            throw new Error('OpenAPI specification must be a parsed object.');
        }
        this.fullSpec = fullSpec;
    },

    resolve: function(schemaRef) {
        var ref = String(schemaRef || '');
        if (ref.indexOf('#/') !== 0) {
            throw new Error('Only local JSON Pointer references are supported: ' + ref);
        }

        var segments = ref.substring(2).split('/');
        var cursor = this.fullSpec;
        for (var i = 0; i < segments.length; i++) {
            var segment = this._decodePointerSegment(segments[i]);
            if (cursor === null || cursor === undefined ||
                (typeof cursor !== 'object' && typeof cursor !== 'string') ||
                !Object.prototype.hasOwnProperty.call(cursor, segment)) {
                throw new Error('Schema reference not found: ' + ref);
            }
            cursor = cursor[segment];
        }

        if (typeof cursor !== 'object' && typeof cursor !== 'boolean') {
            throw new Error('Schema reference does not resolve to a schema object: ' + ref);
        }
        return cursor;
    },

    expand: function(schema) {
        if (!schema || typeof schema !== 'object' || Array.isArray(schema)) {
            return schema;
        }

        var expanded = schema;
        var seen = {};
        for (var depth = 0; expanded.$ref; depth++) {
            if (depth >= 64) {
                throw new Error('Reference chain exceeds the maximum supported depth.');
            }
            var ref = String(expanded.$ref);
            if (seen[ref]) {
                throw new Error('Circular reference chain detected at ' + ref);
            }
            seen[ref] = true;

            var target = this.resolve(ref);
            if (target === false) {
                return false;
            }
            var merged = {};
            if (target && typeof target === 'object') {
                for (var key in target) {
                    if (Object.prototype.hasOwnProperty.call(target, key)) {
                        merged[key] = target[key];
                    }
                }
            }
            for (var sibling in expanded) {
                if (sibling !== '$ref' && Object.prototype.hasOwnProperty.call(expanded, sibling)) {
                    merged[sibling] = expanded[sibling];
                }
            }
            expanded = merged;
        }
        return expanded;
    },

    _decodePointerSegment: function(segment) {
        try {
            return decodeURIComponent(segment).replace(/~1/g, '/').replace(/~0/g, '~');
        } catch (e) {
            throw new Error('Invalid URI encoding in JSON Pointer segment: ' + segment);
        }
    },

    type: 'SchemaRefResolver'
};
