import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '53fc3114a91d46869c67b44b608ae067'
                    }
                    'json-payload-create': {
                        table: 'sys_security_acl'
                        id: '716508b771dc4acda61cb2c09284dd10'
                    }
                    'json-payload-read': {
                        table: 'sys_security_acl'
                        id: '1c7528eff6554d6cb3bdbc2bd0dfdef2'
                    }
                    'json-payload-validate': {
                        table: 'sys_ui_action'
                        id: 'faecd54d41d3423399840d8342ad2408'
                    }
                    'json-payload-write': {
                        table: 'sys_security_acl'
                        id: '8337fd6277484e53bb7f14c69155a703'
                    }
                    'json-schema-create': {
                        table: 'sys_security_acl'
                        id: '91ae10eb1e5647c398495f3984302dc1'
                    }
                    'json-schema-read': {
                        table: 'sys_security_acl'
                        id: 'a7610a4b347b4faaa1f54f79d94957d2'
                    }
                    'json-schema-ref-resolver': {
                        table: 'sys_script_include'
                        id: '9c2341b0082943f2b28568c2f3ae8ab2'
                    }
                    'json-schema-validator': {
                        table: 'sys_script_include'
                        id: 'bf645dec43c14a61a525850373d7a569'
                    }
                    'json-schema-validator-menu': {
                        table: 'sys_app_application'
                        id: '00a4909f08f74aac91166c7d0149fffa'
                    }
                    'json-schema-validator-payloads-module': {
                        table: 'sys_app_module'
                        id: '8654300a28704ae780c5f63acd338faa'
                    }
                    'json-schema-validator-schemas-module': {
                        table: 'sys_app_module'
                        id: '5465167547af44e19b87ebd7e3598dc5'
                    }
                    'json-schema-write': {
                        table: 'sys_security_acl'
                        id: '0d67a814565245b898bf354b464c4303'
                    }
                    'openapi-schema-engine': {
                        table: 'sys_script_include'
                        id: 'ca515c9528434364ae06a96be27fbc53'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '023214f331b74daa8bd2295ee13a4f0d'
                    }
                    'payload-validator': {
                        table: 'sys_script_include'
                        id: '9894fcbd1b2c4978b490980da97e2061'
                    }
                    src_server_ScriptInclude_JSONSchemaValidator_server_js: {
                        table: 'sys_module'
                        id: '50c83821bac54a6f9e7eb9b7dd580585'
                    }
                    src_server_ScriptInclude_OpenAPISchemaEngine_server_js: {
                        table: 'sys_module'
                        id: 'bf012825462d430baf8fe0c3389df94a'
                    }
                    src_server_ScriptInclude_PayloadValidator_server_js: {
                        table: 'sys_module'
                        id: '0be1f764ab96493f8a8e950f47b57843'
                    }
                    src_server_ScriptInclude_SchemaRefResolver_server_js: {
                        table: 'sys_module'
                        id: 'affc3d5cb50244768a0916dbfff92fd3'
                    }
                }
                composite: [
                    {
                        table: 'sys_ui_form'
                        id: '02054c4e2b9f42a6ae6deee9712ee7a0'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0293c8fc4e0a48c3b252453573d541d6'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '04e3c0e83a324568bf34152f683872bd'
                        key: {
                            sys_ui_action: 'faecd54d41d3423399840d8342ad2408'
                            sys_user_role: {
                                id: '7a13f7700408414aa87451e245f005c1'
                                key: {
                                    name: 'x_724654_json_val.validator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '05b1b31104314ccd945e52fc76808570'
                        key: {
                            sys_ui_action: 'faecd54d41d3423399840d8342ad2408'
                            sys_user_role: {
                                id: '3ebce6a298cf483abc39fd35bc8e987b'
                                key: {
                                    name: 'admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '08a9d1a6a8214b26a524f04c76ee7599'
                        key: {
                            sys_ui_section: {
                                id: '5acdd367027245e19b04cb533372241c'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    caption: 'Payload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'json_schema'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '08cf043e4a2a48d9a5877c3057d46bd3'
                        key: {
                            list_id: {
                                id: 'f4884b5833e644ab99a71320245b1ea8'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'validation_date'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '0a8938ffa5fa403086b92cdc604c968c'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            caption: 'Validation result'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0ab1b31e772c4320a9274e0dca4c4b18'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0c3e657575b648e19476ec99e58ffb92'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'schema_path'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '0dbc774a5c8e4c0fb7593e1cf11d71a3'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0f129d51b5694dbdb3f5216be318d975'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_status'
                            value: 'not_validated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '13637c811f57405cba6579b84c563e80'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_status'
                            value: 'invalid'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '1987188dff9d4c248b982410e5d8d2ca'
                        key: {
                            sys_ui_section: {
                                id: 'cfde9eb5178a4604a07b6aecb0ee260d'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    caption: 'Schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'type'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_action_role'
                        id: '1cbac10819544a14b3c9bf738aab8c26'
                        deleted: true
                        key: {
                            sys_ui_action: 'faecd54d41d3423399840d8342ad2408'
                            sys_user_role: {
                                id: 'de6d4b44df714416a00d839b1153da52'
                                key: {
                                    name: 'x_724654_json_val.user'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '1deac27e002b45d49a6f38bc4da59367'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1fe9035bfeb044629c81dc661a162465'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2363f08077e349e49e83cbf875a172d0'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'schema'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '28afe86066a74a4aa9933566fef76322'
                        key: {
                            sys_security_acl: '1c7528eff6554d6cb3bdbc2bd0dfdef2'
                            sys_user_role: {
                                id: '7a13f7700408414aa87451e245f005c1'
                                key: {
                                    name: 'x_724654_json_val.validator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '2c8eb3e486134b639a730042e34406db'
                        key: {
                            sys_ui_form: {
                                id: 'a6cd9dd856784bd8ad05dcfe249e44dc'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: 'cfde9eb5178a4604a07b6aecb0ee260d'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    caption: 'Schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '32df1c4494364852818bb4f8ed1f627f'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3a188c532b864f6e81fe1fe5567dd0e3'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '3c0d06a807d64daeaf7b82282397dabd'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'json_schema'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '41cd3a95a7a1419d8f9393a6715c07f6'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4c48aa32d0a64eb3bd22b415390e9380'
                        key: {
                            sys_ui_section: {
                                id: 'cfde9eb5178a4604a07b6aecb0ee260d'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    caption: 'Schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'json_swagger'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '55b5c737c1b9423f8d376ab374b0211e'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '5acdd367027245e19b04cb533372241c'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            caption: 'Payload'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5e2181c0f3ed4b4fb1ec335dab38a22e'
                        key: {
                            sys_ui_section: {
                                id: '5acdd367027245e19b04cb533372241c'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    caption: 'Payload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '5f24e8a4889f40c3a9a57d824c560e53'
                        key: {
                            sys_ui_section: {
                                id: 'cfde9eb5178a4604a07b6aecb0ee260d'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    caption: 'Schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'schema'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6c3712a9235a494fa72a1ace5206d9fb'
                        key: {
                            sys_security_acl: '0d67a814565245b898bf354b464c4303'
                            sys_user_role: {
                                id: '7a13f7700408414aa87451e245f005c1'
                                key: {
                                    name: 'x_724654_json_val.validator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6e831cfffe5740d88274f6c66413e8dc'
                        key: {
                            sys_security_acl: '716508b771dc4acda61cb2c09284dd10'
                            sys_user_role: {
                                id: '7a13f7700408414aa87451e245f005c1'
                                key: {
                                    name: 'x_724654_json_val.validator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '757c93a996a04695841969af051874a4'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '76caf1d449ef4ee0b63d18c9f1417624'
                        key: {
                            sys_ui_section: {
                                id: '5acdd367027245e19b04cb533372241c'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    caption: 'Payload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'payload'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '780b4a531eb645ed9b706d277681afba'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'type'
                            value: 'swagger'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '787a47cdaee7470b9eaea4891a5ff79b'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'json_schema'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '79e9a2aa481f4148936d01347c40a65b'
                        key: {
                            list_id: {
                                id: '55b5c737c1b9423f8d376ab374b0211e'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '7a13f7700408414aa87451e245f005c1'
                        key: {
                            name: 'x_724654_json_val.validator'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7bbc3fc85d5b496e8d80655f0df5a626'
                        key: {
                            sys_ui_section: {
                                id: 'cfde9eb5178a4604a07b6aecb0ee260d'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    caption: 'Schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'schema_path'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7be604374f5d4006ba4562739a8bf4e9'
                        key: {
                            sys_security_acl: '91ae10eb1e5647c398495f3984302dc1'
                            sys_user_role: {
                                id: '7a13f7700408414aa87451e245f005c1'
                                key: {
                                    name: 'x_724654_json_val.validator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c03ab35c7ec4671a5e57f49e427a626'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '7e5961eb7cec4243af1300e6fd12b6cd'
                        key: {
                            list_id: {
                                id: '55b5c737c1b9423f8d376ab374b0211e'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'schema_path'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7e7342cb62674da7a1c80bc867bf1bb5'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'payload'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '80c0f285d9f044b7871a77721a2023e1'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '826314b9f3ad4034bbe8179aad98c67d'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_errors'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '87bf54c8da04441ab3152ba6c0c36a35'
                        key: {
                            list_id: {
                                id: 'f4884b5833e644ab99a71320245b1ea8'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'json_schema'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '897d924ce3744edf944398be258030d1'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '89a0665bc27b48b985dc81e539b57937'
                        key: {
                            sys_ui_section: {
                                id: '0a8938ffa5fa403086b92cdc604c968c'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    caption: 'Validation result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'validation_date'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9118f6ac824b40658a6fc84cfb905026'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'type'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '92bef46820c345b3be4dc0edf128723a'
                        key: {
                            sys_security_acl: 'a7610a4b347b4faaa1f54f79d94957d2'
                            sys_user_role: {
                                id: '7a13f7700408414aa87451e245f005c1'
                                key: {
                                    name: 'x_724654_json_val.validator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '932b7b4982a746a3a78b1a47b4508ea4'
                        key: {
                            sys_ui_section: {
                                id: 'cfde9eb5178a4604a07b6aecb0ee260d'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    caption: 'Schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'name'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '93de9e07871b4aa8b6bfd121643fbd5c'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9af0e481060a45faa112450e32194eaf'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_errors'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'a1602496ec93465a935acef9f3136eba'
                        key: {
                            sys_ui_form: {
                                id: '02054c4e2b9f42a6ae6deee9712ee7a0'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '0a8938ffa5fa403086b92cdc604c968c'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    caption: 'Validation result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a47cc8975db441169445337995a660fd'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'payload'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: 'a6cd9dd856784bd8ad05dcfe249e44dc'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b64d4e91871e4cde9d2ffd4668a3fb75'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b7d04c6a6ec54e3f93fa3be32d26f5c2'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'json_swagger'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bd2cd04300724c8990cb8c770556dcc9'
                        key: {
                            list_id: {
                                id: 'f4884b5833e644ab99a71320245b1ea8'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'validation_status'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: 'be4b5c2434a54858a34f7f4e23ead939'
                        key: {
                            sys_ui_form: {
                                id: '02054c4e2b9f42a6ae6deee9712ee7a0'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '5acdd367027245e19b04cb533372241c'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    caption: 'Payload'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'c688a3d5871744da9ceb65ee96f8f69c'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'cd58c57a72a0436ab4d58d1340cbfdc4'
                        key: {
                            sys_ui_section: {
                                id: '0a8938ffa5fa403086b92cdc604c968c'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    caption: 'Validation result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'validation_status'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'cfde9eb5178a4604a07b6aecb0ee260d'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            caption: 'Schema'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd26b72ce9ed24ed59d8f6675130c72b7'
                        key: {
                            list_id: {
                                id: '55b5c737c1b9423f8d376ab374b0211e'
                                key: {
                                    name: 'x_724654_json_val_json_schema'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd9652b9e7d7745e8aa3bc53b0f3514a7'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'db5459108738400997e702774cfb8e5a'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'json_swagger'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'dc00ccd3011e40918a4ad4b10bbb9483'
                        key: {
                            sys_ui_section: {
                                id: '0a8938ffa5fa403086b92cdc604c968c'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    caption: 'Validation result'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'validation_errors'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'de14d9add5b449688d81ca34d3c999ef'
                        key: {
                            list_id: {
                                id: 'f4884b5833e644ab99a71320245b1ea8'
                                key: {
                                    name: 'x_724654_json_val_json_payloads'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'name'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'de6f967409f2449583f6ed3c7d6f3319'
                        key: {
                            sys_security_acl: '8337fd6277484e53bb7f14c69155a703'
                            sys_user_role: {
                                id: '7a13f7700408414aa87451e245f005c1'
                                key: {
                                    name: 'x_724654_json_val.validator'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ded75063d3b9487fb096ac97301bedca'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_status'
                            value: 'valid'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e3f3d2e94a324047bced7209e6346069'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'type'
                            value: 'schema'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'ea5c2549b5154c2990821335f45dc967'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb972ba352ef4751adf551427d157017'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'validation_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ec531235dfc149a0baca12a36e7b982b'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'schema_path'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f1b8b45617e74a2da54bf8ef86081261'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'f4884b5833e644ab99a71320245b1ea8'
                        key: {
                            name: 'x_724654_json_val_json_payloads'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'f4bbf0f70fd84143aff7c57ce0de3d01'
                        key: {
                            name: 'x_724654_json_val_json_schema'
                            element: 'schema'
                        }
                    },
                ]
            }
        }
    }
}
