export class AutoCompleteCurations {
  constructor(
    public query: string,
    public enabled: boolean,
    public priority: number,
    public id?: number,
  ) { }
}
