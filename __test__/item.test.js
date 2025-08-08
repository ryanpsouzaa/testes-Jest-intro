import Item from "../item.js";

describe("Testes dos itens", ()=>{
  it("Deve ter 3 campos: nome, valor, quantidade", ()=>{
    const item = new Item("Cenoura", 1.50, 10);

    expect(item.nome).toBe("Cenoura");
    expect(item.valor).toBe(1.50);
    expect(item.quantidade).toBe(10);
  });
  it("Deve ter o preco calculado de acordo com a quantidade", ()=>{
    const itemUm = new Item("Cenoura", 1.50, 10);
    const itemDois = new Item("Batata", 2.50, 20);

    expect(itemUm.pegaValorTotalItem()).toBeCloseTo(15.00);
    expect(itemDois.pegaValorTotalItem()).toBeCloseTo(50.00);
  })
})