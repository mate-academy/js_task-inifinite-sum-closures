'use strict';

/***
 * @return {function}
 */
function makeInfinityAdder() {
  let total = 0;

  const makeAdder = (addend) => {
    if (addend !== undefined) {
      total += addend;

      return makeAdder;
    } else {
      const finalSum = total;

      total = 0;

      return finalSum;
    }
  };

  return makeAdder;
}

module.exports = makeInfinityAdder;
