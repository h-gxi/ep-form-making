module.exports = {
  parser: 'vue-eslint-parser',
  parserOptions: {
    ecmaVersion: 12,
    parser: '@typescript-eslint/parser',
    sourceType: 'module',
    ecmaFeatures: {
      jsx: true,
      tsx: true
    }
  },
  env: {
    browser: true,
    node: true,
    es2021: true
  },
  plugins: [
    'vue',
    '@typescript-eslint'
  ],
  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended',
    'plugin:vue/vue3-recommended'
  ],
  // https://eslint.vuejs.org/rules/
  // https://eslint.org/docs/rules/
  rules: {
    'vue/multi-word-component-names': ['error', {
      'ignores': ['index']
    }],
    // 禁止在组件上使用的v-model上使用自定义修饰符
    'vue/no-custom-modifiers-on-v-model': 2,
    // 禁止向模板添加多个根节点
    'vue/no-multiple-template-root': 0,
    // 禁用key属性on<template v-for>
    'vue/no-v-for-template-key': 0,
    // 不允许v-model在自定义组件中添加参数
    'vue/no-v-model-argument': 2,
    // .sync在v-bind指令上强制使用有效的修饰符
    'vue/valid-v-bind-sync': 2,
    // 强制每行的最大属性数
    'vue/max-attributes-per-line': ['error', {
      'singleline': {
        'max': 10
      },
      'multiline': {
        'max': 1
      }
    }],
    // 在单行元素的内容之前和之后需要换行
    'vue/singleline-html-element-content-newline': 'off',
    // 禁止使用v-html防止XSS攻击
    // 'vue/no-v-html': 'off',
    // 在对象和类中强制执行getter / setter 同时出现
    'accessor-pairs': 2,
    // 在箭头功能的箭头之前/之后需要空格（箭头间距）
    'arrow-spacing': [2, {
      before: true,
      after: true
    }],
    // 代码块间距，代码块内部前后需要一个或多个空格
    'block-spacing': [2, 'always'],
    // 此规则对块强制使用一致的花括号样式，允许单行样式
    'brace-style': [2, '1tbs', {
      allowSingleLine: true
    }],
    // 对属性名称强制使用驼峰样式
    camelcase: [0, {
      properties: 'always'
    }],
    // 要求或禁止尾随逗号
    'comma-dangle': [2, 'never'],
    // 逗号之间的间距，不允许在逗号前加空格，在逗号后需要一个或多个空格
    'comma-spacing': [2, {
      before: false,
      after: true
    }],
    // 在数组元素，对象属性或变量声明的同一行之后和同一行需要逗号
    'comma-style': [2, 'last'],
    // 在多行时禁止省略花括号
    curly: [2, 'multi-line'],
    // 点位置，成员表达式中的点应与属性部分在同一行
    'dot-location': [2, 'property'],
    // 强制文件以换行符（LF）结尾
    'eol-last': 2,
    // 强制使用===或!==判断
    eqeqeq: ['error', 'always', { null: 'ignore' }],
    // ES6新型函数生成器，*周围加空格
    'generator-star-spacing': [2, {
      before: true,
      after: true
    }],
    // 强制执行回调错误处理
    'handle-callback-err': [2, '^(err|error)$'],
    // 强制缩进样式
    indent: [2, 2, {
      SwitchCase: 1
    }],
    // 强制不包含单引号的所有JSX属性值强制使用单引号
    'jsx-quotes': [2, 'prefer-single'],
    // 对象文字属性中的键和值之间强制保持一致的间距
    'key-spacing': [2, {
      beforeColon: false,
      afterColon: true
    }],
    // 关键字前后至少需要一个空格
    'keyword-spacing': [2, {
      before: true,
      after: true
    }],
    // 要求构造函数名称以大写字母开头
    'new-cap': [2, {
      newIsCap: true,
      capIsNew: false
    }],
    // 在没有参数的新构造函数之后强制使用括号
    'new-parens': 2,
    'no-array-constructor': 2,
    'no-caller': 2,
    'no-class-assign': 2,
    'no-cond-assign': 2,
    'no-const-assign': 2,
    'no-control-regex': 0,
    'no-delete-var': 2,
    'no-dupe-args': 2,
    'no-dupe-class-members': 2,
    'no-dupe-keys': 2,
    'no-duplicate-case': 2,
    'no-empty-character-class': 2,
    'no-empty-pattern': 2,
    'no-eval': 2,
    'no-ex-assign': 2,
    'no-extend-native': 2,
    'no-extra-bind': 2,
    'no-extra-boolean-cast': 2,
    'no-extra-parens': [2, 'functions'],
    'no-fallthrough': 2,
    'no-floating-decimal': 2,
    'no-func-assign': 2,
    'no-implied-eval': 2,
    'no-inner-declarations': [2, 'functions'],
    'no-invalid-regexp': 2,
    'no-irregular-whitespace': 2,
    'no-iterator': 2,
    'no-label-var': 2,
    'no-labels': [2, {
      allowLoop: false,
      allowSwitch: false
    }],
    'no-lone-blocks': 2,
    'no-mixed-spaces-and-tabs': 2,
    'no-multi-spaces': 2,
    'no-multi-str': 2,
    'no-multiple-empty-lines': [2, {
      max: 1
    }],
    'no-native-reassign': 2,
    'no-negated-in-lhs': 2,
    'no-new-object': 2,
    'no-new-require': 2,
    'no-new-symbol': 2,
    'no-new-wrappers': 2,
    'no-obj-calls': 2,
    'no-octal': 2,
    'no-octal-escape': 2,
    'no-path-concat': 2,
    'no-proto': 2,
    'no-redeclare': 2,
    'no-regex-spaces': 2,
    'no-return-assign': [2, 'except-parens'],
    'no-self-assign': 2,
    'no-self-compare': 2,
    'no-sequences': 2,
    'no-shadow-restricted-names': 2,
    'no-spaced-func': 2,
    'no-sparse-arrays': 2,
    'no-this-before-super': 2,
    'no-throw-literal': 2,
    'no-trailing-spaces': 2,
    'no-undef-init': 2,
    'no-unexpected-multiline': 2,
    'no-unmodified-loop-condition': 2,
    'no-unneeded-ternary': [2, {
      defaultAssignment: false
    }],
    'no-unreachable': 2,
    'no-unsafe-finally': 2,
    // https://github.com/vuejs/eslint-plugin-vue/issues/1248
    'no-unused-vars': 0,
    'no-useless-call': 2,
    'no-useless-computed-key': 2,
    'no-useless-constructor': 2,
    'no-useless-escape': 0,
    'no-whitespace-before-property': 2,
    'no-with': 2,
    'one-var': [2, {
      initialized: 'never'
    }],
    'operator-linebreak': [2, 'after', {
      overrides: {
        '?': 'before',
        ':': 'before'
      }
    }],
    'padded-blocks': [2, 'never'],
    quotes: [2, 'single', {
      avoidEscape: true,
      allowTemplateLiterals: true
    }],
    semi: [2, 'never'],
    'semi-spacing': [2, {
      before: false,
      after: true
    }],
    'space-before-blocks': [2, 'always'],
    'space-before-function-paren': [2, 'never'],
    'space-in-parens': [2, 'never'],
    'space-infix-ops': 2,
    'space-unary-ops': [2, {
      words: true,
      nonwords: false
    }],
    'spaced-comment': [2, 'always', {
      markers: ['global', 'globals', 'eslint', 'eslint-disable', '*package', '!', ',']
    }],
    'template-curly-spacing': [2, 'never'],
    'use-isnan': 2,
    'valid-typeof': 2,
    'wrap-iife': [2, 'any'],
    'yield-star-spacing': [2, 'both'],
    yoda: [2, 'never'],
    'prefer-const': 2,
    'no-debugger': process.env.NODE_ENV === 'production' ? 2 : 0,
    'object-curly-spacing': [2, 'always', {
      objectsInObjects: false
    }],
    'array-bracket-spacing': [2, 'never'],
    '@typescript-eslint/no-explicit-any': 'off',
    '@typescript-eslint/explicit-module-boundary-types': 'off'
  },
  globals: {
    $http: 'readonly',
    $api: 'readonly'
  }
}
