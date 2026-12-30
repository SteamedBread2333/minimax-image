export const INSPIRATION_PROMPTS = [
  "晴朗午后，橘猫蜷在木质窗台晒太阳，窗外城市虚化，暖色胶片质感，柔和侧光",
  "极简产品摄影，磨砂玻璃瓶护肤品放在浅色石台上，顶部柔光，商业广告风格",
  "赛博朋克雨夜街道，霓虹倒影在湿漉漉路面，电影级构图，蓝紫色调",
  "中式水墨意境，远山与孤舟，留白，宣纸纹理，淡雅设色",
];

export function randomInspiration(): string {
  return INSPIRATION_PROMPTS[Math.floor(Math.random() * INSPIRATION_PROMPTS.length)]!;
}