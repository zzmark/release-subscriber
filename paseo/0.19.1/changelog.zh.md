## 0.19.1 - 2026-12-03

### 变更

- Agent 消息和子 Agent 完成通知现在默认采用 `steer` 模式；若提供方不支持在轮次中途引导，则回退到 `queue` 模式，无需中断当前轮次 ([#11915](https://github.com/getpaseo/paseo/pull/11915))

### 修复

- 修复直接发送 `steer` 或 `interrupt` 提示词时，将排队的消息和完成通知从队列中清除的问题 ([#11915](https://github.com/getpaseo/paseo/pull/11915))
- 修复遇到暂时的派发错误或运行启动超时后，未保留而丢弃整批排队消息的问题 ([#11915](https://github.com/getpaseo/paseo/pull/11915))
- 修复 Claude 将已排队的引导消息作为单独轮次执行时，父 Agent 未收到后续完成通知的问题 ([#11872](https://github.com/getpaseo/paseo/pull/11872))
