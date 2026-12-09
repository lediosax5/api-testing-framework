const getHealthSchema = require('../../../../schemas/hostel/health/get-health.schema');

module.exports = [
  {
    description: 'Returns the service health status',
    statusCode: 200,
    schema: getHealthSchema,
  },
];
