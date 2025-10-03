module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    require: [
    'steps/**/*.ts',
    'tests/hooks/**/*.ts',
    'tests/setup/**/*.ts'
    ],
    format: ['summary'],
    paths: ['features/**/*.feature'],
    parallel: 0,
    publishQuiet: true
  }
};

