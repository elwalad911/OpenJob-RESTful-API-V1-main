const { userSchema } = require('./user-schema');
const { loginSchema, refreshTokenSchema } = require('./authentication-schema');
const { companySchema } = require('./company-schema');
const { categorySchema } = require('./category-schema');
const { jobSchema } = require('./job-schema');
const { applicationSchema, applicationUpdateSchema } = require('./application-schema');

module.exports = {
  userSchema,
  loginSchema,
  refreshTokenSchema,
  companySchema,
  categorySchema,
  jobSchema,
  applicationSchema,
  applicationUpdateSchema,
};
