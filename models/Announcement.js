export const AnnouncementSchema = {
  name: 'announcements',
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['title', 'content', 'author', 'createdAt'],
      properties: {
        title: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        content: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        author: {
          bsonType: 'string',
          description: 'must be a string and is required'
        },
        category: {
          enum: ['general', 'school', 'church', 'cell'],
          description: 'must be a string'
        },
        priority: {
          enum: ['low', 'medium', 'high'],
          description: 'must be a string'
        },
        createdAt: {
          bsonType: 'date',
          description: 'must be a date and is required'
        },
        updatedAt: {
          bsonType: 'date'
        }
      }
    }
  }
}