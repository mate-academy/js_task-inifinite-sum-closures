'use strict';

/**
 * @returns {Function}
 */
function makeInfinityAdder() {
  let total = 0;

  return function infinityAdder(number = 0) {
    total += number;

    return total;
  };
}

module.exports = makeInfinityAdder;
