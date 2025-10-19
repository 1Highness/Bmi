export const ClassSchema = {
  name: 'classes',
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['name', 'code', 'instructor', 'schedule', 'createdAt'],
      properties: {
        name: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        code: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        description: {
          bsonType: 'string'
        },
        instructor: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        schedule: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        students: {
          bsonType: 'array',
          items: {
            bsonType: 'objectId'
          }
        },
        createdAt: {
          bsonType: 'date',
          description: 'must be a date and is required'
        }
      }
    }
  }
}