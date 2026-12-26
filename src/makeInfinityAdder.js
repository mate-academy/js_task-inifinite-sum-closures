'use strict';

/***
 * @return {function}
 */
function makeInfinityAdder() {
  let total = 0;

  return function sum(number) {
    if (number === undefined) {
      const result = total;

      total = 0;

      return result;
    }
    total = total + number;

    return sum;
  };
}

module.exports = makeInfinityAdder;
