export function formatApiError(message: string): string {
  if (message.includes("2049")) {
    return `${message} — 请在「API 连接设置」中核对：国内 Key 选国内，国际 Key 选国际`;
  }
  if (message.includes("1008") || /insufficient balance/i.test(message)) {
    return `${message} — 账户余额不足，请在 MiniMax 控制台充值或开通套餐后再试（国内：https://platform.minimaxi.com）`;
  }
  if (message.includes("2053") || /insufficient credit/i.test(message)) {
    return `${message} — 额度不足，请充值或调整计费方式后重试`;
  }
  if (message.includes("1027") || /output image failed content safety/i.test(message)) {
    return `${message} — 生成结果未通过内容安全审核（与是否上传参考图无关；参考图已传时仍会走到这一步）。请修改画面描述、更换参考图或降低敏感表述后重试`;
  }
  if (message.includes("1026") || /input content failed safety/i.test(message)) {
    return `${message} — 提示词或参考图未通过输入安全审核，请修改描述或更换图片`;
  }
  return message;
}
