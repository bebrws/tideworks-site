(() => {
  'use strict';

  const board = document.getElementById('pipes');
  const prompt = document.getElementById('prompt');
  const reset = document.getElementById('reset');
  const hint = document.getElementById('hint');

  // Each row lists solved fittings and their clockwise quarter turns from the SVG.
  // Start by backing out the listed moves, so a hint always has a solution to follow.
  const puzzles = [
    {
      solution: [
        ['pump', 1], ['straight', 1], ['bend', 2],
        ['bend', 1], ['tee', 2],      ['tee', 3],
        ['end', 0],  ['end', 0],      ['end', 0]
      ],
      moves: [4, 3, 7, 8]
    },
    {
      solution: [
        ['end', 1],  ['bend', 2], ['end', 2],
        ['pump', 1], ['tee', 3],  ['straight', 0],
        ['end', 1],  ['tee', 0],  ['bend', 3]
      ],
      moves: [2, 4, 1, 1, 6, 6]
    },
    {
      solution: [
        ['bend', 1], ['tee', 2],      ['bend', 2],
        ['end', 0],  ['pump', 0],     ['straight', 0],
        ['end', 1],  ['straight', 1], ['bend', 3]
      ],
      moves: [1, 0, 7, 6, 2, 2, 3, 6]
    }
  ];

  const ports = {
    pump: ['N', 'E', 'S', 'W'],
    end: ['N', 'E', 'S', 'W'],
    bend: ['NE', 'ES', 'SW', 'NW'],
    straight: ['NS', 'EW'],
    tee: ['NEW', 'NES', 'ESW', 'NSW']
  };
  const direction = { N: 'up', E: 'right', S: 'down', W: 'left' };
  let level = 0;
  let tiles;
  let solved;

  function flow(openings) {
    const wet = new Set([tiles.findIndex(tile => tile.type === 'pump')]);
    let sealed = true;
    // Iterating a Set visits newly reached pipes once, even if the route loops.
    for (const i of wet) {
      const neighbor = { N: i - 3, E: i % 3 === 2 ? -1 : i + 1, S: i + 3, W: i % 3 === 0 ? -1 : i - 1 };
      const opposite = { N: 'S', E: 'W', S: 'N', W: 'E' };
      for (const port of openings[i]) {
        const next = neighbor[port];
        if (openings[next]?.includes(opposite[port])) wet.add(next);
        else sealed = false;
      }
    }
    return { wet, sealed };
  }

  function label(button, text) {
    button.title = text;
    button.setAttribute('aria-label', text);
  }

  function draw(message) {
    const openings = tiles.map(({ type, turns }) => ports[type][turns % ports[type].length]);
    const { wet, sealed } = flow(openings);
    solved = sealed && wet.size === tiles.length;
    board.classList.toggle('solved', solved);
    tiles.forEach(({ button, use, type, turns }, i) => {
      const fixed = type === 'pump';
      const connected = wet.has(i);
      button.classList.toggle('wet', connected);
      button.style.setProperty('--angle', `${turns * 90}deg`);
      use.setAttribute('href', '#' + type + (connected && !fixed ? '-wet' : ''));
      button.setAttribute('aria-disabled', String(fixed || solved));
      const sides = [...openings[i]].map(port => direction[port]).join(', ');
      const name = fixed ? 'fixed gold pump' : type + ' pipe';
      const action = fixed || solved ? '' : '. Rotate clockwise';
      button.setAttribute('aria-label',
        `Row ${Math.floor(i / 3) + 1}, column ${i % 3 + 1}, ${name}, ${connected ? 'wet' : 'dry'}, openings ${sides}${action}`);
    });
    label(reset, solved ? 'Next puzzle' : 'Restart puzzle');
    label(hint, solved ? 'Puzzle solved' : 'Hint: turn one pipe');
    hint.setAttribute('aria-disabled', String(solved));
    prompt.textContent = solved ? 'Solved! All pipes flow.' : message || `${wet.size} of 9 connected`;
  }

  function turn(i) {
    if (solved || tiles[i].type === 'pump') return;
    tiles[i].turns++;
    draw();
  }

  function start(message) {
    const { solution, moves } = puzzles[level];
    tiles = solution.map(([type, target], i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = type === 'pump' ? 'tile fixed' : 'tile';
      button.innerHTML = '<svg viewBox="0 0 100 100" aria-hidden="true"><use></use></svg>';
      button.addEventListener('click', () => turn(i));
      return { button, use: button.querySelector('use'), type, target, turns: target };
    });
    for (const i of moves) tiles[i].turns = (tiles[i].turns + 3) % 4;
    draw(message);
    board.replaceChildren(...tiles.map(tile => tile.button));
  }

  hint.addEventListener('click', () => {
    if (solved) return;
    // Include every tile so hints can also undo an unexpected player turn.
    const order = [...puzzles[level].moves, ...tiles.keys()];
    const i = order.find(index => {
      const { turns, target, type } = tiles[index];
      return (turns - target) % ports[type].length !== 0;
    });
    if (i !== undefined) turn(i);
  });

  reset.addEventListener('click', () => {
    if (solved) {
      level = (level + 1) % puzzles.length;
      start(`Puzzle ${level + 1} of ${puzzles.length}`);
    } else {
      start('Puzzle restarted');
    }
  });

  start('Tap a pipe to rotate');
})();
