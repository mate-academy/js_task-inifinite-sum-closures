'use strict';

/***
 * @return {function}
 */
function makeInfinityAdder() {
  let sum = 0;
  let final = 0;

  function add(n) {
    if (typeof n !== 'undefined') {
      sum += n;
    } else {
      final = sum;
      sum -= sum;

      return final;
    }

    return add;
  }

  return add;
}

module.exports = makeInfinityAdder;
