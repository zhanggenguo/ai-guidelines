# Vue 专用规范

## 适用范围

仅适用于采用 Vue 的项目。先核对目标工程的 Vue 版本、TypeScript 配置、组件库、目录和现有编码规范；不因采用本文件而引入新依赖或整体格式化工程。

通用的协作、授权、公共组件保护、验证和交付规则仍按 [AGENTS.md](../AGENTS.md) 及通用规范执行。

## 脚本区域组织

按下列顺序组织，空区域保留。移动声明时核对初始化依赖，避免访问未初始化变量。

```ts
// #region imports
// #endregion

// #region exports & types
// #endregion

// #region datas
// #endregion

// #region inner functions
// #endregion

// #region computeds
// #endregion

// #region watchs
// #endregion

// #region hooks
// #endregion

// #region apis
// #endregion
```

依次放导入、局部类型、Props/事件/状态、内部处理、计算属性、观察、生命周期和公开 API。`script setup` 不使用不合法的运行时导出。

## 组件与页面实现

- 优先复用项目已有 Vue 组件、布局、主题及图表，通过公开 Props、事件和方法适配业务。
- 项目已采用 Element Plus 等组件库时保持现有控件与交互风格；组件库由项目实际技术栈决定。
- 已由 frame/iframe 宿主提供标题和导航时，功能页面不重复实现宿主外框。
- Props、事件、状态、生命周期与公开 API 的职责保持清晰。组件资源的创建、解绑与释放按实际生命周期核对。

## 样式、类型与接口

CSS/Less、TypeScript 格式和数据字段说明采用 [编码风格与接口数据](../通用规范/04-编码风格与接口数据.md)，组件能力、原型和契约采用 [UI、原型与能力契约](../通用规范/05-UI原型与能力契约.md)。

按目标项目实际配置选择脚本类型、样式作用域与公开方法；不将通用 TypeScript 接口示例直接视为 Vue 组件已经实现的能力。
