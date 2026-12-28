/* P2.2 酒瓶的进场、退场跟着屏幕右边走 */
const A = 'js/app.js';
export default [
  [A, `  const toView = v => E.view =`, `  /* 酒瓶从哪进来：杯心到屏幕右边有多少厘米，再多留三成。每帧先挪一步再画，第一帧已经走了一两成，留少了会露在屏幕里 */
  const off = () => Math.max(14, (1 - view.cx) / 2 * W * view.hv / H * 1.3 + 1);
  const toView = v => E.view =`],
  [A, `go_ ? .7 : 3.4) : 17, ty`, `go_ ? .7 : 3.4) : off() + 3, ty`],
  [A, `if (pouring && B.x < 16.5)`, `if (pouring && B.x < off() + 2.5)`],
  [A, `cur.flow = 0; B.x = 14; for`, `cur.flow = 0; B.x = off(); for`],
  [A, `tilt = 0; B.x = 14; B.y = 8; B.a = .6;`, `tilt = 0;`],
  [A, `shelf(); compose(serve.g, true); toView(view); stat(true);`, `shelf(); compose(serve.g, true); toView(view); B.x = off(); B.y = serve.g.H + 5.6; B.a = 1.6; stat(true);`],
  [A, `serve.rimC = rimC(d); B.x = 14; B.y = 6; B.a = .6;`, `serve.rimC = rimC(d);`],
  [A, `compose(vessel().g, true); toView(view); kb &&`, `compose(vessel().g, true); toView(view); B.x = off(); B.y = vessel().g.H + 5.6; B.a = 1.6; kb &&`],
];
