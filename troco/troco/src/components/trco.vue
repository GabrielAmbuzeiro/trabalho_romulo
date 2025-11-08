<script setup>
import { ref } from 'vue';

// Variáveis reativas
const valorCompra = ref(0);
const valorPago = ref(0);
const troco = ref(0);
const mensagem = ref('');

// Função para calcular o troco
const calcularTroco = () => {
  const compra = parseFloat(valorCompra.value);
  const pago = parseFloat(valorPago.value);

  // 🚫 Verificação: valores inválidos ou negativos
  if (isNaN(compra) || isNaN(pago) || compra < 0 || pago < 0) {
    mensagem.value = 'Erro: insira valores válidos';
    troco.value = 0;
    return;
  }

  // 🚫 Valor pago menor que a compra
  if (pago < compra) {
    mensagem.value = 'Valor pago é insuficiente!';
    troco.value = 0;
  } else {
    troco.value = pago - compra;
    mensagem.value = '';
  }
};

</script>

<template>
  <div class="calculator">
    <h2>💰Calculadora de Troco</h2>

    <div class="input-group">
      <label for="valorCompra">Valor da compra:</label>
      <input
        id="valorCompra"
        v-model.number="valorCompra"
        type="number"
        min="0"
        step="0.01"
        placeholder="Ex: 50.00"
        @input="calcularTroco"
      >
    </div>

    <div class="input-group">
      <label for="valorPago">Valor pago:</label>
      <input
        id="valorPago"
        v-model.number="valorPago"
        type="number"
        min="0"
        step="0.01"
        placeholder="Ex: 100.00"
        @input="calcularTroco"
      >
    </div>

    <div class="result-group">
      <h3>Resultado:</h3>
      <p v-if="mensagem">{{ mensagem }}</p>
      <p v-else>Troco: R$ {{ troco.toFixed(2) }}</p>
    </div>
  </div>
</template>

<style scoped>
.calculator {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  background: #f9f9f9;
}
.input-group, .result-group {
  margin-bottom: 15px;
}
input[type="number"] {
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ddd;
  width: 100%;
  box-sizing: border-box;
}
h2 {
  text-align: center;
  color: #2c3e50;
}
p {
  font-size: 1.1em;
}
</style>
