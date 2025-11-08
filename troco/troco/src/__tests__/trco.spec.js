import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import TrocoCalculator from '/home/gabriel/workspace/troco/troco/src/components/trco.vue'; // ajuste o caminho conforme sua pasta

describe('Calculadora de Troco', () => {
  // Teste 1: Renderização inicial
  it('renderiza corretamente e inicia com valores zerados', () => {
    const wrapper = mount(TrocoCalculator);

    expect(wrapper.find('#valorCompra').element.value).toBe('0');
    expect(wrapper.find('#valorPago').element.value).toBe('0');
    expect(wrapper.find('p').text()).toContain('Troco: R$ 0.00');
  });

  // Teste 2: Cálculo correto do troco
  it('calcula o troco corretamente quando o valor pago é maior que o valor da compra', async () => {
    const wrapper = mount(TrocoCalculator);

    await wrapper.find('#valorCompra').setValue(50);
    await wrapper.find('#valorPago').setValue(100);

    expect(wrapper.find('p').text()).toContain('Troco: R$ 50.00');
  });

  // Teste 3: Valor pago menor que a compra
  it('exibe mensagem de erro quando o valor pago é insuficiente', async () => {
    const wrapper = mount(TrocoCalculator);

    await wrapper.find('#valorCompra').setValue(100);
    await wrapper.find('#valorPago').setValue(50);

    expect(wrapper.find('p').text()).toContain('Valor pago é insuficiente!');
  });

  // Teste 4: Entrada inválida (letras)
  it('exibe erro quando valores não são números', async () => {
    const wrapper = mount(TrocoCalculator);

    await wrapper.find('#valorCompra').setValue('abc');
    await wrapper.find('#valorPago').setValue('xyz');

    expect(wrapper.find('p').text()).toContain('Erro: insira valores válidos');
  });

  // Teste 5: Valor pago negativo
  it('exibe erro quando o valor pago é negativo', async () => {
    const wrapper = mount(TrocoCalculator);

    await wrapper.find('#valorCompra').setValue(100);
    await wrapper.find('#valorPago').setValue(-50);

    // O método já trata valores inválidos (NaN, negativos)
    expect(wrapper.find('p').text()).toContain('Erro: insira valores válidos');
  });

  // Teste 6: Valor da compra negativo
  it('exibe erro quando o valor da compra é negativo', async () => {
    const wrapper = mount(TrocoCalculator);

    await wrapper.find('#valorCompra').setValue(-20);
    await wrapper.find('#valorPago').setValue(50);

    expect(wrapper.find('p').text()).toContain('Erro: insira valores válidos');
  });

  // Teste 7: Troco igual a zero (pagamento exato)
  it('mostra troco igual a zero quando o valor pago é igual ao da compra', async () => {
    const wrapper = mount(TrocoCalculator);

    await wrapper.find('#valorCompra').setValue(75);
    await wrapper.find('#valorPago').setValue(75);

    expect(wrapper.find('p').text()).toContain('Troco: R$ 0.00');
  });
});
