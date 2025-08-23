module.exports = {
  env: {
    browser: true,
    es2020: true,
    node: true,
    jquery: true
  },
  extends: [
    'eslint:recommended'
  ],
  parserOptions: {
    ecmaVersion: 2020,
    sourceType: 'module'
  },
  globals: {
    // PWA globals
    workbox: 'readonly',
    
    // Service Worker globals
    self: 'readonly',
    clients: 'readonly',
    caches: 'readonly',
    fetch: 'readonly',
    
    // Browser APIs
    localStorage: 'readonly',
    sessionStorage: 'readonly',
    indexedDB: 'readonly',
    
    // Custom globals
    BlueBadgeApp: 'readonly',
    tempMailManager: 'readonly',
    dnsChecker: 'readonly',
    websiteOptimizer: 'readonly',
    emailGenerator: 'readonly',
    complaintGenerator: 'readonly',
    verificationManager: 'readonly',
    merchantCenterManager: 'readonly',
    documentsManager: 'readonly',
    monitoringManager: 'readonly'
  },
  rules: {
    // Error prevention
    'no-console': 'warn',
    'no-debugger': 'error',
    'no-alert': 'warn',
    
    // Code quality
    'prefer-const': 'error',
    'no-var': 'error',
    'no-unused-vars': ['warn', { 'argsIgnorePattern': '^_' }],
    'no-undef': 'error',
    
    // Best practices
    'eqeqeq': ['error', 'always'],
    'curly': ['error', 'all'],
    'no-eval': 'error',
    'no-implied-eval': 'error',
    'no-new-func': 'error',
    
    // ES6+
    'arrow-spacing': 'error',
    'no-duplicate-imports': 'error',
    'prefer-template': 'error',
    'template-curly-spacing': 'error',
    
    // Code style
    'indent': ['error', 2, { 'SwitchCase': 1 }],
    'quotes': ['error', 'single', { 'avoidEscape': true }],
    'semi': ['error', 'always'],
    'comma-dangle': ['error', 'never'],
    'no-trailing-spaces': 'error',
    'eol-last': 'error',
    
    // PWA specific
    'no-restricted-globals': [
      'error',
      {
        name: 'event',
        message: 'Use the parameter instead.'
      }
    ]
  },
  overrides: [
    {
      files: ['sw.js', '**/sw.js'],
      env: {
        serviceworker: true
      },
      globals: {
        importScripts: 'readonly',
        addEventListener: 'readonly',
        removeEventListener: 'readonly',
        dispatchEvent: 'readonly'
      }
    },
    {
      files: ['*.html'],
      env: {
        browser: true
      },
      parserOptions: {
        ecmaVersion: 2020,
        sourceType: 'script'
      }
    }
  ]
};