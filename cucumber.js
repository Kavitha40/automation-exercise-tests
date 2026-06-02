module.exports = {
  default: {
    requireModule: ['ts-node/register'],
    paths: [
      "features/**/*.feature"
    ],
    require: [
      "Steps/**/*.ts",
      "support/**/*.ts"
    ],
    publishQuiet: true
  }
};
