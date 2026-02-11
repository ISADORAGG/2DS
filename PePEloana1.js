25/8/2025

<script>
    function calcular() 
      const valor = parseFloat(document.getElementById('valorCompra').value);
      const pagamento = document.getElementById('pagamento').value;
      if (isNaN(valor) || valor <= 0) {
        document.getElementById('resultado').textContent = "Digite um valor válido para a compra.";
        return;
      }
      let valorFinal;
      if (pagamento === 'avista') {
        if (valor > 500) {
          valorFinal = valor * 0.80;
        } else {
          valorFinal = valor;
        }
      } else {
        valorFinal = valor * 1.10;
      }
      document.getElementById('resultado').textContent =
        `Valor final da compra: R$ ${valorFinal.toFixed(2)}`;
    
  </script>
</body>
</html>

























































































