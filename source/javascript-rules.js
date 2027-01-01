import {restrictedImports} from './restricted-imports.js';

export const javascriptRules = {
	'@stylistic/comma-dangle': [
		'error',
		'always-multiline',
	],
	'for-direction': 'error',
	'getter-return': 'error',
	'no-async-promise-executor': 'error',
	'no-await-in-loop': 'error',
	'no-compare-neg-zero': 'error',
	'no-cond-assign': 'error',
	'no-constant-condition': 'error',
	'no-control-regex': 'error',
	'no-debugger': 'error',
	'no-dupe-args': 'error',
	'no-dupe-else-if': 'error',
	'no-dupe-keys': 'error',
	'no-duplicate-case': 'error',
	// Disabled in favor of `import-x/no-duplicates` which has better TypeScript support.
	// 'no-duplicate-imports': 'error',
	'no-empty-character-class': 'error',
	'no-empty': [
		'error',
		{
			allowEmptyCatch: true,
		},
	],
	'no-empty-static-block': 'error',
	'no-ex-assign': 'error',
	'no-extra-boolean-cast': 'error',
	// Disabled because of https://github.com/xojs/eslint-config-xo/pull/87
	// 'no-extra-boolean-cast': [
	// 	'error',
	// 	{
	// 		enforceForInnerExpressions: true
	// 	},
	// ],
	// Disabled because of https://github.com/eslint/eslint/issues/6028
	// '@stylistic/no-extra-parens': [
	// 	'error',
	// 	'all',
	// 	{
	// 		conditionalAssign: false,
	// 		nestedBinaryExpressions: false,
	// 		ignoreJSX: 'multi-line'
	// 	}
	// ],
	'@stylistic/no-extra-semi': 'error',
	'no-func-assign': 'error',
	'no-import-assign': 'error',
	'no-inner-declarations': 'error',
	'no-invalid-regexp': 'error',
	'no-irregular-whitespace': 'error',
	'no-loss-of-precision': 'error',
	'no-misleading-character-class': 'error',
	'no-obj-calls': 'error',
	'no-promise-executor-return': 'error',
	'no-prototype-builtins': 'error',
	'no-regex-spaces': 'error',
	'no-setter-return': 'error',
	'no-sparse-arrays': 'error',
	'no-template-curly-in-string': 'error',
	'no-unreachable': 'error',
	'no-unreachable-loop': 'error',
	'no-unsafe-finally': 'error',
	'no-unsafe-negation': [
		'error',
		{
			enforceForOrderingRelations: true,
		},
	],
	'no-unsafe-optional-chaining': [
		'error',
		{
			disallowArithmeticOperators: true,
		},
	],
	'no-unused-private-class-members': 'error',
	'no-useless-backreference': 'error',
	'use-isnan': 'error',
	'valid-typeof': [
		'error',
		{
			requireStringLiterals: false,
		},
	],
	'no-unexpected-multiline': 'error',
	'accessor-pairs': [
		'error',
		{
			enforceForClassMembers: true,
		},
	],
	'array-callback-return': [
		'error',
		{
			allowImplicit: true,
		},
	],
	'block-scoped-var': 'error',
	complexity: 'warn',
	curly: 'error',
	'default-case': 'error',
	'default-case-last': 'error',
	'dot-notation': 'error',
	'@stylistic/curly-newline': [
		'error',
		{
			consistent: true,
		},
	],
	'@stylistic/dot-location': [
		'error',
		'property',
	],
	eqeqeq: 'error',
	'grouped-accessor-pairs': [
		'error',
		'getBeforeSet',
	],
	'guard-for-in': 'error',
	'no-alert': 'error',
	'no-caller': 'error',
	'no-case-declarations': 'error',
	'no-constructor-return': 'error',
	'no-else-return': [
		'error',
		{
			allowElseIf: false,
		},
	],
	'no-empty-pattern': 'error',
	'no-eq-null': 'error',
	'no-eval': 'error',
	'no-extend-native': 'error',
	'no-extra-bind': 'error',
	'no-extra-label': 'error',
	'no-fallthrough': 'error',
	'@stylistic/no-floating-decimal': 'error',
	'no-global-assign': 'error',
	'no-implicit-coercion': 'error',
	'no-implicit-globals': 'error',
	'no-implied-eval': 'error',
	'no-iterator': 'error',
	'no-labels': 'error',
	'no-loop-func': 'error',
	'no-lone-blocks': 'error',
	'@stylistic/no-multi-spaces': 'error',
	'no-multi-str': 'error',
	'no-new-func': 'error',
	'no-new-wrappers': 'error',
	'no-nonoctal-decimal-escape': 'error',
	'no-object-constructor': 'error',
	'no-new': 'error',
	'no-octal-escape': 'error',
	'no-octal': 'error',
	'no-proto': 'error',
	'no-redeclare': 'error',
	'no-return-assign': [
		'error',
		'always',
	],
	'no-script-url': 'error',
	'no-self-assign': [
		'error',
		{
			props: true,
		},
	],
	'no-self-compare': 'error',
	'no-sequences': [
		'error',
		{
			allowInParentheses: false,
		},
	],
	'no-throw-literal': 'error',
	'no-unmodified-loop-condition': 'error',
	'no-unused-expressions': [
		'error',
		{
			enforceForJSX: true,
		},
	],
	'no-unused-labels': 'error',
	'no-useless-assignment': 'error',
	'no-useless-call': 'error',
	'no-useless-catch': 'error',
	'no-useless-concat': 'error',
	'no-useless-escape': 'error',
	'no-useless-return': 'error',
	'no-void': [
		'error',
		{
			allowAsStatement: true, // To allow `void promise.then(…)`, which `unicorn/prefer-await` accepts and suggests.
		},
	],
	'no-warning-comments': 'warn',
	'no-with': 'error',

	// Disabled for now as Firefox doesn't support named capture groups and I'm tired of getting issues about the use of named capture groups...
	// 'prefer-named-capture-group': 'error'

	'prefer-promise-reject-errors': [
		'error',
		{
			allowEmptyReject: true,
		},
	],
	'prefer-regex-literals': [
		'error',
		{
			disallowRedundantWrapping: true,
		},
	],
	radix: 'error',
	'require-unicode-regexp': [
		'error',
		{
			requireFlag: 'v',
		},
	],
	'@stylistic/wrap-iife': [
		'error',
		'inside',
		{
			functionPrototypeMethods: true,
		},
	],
	yoda: 'error',
	'no-delete-var': 'error',
	'no-label-var': 'error',
	'no-shadow': [
		'error',
		{
			ignoreOnInitialization: true,
		},
	],
	'no-shadow-restricted-names': 'error',
	'no-undef-init': 'error',
	'no-undef': [
		'error',
		{
			typeof: true,
		},
	],
	'no-unused-vars': [
		'error',
		{
			vars: 'all',
			varsIgnorePattern: /^_/v.source,
			args: 'after-used',
			ignoreRestSiblings: true,
			argsIgnorePattern: /^_/v.source,
			caughtErrors: 'all',
			caughtErrorsIgnorePattern: /^_$/v.source,
		},
	],
	'no-restricted-imports': ['error', ...restrictedImports],
	// Only checks `[]` and `{}` lists. Not checked:
	// - `()` (arguments and parameters): It requires the `)` on the last line of a multi-line callback (`items.some(item =>\n\ta\n\t&& b)`), but XO puts it on its own line after a trailing comma.
	// - `<>` (generics): Long nested generic types are often wrapped in ways the rule does not allow.
	// TODO: Try to check `()` lists again when the rule supports this style.
	'@stylistic/list-style': [
		'error',
		{
			singleLine: {
				spacing: 'never',
			},
			overrides: {
				// The rule defaults to spaces inside `{}`.
				'{}': {
					singleLine: {
						spacing: 'never',
					},
				},
				'()': 'off',
				'<>': 'off',
				// Four or more items go on separate lines.
				ObjectExpression: {
					singleLine: {
						maxItems: 3,
					},
				},
				ImportDeclaration: {
					singleLine: {
						maxItems: 3,
					},
				},
				ExportNamedDeclaration: {
					singleLine: {
						maxItems: 3,
					},
				},
			},
		},
	],
	'@stylistic/brace-style': [
		'error',
		'1tbs',
		{
			allowSingleLine: true,
		},
	],
	camelcase: [
		'error',
		{
			properties: 'always',
		},
	],
	'capitalized-comments': [
		'error',
		'always',
		{
			// You can also ignore this rule by wrapping the first word in quotes.
			// c8 => https://github.com/bcoe/c8
			// `\w{1,40}[-:]ignore` covers any tool's `*-ignore`/`*:ignore` directive (e.g. `prettier-ignore`, `biome-ignore`, `svelte-ignore`, `codespell:ignore`) so tools don't need to be added individually. The length is bounded to avoid a super-linear-runtime warning.
			// JS/TS code keywords at the start of a comment prevent incorrectly capitalizing commented-out code (e.g. `// const a = 'b'` → `// Const a = 'b'`). ESLint wraps ignorePattern with `^\s*(?:…)` so no `^` is needed here.
			ignorePattern: [
				/pragma|\w{1,40}[\-:]ignore|ignore|webpack\w+:|c8|v8|type-coverage:/v,
				/const |let |var |import |export |function |class |if \(|for \(|while \(|switch \(/v,
			].map(r => r.source).join('|'),
			ignoreInlineComments: true,
			ignoreConsecutiveComments: true,
		},
	],
	'@stylistic/comma-spacing': [
		'error',
		{
			before: false,
			after: true,
		},
	],
	'@stylistic/comma-style': [
		'error',
		'last',
	],
	'@stylistic/computed-property-spacing': [
		'error',
		'never',
		{
			enforceForClassMembers: true,
		},
	],
	'@stylistic/eol-last': 'error',
	'@stylistic/function-call-spacing': [
		'error',
		'never',
	],
	'func-name-matching': [
		'error',
		{
			considerPropertyDescriptor: true,
		},
	],
	'func-names': [
		'error',
		'never',
	],
	'@stylistic/indent': [
		'error',
		'tab',
		{
			SwitchCase: 1,
		},
	],
	'@stylistic/jsx-quotes': [
		'error',
		'prefer-single',
	],
	'@stylistic/key-spacing': [
		'error',
		{
			beforeColon: false,
			afterColon: true,
		},
	],
	'@stylistic/keyword-spacing': 'error',
	'@stylistic/linebreak-style': [
		process.platform === 'win32' ? 'off' : 'error', // eslint-disable-line n/prefer-global/process -- Only checking the OS
		'unix',
	],
	'@stylistic/lines-between-class-members': [
		'error',
		{
			enforce: [
				{
					blankLine: 'always',
					prev: '*',
					next: 'method',
				},
				{
					blankLine: 'always',
					prev: 'method',
					next: 'field',
				},
				{
					blankLine: 'never',
					prev: 'field',
					next: 'field',
				},
			],
		},
	],
	// Disabled in favor of the autofixable `unicorn/logical-assignment-operators` (configured in `plugins-rules.js`), which `eslint-plugin-unicorn`'s recommended config already sets and which disables this native rule.
	// 'logical-assignment-operators': [
	// 	'error',
	// 	'always',
	// 	{
	// 		enforceForIfStatements: true,
	// 	},
	// ],
	'max-depth': 'warn',
	'@stylistic/max-len': [
		'warn',
		{
			code: 200,
			ignoreComments: true,
			ignoreUrls: true,
		},
	],
	'max-lines': [
		'warn',
		{
			max: 1500,
			skipComments: true,
		},
	],
	'max-nested-callbacks': [
		'warn',
		4,
	],
	'max-params': [
		'warn',
		{
			max: 4,
		},
	],
	'@stylistic/max-statements-per-line': 'error',
	'new-cap': [
		'error',
		{
			newIsCap: true,
			capIsNew: true,
		},
	],
	'@stylistic/multiline-ternary': [
		'error',
		'always-multiline',
	],
	'@stylistic/new-parens': 'error',
	'no-array-constructor': 'error',
	'no-bitwise': 'error',
	'no-lonely-if': 'error',
	'@stylistic/no-mixed-operators': [
		'error',
		{
			groups: [
				['+', '-', '*', '/', '%', '**', '??'],
				['&', '|', '^', '~', '<<', '>>', '>>>', '??'],
				['==', '!=', '===', '!==', '>', '>=', '<', '<=', '??'],
				['&&', '||', '??'],
				['in', 'instanceof', '??'],
			],
		},
	],
	'@stylistic/no-mixed-spaces-and-tabs': 'error',
	'no-multi-assign': 'error',
	'@stylistic/no-multiple-empty-lines': [
		'error',
		{
			max: 1,
		},
	],
	// Disabled in favor of the autofixable `unicorn/no-negated-condition`, which `eslint-plugin-unicorn`'s recommended config already sets and which disables this native rule.
	// 'no-negated-condition': 'error',
	'@stylistic/no-whitespace-before-property': 'error',
	'@stylistic/no-trailing-spaces': 'error',
	'no-unneeded-ternary': 'error',
	'one-var': [
		'error',
		'never',
	],
	'@stylistic/one-var-declaration-per-line': 'error',
	'operator-assignment': [
		'error',
		'always',
	],
	'@stylistic/operator-linebreak': [
		'error',
		'before',
	],
	'@stylistic/padded-blocks': [
		'error',
		'never',
		{
			allowSingleLineBlocks: false,
		},
	],
	'@stylistic/padding-line-between-statements': [
		'error',
		{
			blankLine: 'always',
			prev: 'multiline-block-like',
			next: '*',
		},
	],
	'prefer-exponentiation-operator': 'error',
	'prefer-object-spread': 'error',
	'@stylistic/quote-props': [
		'error',
		'as-needed',
	],
	'@stylistic/quotes': [
		'error',
		'single',
	],
	'@stylistic/semi-spacing': [
		'error',
		{
			before: false,
			after: true,
		},
	],
	'@stylistic/semi-style': [
		'error',
		'last',
	],
	'@stylistic/semi': [
		'error',
		'always',
	],
	'@stylistic/space-before-blocks': [
		'error',
		'always',
	],
	'@stylistic/space-before-function-paren': [
		'error',
		{
			anonymous: 'always',
			named: 'never',
			asyncArrow: 'always',
		},
	],
	'@stylistic/space-in-parens': [
		'error',
		'never',
	],
	'@stylistic/space-infix-ops': 'error',
	'@stylistic/space-unary-ops': 'error',
	'@stylistic/spaced-comment': [
		'error',
		'always',
		{
			line: {
				exceptions: [
					'-',
					'+',
					'*',
				],
				markers: [
					'!',
					'/',
					'=>',
				],
			},
			block: {
				exceptions: [
					'-',
					'+',
					'*',
				],
				markers: [
					'!',
					'*',
				],
				balanced: true,
			},
		},
	],
	'@stylistic/switch-colon-spacing': [
		'error',
		{
			after: true,
			before: false,
		},
	],
	'@stylistic/template-tag-spacing': [
		'error',
		'never',
	],
	'unicode-bom': [
		'error',
		'never',
	],
	'arrow-body-style': 'error',
	'@stylistic/arrow-parens': [
		'error',
		'as-needed',
	],
	'@stylistic/arrow-spacing': [
		'error',
		{
			before: true,
			after: true,
		},
	],
	'@stylistic/block-spacing': [
		'error',
		'never',
	],
	'constructor-super': 'error',
	'@stylistic/generator-star-spacing': [
		'error',
		'both',
	],
	'no-class-assign': 'error',
	'no-const-assign': 'error',
	'no-constant-binary-expression': [
		'error',
		{
			checkRelationalComparisons: true,
		},
	],
	'no-dupe-class-members': 'error',
	'no-new-native-nonconstructor': 'error',
	'no-this-before-super': 'error',
	'no-unassigned-vars': 'error',
	'no-useless-computed-key': [
		'error',
		{
			enforceForClassMembers: true,
		},
	],
	'no-useless-constructor': 'error',
	'no-useless-rename': 'error',
	'no-var': 'error',
	'object-shorthand': [
		'error',
		'always',
		{
			avoidExplicitReturnArrows: true,
		},
	],
	'prefer-arrow-callback': [
		'error',
		{
			allowNamedFunctions: true,
		},
	],
	'prefer-const': [
		'error',
		{
			destructuring: 'all',
		},
	],
	'prefer-destructuring': [
		'error',
		{
			// `array` is disabled because it forces destructuring on
			// stupid stuff like `foo.bar = process.argv[2];`
			// TODO: Open ESLint issue about this
			VariableDeclarator: {
				array: false,
				object: true,
			},
			AssignmentExpression: {
				array: false,

				// Disabled because object assignment destructuring requires parens wrapping:
				// `let foo; ({foo} = object);`
				object: false,
			},
		},
		{
			enforceForRenamedProperties: false,
		},
	],
	'prefer-numeric-literals': 'error',
	'prefer-object-has-own': 'error',
	'prefer-rest-params': 'error',
	'prefer-spread': 'error',
	'preserve-caught-error': 'error',
	'require-yield': 'error',
	'@stylistic/rest-spread-spacing': [
		'error',
		'never',
	],
	'symbol-description': 'error',
	'@stylistic/template-curly-spacing': 'error',
	'@stylistic/yield-star-spacing': [
		'error',
		'both',
	],
	'@stylistic/indent-binary-ops': [
		'error',
		'tab',
	],
};
