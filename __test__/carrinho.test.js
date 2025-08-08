import Carrinho from "../carrinho.js";
import Item from "../item.js";
//Carrinho -> itens(array), subtotal, frete, total
//adiciona(item) -> no array
//adiciona(frete)
//calcularTotal = pega o valor de cada Item(valor + quant) e soma com o frete
//finalizaCompra = retorna o subtotal dos itens, frete e valor total do carrinho
//finalizaCompra falha se nao tiver itens no carrinho (throw new Error)
let carrinho;
let itemUm;
let itemDois;
beforeEach(() => {
  //ARRANGE
  carrinho = new Carrinho();
  itemUm = new Item("TV", 3500.00, 5);
  itemDois = new Item("Smartphone", 2000.00, 2);
})

describe("Testes dos carrinhos", ()=>{
  it("Construtor de carrinho deve inicializar array vazio e todos os outros null", ()=>{

    //ASSERT
    expect(carrinho.itens.length).toBe(0);
    expect(carrinho.frete).toBeNull();
    expect(carrinho.subtotal).toBeNull();
    expect(carrinho.total).toBeNull();
    
  });

  it("Frete deve ser adicionado no carrinho", ()=>{
    //ARRANGE
    const esperado = 10.00;

    //ACT
    carrinho.adicionaFrete(esperado);

    //ASSERT
    expect(carrinho.frete).toBe(esperado);
  });

  it("Carrinho deve ter itens adicionados por metodo", ()=>{
    //ACT
    carrinho.adiciona(itemUm);
    carrinho.adiciona(itemDois);

    //ASSERT
    expect(carrinho.itens.length).toBe(2);
    expect(carrinho.itens).toContain(itemUm);
    expect(carrinho.itens).toContain(itemDois);

    expect(carrinho.itens.some(item => item.nome === "TV")).toBeTruthy();
    expect(carrinho.itens.some(item => item.nome === "Smartphone")).toBeTruthy();
  })

  it("Carrinho deve ter subtotal e total calculados a partir de calcularTotal()", ()=>{
    //ARRANGE
    carrinho.adiciona(itemUm);
    carrinho.adiciona(itemDois);
    carrinho.adicionaFrete(10.00);

    const valorItemUm = itemUm.pegaValorTotalItem();
    const valorItemDois = itemDois.pegaValorTotalItem();
    const valorFrete = carrinho.frete;

    //ACT
    const valorTotal = carrinho.calculaTotal();
  
    //ASSERT
    expect(carrinho.subtotal).toBeCloseTo(valorItemUm + valorItemDois);
    expect(valorTotal).toBeCloseTo(valorItemUm + valorItemDois + valorFrete);
  });

  it("Deve retornar subtotal, frete e total ao finalizaCompra()", ()=>{
    //ARRANGE
    carrinho.adiciona(itemUm);
    carrinho.adiciona(itemDois);
    carrinho.adicionaFrete(20.00);

    const freteEsperado = carrinho.frete;
    const subtotalEsperado = itemUm.pegaValorTotalItem() + itemDois.pegaValorTotalItem();
    const totalEsperado = subtotalEsperado + freteEsperado;

    //ACT
    const {subtotal, frete, total} = carrinho.finalizaCompra();
    //expect(carrinho.finalizaCompra()).toBeStrictEqual({
    //  subtotal: 21500,
    //  frete: 20.00,
    //  total: 21520
    //});

    //ASSERT
    expect(subtotal).toBeCloseTo(subtotalEsperado);
    expect(frete).toBe(freteEsperado);
    expect(total).toBeCloseTo(totalEsperado);
  })

  it("Deve ser lancado Error caso nao exista itens no carrinho ao finalizarCompra()", ()=>{
    //ASSERT
    expect(() => carrinho.finalizaCompra()).toThrow(Error);
    expect(() => carrinho.finalizaCompra()).toThrow("Carrinho de compras vazio");
    expect(carrinho.itens.length).toBe(0);
  });
});