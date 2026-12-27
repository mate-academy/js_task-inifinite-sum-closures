'use strict';

/**
 * @returns {Function}
 */
function makeInfinityAdder() {
  let total = 0;

  return function infinityAdder(number) {
    if (number === undefined) {
      const result = total;

      total = 0;

      return result;
    }

    total += number;

    return infinityAdder;
  };
}

module.exports = makeInfinityAdder;
