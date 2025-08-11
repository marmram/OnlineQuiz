let textOfQuestion = document.querySelector('.text-of-question')
let options = document.querySelectorAll('.option')
const nextBtn = document.querySelector('.next-btn')
const numberQueNow = document.querySelector('.number-que-now')
const numberQueTotal = document.querySelector('.number-que-total')
const questionNow = document.querySelector('.question-now')
const resultBtn = document.querySelector('.result-btn')
const p = document.querySelector('p')
const numberResult = document.querySelector('.number-result')
let continuee = true
let questions = [
    { id: 1, q: "زمان اختراغ تلوزیون چه سالی است؟", options: [1927, 1930, 1890, 1980], result: 1927 },
    { id: 2, q: "قدمت کدام یک بیشتر است؟", options: ["اسرائیل", "جنتی", "کویت"], result: "جنتی" },
    { id: 3, q: "در کدام سال جنپ جهانی دوم به پایان رسید؟", options: ["1939", "1945", "1950"], result: "1945" },
    { id: 4, q: "جمعیت کدام کشور بیشتر است؟", options: ["هند", "چین", "آمریکا", "اندونزی"], result: "هند" },
    { id: 5, q: "در سال 2025، تعدار روز های سال کبیسه چندروز است؟", options: ["365", "364", "366", "بستگی به کشور دارد"], result: "364" },
    { id: 6, q: "بزرگترین حیوان روی کره زمین کدام است؟", options: ["فیل", "نهنگ آبی", " کوسه وال", "خرس قطبی"], result: "نهنگ آبی" },
]
let score = 0;
let askedQ = []
let randomIndex = 0
function randomQuestion() {
    if (askedQ.length === questions.length || continuee === false) {
        textOfQuestion.innerHTML = "سوالات تمام شد!";
        nextBtn.style.display = "none"
        resultBtn.classList.add('end');
        p.style.display = 'none'
        questionNow.style.display = "none"
        numberResult.innerHTML = score
        resultBtn.style.display = 'none'
        document.querySelector('.p').style.display = "block"
        return;
    }
    do {
        randomIndex = Math.floor(Math.random() * questions.length);

    }
    while (askedQ.includes(randomIndex))

    askedQ.push(randomIndex)
    let question = questions[randomIndex]



    questionNow.innerHTML = ""
    textOfQuestion.innerHTML = question.q

    let shuffleOpt = shuffleOptions([...question.options])

    shuffleOpt.forEach((e, i) => {
        let id = `q${randomIndex}_opt${i}`
        questionNow.insertAdjacentHTML("beforeend", `
        <div class="option">
                <input type="radio" id="${id}" name="options" value="${e}">
                <label for="${id}">${e}</label>
            </div>
        `)
    })
    numberQueNow.innerHTML = askedQ.length
    numberQueTotal.innerHTML = questions.length

}

function shuffleOptions(options) {
    let newOptions = []
    let copyOpt = options.slice()

    while (copyOpt.length > 0) {
        let randomOpt = Math.floor(Math.random() * copyOpt.length)
        newOptions.push(copyOpt.splice(randomOpt, 1)[0])
    }
    return newOptions;
}

function scoreCalculate() {
    const selected = document.querySelector('input[name="options"]:checked');

    if (selected) {
        let question = questions[randomIndex]

        if (String(selected.value) === String(question.result)
            && question.result !== undefined ) 
        {
            score++
        }

    }
    randomQuestion()
}

function result() {
    let endTask = confirm("به تمامی سوالات پاسخ ندادید. \n میخواهد انصراف دهید؟")
    if (endTask) {
        continuee = false
        scoreCalculate()
    }

}

nextBtn.addEventListener("click", scoreCalculate)
resultBtn.addEventListener("click", result)

randomQuestion()