const { expect } = require('chai');
const Mtrx = require('mtrx');

describe('арифметика матриць', function () {
  let a;
  let b;

  beforeEach(function () {
    a = new Mtrx([
      [1, 2],
      [3, 4],
    ]);
    b = new Mtrx([
      [5, 6],
      [7, 8],
    ]);
  });

  it('add додає матриці однакового розміру', function () {
    const sum = a.add(b);

    expect(Mtrx.equalAll(sum, [[6, 8], [10, 12]])).to.equal(true);
  });

  it('sub віднімає матриці однакового розміру', function () {
    const diff = b.sub(a);

    expect(Mtrx.equalAll(diff, [[4, 4], [4, 4]])).to.equal(true);
  });

  it('add різних розмірів кидає TypeError', function () {
    const wide = new Mtrx([[1, 2, 3], [4, 5, 6]]);

    expect(() => a.add(wide)).to.throw(TypeError);
  });

  it('mul множить матрицю на число', function () {
    const scaled = a.mul(2);

    expect(Mtrx.equalAll(scaled, [[2, 4], [6, 8]])).to.equal(true);
  });

  it('mul множить матрицю на матрицю', function () {
    const product = a.mul(b);

    expect(Mtrx.equalAll(product, [[19, 22], [43, 50]])).to.equal(true);
  });

  it('mul несумісних розмірів кидає TypeError', function () {
    const wide = new Mtrx([[1, 2, 3], [4, 5, 6]]);
    const tall = new Mtrx([[1, 2], [3, 4]]);

    expect(() => wide.mul(tall)).to.throw(TypeError);
  });

  it('div ділить кожен елемент на число', function () {
    const halved = b.div(2);

    expect(Mtrx.equalAll(halved, [[2.5, 3], [3.5, 4]])).to.equal(true);
  });
});
