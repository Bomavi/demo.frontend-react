declare interface StringTMap<T = string> {
  [key: string]: T;
}

declare interface NumberTMap<T = string> {
  [key: number]: T;
}

declare type DynamicImportType = () => Promise<{
  default: React.ComponentType<any>;
}>;
