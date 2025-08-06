// document.addEventListener('load', preloadHandler)

let lowerCaseLetters = [
    'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm',
    'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z'
]
let upperCaseLetters = [
    'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
    'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'
]
let numbersItems = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']

let symbolsItems = ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '-', '_', '=', '+', '[', ']', '{', '}', ';', ':', "'", '"', '<', '>', ',', '.', '?', '/', '|', '~']

/////////////////////////////////////////////////////////////////////////////////
//// Copy Password
let copyPasswordBtn = document.querySelector('#copy-password')
let generatedPassword = document.querySelector('#generated-pass')
copyPasswordBtn.addEventListener('click', copyPasswordHandler)

function copyPasswordHandler() {
// Hide Copy Svg and show Check Svg
    copyPasswordBtn.lastElementChild.classList.remove('hidden')
    copyPasswordBtn.firstElementChild.classList.add('hidden')

// Send Notification
    sendNotification('', 'Password Copied To ClipBoard!', 2500)

// Remove Notif Div from DOM
    setTimeout(() => {
        copyPasswordBtn.lastElementChild.classList.add('hidden')
        copyPasswordBtn.firstElementChild.classList.remove('hidden')
    }, 2510)
// Copy To ClipBoard
    navigator.clipboard.writeText(generatedPassword.innerHTML)
}

////////////////////////////////////////////////////////////////////////////////
// Send Notification
let notifBar = document.querySelector('#notif-bar')

function sendNotification(messageStyle, message, time) {
    // Notif Color
    let textColorStyle, bgColorStyle, bgColorStyleLow
    if (messageStyle === 'warn') {
        textColorStyle = 'text-lime-900'
        bgColorStyle = 'bg-lime-700'
        bgColorStyleLow = 'bg-lime-200/70'
    } else {
        textColorStyle = 'text-slate-900'
        bgColorStyle = 'bg-slate-700'
        bgColorStyleLow = 'bg-slate-200/70'
    }

    // Notif Time
    document.documentElement.style.setProperty('--notif-time', `${time}ms`);

    // Message
    let messageElement = `<div id="notif-div" class="${bgColorStyleLow} absolute text-sm sm:text-base lg:text-lg overflow-hidden rounded-lg p-2 max-w-9/10 sm:max-w-4/5 transform notif-popout">
            <span class="${textColorStyle}">${message}</span>
            <span class="absolute inset-x-0 bottom-0 w-full h-1 ${bgColorStyle} width-0-animation"></span>
        </div>`

    // Add to DOM
    notifBar.insertAdjacentHTML('beforeend', messageElement)

    // Remove Notification Div
    setTimeout(() => {
        document.querySelector('#notif-div').remove()
    }, time)
}

////////////////////////////////////////////////////////////////////////////////
// Handel Suggested Text
let suggestedText = document.querySelector('#suggested-text')
suggestedText.addEventListener('input', suggestedTextHandler)

function suggestedTextHandler() {
    // Remove Space From Text (Space Not Allowed)
    if (event.data === ' ') {
        this.value = this.value.slice(0, this.value.length - 1)
    }

    // No More Character Than Password Length
    let passLength = Number(document.querySelector('#pass-length').value) || 5
    if (this.value.length > passLength - 1) {
        this.value = this.value.slice(0, passLength)
    }

    // Update InnerHtml of Suggest text length
    document.querySelector('#suggest-word').innerHTML = `${this.value.length.toString()}/${passLength}`

    // Check Configs
    btnStatues()

}

/////////////////////////////////////////////////////////////////////////////
// Handel Password Length Input
passLength = document.querySelector('#pass-length')
passLength.addEventListener('blur', blurHandler)
passLength.addEventListener('input', inputHandler)

// pass length validation
function blurHandler() {
    if (passLength.value < 5) {
        passLength.value = 5
    } else if (passLength.value > 64) {
        passLength.value = 64
    }
    btnStatues()
    UpdateSuggestWordText()
}

// Control Only Length
function inputHandler() {
    if (this.value.length > 2) {
        this.value = this.value.slice(0, 2)
    }
    btnStatues()
    UpdateSuggestWordText()
}

// Update Suggested Text Content / Update InnerHtml of Suggest text length
function UpdateSuggestWordText() {
    // Update InnerHtml of Suggest text length
    document.querySelector('#suggest-word').innerHTML = `${suggestedText.value.length}/${passLength.value}`
    // Update Suggested Text Content
    document.querySelector('#suggested-text').value = document.querySelector('#suggested-text').value.slice(0, passLength.value)
}

//////////////////////////////////////////////////////////////////////////////
// Pass Length Buttons
let passLengthUpBtn = document.querySelector('#pass-length-up')
let passLengthDownBtn = document.querySelector('#pass-length-down')
passLengthUpBtn.addEventListener('click', lengthUpHandler)
passLengthDownBtn.addEventListener('click', lengthDownHandler)

function lengthUpHandler() {
    passLength.value = Number(passLength.value) + 1
    blurHandler()
}

function lengthDownHandler() {
    passLength.value = Number(passLength.value) - 1
    blurHandler()
}

//////////////////////////////////////////////////////////////////////////////
// Get Configs

let checkboxInput = document.querySelectorAll('.checkbox-input')

function getConfigs() {
    let configsValues = []
    for (let item of checkboxInput) {
        configsValues.push(item.checked)
    }

    // Each checkbox Statues
    let [upper, num, lower, sym, duplicate] = configsValues

    // Pass Length
    let passLength = Number(document.querySelector('#pass-length').value) || 5
    if (!(passLength >= 5 && passLength <= 64)) {
        passLength = 5
    }

    // Suggested Text
    let suggestedText = document.querySelector('#suggested-text').value

    // Return Needed Variables
    return {upper, num, lower, duplicate, sym, passLength, suggestedText}

}

//////////////////////////////////////////////////////////////////////////////////
// Control Configs
function controlConfigs(configsValues) {
    let [upper, lower, num, duplicate, sym] = [configsValues.upper, configsValues.lower, configsValues.num, configsValues.duplicate, configsValues.sym]
    let [upperCount, lowerCount, numCount, symCount] = [26, 26, 10, 30]
    let characterCount = 0
    let configsOk = true

    // Count Allowed Characters
    function countAllowedConfigsLength() {
        if (upper) {
            characterCount += upperCount
        }
        if (lower) {
            characterCount += lowerCount
        }
        if (num) {
            characterCount += numCount
        }
        if (sym) {
            characterCount += symCount
        }

    }

    if (!upper && !lower && !num && !sym) { // All Items Are False
        sendNotification('warn', 'You Must At Least Turn On 1 Filter!', 5000)
        configsOk = false
    }
    if (configsOk && duplicate) { // If No Duplicate is On
        countAllowedConfigsLength()
        if ((passLength.value - configsValues.suggestedText.length) > characterCount) {
            sendNotification('warn', `Turn Off No-Duplicate Or Turn On More Filters!`, 6000)
            configsOk = false
        }
    }
    if (configsOk) {
        generateBtn.classList.add('btn-active')
        generateBtn.classList.remove('btn-not-active')
        generateBtn.removeAttribute('disabled')
    } else {
        generateBtn.classList.add('btn-not-active')
        generateBtn.classList.remove('btn-active')
        generateBtn.setAttribute('disabled', 'true')
    }
    return configsOk
}

/////////////////////////////////////////////////////////////////////////////////
////// Generate Btn Statues
checkboxInput.forEach(checkbox => {
    checkbox.addEventListener('change', btnStatues)
})

function btnStatues() {
    controlConfigs(getConfigs())
}


//////////////////////////////////////////////////////////////////////////////////
// Generate Password
let generateBtn = document.querySelector('#generate-btn')
generateBtn.addEventListener('click', () => {
    generatePasswordHandler(getConfigs())
})

// Generate Password
function generatePasswordHandler(configsValues) {
    let passValidLength = configsValues.passLength - configsValues.suggestedText.length
    let allowedCharacters = []
    let generatedPasswordRandomly = ''

    // Update DOM if No Value Given For Password Length
    if (configsValues.passLength === 5){
        blurHandler()
    }

    // Get Allowed Characters
    function getAllowedItemsList() {
        if (configsValues.upper) {
            allowedCharacters.push([...upperCaseLetters])
        }
        if (configsValues.lower) {
            allowedCharacters.push([...lowerCaseLetters])
        }
        if (configsValues.sym) {
            allowedCharacters.push([...symbolsItems])
        }
        if (configsValues.num) {
            allowedCharacters.push([...numbersItems])
        }
    }

    getAllowedItemsList()


    // Generate Character Randomly, And Add To Generated Password Randomly
    while (passValidLength > 0) {
        let characterCategory = generateRandomNumber(allowedCharacters.length)
        let character = allowedCharacters[characterCategory][generateRandomNumber(allowedCharacters[characterCategory].length)]

        generatedPasswordRandomly += character

        if (configsValues.duplicate) {
            let characterIndex = allowedCharacters[characterCategory].indexOf(character)
            allowedCharacters[characterCategory].splice(characterIndex, 1)

            if (allowedCharacters[characterCategory].length === 0) {
                allowedCharacters.splice(characterCategory, 1)
            }
        }

        passValidLength--
    }

    // Add Suggested Text To a random place in generated password
    if (configsValues.suggestedText) { // if any suggested Text Available
        let addRandomIndex = generateRandomNumber(generatedPasswordRandomly.length)
        generatedPasswordRandomly = generatedPasswordRandomly.slice(0, addRandomIndex) + configsValues.suggestedText + generatedPasswordRandomly.slice(addRandomIndex);
    }

    // Check Password Strength
    checkPasswordStrength(generatedPasswordRandomly)

    // Update DOM
    generatedPassword.innerHTML = generatedPasswordRandomly

}

/////////////////////////////////////////////////////////////////////////////
// Function to generate random number
function generateRandomNumber(range, startFrom = 0) {
    return Math.floor(Math.random() * range) + startFrom
}


////////////////////////////////////////////////////////////////////////////////
// Check Password Strength And Update DOM
let passwordStrengthDiv = document.querySelector('#pass-strength')

function checkPasswordStrength(password) {
    let strength = zxcvbn(password)

    passwordStrengthDiv.classList.remove('opacity-0')
    switch (strength.score) {
        case 1:
            passwordStrengthDiv.children[1].innerHTML = 'Weak'
            changeRootVariable('oklch(81% 0.117 11.638)', 'oklch(45.5% 0.188 13.697)')
            break;
        case 2:
            passwordStrengthDiv.children[1].innerHTML = 'Medium'
            changeRootVariable('oklch(87.9% 0.169 91.605)', 'oklch(47.3% 0.137 46.201)')
            break;
        case 3:
            passwordStrengthDiv.children[1].innerHTML = 'Strong'
            changeRootVariable('oklch(84.5% 0.143 164.978)', 'oklch(43.2% 0.095 166.913)')
            break;
        case 4:
            passwordStrengthDiv.children[1].innerHTML = 'Unbreakable'
            changeRootVariable('oklch(81.1% 0.111 293.571)', 'oklch(43.2% 0.232 292.759)')
            break;
    }
    if (strength.feedback.suggestions) {
        let suggestions = ''
        if (!strength.feedback.suggestions.length){
            suggestionForBetterPassword = `No Security Suggestion!`
        }else {
            strength.feedback.suggestions.forEach(item => {
                suggestions += `-${item}\n`
            })
            suggestionForBetterPassword = `Security Suggestion: ${suggestions}`
        }
    }

    timeToCrackPassword = `It would take a computer about <span class="font-bold">"${strength.crack_times_display.offline_slow_hashing_1e4_per_second}"</span> to crack your password`
}


// Change Root Variable For Password Strength
function changeRootVariable(bg, text) {
    document.documentElement.style.setProperty('--backgroundStrength', bg);
    document.documentElement.style.setProperty('--textStrength', text);
}

///////////////////////////////////////////////////////////////////////////////////////
// Show Password Hint
let suggestionForBetterPassword = ''
let showPasswordHindSvg = document.querySelector('#show-hint')
showPasswordHindSvg.addEventListener('click', () => {
    sendNotification('', suggestionForBetterPassword, 8000)
})
///////////////////////////////////////////////////////////////////////////////////////
// Show Time To Crack
let timeToCrackPassword = ''
let timeToCrackPasswordSvg = document.querySelector('#show-time-to-crack')
timeToCrackPasswordSvg.addEventListener('click', () => {
    sendNotification('', timeToCrackPassword, 6500)
})
//////////////////////////////////////////////////////////////////////////////////////
// Generated Pass Handler




