'use strict';

/***
 * @return {function}
 */
function makeInfinityAdder() {
  let sum = 0;
  let final = 0;

  function makeAdder(n) {
    if (typeof n !== 'undefined') {
      sum += n;
    } else {
      final = sum;
      sum -= sum;

      return final;
    }

    return makeAdder;
  }

  return makeAdder;
}

module.exports = makeInfinityAdder;
