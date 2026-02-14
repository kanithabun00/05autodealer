import {reviews} from '../data/reviews.js'
console.log(reviews)

const navElement = document.querySelector('#theNav')
const btnElement = document.querySelector('#theButton')

btnElement.addEventListener('click', () => {
    btnElement.classList.toggle('open')
    navElement.classList.toggle('open')
})

//create empty review card
const customerReview = document.querySelector('#reviewBox')
for (let x = 0; x < reviews.length; x++) {

    //create a section
    const reviewSection = document.createElement('section')
    const customerName = document.createElement('h3')
    customerName.textContent = reviews[x].name

    const customerStar = document.createElement('div')

    for (let step = 0; step < reviews[x].stars; step++) {
        const starIcon = document.createElement('img')
        starIcon.src = "./images/star.svg"

        customerStar.appendChild(starIcon)
    }

    const customerComment = document.createElement('p')
    customerComment.textContent = reviews[x].text

    //append child elements to section
    reviewSection.appendChild(customerName)
    reviewSection.appendChild(customerStar)
    reviewSection.appendChild(customerComment)

    //add card to page
    customerReview.appendChild(reviewSection)
}