/**
 * @ai-generated
 * tool    : GitHub Copilot
 * model   : GPT-5
 * date    : 2026-12-07
 * author  : Sonu Gupta
 */
import { UiAction } from '@servicenow/sdk/core'
import { validatorRole } from '../security/roles-acls.now'

UiAction({
    $id: Now.ID['json-payload-validate'],
    table: 'x_724654_json_val_json_payloads',
    name: 'Validate Payload',
    actionName: 'validate_payload',
    active: true,
    showInsert: false,
    showUpdate: true,
    form: { showButton: true, style: 'primary' },
    roles: [validatorRole, 'admin'],
    order: 100,
    script: `var validator = new PayloadValidator();
var result = validator.validateAndUpdate(current);
current.update();
action.setRedirectURL(current);

if (result.valid) {
    gs.addInfoMessage('Validation successful: the payload is valid.');
} else {
    var lines = ['Validation failed with ' + result.errors.length + ' error(s):'];
    for (var i = 0; i < result.errors.length; i++) {
        var error = result.errors[i];
        lines.push((i + 1) + '. [' + error.field + '] ' + error.message);
    }
    gs.addErrorMessage(lines.join('\\n'));
}`,
})
