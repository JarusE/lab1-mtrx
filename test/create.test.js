const { expect } = require('chai');
const Mtrx = require('mtrx');

describe('створення матриць', function () {
  it('конструктор приймає двовимірний масив', function () {
    const m = new Mtrx([
      [1, 2, 3],
      [4, 5, 6],
    ]);

    expect(Mtrx.isMtrx(m)).to.equal(true);
    expect(m.rows).to.equal(2);
    expect(m.cols).to.equal(3);
    expect(Mtrx.equalAll(m, [[1, 2, 3], [4, 5, 6]])).to.equal(true);
  });

  it('масив чисел стає діагональною матрицею', function () {
    const m = new Mtrx([2, 4, 6]);

    expect(Mtrx.equalAll(m, [
      [2, 0, 0],
      [0, 4, 0],
      [0, 0, 6],
    ])).to.equal(true);
  });

  it('заповнює матрицю одним числом', function () {
    const m = new Mtrx(2, 2, 9);

    expect(m.rows).to.equal(2);
    expect(m.cols).to.equal(2);
    expect(Mtrx.equalAll(m, [[9, 9], [9, 9]])).to.equal(true);
  });

  it('будує елементи функцією від індексів', function () {
    const m = new Mtrx(2, 3, (i, j) => i + j);

    expect(Mtrx.equalAll(m, [[0, 1, 2], [1, 2, 3]])).to.equal(true);
  });

  it('кидає TypeError на неприпустимий аргумент', function () {
    expect(() => new Mtrx('abc')).to.throw(TypeError);
  });
});

describe('фабрики zeros, ones, eye, diag', function () {
  it('zeros будує матрицю з нулів заданого розміру', function () {
    const m = Mtrx.zeros(2, 3);

    expect(m.rows).to.equal(2);
    expect(m.cols).to.equal(3);
    expect(Mtrx.equalAll(m, [[0, 0, 0], [0, 0, 0]])).to.equal(true);
  });

  it('ones заповнює матрицю одиницями', function () {
    const m = Mtrx.ones(2, 3);

    expect(Mtrx.equalAll(m, [[1, 1, 1], [1, 1, 1]])).to.equal(true);
  });

  it('eye будує одиничну матрицю', function () {
    const m = Mtrx.eye(3);

    expect(Mtrx.equalAll(m, [
      [1, 0, 0],
      [0, 1, 0],
      [0, 0, 1],
    ])).to.equal(true);
  });

  it('diag ставить числа на діагональ', function () {
    const m = Mtrx.diag([2, 4, 6]);

    expect(Mtrx.equalAll(m, [
      [2, 0, 0],
      [0, 4, 0],
      [0, 0, 6],
    ])).to.equal(true);
  });
});

describe('доступ до елементів', function () {
  it('get читає елемент, set записує число', function () {
    const m = Mtrx.zeros(2, 2);

    expect(m.get(0, 1)).to.equal(0);

    m.set(0, 1, 5);

    expect(m.get(0, 1)).to.equal(5);
    expect(m.get(1, 1)).to.equal(0);
  });
});
