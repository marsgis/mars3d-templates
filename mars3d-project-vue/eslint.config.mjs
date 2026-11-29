import globals from "globals"
import neostandard from "neostandard"
import stylistic from "@stylistic/eslint-plugin"
import tseslint from "@typescript-eslint/eslint-plugin"
import pluginVue from "eslint-plugin-vue"
import { defineConfigWithVueTs, vueTsConfigs } from "@vue/eslint-config-typescript"

// 旧 .eslintrc.json 的 rules/overrides 分别在独立配置对象里覆盖，插件需在同一对象中声明
const plugins = {
  "@stylistic": stylistic,
  "@typescript-eslint": tseslint,
}

// Vue 编译宏，沿用旧 .eslintrc.json 的 globals 清单
const vueGlobals = {
  defineProps: "readonly",
  defineEmits: "readonly",
  defineExpose: "readonly",
  withDefaults: "readonly",
}

// 规则由旧 .eslintrc.json 平移，语义不变；ESLint 10 已移除的格式化规则改用 @stylistic 实现
const projectRules = {
  "@typescript-eslint/no-explicit-any": "off",
  "@typescript-eslint/no-useless-constructor": "off",
  "@typescript-eslint/no-non-null-assertion": "off", // 开源版存量代码保留非空断言，沿用原配置基线
  "@typescript-eslint/explicit-module-boundary-types": "off",
  "@typescript-eslint/ban-ts-comment": "off",
  "@typescript-eslint/no-unused-vars": "off",
  // 存量代码使用 this 别名，旧配置为 off
  "@typescript-eslint/no-this-alias": "off",

  "vue/multi-word-component-names": ["off", { ignores: ["index", "App"] }],
  "vue/comment-directive": ["error", { reportUnusedDisableDirectives: true }],
  // 存量 SFC 存在未声明 lang 的纯 JS 脚本块，属合法用法
  "vue/block-lang": "off",
  // 存量代码使用 slot 属性与简写 v-slot 旧写法
  "vue/no-deprecated-slot-attribute": "off",
  "vue/valid-v-slot": "off",

  camelcase: "off",
  "@stylistic/indent": "off",
  // 兼容存量 x == null 惯用法（同时匹配 null/undefined），其余比较仍强制严格相等
  eqeqeq: ["error", "always", { null: "ignore" }],
  // 存量代码使用 a && b() 短路写法，旧配置下未启用该规则
  "@typescript-eslint/no-unused-expressions": "off",
  "@stylistic/quotes": ["error", "double", { avoidEscape: true, allowTemplateLiterals: "always" }],
  curly: ["error", "all"],

  "@stylistic/padded-blocks": "off",
  "global-require": "off",
  // 排版交给 Prettier：尾逗号由 .prettierrc 的 trailingComma 决定，ESLint 不重复判定
  "@stylistic/comma-dangle": "off",
  "consistent-return": "off",
  "default-case": "off",
  "block-scoped-var": "error",
  "guard-for-in": "off",
  "constructor-super": "error",
  "@stylistic/dot-location": ["off", "property"],
  "@stylistic/comma-style": ["error", "last"],
  "@stylistic/space-before-function-paren": ["off", "always"],
  "@stylistic/object-curly-newline": ["error", { multiline: true, consistent: true }],
  "@stylistic/computed-property-spacing": ["error", "never"],

  "no-debugger": "warn",
  "no-console": "off",
  "no-var": "error",
  "@stylistic/no-trailing-spaces": "off",
  "no-prototype-builtins": "off",
  "no-template-curly-in-string": "off",
  "@stylistic/no-mixed-spaces-and-tabs": "error",
  "no-new": "error",
  "no-new-wrappers": "error",
  "no-self-assign": "error",
  "no-self-compare": "error",
  "no-case-declarations": "error",
  "no-extend-native": "error",
  "no-extra-bind": "error",
  "no-extra-label": "error",
  "no-fallthrough": "error",
  "@stylistic/no-floating-decimal": "error",
  "no-global-assign": "error",
  "no-multi-str": "error",
  "no-const-assign": "error",
  "no-dupe-class-members": "error",
  "no-duplicate-imports": "off",
  "no-useless-constructor": "off",
  "no-useless-escape": "off",
  "no-dupe-keys": "error",
  "no-func-assign": "error",
  "no-nested-ternary": "error",
  "@stylistic/no-multiple-empty-lines": ["error", { max: 3 }],
  "new-cap": "off",
  "symbol-description": "off",
}

export default defineConfigWithVueTs(
  {
    // 由旧 .eslintignore 平移；packages 为本地 SDK 依赖，不参与项目 lint
    ignores: [
      "node_modules/**",
      "dist/**",
      "packages/**",
      "public/lib/**",
      ".husky/**",
      ".vscode/**",
      ".idea/**",
      ".local/**",
      "*.sh",
      "Dockerfile",
      "**/*.md",
      "**/*.woff",
      "**/*.ttf",
    ],
  },
  ...neostandard(),
  pluginVue.configs["flat/essential"],
  vueTsConfigs.recommended,
  {
    plugins,
    // ESLint 9/10 默认把未生效的 eslint-disable 注释报 warn；旧配置无此行为，保持基线不变
    linterOptions: {
      reportUnusedDisableDirectives: "off",
    },
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        ...globals.browser,
        ...globals.node,
        ...vueGlobals,
      },
    },
    rules: projectRules,
  }
)
