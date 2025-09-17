
export interface Prop {
  className: String,
  label?: String | undefined,
  value: number | null,
  optionList: Options[],
  defaultValue?: string | undefined,
  searchAction?: boolean | undefined,
  error?: string | undefined,
  onSelecte: (payload:Options | null) => void,
}

export interface Options {
  id: number,
  title: string,
}
