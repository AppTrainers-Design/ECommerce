export interface Column<R> {
  key: string
  label: string
  sort?: (row: R) => string | number
  align?: 'start' | 'end'
  /** hide below the desktop width */
  wide?: boolean
}
