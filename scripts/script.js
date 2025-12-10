// ScrollToTop button
const scrollBtn = document.querySelector('.scrollBtn')

window.onscroll = () => {
	if (window.scrollY > 600) {
		scrollBtn.style.opacity = '1'
	} else if (window.scrollY < 600) {
		scrollBtn.style.opacity = '0'
	}
}

scrollBtn.onclick = () => {
	window.scrollTo(0, 0)
}

// Script for toggle menu
const menu = document.querySelector('.menu')
const burger = document.querySelector('.burger')
const link = document.querySelectorAll('.menu-link')
const wrap = document.querySelector('.hero')

burger.onclick = () => {
	burger.classList.toggle('active')
	burger.classList.contains('active')
		? menu.classList.add('sm:translate-x-0')
		: menu.classList.remove('sm:translate-x-0')
}

link.forEach(item => {
	item.addEventListener('click', () => {
		menu.classList.remove('sm:translate-x-0')
		burger.classList.remove('active')
	})
})
wrap.addEventListener('click', () => {
	menu.classList.remove('sm:translate-x-0')
	burger.classList.remove('active')
})

// Паралакс картинки в блоке Hero
document.addEventListener('DOMContentLoaded', function () {
	const layer = document.querySelector('.hero__img')
	document.addEventListener('mousemove', event => {
		layer.style.transform =
			'translate3d(' +
			(event.clientX * 0.3) / 4 +
			'px,' +
			(event.clientY * 0.4) / 6 +
			'px, 0px)'
	})
})

// Script for advantages

const { createApp, ref } = Vue

createApp({
	setup() {	
		const cards = ref([
				{
					id: 1,
					img: 'img/adv/1.png',
					title: 'Сайт, который реально продаёт',
					description:
						'Не просто страница в интернете, а инструмент, который ведёт к заявке, оплате или записи на консультацию.',
				},
				{
					id: 2,
					img: 'img/adv/2.png',
					title: 'Молниеносная скорость загрузки',
					description:
						'Оптимизирую всё: от кода до картинок. Никто не уйдёт из-за тормозов. Google — в восторге.',
				},
				{
					id: 3,
					img: 'img/adv/3.png',
					title: 'Удобство на всех устройствах без исключений',
					description:
						'70% трафика — с мобильных. Делаю так, чтобы с телефона всё выглядело идеально.',
				},
				{
					id: 4,
					img: 'img/adv/4.png',
					title: 'Ты управляешь сайтом сам',
					description:
						'Хочешь — добавляешь текст, кейс, блок. Никаких технарей. Полный контроль.',
				},
				{
					id: 5,
					img: 'img/adv/5.png',
					title: 'Всё подключено',
					description:
						'Формы, боты, CRM, платёжки, Telegram — сайт будет частью твоей автоворонки.',
				},
				{
					id: 6,
					img: 'img/adv/6.png',
					title: 'Индивидуальный подход',
					description:
						'Исследую нишу, цели и ЦА. Сайт будет «в точку», а не «нормальный, как у всех».',
				},
            ]);
        return {
                cards
            };
	}
}).mount('#app');

createApp({
    setup() {
		const cards = ref ([
				{
					id: 1,
					img: 'img/sites/1.png',
					title: 'Блог все про сайты',
					description: 'Технологии: WordPress, Elementor',
					href: 'https://bgorshunov.ru',
				},
				{
					id: 2,
					img: 'img/sites/blog2.jpg',
					title: 'Блог про инфобизнес',
					description: 'Технологии: WordPress, Elementor',
					href: 'https://infobiz.bgorshunov.ru',
				},
				{
					id: 3,
					img: 'img/sites/burger-lending.png',
					title: 'Заказ бургера',
					description: 'Технологии: HTML, CSS, JS',
					href: 'https://bgorshunov.ru/burgers',
				},
				{
					id: 4,
					img: 'img/sites/lend4.jpg',
					title: 'Проектные решения',
					description: 'Технологии: HTML, CSS, JS',
					href: 'https://bgorshunov.ru/evklid',
				},
				{
					id: 5,
					img: 'img/sites/lend5.jpg',
					title: 'Заказ номера в отеле',
					description: 'Технологии: HTML, CSS, JS',
					href: 'https://bgorshunov.ru/hotel',
				},
				{
					id: 6,
					img: 'img/sites/lend6.jpg',
					title: 'Художественная галерея',
					description: 'Технологии: HTML, CSS, JS',
					href: 'https://bgorshunov.ru/blanchard',
				},
				{
					id: 7,
					img: 'img/sites/2.png',
					title: 'Аренда люксовых авто',
					description: 'Технологии: HTML, CSS, JS',
					href: 'https://bgorshunov.ru/rentcar',
				},
				{
					id: 8,
					img: 'img/sites/3.png',
					title: 'Строительство домов',
					description: 'Технологии: Next.js + Tailwind CSS',
					href: 'https://bgorshunov.ru/vilagehouse',
				},
				{
					id: 9,
					img: 'img/sites/4.png',
					title: 'Приложение ToDo',
					description: 'Технологии: JavaScript',
					href: 'https://bgorshunov.ru/casesadded',
				},
			]);
            return {
                cards
			};
        }
    }).mount('#prodCards');


 // Form validation
        document.addEventListener('DOMContentLoaded', function () {
            const form = document.getElementById('orderForm')
            const nameInput = document.getElementById('name')
            const emailInput = document.getElementById('email')
            const phoneInput = document.getElementById('phone')
            const submitButton = document.getElementById('submit')
            const messageDiv = document.getElementById('message')

            // Маска для телефона
            function applyPhoneMask(value) {
                let digits = value.replace(/\D/g, '')
                if (digits.length > 11) {
                    digits = digits.substring(0, 11)
                }
                let masked = ''
                if (digits.length > 0) {
                    masked = '+7 '
                }
                if (digits.length > 1) {
                    masked += '(' + digits.substring(1, 4)
                }
                if (digits.length >= 4) {
                    masked += ') ' + digits.substring(4, 7)
                }
                if (digits.length >= 7) {
                    masked += '-' + digits.substring(7, 9)
                }
                if (digits.length >= 9) {
                    masked += '-' + digits.substring(9, 11)
                }
                return masked
            }

            // Валидация email
            function validateEmail(email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
                return emailRegex.test(email)
            }
            
            // Валидация имени
            function validateName(name) {
                const nameRegex = /^[а-яА-Яa-zA-Z\s]{2,}$/
                return nameRegex.test(name)
            }
            
            // Валидация телефона
            function validatePhone(phone) {
                const digits = phone.replace(/\D/g, '')
                return (
                    digits.length === 11 && (digits.startsWith('7') || digits.startsWith('8'))
                )
            }

            // Обработчик ввода для имени
            nameInput.addEventListener('input', function () {
                const trimmedValue = this.value.trim()
                if (trimmedValue.length > 0) {
                    if (!validateName(trimmedValue)) {
                        this.style.borderColor = '#ef4444'
                    } else {
                        this.style.borderColor = '#2563eb'
                    }
                } else {
                    this.style.borderColor = '#2563eb'
                }
            })

            // Обработчик ввода для email
            emailInput.addEventListener('input', function () {
                const trimmedValue = this.value.trim()
                if (trimmedValue.length > 0) {
                    if (!validateEmail(trimmedValue)) {
                        this.style.borderColor = '#ef4444'
                    } else {
                        this.style.borderColor = '#2563eb'
                    }
                } else {
                    this.style.borderColor = '#2563eb'
                }
            })

            // Обработчик ввода для телефона с маской
            phoneInput.addEventListener('input', function (e) {
                const cursorPosition = this.selectionStart
                const originalValue = this.value
                const maskedValue = applyPhoneMask(originalValue)
                this.value = maskedValue

                if (originalValue.length < maskedValue.length) {
                    this.setSelectionRange(cursorPosition + 1, cursorPosition + 1)
                } else if (originalValue.length > maskedValue.length) {
                    this.setSelectionRange(cursorPosition - 1, cursorPosition - 1)
                }

                if (maskedValue.replace(/\D/g, '').length > 0) {
                    if (!validatePhone(maskedValue)) {
                        this.style.borderColor = '#ef4444'
                    } else {
                        this.style.borderColor = '#2563eb'
                    }
                } else {
                    this.style.borderColor = '#2563eb'
                }
            })

            // Функция отправки данных на сервер
            async function sendFormData(formData) {
                try {
                    const response = await fetch('./api/send.php', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                        body: JSON.stringify(formData),
                    })

                    if (response.ok) {
                        return { success: true }
                    } else {
                        const errorText = await response.text()
                        return { success: false, error: errorText }
                    }
                } catch (error) {
                    return { success: false, error: error.message }
                }
            }

            // Обработчик отправки формы
            form.addEventListener('submit', async function (e) {
                e.preventDefault()

                // Сброс стилей ошибок
                nameInput.style.borderColor = '#2563eb'
                emailInput.style.borderColor = '#2563eb'
                phoneInput.style.borderColor = '#2563eb'

                const nameValid = validateName(nameInput.value.trim())
                const emailValid = validateEmail(emailInput.value.trim())
                const phoneValid = validatePhone(phoneInput.value)
                const checkboxChecked = document.getElementById('checkbox').checked

                let hasErrors = false

                if (!nameValid) {
                    nameInput.style.borderColor = '#ef4444'
                    hasErrors = true
                }

                if (!emailValid) {
                    emailInput.style.borderColor = '#ef4444'
                    hasErrors = true
                }

                if (!phoneValid) {
                    phoneInput.style.borderColor = '#ef4444'
                    hasErrors = true
                }

                if (!checkboxChecked) {
                    hasErrors = true
                }

                if (hasErrors) {
                    let errorMessage = 'Введите правильные данные'
                    showMessage(errorMessage, 'error')
                    return
                }

                // Собираем данные формы
                const formData = {
                    name: nameInput.value.trim(),
                    email: emailInput.value.trim(),
                    phone: phoneInput.value,
                    consent: checkboxChecked,
                    timestamp: new Date().toISOString(),
                }

                // Отправляем данные
                submitButton.disabled = true
                submitButton.textContent = 'Отправка...'
                submitButton.style.opacity = '0.75'

                const result = await sendFormData(formData)

                if (result.success) {
                    showMessage('Форма успешно отправлена!', 'success')
                    form.reset()
                    nameInput.style.borderColor = '#2563eb'
                    emailInput.style.borderColor = '#2563eb'
                    phoneInput.style.borderColor = '#2563eb'
                } else {
                    showMessage('Ошибка при отправке формы. Попробуйте позже.', 'error')
                    console.error('Error details:', result.error)
                }

                submitButton.disabled = false
                submitButton.textContent = 'Отправить'
                submitButton.style.opacity = '1'
            })

            // Функция отображения сообщений
            function showMessage(text, type) {
                messageDiv.textContent = text
                messageDiv.className = 'message'
                messageDiv.classList.add(type)
                
                // Скрываем сообщение через 5 секунд
                setTimeout(() => {
                    messageDiv.classList.remove('success', 'error')
                    messageDiv.style.display = 'none'
                }, 5000)
            }
        })
