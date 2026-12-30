(() => {
  'use strict';

  if (typeof WebAssembly === 'undefined') return;
  const bytes = Uint8Array.from(atob('AGFzbQEAAAABdhRgAABgAn9/AGABfgF/YAF/AX9gAn9/AX9gAX8AYAABf2AFf35+fn4AYAF+AX5gAX8BfmACf38BfmADf39/AGADf35/AX5gAn9+AX5gAn5/AX5gAn5+AX5gAn9+AGAEfn5+fgF+YAN+fn4BfmAGfn5+fn5+AX4DKyoAAQECAwQFAAQBBgcAAQEIBAkKCAsMDQ4CDw8QCA8IERISCBEICA8TEhIEBQFwAQEBBQMBABEGCQF/AUGAgMAACwf4ARIGbWVtb3J5AgARX193YXNtX2NhbGxfY3RvcnMAAAtibG9vZF9hbGxvYwAICmJsb29kX2ZyZWUACRVfX2Jsb29kX2xhc3RfdHJhcF9wdHIACgp0d192X2Nvb3JkAB0KdHdfdl9jb3VudAAeDXR3X3ZfZGlzdGFuY2UAHwl0d192X2hpbnQAIAp0d192X2xlYWtzACELdHdfdl9sb2NrZWQAIgl0d192X21hc2sAIwh0d192X3BhcgAkC3R3X3Zfc291cmNlACUKdHdfdl9zdGFycwAmCXR3X3ZfdHVybgAnCnR3X3Zfd2F0ZXIAKAh0d192X3dvbgApCrgsKgIAC3kBAX8gACgCECECAkAgACgCFCIARQ0AIAAgAjYCEAsCQAJAIAJFDQAgAiAANgIUDAELIAFBHiABZyICa3ZBAXEgAkEBdGtBNGoiAkECdEGkgMCAAGogADYCACAADQBBAEEAKQOAgsCAAEJ+IAKtiYM3A4CCwIAADwsLuwEBA38gAEEANgIMIAAgAUECcjYCACABIABqIgJBfGogATYCACAAIAFBHiABZyIDa3ZBAXEgA0EBdGtBNGoiA0ECdEGkgMCAAGoiBCgCACIBNgIUIABBADYCECAEIAA2AgACQCABRQ0AIAEgADYCEAtBAEEAKQOAgsCAAEIBIAOthoQ3A4CCwIAAAkAgAkEAKAKcgMCAAEcNAEEAIAA2AqCAwIAADwsgAiACKAIAQX1xQQBBAiAAG3I2AgALRAEDfwJAAkAgAELw////D1YNAEEBIQEgAKdBf2pBEHYiAj8AIgNJDQFBASEBIAIgA2tBAWpAAEF/Rw0BC0EAIQELIAELmwEBBX8CQAJAIABBIEkNACAAQQ9xDQBBACgCnIDAgAAiASAATQ0AIABBcGoiAkEAKAKYgMCAACIDSQ0AIAIoAgxBzILJkQRHDQBBICEEAkAgAigCACIFQQRHDQAgAiADTQ0BIABBYGoiAigCACEFQTAhBAsgBUFwcSIAIAEgAmtLDQAgBUENcUEBRw0AIAAgBE8NAQtBACECCyACC7UFAwR/Bn4Df0EAIQICQCABQYCAgIAESw0AIAFpQQFHDQAgAEEBIABBAUsbIgAgAUEQIAFBEEsbIgNqIgEgAEkNACABQQBIDQBBACkDgILAgABCfyAAQQ9qQXBxIgRBEGoiBUEeIAVnIgFrdkEBcSABQQF0a0E0aq2GgyEGIAOtIgdCD3whCEIAIAd9IQkgBK0hCgJAAkADQCAGUA0BIAZ6p0ECdEGkgMCAAGohAUEAIQICQAJAA0AgAkE/Sw0BIAEoAgAiAUUNAQJAIAEoAgBBcHEiACAFSQ0AIAggAa0iB3wgCYMiCyAKfCAArSAHfFgNAwsgAkEBaiECIAFBFGohAQwACwsgBkJ/fCAGgyEGDAELCyABIAAQgYCAgAAgACABaiEADAELQQAhAkEAKAKcgMCAACIDIQACQCADDQBBoILAgABBEEGggsCAAEEQSxutQg98QvD///8fgyIHQvD///8PVg0CIAenIQALAkAgCEEAKAKggMCAACIFIAAgBRsiAa18IAmDIgsgCnwiCCAArSIHWA0AQQAhAiAIIQcgCBCDgICAAEEBcUUNAgsCQCADDQBBACAANgKYgMCAAAsCQCAFRQ0AIAUgACAFaxCBgICAAAtBACAHpyIANgKcgMCAAEEAQQA2AqCAwIAACyALpyICQXBqIgUgASAFIAFrIgNBH0siDBsiDSAEIAJqIgQgACAAIARrIg5BH0sbIA1rQQFBAyAMG3I2AgACQAJAIANBEEcNACANQQA2AgwgBUHMgsmRBDYCDCAFQQQ2AgAMAQsgBUHMgsmRBDYCDCADQSBJDQAgASADEIKAgIAACwJAIA5BIEkNACAEIA4QgoCAgAAgAg8LAkAgAEEAKAKcgMCAAEcNAEEAQQA2AqCAwIAAIAIPCyAAIAAoAgBBAnI2AgALIAILtgEBA38CQAJAIABFDQAgABCEgICAACIBRQ0BIAEoAgAhAiAAQXBqIgBBADYCDCAAQQA2AgAgAUEANgIAIAJBcHEhAAJAIAJBAnENACABIAFBfGooAgAiAmsiASACEIGAgIAAIAIgAGohAAsCQCAAIAFqIgJBACgCnIDAgABPDQAgAigCACIDQQFxDQAgAiADQXBxIgMQgYCAgAAgAyAAaiEACyABIAAQgoCAgAALDwsQh4CAgAAACwkAEIyAgIAAAAsMACAAIAEQhYCAgAALCgAgABCGgICAAAsIAEGIgsCAAAt1AQJ+IAAgA0IgiCIFIAFCIIgiBn4gAiADfnwgBCABfnwgA0L/////D4MiAyABQv////8PgyIBfiICQiCIIAMgBn58IgNCIIh8IANC/////w+DIAUgAX58IgFCIIh8NwMIIAAgAUIghiACQv////8Pg4Q3AwALvgEBBX9BACEAQQAoAoyAwIAAQYyAwIAAaiIBLQAAIQJBACgCkIDAgAAhAwJAAkAgAkEBRw0AIAEoAABBgYTJAUYNAQsDQCABIABqIQIgAEEBaiIEIQAgAi0AAA0AC0EAQRM2AoiCwIAAQQAgAzYCjILAgABBACABNgKQgsCAAEEAIARBf2o2ApSCwIAAAAtBAEETNgKIgsCAAEEAIAM2AoyCwIAAQQAgASgABDYCkILAgABBAEEANgKUgsCAAAALLwBBAEEBNgKIgsCAAEEAIAE2AoyCwIAAQQAgADYCkILAgABBAEEANgKUgsCAAAALLwBBAEEDNgKIgsCAAEEAIAE2AoyCwIAAQQAgADYCkILAgABBAEEANgKUgsCAAAALIQACQCAAQsAAVA0AQfKa59kEQQAQjoCAgAAAC0IBIACGC0ECAX8BfkEAIQICQCAAKQM4IgNQDQAgARCRgICAACAAEJGAgIAAUg0AIAAgARCSgICAABCTgICAACADUSECCyACC2ABAn4CQAJAIAApAwAQk4CAgAAiASAAKQMIEJOAgIAAfCICIAFUDQAgAiAAKQMQEJOAgIAAfCIBIAJUDQEgAQ8LQfGk++0EQQEQjYCAgAAAC0HxpPvtBEEAEI2AgIAAAAsuAQJ+IAApAxhCP4MQj4CAgAAhAgNAIAIhAyADIAMgARCXgICAACICUg0ACyADC0IBAX5CACEBAkACQANAIABQDQEgAUJ/UQ0CIAFCAXwhASAAQn98IACDIQAMAAsLIAEPC0G4o6ywB0EUEI2AgIAAAAuaAgELfiABKQM4IQNCACEEQgAhBUIAIQZCACEHQgAhCEIAIQlCACEKQgAhCwJAA0AgBUIKgCEMIAMgBVENAUIAIAFBGEEgIAVCClQbaikDACAEIAxCPH59iEI/gxCPgICAACIMIAEgBSACEJWAgIAAIg1CIFQbIAiEIQggDCANQjuGQj+HgyAJhCEJIAwgDUI8hkI/h4MgCoQhCiAMIA1CPYZCP4eDIAaEIQYgDCANQj6GQj+HgyALhCELIAxCACANQgGDfYMgB4QhByAEQgZ8IQQgBUIBfCEFDAALCyAAIAdCEIggBoM3AxAgACAIQgSIIAmDQv+f/P/w/8P/D4M3AwggACAKQgGIIAuDQvfu3bv37t279wCDNwMAC4YBAgF/An4gAEEAQQggAUIKVBsiA2opAyggAUIKgkIGfiIEiEI/gyEFAkACQCACIANqKQMAIASIQj+DIgRQDQAgARCPgICAACAAKQNAg0IAUg0AIAQQk4CAgAAgBRCTgICAAFINACAEEJiAgIAAQQFxIAUQmICAgABBAXFGDQELIAUhBAsgBAt5AQJ+IAApAwAiAiAAQRhBICABQgpUG2opAwAgAUIKgkIGfogiAYhCAYZCAoMgACkDECIDQhCGIAGIQgGDhCADIAGIQgKGQgSDhCACQgGGIAGIQgOGQgiDhCAAKQMIIgIgAYhCBIZCEIOEIAJCBIYgAYhCBYZCIIOEC0sBAX4gASkDACICIABCAYiDIAIgAINCAYaEIAEpAwgiAiAAQgSIg4QgAiAAg0IEhoQgASkDECICIABCEIiDhCACIACDQhCGhCAAhAscACAAQjCDQjBRIABCBYNCBVEgAEIKg0IKUXJyC4ICAAJAIAFCBVYNAAJAAkACQAJAAkACQCABpw4GAAECAwQFAAsgAEIFiCAAQgqDhCAAQgKIQgSDhCAAQgOGQiCDhCAAQgSGQhCDhA8LIABCAYhCB4MgAEIwg4QgAEIDhkIIg4QPCyAAQgOGQhCDIABCBYOEIABCAYhCCIOEIABCAoZCIIOEIABCBIhCAoOEDwsgAEIChkIQgyAAQgqDhCAAQgOIQgSDhCAAQgWGQiCDhCAAQgSIQgGDhA8LIABCAYZCDoMgAEIwg4QgAEIDiEIBg4QPCyAAQgOIQgKDIABCBYOEIABCAYZCEIOEIABCAohCCIOEIABCBIZCIIOEIQALIAALowEBBH4CQAJAIAAgAVINAEIAIQIMAQtCACEDA0ACQCADQgZSDQBCACEEA0ACQCAEQgZSDQBCAw8LIARCAXwhBUIAIQMgACAEEJmAgIAAIQIDQAJAIANCBlINACAFIQQMAgsgAiADEJmAgIAAIQQgA0IBfCEDIAQgAVINAAsLQgIPC0IBIQIgACADEJmAgIAAIQQgA0IBfCEDIAQgAVINAAsLIAILvgIAAkAgAUJ/fCIBQgVWDQACQAJAAkAgAacOBgADAQMDAgALIABCADcDICAAQpHI1IKKiwQ3AxggAEIrNwNAIABCCDcDOCAAQgA3AzAgAEKag5qEhZIQNwMoIABCoIAUNwMQIABCgIAINwMIIABCkIAMNwMADwsgAEIANwMgIABC5tLoipLBFDcDGCAAQiM3A0AgAEIINwM4IABCADcDMCAAQqmVhtKOiCA3AyggAEKAgMACNwMQIABCgICAgOAANwMIIABCgICAgLAGNwMADwsgAEIANwMgIABCltPxlI7ls7sNNwMYIABCBzcDQCAAQgo3AzggAEIANwMwIABCxZGBs9nC0IgINwMoIABCwICAgsABNwMQIABCgICAgMCBgAI3AwggAEKAgICAwIiAEDcDAA8LIABBAEHIAPwLAAu9AQIBfwR+I4CAgIAAQdAAayIBJICAgIAAIAFBCGogABCbgICAAEIAIQIgASkDQCEDQgAhBEIAIQACQAJAA0AgAEIKgCEFIAMgAFENASACIAFBCGpBKEEwIABCClQbaikDACAEIAVCPH59iEI/gyABQQhqIAAQloCAgAAQmoCAgAB8IgUgAlQNAiAEQgZ8IQQgAEIBfCEAIAUhAgwACwsgAUHQAGokgICAgAAgAg8LQYDOw+oHQQwQjYCAgAAAC2QBAX8jgICAgABB0ABrIgIkgICAgAAgAkEIaiAAEJuAgIAAQuMAIQACQCABIAIpA0BaDQAgAkEIakEYQSAgAUIKVBtqKQMAIAFCCoJCBn6IQj+DIQALIAJB0ABqJICAgIAAIAALOAEBfyOAgICAAEHQAGsiASSAgICAACABQQhqIAAQm4CAgAAgASkDQCEAIAFB0ABqJICAgIAAIAALiAICAX8BfiOAgICAAEGQAWsiBCSAgICAACAEQcgAaiAAEJuAgIAAQuMAIQUCQCABIAQpA4ABWg0AIAQgAzcDKCAEIAI3AyAgBEEIaiAEQcgAaiAEQSBqEJSAgIAAIAQgBCkDGDcDQCAEIAT9AAMI/QsDMCAEKQNgIgNCP4MQj4CAgAAhACADIAQpA2ggAUIKVBsgAUIKgkIGfohCP4MQj4CAgAAhAkIAIQEDQAJAIAAgAoNCAFENACABIQUMAgsgACAEQTBqEJeAgIAAIgMgAFENAQJAIAFCf1ENACABQgF8IQEgAyEADAELC0G6iLm3B0E5EI2AgIAAAAsgBEGQAWokgICAgAAgBQviAgIBfwV+I4CAgIAAQaABayIDJICAgIAAIANB2ABqIAAQm4CAgAAgAyACNwNQIAMgATcDSCADQRhqIANB2ABqIANByABqEJSAgIAAIAMgAykDKDcDQCADIAP9AAMY/QsDMELnByEEAkAgA0HYAGogA0EwahCQgICAAEEBcQ0AQgAhBSADKQOQASEGA0AgBSIHIAZRDQEgB0IBfCEFIANB2ABqIAcgA0HIAGoQlYCAgAAiAiADQdgAaiAHEJaAgIAAIgFRDQBCACEAIAIgARCagICAACEIA0AgAEIGUQ0BAkAgAiAAEJmAgIAAIAEQmoCAgAAgCFoNACADIAdCAEIGQgAQi4CAgAACQAJAIAMpAwhQRQ0AIAMpAwAiAiAAfCIEIAJUDQEMBQtBg/C/8wBBNhCNgICAAAALQYPwv/MAQTUQjYCAgAAACyAAQgF8IQAMAAsLCyADQaABaiSAgICAACAEC74BAQF/I4CAgIAAQZABayIDJICAgIAAIANByABqIAAQm4CAgAAgA0HIAGoQkYCAgAAhACADIAI3A0AgAyABNwM4IANBCGogA0HIAGogA0E4ahCUgICAACADIAMpAxg3AzAgAyAD/QADCP0LAyACQAJAIAAgA0EgahCRgICAAH0iAiAAVg0AIAJCf1cNASADQZABaiSAgICAACACQgGGDwtBr4XS3wBBBRCNgICAAAALQa+F0t8AQQMQjYCAgAAACzgBAX8jgICAgABB0ABrIgEkgICAgAAgAUEIaiAAEJuAgIAAIAEpA0ghACABQdAAaiSAgICAACAAC2QBAX8jgICAgABB4ABrIgQkgICAgAAgBEEYaiAAEJuAgIAAQgAhAAJAIAEgBCkDUFoNACAEIAM3AxAgBCACNwMIIARBGGogASAEQQhqEJWAgIAAIQALIARB4ABqJICAgIAAIAALCgAgABCcgICAAAs/AQF/I4CAgIAAQdAAayIBJICAgIAAIAFBCGogABCbgICAACABKQNAIQAgAUHQAGokgICAgABC4wBCACAAUBsLWQEBfgJAIAAQnICAgAAiAFBFDQBCAA8LAkAgASAAVg0AQgMPCwJAIAAgAEIHIABCB1YbQgGIfCICIABUDQBCAUICIAEgAlYbDwtBybyurgRBIBCNgICAAAAL4AECAX8BfiOAgICAAEHgAGsiBiSAgICAACAGQRhqIAAQm4CAgAAgAiADIAVQGyEAAkAgBSABQgqAIgdSDQAgBEIFVg0AIAEgBikDUFoNACABEI+AgIAAIAYpA1iDQgBSDQAgBiADNwMQIAYgAjcDCCAGQRhqIAEgBkEIahCVgICAACEFIAUgBSAEEJmAgIAAIgNRDQBCACADIAMgBkEYakEoQTAgAUIKVBtqKQMAIAEgB0IKfn1CBn4iAYhCP4NRGyABhiAAQj8gAYZCf4WDhCEACyAGQeAAaiSAgICAACAAC40CBAF/A34BfwF+I4CAgIAAQZABayIDJICAgIAAIANByABqIAAQm4CAgAAgAyACNwNAIAMgATcDOCADQQhqIANByABqIANBOGoQlICAgAAgAyADKQMYNwMwIAMgA/0AAwj9CwMgQgAhACADQcgAaiADQSBqEJKAgIAAIQQgAykDgAEhBUIAIQYDQCAAQgZ+IQICQANAIABCCoAhASAFIABRDQEgAiABQjx+fSEBIAJCBnwhAiAAQgpUIQcgAEIBfCIIIQAgA0HIAGpBGEEgIAcbaikDACABiEI/gxCPgICAACAEg1ANAAsgCEJ/fBCPgICAACAGhCEGIAghAAwBCwsgA0GQAWokgICAgAAgBguDAQECfyOAgICAAEGQAWsiAySAgICAACADQcgAaiAAEJuAgIAAIAMgAjcDQCADIAE3AzggA0EIaiADQcgAaiADQThqEJSAgIAAIAMgAykDGDcDMCADIAP9AAMI/QsDICADQcgAaiADQSBqEJCAgIAAIQQgA0GQAWokgICAgAAgBK1CAYMLCx0BAEGAgMAACxQ8c3RkLnJ0PgAAAAD0////AAAAAA=='), c => c.charCodeAt(0));
  const engine = new WebAssembly.Instance(new WebAssembly.Module(bytes)).exports;
  engine.__wasm_call_ctors();

  // Each demo board has at most ten pipes, so its six-bit orientations fit
  // in the engine's first 64-bit word. The second word is always zero.
  const levels = [1n, 3n, 6n];

  globalThis.TidePuzzle = class TidePuzzle {
    #level;
    #state = 0n;
    #history = [];

    constructor(index = 0) {
      this.reset(index);
    }

    reset(index = this.index) {
      if (!Number.isInteger(index) || !levels[index]) throw new RangeError('Unknown puzzle');
      const level = levels[index];
      const count = Number(engine.tw_v_count(level));
      const fixed = engine.tw_v_locked(level);
      const pump = engine.tw_v_source(level);
      this.#level = level;
      this.#state = 0n;
      this.#history.length = 0;
      this.index = index;
      this.level = Number(level);
      this.par = Number(engine.tw_v_par(level));
      this.pipes = Array.from({ length: count }, (_, i) => {
        const id = BigInt(i);
        const pos = Number(engine.tw_v_coord(level, id));
        return {
          x: pos & 3, y: (pos >> 2) & 3, z: pos >> 4,
          mask: 0, wet: false, fixed: Boolean(fixed & (1n << id)), pump: id === pump
        };
      });
      this.#refresh();
    }

    get moves() {
      return this.#history.length;
    }

    #next(i, axis, direction) {
      if (this.solved || !Number.isInteger(i) || i < 0 || i >= this.pipes.length ||
          !Number.isInteger(axis) || axis < 0 || axis > 2 ||
          (direction !== 1 && direction !== -1)) return this.#state;
      const rotation = BigInt(direction === 1 ? axis : axis + 3);
      return engine.tw_v_turn(this.#level, BigInt(i), this.#state, 0n, rotation, 0n);
    }

    canTurn(i, axis) {
      return this.#next(i, axis, 1) !== this.#state;
    }

    turn(i, axis, direction = 1) {
      const next = this.#next(i, axis, direction);
      if (next === this.#state) return false;
      this.#history.push({ state: this.#state, i, axis, direction: -direction });
      this.#state = next;
      this.#refresh();
      return true;
    }

    undo() {
      if (this.solved || !this.moves) return null;
      const { state, i, axis, direction } = this.#history.pop();
      this.#state = state;
      this.#refresh();
      return { i, axis, direction };
    }

    hint() {
      const code = Number(engine.tw_v_hint(this.#level, this.#state, 0n));
      if (code === 999) return null;
      return { i: Math.floor(code / 6), axis: code % 3, direction: code % 6 < 3 ? 1 : -1 };
    }

    #refresh() {
      const level = this.#level;
      const state = this.#state;
      const wet = engine.tw_v_water(level, state, 0n);
      this.leaks = Number(engine.tw_v_leaks(level, state, 0n));
      this.solved = Boolean(engine.tw_v_won(level, state, 0n));
      this.pipes.forEach((pipe, i) => {
        const id = BigInt(i);
        pipe.wet = Boolean(wet & (1n << id));
        pipe.mask = Number(engine.tw_v_mask(level, id, state, 0n));
      });
    }
  };
})();

/* Orthographic 3D pipe renderer. Positions and masks come from TidePuzzle.
   X right, Y up, north toward -Z. No external libraries or textures. */
(() => {
  'use strict';
  const axes = [[1,0,0], [0,1,0], [0,0,1]];
  const directions = [[0,0,-1],axes[0],axes[2],[-1,0,0],axes[1],[0,-1,0]];
  const O = [0,0,0], half = Math.PI / 2;
  const add = (a,b) => a.map((v,i) => v+b[i]);
  const mul = (a,s) => a.map(x => x*s);
  const dot = (a,b) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const cross = ([x,y,z],[u,v,w]) => [y*w-z*v,z*u-x*w,x*v-y*u];
  const unit = a => mul(a,1/Math.hypot(...a));
  const basis = d => Math.abs(d[1]) === 1 ? axes[0] : axes[1];
  const mix = (a,b,t) => add(mul(a,Math.cos(t)),mul(b,Math.sin(t)));
  const rotate = (p,d,t) => add(mix(p,cross(d,p),t),mul(d,dot(d,p)*(1-Math.cos(t))));
  const colors = [0xff607c,0x4af6ae,0x80bcff];
  const aqua=0x03d3e9, ivory=0xd0deff, steel=0x829ac7, dark=0x142445, brass=0xffab19;
  const ports = mask => directions.filter((d,i) => mask & (1<<i));
  const cache = new Map();

  // Indexed strips with explicit vertex normals keep the bends smooth and the
  // chrome sleeves crisp. Each mesh is uploaded only once per orientation.
  class Mesh {
    data = [];
    indices = [];
    strip(rows,color,vertex,n=32) {
      const offset = this.data.length/10;
      const rgb = [color>>16, color>>8&255, color&255].map(v=>v/255);
      const shine = color === dark ? .21 : color === steel ? 1 : color === aqua ? .7 : .48;
      for (let r=0;r<=rows;r++) for(let j=0;j<n;j++) {
        const [p,normal] = vertex(r/rows, j*4*half/n);
        this.data.push(...p,...normal,...rgb,shine);
        if (r===0) continue;
        const a=offset+(r-1)*n+j, b=offset+(r-1)*n+(j+1)%n;
        this.indices.push(a,b,a+n,b,b+n,a+n);
      }
    }
    lathe(d,profile,color,segments=32) {
      const u=basis(d), v=cross(d,u);
      for (let i=1;i<profile.length;i++) {
        const [x,r] = profile[i-1], [y,s] = profile[i];
        this.strip(1,color,(t,a)=>{
          const side=mix(u,v,a);
          return [add(mul(d,t?y:x),mul(side,t?s:r)),unit(add(mul(side,y-x),mul(d,r-s)))];
        },segments);
      }
    }
    sphere(center,r,color) {
      this.strip(20,color,(t,a)=>{
        const normal=mix([Math.cos(a),0,Math.sin(a)],axes[1],(2*t-1)*half);
        return [add(center,mul(normal,r)),normal];
      });
    }
    tube(a,b,r,color) {
      const delta=add(b,mul(a,-1)), d=unit(delta), u=basis(d), v=cross(d,u);
      this.strip(1,color,(t,phi)=>{
        const normal=mix(u,v,phi);
        return [add(t?b:a,mul(normal,r)),normal];
      },12);
    }
    fitting(p) {
      const ds=ports(p.mask), color=p.wet?aqua:ivory, radius=.157;
      if (ds.length===2 && dot(...ds)===0) {
        const [a,b]=ds, up=cross(a,b);
        // Quarter torus tangent to both ports.
        this.strip(21,color,(t,angle)=>{
          const inward=mix(b,a,t*half);
          const normal=mix(inward,up,angle);
          return [add(mul(add(add(a,b),mul(inward,-1)),.36),mul(normal,radius)),normal];
        });
      } else {
        if (!p.pump) this.sphere(O,ds.length>2?.203:radius,color);
        for (const d of ds) this.lathe(d,[[0,radius],[.36,radius]],color);
      }
      for(const d of ds) {
        this.lathe(d,[[.343,.153],[.369,.186],[.445,.186],[.458,.166]],steel);
        this.lathe(d,[[.389,.188],[.416,.188]],dark);
        this.lathe(d,[[.395,.189],[.41,.189]],p.wet?0x87fffc:ivory);
        this.lathe(d,[[.456,.167],[.485,.167],[.499,.155],[.5,.125]],dark);
        this.lathe(d,[[.5,.125],[.499,.086],[.477,.083]],0xff582b);
        this.lathe(d,[[.477,.084],[.396,.084],[.395,0]],0x06112b);
        if (p.fixed&&!p.pump) this.lathe(d,[[.30,.153],[.318,.202],[.362,.202],[.379,.181]],brass,8);
      }
      if (p.pump) {
        this.sphere(O,.319,brass);
        for(const d of directions.filter(d=>!ds.includes(d))) {
          const up=Math.abs(d[1])===1?[0,0,-d[1]]:axes[1], right=cross(up,d);
          this.lathe(d,[[.26,.17],[.30,.174],[.326,.152],[.326,.137]],0xffdc58);
          this.lathe(d,[[.319,.14],[.323,0]],0xf47a0b);
          this.strip(1,0xfff9dc,(t,a)=>{
            const x=.065*Math.sin(a)*(1-.6*Math.cos(a)), y=.104*Math.cos(a)+.008;
            return [add(mul(d,.327),mul(add(mul(right,x),mul(up,y)),t)),d];
          });
        }
      }
      return this;
    }
    indicator(axis,direction,highlight) {
      const d=axes[axis], u=basis(d), v=cross(d,u);
      const color=colors[axis];
      this.strip(70,color,(t,a)=>{
        const radial=mix(u,v,t*half*4), normal=mix(radial,d,a);
        return [add(mul(radial,.54),mul(normal,.015)),normal];
      },8);
      this.tube(mul(d,-.59),mul(d,.59),.009,color);
      for(const k of [-1,1]) this.sphere(mul(d,k*.59),.036,color);
      // The tangent is the same signed cross product as the pipe's turn.
      // Opposite arrows keep the near side readable as the camera orbits.
      const ink=highlight?0xffda4d:color;
      const length=highlight?.205:.14, width=highlight?.095:.061;
      for(const angle of [.4,.4+Math.PI]) {
        const radial=mix(u,v,angle), tangent=mul(cross(d,radial),direction);
        const base=mul(radial,.54);
        if(highlight) this.strip(20,ink,(t,a)=>{
          const r=mix(u,v,angle-direction*(1-t)*1.18), normal=mix(r,d,a);
          return [add(mul(r,.54),mul(normal,.019+.022*t)),normal];
        },12);
        this.strip(1,ink,(t,a)=>{
          const side=mix(radial,d,a);
          const p=add(base,t?mul(tangent,length):mul(side,width));
          return [p,unit(add(mul(side,length),mul(tangent,width)))];
        },20);
        this.strip(1,ink,(t,a)=>[add(base,mul(mix(radial,d,a),t*width)),mul(tangent,-1)],20);
      }
      return this;
    }
  }

  const vertex = `
    attribute vec3 pos, normal, color;
    attribute float shine;
    uniform mat3 basis, spin;
    uniform vec3 origin;
    uniform vec2 shift, scale;
    varying vec3 N, C;
    varying float gloss;
    void main() {
      vec3 p=basis*(origin+spin*pos);
      gl_Position=vec4((p.xy-shift)*scale,-p.z*.105,1.);
      N=basis*spin*normal; C=color; gloss=shine;
    }`;
  const fragment = `
    precision mediump float;
    varying vec3 N, C;
    varying float gloss;
    uniform float glow;
    void main() {
      vec3 n=normalize(N);
      float sun=max(0.,dot(n,normalize(vec3(-.55,.82,.7))));
      float rim=pow(1.-abs(n.z),2.);
      float gloss1=pow(max(0.,dot(n,normalize(vec3(-.31,.52,1.)))),32.);
      float gloss2=pow(max(0.,dot(n,normalize(vec3(.74,.37,.48)))),18.);
      float band=pow(max(0.,1.-abs(dot(n,vec3(.17,.86,-.26)))),12.);
      vec3 light=vec3(.54,.59,.73)+sun*vec3(.59,.55,.45);
      vec3 lit=C*light+vec3(.65,.9,1.)*(rim*.22+gloss*(gloss1+.54*gloss2+.33*band));
      gl_FragColor=vec4(mix(lit,C,glow),1.);
    }`;

  globalThis.TideView = class TideView {
    constructor(canvas) {
      this.canvas=canvas;
      const gl=this.gl=canvas.getContext('webgl',{antialias:true,alpha:true});
      if(!gl) throw Error('WebGL unavailable');
      const program=gl.createProgram();
      for(const [kind,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,fragment]]) {
        const shader=gl.createShader(kind);
        gl.shaderSource(shader,source); gl.compileShader(shader);
        if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(shader));
        gl.attachShader(program,shader);
      }
      gl.linkProgram(program);
      if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
      gl.useProgram(program);
      gl.enable(gl.DEPTH_TEST);
      this.attrs=['pos','normal','color','shine'].map(name=>gl.getAttribLocation(program,name));
      for(const attr of this.attrs) gl.enableVertexAttribArray(attr);
      for(const name of ['basis','spin','origin','shift','scale','glow']) this[name]=gl.getUniformLocation(program,name);
      cache.clear();
      this.home();
    }
    home(){this.yaw=.54;this.pitch=.45;this.spread=1}
    draw(key,make,center,rotation,glow=0) {
      const gl=this.gl;
      let item=cache.get(key);
      if(!item) {
        const mesh=make();
        item={v:gl.createBuffer(),i:gl.createBuffer(),count:mesh.indices.length};
        gl.bindBuffer(gl.ARRAY_BUFFER,item.v);
        gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(mesh.data),gl.STATIC_DRAW);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,item.i);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(mesh.indices),gl.STATIC_DRAW);
        cache.set(key,item);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER,item.v);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,item.i);
      this.attrs.forEach((a,i)=>gl.vertexAttribPointer(a,i===3?1:3,gl.FLOAT,false,40,i*12));
      gl.uniform3fv(this.origin,center);
      gl.uniformMatrix3fv(this.spin,false,rotation);
      gl.uniform1f(this.glow,glow);
      gl.drawElements(gl.TRIANGLES,item.count,gl.UNSIGNED_SHORT,0);
    }
    render(board,selected,axis,hint,animation,preview=0,phase=0) {
      const gl=this.gl, c=this.canvas, {width:w,height:h}=c.getBoundingClientRect();
      if(!w||!h) return;
      const dpi=Math.min(devicePixelRatio||1,2.5);
      if(c.width!==Math.round(w*dpi)||c.height!==Math.round(h*dpi)){
        c.width=Math.round(w*dpi);c.height=Math.round(h*dpi);
      }
      gl.viewport(0,0,c.width,c.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      const right=mix(axes[0],axes[2],-this.yaw);
      const front=mix(mix(axes[2],axes[0],this.yaw),axes[1],this.pitch);
      this.axisFacesViewer=front[axis]>=0;
      const up=cross(front,right);
      const project=p=>[dot(right,p),dot(up,p),dot(front,p)];
      const centers=board.pipes.map(p=>mul([p.x,p.y,p.z],this.spread));
      const xyz=centers.map(project);
      const bounds=[0,1].map(i=>{
        const v=xyz.map(p=>p[i]), lo=Math.min(...v), hi=Math.max(...v);
        return [(lo+hi)/2,hi-lo+1.27];
      });
      const size=Math.min(w/bounds[0][1],h/bounds[1][1]);
      gl.uniformMatrix3fv(this.basis,false,axes.flatMap(project));
      gl.uniform2f(this.shift,bounds[0][0],bounds[1][0]);
      gl.uniform2f(this.scale,2*size/w,2*size/h);
      const identity=axes.flat();
      this.targets=[];
      board.pipes.forEach((p,i)=>{
        const center=centers[i];
        const shape=animation?.i===i?animation.before:p;
        const spin=animation?.i===i?axes.flatMap(a=>rotate(a,axes[animation.axis],animation.angle)):identity;
        this.draw(['pipe',shape.mask,shape.fixed,shape.pump,shape.wet].join('-'),()=>new Mesh().fitting(shape),center,spin);
        for(const d of [O,...ports(p.mask)]) {
          const [x,y,z]=project(add(center,mul(d,.3)));
          this.targets.push({i,x:w/2+(x-bounds[0][0])*size,y:h/2-(y-bounds[1][0])*size,z,r:Math.max(15,size*(p.pump?.33:.24))});
        }
        // Connect adjacent lattice points, including unfilled joints.
        for(let j=0;j<i;j++) {
          const delta=mul(add(centers[j],mul(center,-1)),1/this.spread);
          if(Math.abs(Math.hypot(...delta)-1)>.001) continue;
          const d=delta.map(Math.round);
          this.draw('line'+d,()=>{const mesh=new Mesh();mesh.tube(O,d,.006,0x85beea);return mesh},
            center,identity.map(v=>v*this.spread),.65);
        }
      });
      if(!board.solved) {
        const direction=preview||hint?.direction||1;
        const highlight=Boolean(preview||hint);
        const spin=preview?axes.flatMap(a=>rotate(a,axes[axis],direction*phase)):identity;
        this.draw(['ring',axis,direction,highlight].join('/'),()=>new Mesh().indicator(axis,direction,highlight),
          centers[selected],spin,.88);
      }
    }
    hit(x,y) {
      return this.targets.filter(t=>Math.hypot(x-t.x,y-t.y)<t.r).sort((a,b)=>b.z-a.z)[0]?.i;
    }
  };
})();

(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const canvas = get('ocean');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const axes = ['X','Y','Z'];
  const game = get('demo');
  if (!globalThis.TidePuzzle || !globalThis.WebGLRenderingContext) return;
  const board = new TidePuzzle();
  const view = new TideView(canvas);
  let selected, axis, hint, drag, frame, status;
  let preview=0, previewStart=0, previewFrame, currentAnimation;
  function draw() {
    const phase=preview&&!reduced.matches?(performance.now()-previewStart)*.0019:0;
    view.render(board,selected,axis,hint,currentAnimation,preview,phase);
    // Viewed from the positive side of the axis, +90° is counterclockwise.
    game.classList.toggle('front',view.axisFacesViewer);
  }
  function paint(animation) { currentAnimation=animation; draw(); }
  const redraw = () => { cancelAnimationFrame(frame); paint(); };

  function previewTick() {
    draw();
    if(preview&&!reduced.matches) previewFrame=requestAnimationFrame(previewTick);
  }

  function showPreview(direction,held=false) {
    if(board.solved) direction=0;
    if(direction!==preview) {
      cancelAnimationFrame(previewFrame);
      preview=direction;
      previewStart=performance.now();
      previewTick();
    }
    const turn=axes[axis]+(direction>0?' +90°':' −90°');
    get('prompt').textContent=direction?turn+(held?' · Slide off to cancel':' · Preview'):status;
    game.classList.toggle('previewing',!!direction);
  }

  function animate(fn, duration=230) {
    cancelAnimationFrame(frame);
    const start = performance.now();
    function step(now) {
      const t = reduced.matches ? 1 : Math.min(1, Math.max(0, (now-start)/duration));
      fn(t*t*(3-2*t));
      if(t<1) frame=requestAnimationFrame(step);
    }
    step(start);
  }

  function update(message) {
    get('level').textContent='Level '+String(board.level).padStart(2,'0');
    get('water').textContent=board.pipes.filter(p=>p.wet).length+' / '+board.pipes.length+' filled';
    const count=board.moves+(board.moves===1?' turn':' turns');
    get('moves').textContent=count+' · Par '+board.par;
    get('pipe').textContent='Pipe '+(selected+1);
    status=board.solved?'Every pipe is flowing!':message||'Tap a pipe · Drag to orbit';
    showPreview(0);
    get('undo').disabled=!board.moves||board.solved;
    get('hint').disabled=board.solved;
    get('spread').setAttribute('aria-pressed',view.spread>1);
    axes.forEach((name,i)=>{
      get(name).disabled=!board.canTurn(selected,i);
      get(name).setAttribute('aria-pressed',axis===i);
    });
    for (const [id,sign] of [['minus',-1],['plus',1]]) {
      get(id).classList.toggle('suggested',hint?.direction===sign);
      get(id).setAttribute('aria-label','Rotate pipe '+(selected+1)+' by '+(90*sign)+' degrees around '+axes[axis]);
    }
    game.classList.toggle('solved',board.solved);
    get('next-level').hidden=!board.solved;
    get('turns').hidden=board.solved;
    game.style.setProperty('--axis',['#ff8699','#66ffc5','#8dccff'][axis]);
  }

  function select(i, requested=axis, message) {
    if(board.solved) return;
    if(board.pipes[i].fixed) {
      update(board.pipes[i].pump?'The gold pump stays fixed':'Gold bands hold this pipe in place');
      return;
    }
    hint=null;
    selected=i;
    axis=board.canTurn(i,requested)?requested:[0,1,2].find(a=>board.canTurn(i,a));
    update(message);
    redraw();
  }

  function cycle(step) {
    let i=selected, n=board.pipes.length;
    do { i=(i+step+n)%n; } while(board.pipes[i].fixed);
    select(i);
  }
  function turn(direction) {
    const prior=board.pipes.map(p=>({...p}));
    let move;
    if(direction===0) move=board.undo();
    else if(board.turn(selected,axis,direction)) move={i:selected,axis,direction};
    if(!move) return;
    selected=move.i; axis=move.axis; hint=null;
    if(!board.solved&&!board.canTurn(selected,axis)) axis=[0,1,2].find(a=>board.canTurn(selected,a));
    update(board.leaks+' open ends · Pick a pipe or tap Hint');
    animate(t=>paint(t===1?null:{...move,before:prior[selected],angle:move.direction*t*Math.PI/2}));
  }
  function start(index) {
    board.reset(index);
    view.home();
    select(board.pipes.findIndex(p=>!p.fixed),0);
  }

  get('prev').onclick=()=>cycle(-1);
  get('next').onclick=()=>cycle(1);
  axes.forEach((id,i)=>get(id).onclick=()=>select(selected,i));
  for(const [id,sign] of [['minus',-1],['plus',1]]) {
    const button=get(id);
    let pressed=null, releasedInside=false;
    const inside=e=>{
      const r=button.getBoundingClientRect();
      return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
    };
    const clear=()=>{if(preview===sign) showPreview(0)};
    button.onpointerenter=e=>{
      if(e.pointerType!=='touch'&&!e.buttons) showPreview(sign);
    };
    button.onpointerleave=clear;
    button.onfocus=()=>{if(button.matches(':focus-visible')&&pressed==null) showPreview(sign)};
    const cancel=()=>{
      pressed=null;
      releasedInside=false;
      clear();
    };
    button.onblur=cancel;
    globalThis.addEventListener('blur',cancel);
    button.onkeydown=e=>{
      if(e.repeat&&(e.key==='Enter'||e.key===' ')) e.preventDefault();
    };
    button.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0) return;
      pressed=e.pointerId;
      releasedInside=false;
      button.setPointerCapture(pressed);
      showPreview(sign,true);
    };
    button.onpointermove=e=>{
      if(e.pointerId!==pressed) return;
      if(inside(e)!==(preview===sign)) showPreview(preview===sign?0:sign,true);
    };
    // Captured touch clicks can still target the original button after
    // sliding away. Only a release inside counts as a deliberate move.
    button.onpointerup=e=>{
      if(e.pointerId!==pressed) return;
      pressed=null;
      releasedInside=inside(e);
      clear();
    };
    button.onpointercancel=button.onlostpointercapture=e=>{
      if(e.pointerId!==pressed) return;
      cancel();
    };
    button.onclick=e=>{
      // Consume one release per pointer click. Keyboard and assistive clicks
      // have no pointer sequence. Two genuine taps each get their own release.
      if((e?.detail||e?.pointerType)&&!releasedInside) return;
      cancel();
      turn(sign);
    };
  }
  get('undo').onclick=()=>turn(0);
  get('reset').onclick=()=>start(board.index);
  get('next-level').onclick=()=>start((board.index+1)%3);
  get('hint').onclick=()=>{
    const h=board.hint();
    if(!h) return;
    selected=h.i; axis=h.axis; hint=h;
    update('Turn pipe '+(h.i+1)+' on '+axes[axis]+' by '+(h.direction>0?'+':'−')+'90°');
    redraw();
  };
  get('spread').onclick=()=>{
    const from=view.spread, to=from>1?1:1.55;
    get('spread').setAttribute('aria-pressed',to>1);
    animate(t=>{view.spread=from+(to-from)*t;paint()});
  };
  get('home-view').onclick=()=>{view.home();get('spread').setAttribute('aria-pressed',false);redraw()};
  canvas.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,yaw:view.yaw,pitch:view.pitch,moved:false};
  };
  canvas.onpointermove=e=>{
    if(!drag||!e.isPrimary) return;
    const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if(!drag.moved&&Math.hypot(dx,dy)<5) return;
    drag.moved=true;
    view.yaw=drag.yaw-dx*.012;
    view.pitch=Math.min(1.5,Math.max(-1.5,drag.pitch+dy*.012));
    redraw();
  };
  canvas.onpointerup=e=>{
    if(!drag||!e.isPrimary) return;
    if(!drag.moved) {
      const rect=canvas.getBoundingClientRect();
      const i=view.hit(e.clientX-rect.left,e.clientY-rect.top);
      if(i!==undefined) select(i);
    }
    drag=null;
  };
  canvas.onlostpointercapture=()=>{drag=null};
  canvas.onkeydown=e=>{
    if(e.ctrlKey||e.altKey||e.metaKey) return;
    const k=e.key.toLowerCase();
    const keys={arrowleft:()=>cycle(-1),arrowright:()=>cycle(1),x:()=>select(selected,0),
      y:()=>select(selected,1),z:()=>select(selected,2),'-':()=>turn(-1),'+':()=>turn(1),'=':()=>turn(1)};
    if(Object.hasOwn(keys,k)) {
      e.preventDefault();
      if(e.repeat&&['-','+','='].includes(k)) return;
      keys[k]();
    }
  };
  game.hidden=false;
  try {
    start(0);
    new ResizeObserver(redraw).observe(canvas);
    get('still').hidden=true;
  } catch(e) {
    game.hidden=true;
    throw e;
  }
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(frame);cancelAnimationFrame(previewFrame);game.hidden=true;get('still').hidden=false});
  canvas.addEventListener('webglcontextrestored',()=>location.reload());
})();
