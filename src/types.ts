export type Candle={time:number;open:number;high:number;low:number;close:number;volume:number};
export type Position={id:string;side:'BUY'|'SELL';qty:number;entry:number;time:string;instrument?:string;tp?:number;sl?:number};
export type Trade={id:string;side:'BUY'|'SELL';qty:number;entry:number;exit:number;pnl:number;time:string};
