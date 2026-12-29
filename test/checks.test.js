const { expect } = require('chai');
const Mtrx = require('mtrx');

describe('перевірки типу і форми', function () {
  const matrix = new Mtrx([
    [1, 0],
    [0, 2],
  ]);
  const sameShape = [[4, 5], [6, 7]];
  const otherShape = [[1, 2, 3], [4, 5, 6]];

  it('isMtrx відрізняє екземпляр Mtrx від звичайного масиву', function () {
    expect(Mtrx.isMtrx(matrix)).to.equal(true);
    expect(Mtrx.isMtrx(sameShape)).to.equal(false);
  });

  it('isMtrxLike приймає прямокутний масив чисел', function () {
    expect(Mtrx.isMtrxLike(sameShape)).to.equal(true);
    expect(Mtrx.isMtrxLike(matrix)).to.equal(true);
    expect(Mtrx.isMtrxLike([1, 2, 3])).to.equal(false);
    expect(Mtrx.isMtrxLike(7)).to.equal(false);
  });

  it('isDiag істинний лише для квадратної діагональної матриці', function () {
    expect(Mtrx.isDiag(Mtrx.eye(3))).to.equal(true);
    expect(Mtrx.isDiag(matrix)).to.equal(true);
    expect(Mtrx.isDiag([[1, 2], [3, 4]])).to.equal(false);
  });

  it('isSameShape порівнює кількість рядків і стовпців', function () {
    expect(Mtrx.isSameShape(matrix, sameShape)).to.equal(true);
    expect(Mtrx.isSameShape(matrix, otherShape)).to.equal(false);
  });
});

describe('клонування і порівняння', function () {
  it('clone дає незалежну копію', function () {
    const original = new Mtrx([
      [1, 2],
      [3, 4],
    ]);
    const copy = Mtrx.clone(original);

    copy.set(0, 0, 9);

    expect(Mtrx.isMtrx(copy)).to.equal(true);
    expect(original.get(0, 0)).to.equal(1);
    expect(copy.get(0, 0)).to.equal(9);
  });

  it('equalAll істинний, коли збігаються всі елементи', function () {
    const m = new Mtrx([
      [1, 2],
      [3, 4],
    ]);

    expect(Mtrx.equalAll(m, [[1, 2], [3, 4]])).to.equal(true);
    expect(Mtrx.equalAll(m, [[1, 0], [3, 4]])).to.equal(false);
  });

  it('equalAny істинний, коли збігається хоча б один елемент', function () {
    const m = new Mtrx([
      [1, 0],
      [0, 0],
    ]);

    expect(Mtrx.equalAny(m, [[1, 2], [3, 4]])).to.equal(true);
    expect(Mtrx.equalAny(m, [[9, 8], [7, 6]])).to.equal(false);
  });

  it('порівняння матриць різного розміру кидає TypeError', function () {
    const m = Mtrx.eye(2);

    expect(() => Mtrx.equalAll(m, [[1, 2, 3]])).to.throw(TypeError);
  });
});
