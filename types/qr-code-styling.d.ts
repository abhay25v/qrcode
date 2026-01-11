declare module 'qr-code-styling' {
  export interface Options {
    data?: string;
    width?: number;
    height?: number;
    margin?: number;
    type?: 'svg' | 'canvas';
    qrOptions?: any;
    backgroundOptions?: any;
    image?: string;
    imageOptions?: any;
    dotsOptions?: any;
    cornersSquareOptions?: any;
    cornersDotOptions?: any;
  }

  export default class QRCodeStyling {
    constructor(options?: Options);
    append(container: HTMLElement): void;
    update(options?: Options): void;
    download(options?: { extension?: string; name?: string; size?: number }): void;
  }
}
