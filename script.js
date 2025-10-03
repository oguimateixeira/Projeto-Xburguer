const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMap = document.querySelector('.mape')
const buttonSum = document.querySelector('.sum')
const buttonFilter = document.querySelector('.filter-all')


function MostrandoTudo (productArray){
    let myLi = ''
    productArray.forEach ((product)=>{
        myLi +=
        `
        <li>
            <img src= ${product.src}>
            <p>${product.name}</p>
            <p class="lanches-value">R$ ${product.price}</p>
        </li>
        
        `
    })

    list.innerHTML = myLi
}

function Mapeando() {
  const mope = menuOpitions.map((product) => ({
    ...product,
    price: product.price * 0.9,
  }))

  MostrandoTudo(mope)
}

function SumAll() {
  const Somando = menuOpitions.reduce((acc, ValorTotal) => acc + ValorTotal.price, 0)

  list.innerHTML =
    `
      <li>
        <div class="resultado-soma">
          <span>O Valor da soma de todos os Lanches é:</span><br>
          <strong>R$ ${Somando}</strong>
        </div>
      </li>
    `
}



function Filtrando(){
    const FilterAll = menuOpitions.filter((vaganos) => vaganos.vegan)
    MostrandoTudo(FilterAll)
}


buttonShowAll.addEventListener('click', ()=>MostrandoTudo(menuOpitions))
buttonMap.addEventListener('click', Mapeando)
buttonSum.addEventListener('click', SumAll)
buttonFilter.addEventListener('click', Filtrando)


