const { expect } = require('chai');
const Mtrx = require('mtrx');

function expectClose(matrix, expected, delta = 1e-8) {
  expect(matrix.rows).to.equal(expected.length);
  expect(matrix.cols).to.equal(expected[0].length);

  for (let i = 0; i < expected.length; i++) {
    for (let j = 0; j < expected[0].length; j++) {
      expect(matrix.get(i, j)).to.be.closeTo(expected[i][j], delta);
    }
  }
}

describe('визначник і ранг', function () {
  it('рахує визначник квадратної матриці', function () {
    const m = new Mtrx([
      [1, 2, 0],
      [3, 4, 4],
      [5, 6, 3],
    ]);

    expect(m.det).to.equal(10);
    expect(m.rank).to.equal(3);
  });

  it('для неквадратної матриці визначник є NaN', function () {
    const m = new Mtrx([
      [1, 0, 0],
      [0, 1, 0],
    ]);

    expect(m.det).to.be.NaN;
  });

  it('ранг падає, якщо рядки лінійно залежні', function () {
    const full = Mtrx.eye(2);
    const singular = new Mtrx([
      [1, 2],
      [2, 4],
    ]);

    expect(full.rank).to.equal(2);
    expect(singular.rank).to.equal(1);
    expect(Mtrx.isSingular(singular)).to.equal(true);
    expect(Mtrx.isSingular(full)).to.equal(false);
  });
});

describe('транспонування і обернена матриця', function () {
  it('T міняє рядки і стовпці місцями', function () {
    const m = new Mtrx([
      [1, 2, 3],
      [4, 5, 6],
    ]);

    expect(Mtrx.equalAll(m.T(), [
      [1, 4],
      [2, 5],
      [3, 6],
    ])).to.equal(true);
  });

  it('добуток матриці на обернену близький до одиничної', function () {
    const m = new Mtrx([
      [4, 7],
      [2, 6],
    ]);
    const inverse = m.inv();

    expectClose(inverse, [
      [0.6, -0.7],
      [-0.2, 0.4],
    ]);
    expectClose(m.mul(inverse), [
      [1, 0],
      [0, 1],
    ]);
  });

  it('inv неквадратної матриці кидає помилку', function () {
    const m = new Mtrx([
      [1, 2, 3],
      [4, 5, 6],
    ]);

    expect(() => m.inv()).to.throw(Error);
  });

  it('inv виродженої матриці кидає помилку', function () {
    const m = new Mtrx([
      [1, 2],
      [2, 4],
    ]);

    expect(() => m.inv()).to.throw(Error);
  });
});
