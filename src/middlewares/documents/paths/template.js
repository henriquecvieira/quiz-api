export default {
    '/flow/api/template': {
        post: {
            summary: 'Create template',
            description: 'Create template',
            tags: ['template'],
            consumes: ['application/json'],
            produces: ['application/json'],
            parameters: [
                {
                    in: 'body',
                    name: 'body',
                    description: 'Create a new template',
                    required: true,
                    schema: {
                        type: 'object',
                        required: ['type', 'fileId', 'name'],
                        properties: {
                            type: { 
                                type: 'string',
                                enum: ['DOCX', 'PPTX', 'XLSX', 'PDF' ]
                            },
                            fileId: { 
                                type: 'string' 
                            },
                            name: { 
                                type: 'string' 
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Create template successfully',
                    schema: {
                        type: 'object',
                        properties: {
                            success: {
                                type: 'boolean',
                            }
                        }
                    }
                },
                400: {
                    description: 'Invalid parameters.'
                },
                409: {
                    description: 'template already exists.'
                },
                500: {
                    description: 'Internal server error.'
                }
            }
        },
        get: {
            summary: 'Search template',
            description: 'Retrieve a list of template with optional filters',
            tags: ['template'],
            parameters: [
                {
                    name: 'id',
                    in: 'query',
                    description: 'ULID identificador da tarefa (26 caracteres)',
                    required: false,
                    type: 'string',
                    pattern: '^[0-7][0-9A-HJKMNP-TV-Z]{25}$'
                },
                {
                    name: 'type',
                    in: 'query',
                    description: 'Tipo da template',
                    required: false,
                    type: 'string',
                    enum: ['DOCX', 'PPTX', 'XLSX', 'PDF' ]
                },
                {
                    name: 'fileId',
                    in: 'query',
                    description: 'ULID do centro de custo (26 caracteres)',
                    required: false,
                    type: 'string',
                    pattern: '^[0-7][0-9A-HJKMNP-TV-Z]{25}$'
                },
                {
                    name: 'page',
                    in: 'query',
                    description: 'Número da página para paginação (padrão: 1)',
                    required: false,
                    type: 'integer',
                    format: 'int32'
                },
                {
                    name: 'limit',
                    in: 'query',
                    description: 'Número de registros por página (padrão: 10)',
                    required: false,
                    type: 'integer',
                    format: 'int32'
                }
            ],
            responses: {
                200: {
                    description: 'Search executed successfully',
                    schema: {
                        type: 'object',
                        properties: {
                            page: { type: 'integer' },
                            limit: { type: 'integer' },
                            total: { type: 'integer' },
                            results: {
                                type: 'array',
                                items: {
                                    type: 'object',
                                    properties: {
                                        type: { 
                                            type: 'string',
                                            enum: ['DOCX', 'PPTX', 'XLSX', 'PDF' ]
                                        },
                                        fileId: { 
                                            type: 'string' 
                                        },
                                        name: { 
                                            type: 'string' 
                                        }
                                    }
                                }
                            }
                        }
                    }
                },
                400: {
                    description: 'Invalid parameters.'
                },
                404: {
                    description: 'No template found'
                },
                500: {
                    description: 'Internal server error.'
                }
            }
        }
    },
    '/flow/api/template/{id}': {
        delete: {
            summary: 'Delete template',
            description: 'Deletes a template by its ID',
            tags: ['template'],
            parameters: [
                {
                    name: 'id',
                    in: 'path',
                    description: 'ID of the template to delete',
                    required: true,
                    type: 'string'
                }
            ],
            responses: {
                200: {
                    description: 'template deleted successfully'
                },
                404: {
                    description: 'template not found'
                },
                500: {
                    description: 'Internal server error.'
                }
            }
        },
        put: {
            summary: 'Update template',
            description: 'Update template',
            tags: ['template'],
            consumes: ['application/json'],
            produces: ['application/json'],
            parameters: [
                {
                    name: 'id',
                    in: 'path',
                    description: 'ID of the template to update',
                    required: true,
                    type: 'string'
                },
                {
                    in: 'body',
                    name: 'body',
                    description: 'Update template',
                    required: true,
                    schema: {
                        type: 'object',
                        properties: {
                            type: { 
                                type: 'string',
                                enum: ['DOCX', 'PPTX', 'XLSX', 'PDF' ]
                            },
                            fileId: { 
                                type: 'string' 
                            },
                            name: { 
                                type: 'string' 
                            }
                        }
                    }
                }
            ],
            responses: {
                200: {
                    description: 'Update template successfully',
                    schema: {
                        type: 'object',
                        properties: {
                            success: {
                                type: 'boolean',
                            }
                        }
                    }
                },
                400: {
                    description: 'Invalid parameters.'
                },
                409: {
                    description: 'template already not exists.'
                },
                500: {
                    description: 'Internal server error.'
                }
            }
        }
    }
}
