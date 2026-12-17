'use strict';

/***
 * @return {function}
 */
function makeInfinityAdder() {
  let sum = 0;

  const adder = (a) => {
    if (a === undefined) {
      const memorySum = sum;

      sum = 0;

      return memorySum;
    } else {
      sum += a;

      return adder;
    }
  };

  return adder;
}

module.exports = makeInfinityAdder;
