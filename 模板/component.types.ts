/**
 * 组件公开接口模板，只展示四类职责，不是可直接挂载的组件实现。
 * 按真实需求替换业务数据，不添加无用途的模式、通道或上下文字段。
 */
export interface ComponentPoint {
  /** 横坐标值；目标组件契约必须填写具体单位。 */
  x: number;
  /** 纵坐标值；目标组件契约必须填写具体单位。 */
  y: number;
}

export interface ComponentData {
  /** 完整替换当前数据集；样例不代表任何设备报文。 */
  points: readonly ComponentPoint[];
}

export interface RenderResult {
  /** 本次绘制采用的有效点数，不能据此推断设备仍在采集。 */
  pointCount: number;
}

export interface RangeRequest {
  /** 仅表示交互意图，服务端处理和数据推送由宿主负责。 */
  from: number;
  to: number;
}

export const ComponentEventType = {
  RangeRequested: 'range-requested',
} as const;

export interface ComponentEvent {
  type: typeof ComponentEventType.RangeRequested;
  detail: RangeRequest;
}

export type ComponentEventCallback = (event: ComponentEvent) => void;

export interface ComponentApi {
  /** 替换数据；成功返回 true，校验失败返回 false 且保留原数据，不隐式绘制。 */
  setData(data: ComponentData): boolean;
  /** 绘制已接受的数据并返回当前结果；不发起网络或设备操作。 */
  render(): RenderResult;
  /** 清空数据和历史显示，保留配置与回调绑定。 */
  clear(): void;
  /** 替换当前回调；null 表示取消。 */
  eventCallback(callback: ComponentEventCallback | null): void;
}
