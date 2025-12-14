'use strict'
const modalFunc = () => {
	const modal = document.querySelector('.card-modal_overlay')
	const overlay = document.querySelector('.modal__close')
	const modalBtn = document.querySelector('.header_btn-2')
	const modalClose = document.querySelector('.modal-close')
	const btnModalClose = document.querySelector('.card-footer_btn-2')
	modalBtn.addEventListener('click', () => {
		modal.classList.remove('hidden')
		overlay.classList.remove('hidden')
	})

	function close_modal() {
		modal.classList.add('hidden')
		overlay.classList.add('hidden')
	}
	btnModalClose.addEventListener('click', close_modal)
	modalClose.addEventListener('click', close_modal)
	overlay.addEventListener('click', () => {
		close_modal()
	})
}

// const restsFunc = () => {
// 	const container = document.querySelector('.products_wrapper')

// 	const restArr = [
// 		{
// 			id: 0,
// 			title: 'Пицца плюс',
// 			time: 50,
// 			rating: 4.5,
// 			price: 900,
// 			type: 'Пицца',
// 			image: 'img/goods-4.jpg',
// 		},
// 	]

// 	const loading = () => {
// 		container.innerHTML =
// 			'<p style="width: 100%; text-align:center;"> Загрузка </p>'
// 	}
// 	const randerRests = array => {
// 		container.innerHTML = ''
// 		array.forEach(card => {
// 			container.insertAdjacentHTML(
// 				'beforeend',
// 				`
//         		<a href="goods.html" class="products_card">
// 					<div class="products_card-img">
// 						<img src="${card.image}" alt="Product image" />
// 					</div>
// 					<div class="products_card-description">
// 						<div class="products_card-description-row">
// 							<h4 class="products_card-description_title">${card.title}</h4>
// 							<div class="products_card-description_badge">${card.time} минут</div>
// 						</div>
// 						<div class="products_card-description-row">
// 							<div class="products_card-description-info">
// 								<div class="products_card-description-rating">
// 									<img src="img/star.svg" />${card.rating}
// 								</div>
// 								<div class="products_card-description-price">${card.price}</div>
// 								<div class="products_card-description-group">${card.type}</div>
// 							</div>
// 						</div>
// 					</div>
// 				</a>
//         `
// 			)
// 		})
// 	}
// 	loading()
// 	setTimeout(() => {
// 		randerRests(restArr)
// 	}, 2000)
// }

modalFunc()
restsFunc()
