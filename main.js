'use Strict'

function adicionarProduto() {
    const codigo = document.getElementById('codigo')
    const produto = document.getElementById('produto')
    const quantidade = document.getElementById('quantidade')
    const lista = document.getElementById('lista')

    const valorCodigo = codigo.value.trim()
    const valorProduto = produto.value.trim()
    const valorQuantidade = quantidade.value.trim()

    if (valorCodigo === '' || isNaN(valorCodigo)) {
        alert('ERRO: O campo não foi preenchido corretamente')
        codigo.value = ''
        codigo.focus()
    }


    if(valorProduto === '' || !isNaN(valorProduto)){
        alert('ERRO: O campo não foi preenchido corretamente')
        produto.value = ''
    
    }

     if (valorQuantidade === '' || isNaN(valorQuantidade)) {
        alert('ERRO: A quantidade não pode ficar vazia!')
        quantidade.value = ''
        
    }else{
    const span = document.createElement('span')
    span.textContent = `Código: ${valorCodigo} | Produto: ${valorProduto} | Quantidade: ${valorQuantidade}`
    span.className = 'bg-blue-200 px-8 py-2'

    lista.appendChild(span)

    codigo.value = ''
    produto.value = ''
    quantidade.value = ''


    codigo.focus()

    }
}
