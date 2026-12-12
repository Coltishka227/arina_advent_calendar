/* =========================================
   KEVIN SPENCER CHRISTMAS 2026
   CALENDAR FOR ARINA
   Полная версия: 12–30 декабря
========================================= */


/* =========================================
   1. НАСТРОЙКИ И ДАННЫЕ
========================================= */

const STORAGE_KEY = "arina_kevin_calendar_2026";

const days = [
    { date: 12, title: "Добро пожаловать!", icon: "🎄", color: 1, description: "Кевин приготовил для тебя небольшое приключение." },
    { date: 13, title: "Подарок от Кевина", icon: "🎁", color: 2, description: "Сегодня кто-то решил сделать исключение." },
    { date: 14, title: "Поиск вещей", icon: "🔎", color: 3, description: "Помоги Кевину найти потерянные вещи." },
    { date: 15, title: "Викторина", icon: "❓", color: 1, description: "Проверим твою сообразительность." },
    { date: 16, title: "Неожиданность", icon: "🎲", color: 2, description: "Сегодня всё может пойти не по плану." },
    { date: 17, title: "Испытание", icon: "🏆", color: 3, description: "Кевин приготовил для тебя испытание." },
    { date: 18, title: "Личное послание", icon: "✉️", color: 1, description: "Небольшое письмо специально для тебя." },
    { date: 19, title: "Творческий день", icon: "🎨", color: 2, description: "Сегодня можно проявить фантазию." },
    { date: 20, title: "Секретный сундук", icon: "🔐", color: 3, description: "Попробуй разгадать секретный код." },
    { date: 21, title: "Мемный день", icon: "😂", color: 1, description: "Пора немного посмеяться." },
    { date: 22, title: "Странная история", icon: "👀", color: 2, description: "Кевин обнаружил кое-что подозрительное." },
    { date: 23, title: "Ночное приключение", icon: "🌙", color: 3, description: "Не всё так спокойно, как кажется." },
    { date: 24, title: "Подарочные коробки", icon: "🎁", color: 1, description: "Несколько сюрпризов уже ждут тебя." },
    { date: 25, title: "С Рождеством!", icon: "🎅", color: 2, description: "Праздничное поздравление." },
    { date: 26, title: "Кто ты?", icon: "🧩", color: 3, description: "Узнаем, на кого ты похожа." },
    { date: 27, title: "Загадай желание", icon: "⭐", color: 1, description: "Самое время загадать что-нибудь хорошее." },
    { date: 28, title: "Зашифрованное письмо", icon: "📜", color: 2, description: "Одно послание требует разгадки." },
    { date: 29, title: "Воспоминания", icon: "📂", color: 3, description: "Вспомним наши маленькие приключения." },
    { date: 30, title: "Последнее письмо", icon: "💌", color: 1, description: "Особенное послание перед финалом." }
];


/* =========================================
   2. ЭЛЕМЕНТЫ СТРАНИЦЫ
========================================= */

const calendarGrid = document.getElementById("calendar-grid");
const openedCount = document.getElementById("opened-count");
const progressFill = document.getElementById("progress-fill");

const modal = document.getElementById("modal");
const modalClose = document.getElementById("modal-close");

const modalIcon = document.getElementById("modal-icon");
const modalDate = document.getElementById("modal-date");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalContent = document.getElementById("modal-content");


/* =========================================
   3. ПРОВЕРКА HTML
========================================= */

if (
    !calendarGrid ||
    !openedCount ||
    !progressFill ||
    !modal ||
    !modalClose ||
    !modalIcon ||
    !modalDate ||
    !modalTitle ||
    !modalDescription ||
    !modalContent
) {
    throw new Error(
        "Kevin Calendar: не найдены необходимые элементы HTML."
    );
}


/* =========================================
   4. СОХРАНЕНИЕ ПРОГРЕССА
========================================= */

function loadProgress() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(STORAGE_KEY) || "[]"
        );

        if (!Array.isArray(saved)) {
            return [];
        }

        return [...new Set(
            saved
                .map(Number)
                .filter(date =>
                    days.some(day => day.date === date)
                )
        )].sort((a, b) => a - b);

    } catch (error) {
        console.warn("Не удалось загрузить прогресс:", error);
        return [];
    }
}

let openedDays = loadProgress();


function saveProgress() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(openedDays)
        );
    } catch (error) {
        console.warn("Не удалось сохранить прогресс:", error);
    }
}


/* =========================================
   5. ДАТА И ЧАСОВОЙ ПОЯС
========================================= */

/*
   Используется локальная дата устройства посетителя.
   Поэтому календарь ориентируется на часовой пояс,
   который установлен на устройстве Арины.
*/

function getCurrentCalendarDay() {
    const now = new Date();

    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const date = now.getDate();

    if (year < 2026 || (year === 2026 && month < 12)) {
        return 11;
    }

    if (year > 2026 || (year === 2026 && month > 12)) {
        return 30;
    }

    return Math.min(30, Math.max(11, date));
}


function isDayLocked(day) {
    return day.date > getCurrentCalendarDay();
}


/* =========================================
   6. ПРОГРЕСС
========================================= */

function updateProgress() {
    const total = days.length;
    const opened = openedDays.length;

    openedCount.textContent = `${opened} / ${total}`;

    const percentage = total
        ? (opened / total) * 100
        : 0;

    progressFill.style.width = `${percentage}%`;
}


/* =========================================
   7. СОЗДАНИЕ КАРТОЧКИ
========================================= */

function createCalendar() {
    calendarGrid.innerHTML = "";

    days.forEach(day => {
        const card = document.createElement("button");

        const isOpened = openedDays.includes(day.date);
        const isLocked = isDayLocked(day);

        card.type = "button";
        card.className = `calendar-card color-${day.color}`;

        if (isOpened) {
            card.classList.add("card-opened");
        }

        if (isLocked) {
            card.classList.add("card-locked");
        }

        card.disabled = isLocked;

        card.innerHTML = `
            <div class="card-number">${day.date}</div>

            <div class="card-icon">
                ${isLocked ? "🔒" : day.icon}
            </div>

            <div>
                <div class="card-title">${day.title}</div>

                <div class="card-status">
                    ${
                        isLocked
                            ? "🔒 ЗАКРЫТО"
                            : isOpened
                                ? "✓ ОТКРЫТО"
                                : "ОТКРОЙ МЕНЯ"
                    }
                </div>
            </div>
        `;

        if (!isLocked) {
            card.addEventListener("click", () => {
                openDay(day);
            });
        }

        calendarGrid.appendChild(card);
    });

    updateProgress();
}


/* =========================================
   8. ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
========================================= */

function createScene(className, html) {
    const scene = document.createElement("div");

    scene.className = className;
    scene.innerHTML = html;

    modalContent.appendChild(scene);

    return scene;
}


function createButton(text, className, callback) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = className;
    button.textContent = text;

    button.addEventListener("click", callback);

    return button;
}


function showModal() {
    modal.classList.add("active");
    document.body.style.overflow = "hidden";
}


function closeModal() {
    modal.classList.remove("active");
    document.body.style.overflow = "";
    modalContent.innerHTML = "";
}


function markDayOpened(date) {
    if (!openedDays.includes(date)) {
        openedDays.push(date);
        openedDays.sort((a, b) => a - b);

        saveProgress();
    }

    updateProgress();
}


/* =========================================
   9. ГЛАВА 12 — ПРИВЕТСТВИЕ
========================================= */

function chapter12() {
    return createScene("kevin-welcome", `
        <svg class="kevin-svg" viewBox="0 0 240 300"
             xmlns="http://www.w3.org/2000/svg">

            <ellipse cx="120" cy="280" rx="65" ry="10"
                     fill="#00000018"/>

            <path d="M48 280 Q50 205 75 190 L165 190 Q190 205 192 280Z"
                  fill="#ed8731" stroke="#242424" stroke-width="4"/>

            <path d="M105 190 L120 218 L135 190"
                  fill="#f5d9c5" stroke="#242424" stroke-width="3"/>

            <rect x="139" y="225" width="28" height="37" rx="3"
                  fill="#242424"/>

            <ellipse cx="120" cy="105" rx="76" ry="87"
                     fill="#f4d8c5" stroke="#242424" stroke-width="4"/>

            <path d="M44 94 Q43 16 120 18 Q197 16 196 94
                     L184 72 Q120 52 56 72Z"
                  fill="#101010" stroke="#242424" stroke-width="4"/>

            <ellipse cx="91" cy="108" rx="12" ry="15"
                     fill="white" stroke="#222" stroke-width="3"/>

            <ellipse cx="149" cy="108" rx="12" ry="15"
                     fill="white" stroke="#222" stroke-width="3"/>

            <circle cx="94" cy="110" r="5" fill="#111"/>
            <circle cx="146" cy="110" r="5" fill="#111"/>

            <path d="M119 112 L108 139 L119 143"
                  fill="none" stroke="#242424"
                  stroke-width="3" stroke-linecap="round"/>

            <path d="M91 163 Q120 168 149 163"
                  fill="none" stroke="#242424"
                  stroke-width="4" stroke-linecap="round"/>
        </svg>

        <div class="kevin-dialogue">
            <h3>Привет, Арина.</h3>

            <p>
                Я Кевин Спенсер. Не спрашивай,
                почему я здесь. Я и сам не до конца понимаю.
            </p>

            <p>
                Впереди 19 окошек. В каждом что-то спрятано.
                Постарайся не сломать календарь.
            </p>

            <strong>Ладно. С праздником.</strong>
        </div>
    `);
}


/* =========================================
   10. ГЛАВА 13 — ПОДАРОК
========================================= */

function chapter13() {
    const scene = createScene("kevin-gift", `
        <div class="kevin-gift-character">🎁</div>

        <h3>Я кое-что для тебя приготовил.</h3>

        <p>
            Вообще-то я не очень люблю дарить подарки.
            Но сегодня сделаю исключение.
        </p>

        <div class="kevin-present" id="kevin-present">🎁</div>

        <button id="kevin-open-present">
            Открыть подарок
        </button>

        <div id="kevin-present-result" hidden>
            <div class="kevin-ticket">
                <div class="ticket-label">СПЕЦИАЛЬНЫЙ СЕРТИФИКАТ</div>
                <div class="ticket-icon">⭐</div>
                <h2>ДЕНЬ БЕЗ СКУКИ</h2>

                <p>
                    Этот сертификат даёт право на один
                    совершенно свободный день:
                    отдыхать, смеяться, смотреть любимое
                    и заниматься тем, что нравится.
                </p>

                <strong>Выдан лично Кевином Спенсером.</strong>
            </div>

            <p>Не потеряй. Второй я делать не буду.</p>
        </div>
    `);

    const present = scene.querySelector("#kevin-present");
    const button = scene.querySelector("#kevin-open-present");
    const result = scene.querySelector("#kevin-present-result");

    button.addEventListener("click", () => {
        present.hidden = true;
        button.hidden = true;
        result.hidden = false;
    });
}


/* =========================================
   11. ГЛАВА 14 — ПОИСК ВЕЩЕЙ
========================================= */

function chapter14() {
    const scene = createScene("kevin-search-game", `
        <h3>У меня тут небольшой беспорядок.</h3>

        <p>
            Найди пять предметов, которые я умудрился потерять.
            Просто нажимай на них.
        </p>

        <div class="kevin-search-counter">
            Найдено: <span id="kevin-found-count">0</span> / 5
        </div>

        <div class="kevin-search-room">
            <button class="kevin-hidden-item" data-item="remote"
                    style="left:12%;top:20%">📺</button>

            <button class="kevin-hidden-item" data-item="sock"
                    style="left:70%;top:18%">🧦</button>

            <button class="kevin-hidden-item" data-item="pizza"
                    style="left:42%;top:52%">🍕</button>

            <button class="kevin-hidden-item" data-item="key"
                    style="left:82%;top:70%">🔑</button>

            <button class="kevin-hidden-item" data-item="star"
                    style="left:18%;top:75%">⭐</button>
        </div>

        <div id="kevin-search-result" hidden>
            <h3>Наконец-то!</h3>
            <p>
                Все пять предметов найдены.
                Теперь хотя бы можно спокойно посидеть.
            </p>
            <strong>Неплохо, Арина.</strong>
        </div>
    `);

    const items = scene.querySelectorAll(".kevin-hidden-item");
    const count = scene.querySelector("#kevin-found-count");
    const result = scene.querySelector("#kevin-search-result");

    let found = 0;

    items.forEach(item => {
        item.addEventListener("click", () => {
            if (item.disabled) return;

            item.disabled = true;
            item.classList.add("found");

            found++;
            count.textContent = found;

            if (found === 5) {
                result.hidden = false;
            }
        });
    });
}


/* =========================================
   12. ГЛАВА 15 — ВИКТОРИНА
========================================= */

function chapter15() {
    const scene = createScene("kevin-quiz", `
        <div class="quiz-decoration">🎄 ✦ 🎄</div>

        <h3>Насколько хорошо ты знаешь Кевина?</h3>

        <p class="quiz-intro">
            Угадай, что Кевин выбрал бы в этих праздничных ситуациях!
        </p>

        <div class="quiz-question">
            <p>1. Что Кевин выбрал бы зимним вечером?</p>
            <label><input type="radio" name="q1" value="1"> Горячее какао ☕</label>
            <label><input type="radio" name="q1" value="0"> Холодный суп 🥣</label>
            <label><input type="radio" name="q1" value="0"> Ведро льда 🧊</label>
        </div>

        <div class="quiz-question">
            <p>2. Что лучше всего украсит комнату?</p>
            <label><input type="radio" name="q2" value="0"> Грязные носки 🧦</label>
            <label><input type="radio" name="q2" value="1"> Новогодняя гирлянда 🎄</label>
            <label><input type="radio" name="q2" value="0"> Пустая коробка 📦</label>
        </div>

        <div class="quiz-question">
            <p>3. Какой подарок Кевин выбрал бы на Новый год?</p>
            <label><input type="radio" name="q3" value="0"> Сломанный будильник ⏰</label>
            <label><input type="radio" name="q3" value="0"> Пустую тарелку 🍽️</label>
            <label><input type="radio" name="q3" value="1"> Что-нибудь неожиданное 🎁</label>
        </div>

        <button id="kevin-quiz-submit">Проверить ответы</button>

        <div id="kevin-quiz-result" hidden></div>
    `);

    const submit = scene.querySelector("#kevin-quiz-submit");
    const result = scene.querySelector("#kevin-quiz-result");

    submit.addEventListener("click", () => {
        let score = 0;

        for (let i = 1; i <= 3; i++) {
            const answer = scene.querySelector(
                `input[name="q${i}"]:checked`
            );

            if (!answer) {
                alert("Кевин ждёт ответы на все три вопроса!");
                return;
            }

            score += Number(answer.value);
        }

        const messages = [
            "Кажется, Кевин сам запутался в своих ответах. Попробуй ещё раз! 😂",
            "Есть куда расти! Но Кевин всё равно рад твоему участию. 🎄",
            "Очень даже неплохо! Кевин одобрительно кивает. 😎",
            "НЕВЕРОЯТНО! Кевин считает тебя настоящим экспертом по праздничным делам! 🏆"
        ];

        result.innerHTML = `
            <div class="quiz-result-card">
                <div class="quiz-result-icon">🏆</div>
                <h3>Твой результат: ${score}/3</h3>
                <p>${messages[score]}</p>
                <span>— Твой Кевин</span>
            </div>
        `;

        result.hidden = false;
        submit.disabled = true;
    });
}


/* =========================================
   13. ГЛАВА 16 — СЮРПРИЗ
========================================= */

function chapter16() {
    const surprises = [
        {
            icon: "☕",
            title: "Какао от Кевина",
            text: "Сегодня твоя задача — найти что-нибудь вкусное, устроиться поудобнее и устроить себе маленький уютный вечер."
        },
        {
            icon: "🎬",
            title: "Вечер кино!",
            text: "Кевин официально назначает сегодняшний вечер временем для любимого фильма или мультфильма."
        },
        {
            icon: "⭐",
            title: "Звезда дня",
            text: "Сегодня ты получаешь звание главной звезды этого календаря. Носи его с гордостью!"
        },
        {
            icon: "🎁",
            title: "Маленькое приключение",
            text: "Сделай сегодня что-нибудь необычное. Даже маленькая спонтанная идея может превратиться в хорошее воспоминание."
        },
        {
            icon: "🧸",
            title: "День отдыха",
            text: "Никаких обязательств перед Кевином! Сегодня можно просто отдохнуть и заняться тем, что нравится."
        },
        {
            icon: "💌",
            title: "Послание от Кевина",
            text: "Ты делаешь этот декабрь чуточку особенным. И Кевин очень рад, что ты заглядываешь в его календарь."
        }
    ];

    const scene = createScene("kevin-surprise", `
        <div class="surprise-decoration">❄️ ✦ 🎄 ✦ ❄️</div>
        <div class="surprise-present">🎩</div>

        <h3>Сюрприз из шляпы Кевина</h3>

        <p>
            У Кевина есть одна странная привычка:
            он всегда носит с собой несколько
            праздничных сюрпризов.
        </p>

        <p>Интересно, что сегодня достанется тебе?</p>

        <button id="kevin-surprise-button">
            Достать сюрприз!
        </button>

        <div id="kevin-surprise-result" hidden></div>
    `);

    const button = scene.querySelector("#kevin-surprise-button");
    const result = scene.querySelector("#kevin-surprise-result");

    button.addEventListener("click", () => {
        const surprise = surprises[
            Math.floor(Math.random() * surprises.length)
        ];

        result.innerHTML = `
            <div class="surprise-result-card">
                <div class="surprise-result-icon">${surprise.icon}</div>
                <h3>${surprise.title}</h3>
                <p>${surprise.text}</p>
                <span>— Кевин Спенсер</span>
            </div>
        `;

        result.hidden = false;
        button.disabled = true;
    });
}


/* =========================================
   14. ГЛАВА 17 — ИСПЫТАНИЕ
========================================= */

function chapter17() {
    const scene = createScene("kevin-challenge", `
        <div class="challenge-decoration">🏆 ✦ ⭐</div>

        <h3>Испытание праздничного духа!</h3>

        <p>
            Арина, у меня для тебя важная миссия.
            Нужно зарядить праздничный генератор!
        </p>

        <div class="challenge-machine">⚡</div>

        <div class="challenge-counter">
            Заряд генератора:
            <strong id="challenge-count">0</strong> / 5
        </div>

        <div class="challenge-progress">
            <div id="challenge-fill"></div>
        </div>

        <button id="challenge-button">
            Зарядить генератор!
        </button>

        <div id="challenge-result" hidden>
            <div class="challenge-result-card">
                <div class="challenge-result-icon">🎉</div>
                <h3>Испытание пройдено!</h3>
                <p>
                    Генератор снова работает!
                    Праздничное настроение восстановлено.
                </p>
                <strong>Кевин тобой доволен. Почти.</strong>
            </div>
        </div>
    `);

    let charge = 0;

    const count = scene.querySelector("#challenge-count");
    const fill = scene.querySelector("#challenge-fill");
    const button = scene.querySelector("#challenge-button");
    const result = scene.querySelector("#challenge-result");

    button.addEventListener("click", () => {
        if (charge >= 5) return;

        charge++;

        count.textContent = charge;
        fill.style.width = `${charge * 20}%`;

        if (charge < 5) {
            button.textContent = `Зарядить ещё раз! (${charge}/5)`;
        } else {
            button.textContent = "Генератор запущен!";
            button.disabled = true;
            result.hidden = false;
        }
    });
}


/* =========================================
   15. ГЛАВА 18 — ЛИЧНОЕ ПИСЬМО
========================================= */

function chapter18() {
    const scene = createScene("kevin-letter", `
        <div class="letter-decoration">✉️ ✦ ❄️</div>

        <h3>Небольшое письмо для тебя.</h3>

        <p>
            Сегодня Кевин решил уступить место
            человеку, который подготовил этот календарь.
        </p>

        <div class="letter-envelope" id="letter-envelope">
            <div class="letter-envelope-icon">💌</div>
            <span>ЛИЧНОЕ ПИСЬМО</span>
        </div>

        <button id="kevin-open-letter">Открыть конверт</button>

        <div class="letter-content" id="letter-content" hidden>
            <div class="letter-paper">
                <div class="letter-paper-icon">❄️</div>

                <h3>Арина, привет!</h3>

                <p>
                    Спасибо тебе за то, что ты до сих пор
                    дружишь со мной, поддерживаешь и не
                    бросаешь в трудные минуты. Для меня
                    это действительно много значит.
                </p>

                <p>
                    Я очень ценю, что в моей жизни есть
                    такой человек, как ты. Спасибо за общение,
                    за хорошие моменты и просто за то, что ты есть.
                </p>

                <p>
                    Пусть впереди у тебя будет много счастливых
                    дней, приятных сюрпризов, новых впечатлений
                    и поводов улыбаться. Желаю, чтобы всё
                    задуманное обязательно получалось, а рядом
                    всегда были люди, с которыми ты можешь
                    быть собой.
                </p>

                <p>
                    С наступающими праздниками тебя!
                    Пусть новый год принесёт тебе побольше
                    радости, тепла и всего самого хорошего.
                </p>

                <p class="letter-signature">
                    С благодарностью и наилучшими пожеланиями,
                    <br><br>
                    Твой Кольтишка.
                </p>
            </div>
        </div>
    `);

    const envelope = scene.querySelector("#letter-envelope");
    const button = scene.querySelector("#kevin-open-letter");
    const letter = scene.querySelector("#letter-content");

    button.addEventListener("click", () => {
        envelope.hidden = true;
        button.hidden = true;
        letter.hidden = false;
    });
}


/* =========================================
   16. ГЛАВА 19 — ОТКРЫТКА
========================================= */

function chapter19() {
    const scene = createScene("kevin-workshop", `
        <div class="workshop-decoration">✂️ ✦ 🎄</div>

        <h3>Мастерская праздничных открыток</h3>

        <p>
            Сегодня ты сама станешь дизайнером!
            Создай небольшую новогоднюю открытку.
        </p>

        <div class="workshop-controls">
            <label for="card-background">Выбери фон:</label>

            <select id="card-background">
                <option value="brown">Тёплый коричневый</option>
                <option value="night">Зимняя ночь</option>
                <option value="red">Праздничный красный</option>
                <option value="green">Новогодний зелёный</option>
            </select>

            <label for="card-decoration">Выбери украшение:</label>

            <select id="card-decoration">
                <option value="🎄">Ёлочка</option>
                <option value="❄️">Снежинка</option>
                <option value="⭐">Звёзды</option>
                <option value="🎁">Подарок</option>
                <option value="🔔">Колокольчик</option>
            </select>

            <label for="card-message">Твоё пожелание:</label>

            <textarea id="card-message" maxlength="100"
                placeholder="Напиши что-нибудь праздничное...">С наступающими праздниками!</textarea>
        </div>

        <div class="workshop-preview">
            <div class="preview-label">ТВОЯ ОТКРЫТКА</div>

            <div class="christmas-card" id="christmas-card">
                <div class="card-decoration" id="preview-decoration">🎄</div>
                <h3>С праздниками!</h3>
                <p id="preview-message">С наступающими праздниками!</p>
                <div class="card-bottom">✦ С теплом и праздничным настроением ✦</div>
            </div>
        </div>

        <button id="save-card-button">Завершить открытку</button>

        <div class="workshop-finish" id="workshop-finish" hidden>
            <div>🎉</div>
            <h3>Получилось замечательно!</h3>
            <p>
                Кевин гордится твоей работой.
                Ты создала собственную праздничную открытку!
            </p>
        </div>
    `);

    const background = scene.querySelector("#card-background");
    const decoration = scene.querySelector("#card-decoration");
    const message = scene.querySelector("#card-message");

    const card = scene.querySelector("#christmas-card");
    const previewDecoration = scene.querySelector("#preview-decoration");
    const previewMessage = scene.querySelector("#preview-message");

    const finishButton = scene.querySelector("#save-card-button");
    const finish = scene.querySelector("#workshop-finish");

    function updateCard() {
        card.className = `christmas-card theme-${background.value}`;

        previewDecoration.textContent = decoration.value;

        previewMessage.textContent =
            message.value.trim() || "С наступающими праздниками!";
    }

    background.addEventListener("change", updateCard);
    decoration.addEventListener("change", updateCard);
    message.addEventListener("input", updateCard);

    finishButton.addEventListener("click", () => {
        updateCard();

        finish.hidden = false;
        finishButton.disabled = true;
        finishButton.textContent = "Открытка готова!";
    });

    updateCard();
}


/* =========================================
   17. ГЛАВА 20 — НОВОГОДНЯЯ УБОРКА
========================================= */

function chapter20() {
    const tasks = [
        { item: "🎄 Ёлка", place: "В гостиную" },
        { item: "🎁 Подарки", place: "Под ёлку" },
        { item: "🧦 Носок", place: "На камин" },
        { item: "⭐ Звезда", place: "На верхушку ёлки" },
        { item: "🍪 Печенье", place: "На праздничный стол" }
    ];

    const scene = createScene("kevin-cleaning", `
        <div class="cleaning-decoration">🧹 ✦ 🎄</div>

        <h3>Новогодняя уборка!</h3>

        <p>
            Ой-ой! Кевин совсем забыл подготовить дом к праздникам.
            Помоги ему разложить вещи по местам!
        </p>

        <div class="cleaning-counter">
            Готово: <strong id="cleaning-count">0</strong> / 5
        </div>

        <div class="cleaning-items" id="cleaning-items"></div>

        <div class="cleaning-result" id="cleaning-result" hidden>
            <div style="font-size:45px;">🏆</div>
            <h3>Уборка завершена!</h3>
            <p>Спасибо за помощь! Теперь мой дом готов к праздникам.</p>
            <p>— Твой Кевин</p>
        </div>
    `);

    const container = scene.querySelector("#cleaning-items");
    const count = scene.querySelector("#cleaning-count");
    const result = scene.querySelector("#cleaning-result");

    let completed = 0;

    tasks.forEach(task => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "cleaning-item";
        button.textContent = task.item;

        button.addEventListener("click", () => {
            if (button.disabled) return;

            button.disabled = true;
            button.classList.add("cleaning-done");
            button.innerHTML = `${task.item}<small>✓ ${task.place}</small>`;

            completed++;
            count.textContent = completed;

            if (completed === tasks.length) {
                result.hidden = false;
            }
        });

        container.appendChild(button);
    });
}


/* =========================================
   18. ГЛАВА 21 — МЕМЫ
========================================= */

function chapter21() {
    const memes = [
        {
            question: "Когда решила лечь спать пораньше, но случайно посмотрела на часы...",
            options: ["Ещё пять минут!", "Уже 03:00?!", "Завтра точно лягу раньше."],
            reaction: [
                "Знаменитые последние слова перед ещё одним часом в телефоне.",
                "КАК?! Время вообще куда-то исчезло!",
                "Кевин слышит это обещание уже третий год."
            ]
        },
        {
            question: "Когда открываешь холодильник в пятый раз за вечер...",
            options: ["А вдруг что-то появилось?", "Я просто проверяю.", "Холодильник — мой лучший друг."],
            reaction: [
                "Магия еды пока не работает, но продолжай верить!",
                "Конечно-конечно. Просто проверка.",
                "Кевин тоже иногда приходит к холодильнику поговорить."
            ]
        },
        {
            question: "Когда компьютер решил обновиться именно тогда, когда он тебе нужен...",
            options: ["НУ НЕ СЕЙЧАС!", "Я подожду... наверное.", "Выключить интернет!"],
            reaction: [
                "Компьютер выбрал идеальный момент для своего отпуска.",
                "Прошло уже 47 минут. Обновление: 12%.",
                "Кевин одобряет этот план. Компьютер — нет."
            ]
        },
        {
            question: "Когда пытаешься выглядеть серьёзно, но вспоминаешь смешной мем...",
            options: ["Сдерживать смех!", "Начать улыбаться.", "Засмеяться прямо сейчас!"],
            reaction: [
                "Лицо держится, но внутри уже полный хаос.",
                "Подозрительная улыбка обнаружена!",
                "Всё, Кевин тоже не выдержал!"
            ]
        },
        {
            question: "Когда до дедлайна осталось пять минут, а ты только открыла задание...",
            options: ["Успею!", "Паника!", "Начинаю молиться."],
            reaction: [
                "Уверенность уровня легенды!",
                "Кевин предлагает сначала глубоко вдохнуть.",
                "Пусть удача будет на твоей стороне!"
            ]
        }
    ];

    const scene = createScene("kevin-meme-game", `
        <div class="meme-decoration">😂 ✦ 🍿</div>

        <h3>Мемная мастерская Кевина</h3>
        <p>Пять ситуаций. Три реакции. Никаких правил. Только мемы!</p>

        <div class="meme-progress">
            Раунд <strong id="meme-round">1</strong> / 5
        </div>

        <div class="meme-card">
            <div class="meme-face">🤨</div>
            <p id="meme-question"></p>
        </div>

        <div class="meme-options" id="meme-options"></div>

        <div class="meme-reaction" id="meme-reaction" hidden>
            <strong>Ответ Кевина:</strong>
            <p id="meme-reaction-text"></p>
            <button id="meme-next">Следующий мем!</button>
        </div>

        <div class="meme-finish" id="meme-finish" hidden>
            <div class="meme-trophy">🏆</div>
            <h3>Главный мемолог Бикини-Боттома!</h3>
            <p>Поздравляем! Ты прошла все пять мемных испытаний.</p>
            <p>Кевин официально признаёт твой талант находить смешное во всём.</p>
            <div class="meme-final-face">😂</div>
        </div>
    `);

    const roundText = scene.querySelector("#meme-round");
    const question = scene.querySelector("#meme-question");
    const options = scene.querySelector("#meme-options");
    const reaction = scene.querySelector("#meme-reaction");
    const reactionText = scene.querySelector("#meme-reaction-text");
    const nextButton = scene.querySelector("#meme-next");
    const finish = scene.querySelector("#meme-finish");
    const memeCard = scene.querySelector(".meme-card");

    let currentRound = 0;

    function showMeme() {
        const meme = memes[currentRound];

        roundText.textContent = currentRound + 1;
        question.textContent = meme.question;

        options.innerHTML = "";
        reaction.hidden = true;
        memeCard.hidden = false;
        options.hidden = false;

        meme.options.forEach((option, index) => {
            const button = createButton(
                option,
                "meme-option",
                () => {
                    reactionText.textContent = meme.reaction[index];

                    options.hidden = true;
                    reaction.hidden = false;
                }
            );

            options.appendChild(button);
        });
    }

    nextButton.addEventListener("click", () => {
        currentRound++;

        if (currentRound >= memes.length) {
            memeCard.hidden = true;
            options.hidden = true;
            reaction.hidden = true;
            scene.querySelector(".meme-progress").hidden = true;
            finish.hidden = false;
        } else {
            showMeme();
        }
    });

    showMeme();
}


/* =========================================
   19. ГЛАВА 22 — СТРАННАЯ ИСТОРИЯ
========================================= */

function chapter22() {
    const scene = createScene("kevin-mystery", `
        <div class="mystery-decoration">🌙 ✦ 📻</div>
        <h3>Странная история</h3>
        <p class="mystery-intro">
            Однажды вечером Кевин получил очень странное сообщение...
        </p>
        <div class="mystery-screen" id="mystery-screen"></div>
    `);

    const screen = scene.querySelector("#mystery-screen");

    function showEpisode(title, text, choices) {
        screen.innerHTML = `
            <div class="mystery-chapter">${title}</div>
            <div class="mystery-text">${text}</div>
            <div class="mystery-choices"></div>
        `;

        const container = screen.querySelector(".mystery-choices");

        choices.forEach(choice => {
            container.appendChild(
                createButton(choice.text, "mystery-choice", choice.action)
            );
        });
    }

    function startStory() {
        showEpisode(
            "ЭПИЗОД 1. НЕИЗВЕСТНЫЙ ОТПРАВИТЕЛЬ",
            `
                <p>23:47. Кевин сидел дома и смотрел старый телевизор.</p>
                <p>Вдруг компьютер издал короткий сигнал.</p>

                <div class="mystery-message">
                    НЕИЗВЕСТНЫЙ ОТПРАВИТЕЛЬ:<br>
                    «Не открывай дверь, когда часы покажут 00:00».
                </div>

                <p>Через несколько секунд пришло ещё одно сообщение:</p>

                <div class="mystery-message">
                    «И самое главное... не отвечай, если услышишь свой голос».
                </div>
            `,
            [
                {
                    text: "📩 Ответить отправителю",
                    action: () => episodeTwo("reply")
                },
                {
                    text: "💻 Проверить сообщение",
                    action: () => episodeTwo("check")
                }
            ]
        );
    }

    function episodeTwo(choice) {
        const text = choice === "reply"
            ? `
                <p>Кевин написал: «Кто ты?»</p>
                <p>Ответ пришёл мгновенно:</p>
                <div class="mystery-message">«Ты ведь уже знаешь».</div>
                <p>Экран погас. В комнате стало совершенно тихо.</p>
            `
            : `
                <p>Кевин открыл свойства сообщения.</p>
                <p>Дата отправки была странной:</p>
                <div class="mystery-message">31 декабря 1999 года. 23:59.</div>
                <p>Но компьютер был выпущен намного позже.</p>
            `;

        showEpisode(
            "ЭПИЗОД 2. СТАРАЯ ЗАПИСКА",
            text + `
                <p>Под дверью лежал небольшой листок бумаги.</p>
                <div class="mystery-message">
                    «Если хочешь узнать правду, посмотри на часы».
                </div>
                <p>Часы показывали 23:58.</p>
            `,
            [
                {
                    text: "📝 Прочитать записку ещё раз",
                    action: () => episodeThree("note")
                },
                {
                    text: "🚪 Посмотреть в глазок",
                    action: () => episodeThree("door")
                }
            ]
        );
    }

    function episodeThree(choice) {
        const text = choice === "note"
            ? `
                <p>Кевин перевернул записку.</p>
                <div class="mystery-message">«Не бойся. Это всего лишь повторение».</div>
                <p>Часы начали тикать громче.</p>
            `
            : `
                <p>Кевин осторожно посмотрел в глазок.</p>
                <p>За дверью никого не было.</p>
                <p>Но на полу лежала фотография его комнаты. Снимок был сделан изнутри.</p>
                <p>Кевин медленно обернулся...</p>
            `;

        showEpisode(
            "ЭПИЗОД 3. 00:00",
            text + `
                <p>23:59:58...</p>
                <p>23:59:59...</p>
                <p>00:00.</p>
                <div class="mystery-message">ТУК... ТУК... ТУК...</div>
                <p>Из-за двери послышался голос самого Кевина:</p>
                <div class="mystery-message">
                    «Открой. Это я. Ты ведь ждёшь меня».
                </div>
            `,
            [
                {
                    text: "🔒 Не открывать дверь",
                    action: () => ending("safe")
                },
                {
                    text: "🚪 Открыть дверь",
                    action: () => ending("open")
                }
            ]
        );
    }

    function ending(type) {
        if (type === "safe") {
            showEpisode(
                "КОНЦОВКА 1. ТИШИНА",
                `
                    <p>Кевин отступил от двери.</p>
                    <p>Стук прекратился. Через минуту компьютер снова включился.</p>
                    <div class="mystery-message">
                        НЕИЗВЕСТНЫЙ ОТПРАВИТЕЛЬ:<br>
                        «Молодец. В этот раз ты меня послушал».
                    </div>
                    <p>Кевин перечитал сообщение. «В этот раз»?</p>
                    <p>На календаре стояло 22 декабря.</p>
                    <p>На экране компьютера уже было открыто новое сообщение...</p>
                `,
                [
                    {
                        text: "↻ Узнать другую концовку",
                        action: () => ending("open")
                    },
                    {
                        text: "🏁 Завершить историю",
                        action: finish
                    }
                ]
            );
        } else {
            showEpisode(
                "КОНЦОВКА 2. ПОСЕТИТЕЛЬ",
                `
                    <p>Кевин медленно повернул ручку.</p>
                    <p>За дверью никого не оказалось.</p>
                    <p>Только старый телевизор в коридоре неожиданно включился.</p>
                    <div class="mystery-message">
                        НА ЭКРАНЕ:<br>
                        Кевин стоит у двери и читает это самое сообщение.
                    </div>
                    <p>На экране появилась последняя фраза:</p>
                    <div class="mystery-message">
                        «Спасибо, что открыл. Теперь моя очередь ждать».
                    </div>
                    <p>Телевизор выключился.</p>
                `,
                [
                    {
                        text: "↻ Попробовать другую концовку",
                        action: () => ending("safe")
                    },
                    {
                        text: "🏁 Завершить историю",
                        action: finish
                    }
                ]
            );
        }
    }

    function finish() {
        showEpisode(
            "КОНЕЦ",
            `
                <div style="font-size:55px;">📺</div>
                <p>История закончилась. Или, возможно, только началась...</p>
                <p>Спасибо, что прошла это маленькое приключение!</p>
                <p>— Кевин Спенсер</p>
            `,
            [
                {
                    text: "🔄 Прочитать заново",
                    action: startStory
                }
            ]
        );
    }

    startStory();
}


/* =========================================
   20. ГЛАВА 23 — НОЧНОЕ ПРИКЛЮЧЕНИЕ
========================================= */

function chapter23() {
    const scene = createScene("kevin-night-adventure", `
        <div class="night-decoration">🌙 ✦ ❄️</div>
        <h3>Ночное приключение Кевина</h3>
        <p class="night-subtitle">Одна необычная ночь...</p>
        <div class="night-screen" id="night-screen"></div>
    `);

    const screen = scene.querySelector("#night-screen");

    let hasKey = false;

    function showScene(title, description, actions) {
        screen.innerHTML = `
            <div class="night-location">${title}</div>
            <div class="night-description">${description}</div>
            <div class="night-actions"></div>
        `;

        const container = screen.querySelector(".night-actions");

        actions.forEach(action => {
            container.appendChild(
                createButton(action.label, "night-action", action.run)
            );
        });
    }

    function bedroom() {
        showScene(
            "🛏️ СПАЛЬНЯ — 00:17",
            `
                <p>Кевин проснулся от странного звука.</p>
                <p>За окном тихо падает снег. В комнате темно, а часы показывают 00:17.</p>
                <div class="night-illustration">🌙</div>
                <p>Из коридора доносится тихий звон.</p>
            `,
            [
                { label: "🚶 Выйти в коридор", run: hallway },
                {
                    label: "😴 Попробовать снова уснуть",
                    run: () => showScene(
                        "🛏️ ЕЩЁ ПЯТЬ МИНУТ",
                        `
                            <p>Кевин закрыл глаза.</p>
                            <p>Через несколько секунд звон повторился. На этот раз гораздо громче.</p>
                            <p>Ладно, поспать уже не получится.</p>
                        `,
                        [{ label: "🚶 Всё-таки выйти", run: hallway }]
                    )
                }
            ]
        );
    }

    function hallway() {
        const keyHint = hasKey
            ? `<p class="night-hint">🔑 У тебя есть найденный ключ.</p>`
            : "";

        showScene(
            "🚪 КОРИДОР",
            `
                <p>В коридоре горит слабый ночник.</p>
                <p>Всё выглядит привычно, но входная дверь почему-то приоткрыта.</p>
                <div class="night-illustration">🚪</div>
                <p>Нужно разобраться, что происходит.</p>
                ${keyHint}
            `,
            [
                {
                    label: "🕰️ Осмотреть часы",
                    run: () => showScene(
                        "🕰️ СТАРЫЕ ЧАСЫ",
                        `
                            <p>Часы остановились на 00:17.</p>
                            <p>Странно... Но секундная стрелка всё ещё немного дрожит.</p>
                            <div class="night-message">«Время остановилось не просто так».</div>
                        `,
                        [{ label: "↩ Вернуться в коридор", run: hallway }]
                    )
                },
                {
                    label: "🪟 Посмотреть в окно",
                    run: () => showScene(
                        "🪟 ОКНО",
                        `
                            <p>На улице никого нет.</p>
                            <p>Только снег, фонари и следы на дорожке.</p>
                            <p>Следы ведут прямо к входной двери.</p>
                            <div class="night-illustration">❄️</div>
                        `,
                        [{ label: "↩ Вернуться в коридор", run: hallway }]
                    )
                },
                { label: "🍪 Заглянуть на кухню", run: kitchen },
                {
                    label: "🔐 Попробовать открыть входную дверь",
                    run: () => {
                        if (hasKey) {
                            outside();
                        } else {
                            showScene(
                                "🔒 ДВЕРЬ ЗАПЕРТА",
                                `
                                    <p>Кевин попробовал открыть дверь, но замок не поддался.</p>
                                    <p>Похоже, нужен ключ.</p>
                                    <p>Может, он лежит где-нибудь в доме?</p>
                                `,
                                [{ label: "↩ Вернуться в коридор", run: hallway }]
                            );
                        }
                    }
                }
            ]
        );
    }

    function kitchen() {
        showScene(
            "🍪 КУХНЯ",
            `
                <p>На кухне тихо. На столе стоит чашка какао.</p>
                <p>Рядом лежит небольшой сложенный лист бумаги.</p>
                <div class="night-illustration">☕</div>
                <p>Кажется, записка оставлена специально для Кевина.</p>
            `,
            [
                {
                    label: "📝 Прочитать записку",
                    run: () => {
                        hasKey = true;

                        showScene(
                            "📝 ЗАПИСКА",
                            `
                                <p>Кевин осторожно развернул бумагу.</p>
                                <div class="night-message">
                                    «Если ты уже проснулся, значит, всё идёт по плану.
                                    Ключ лежит рядом.
                                    Не забудь заглянуть за дверь».
                                </div>
                                <p>Под запиской обнаружился маленький ключ!</p>
                                <div class="night-illustration">🔑</div>
                                <p class="night-hint">Ключ найден! Теперь можно попробовать открыть входную дверь.</p>
                            `,
                            [{ label: "🚶 Вернуться в коридор", run: hallway }]
                        );
                    }
                },
                {
                    label: "🥛 Осмотреть холодильник",
                    run: () => showScene(
                        "🧊 ХОЛОДИЛЬНИК",
                        `
                            <p>Внутри лежит одинокий огурец и половина торта.</p>
                            <p>Кевин решил, что это точно не самое загадочное место в доме.</p>
                        `,
                        [{ label: "↩ Вернуться на кухню", run: kitchen }]
                    )
                },
                { label: "↩ Вернуться в коридор", run: hallway }
            ]
        );
    }

    function outside() {
        showScene(
            "🌨️ КРЫЛЬЦО — 00:24",
            `
                <p>Кевин открыл дверь и вышел на крыльцо.</p>
                <p>Снег мягко скрипит под ногами. Вокруг никого.</p>
                <p>Но возле двери стоит небольшая коробка с праздничной лентой.</p>
                <div class="night-illustration">🎁</div>
                <p>На коробке написано: «Для того, кто не побоялся выйти ночью».</p>
            `,
            [
                { label: "🎁 Открыть коробку", run: giftEnding },
                {
                    label: "👀 Осмотреться вокруг",
                    run: () => showScene(
                        "🌌 ТИХАЯ НОЧЬ",
                        `
                            <p>Кевин посмотрел на улицу.</p>
                            <p>В одном из окон соседнего дома мигнула гирлянда.</p>
                            <p>А затем всё снова стало тихо.</p>
                        `,
                        [{ label: "🎁 Вернуться к коробке", run: outside }]
                    )
                }
            ]
        );
    }

    function giftEnding() {
        showScene(
            "🎄 СЕКРЕТ РАСКРЫТ",
            `
                <div class="night-illustration">🎁</div>
                <p>Внутри коробки лежала маленькая праздничная открытка и записка.</p>
                <div class="night-message">
                    «Иногда самые необычные приключения начинаются с простого любопытства.
                    Надеюсь, эта ночь подарила тебе немного хорошего настроения».
                </div>
                <p>Кевин улыбнулся и посмотрел на небо.</p>
                <p>Снег продолжал падать, а в доме снова горел уютный свет.</p>
                <h3 class="night-final-title">Приключение завершено!</h3>
                <p>Спасибо, что составила компанию Кевину этой ночью.</p>
            `,
            [
                {
                    label: "🌙 Завершить приключение",
                    run: () => showScene(
                        "КОНЕЦ",
                        `
                            <div class="night-illustration">⭐</div>
                            <p>Спокойной ночи и приятных снов!</p>
                            <p>— Кевин Спенсер</p>
                        `,
                        [{ label: "🔄 Начать заново", run: bedroom }]
                    )
                }
            ]
        );
    }

    bedroom();
}


/* =========================================
   21. ГЛАВА 24 — ПОДАРОЧНЫЕ КОРОБКИ
========================================= */

function chapter24() {
    const gifts = [
        {
            icon: "🍫",
            title: "Немного сладости!",
            text: "Пусть в твоей жизни всегда будет место для чего-нибудь вкусненького. Кевин настоятельно рекомендует шоколад!"
        },
        {
            icon: "🎄",
            title: "Праздник уже близко!",
            text: "Пусть вокруг будет побольше огоньков, красивых украшений и уютных вечеров."
        },
        {
            icon: "😂",
            title: "Срочная доставка смеха!",
            text: "Почему снеговик не пошёл на вечеринку? Потому что боялся растаять от атмосферы! Кевин просил передать, что шутка была его."
        },
        {
            icon: "⭐",
            title: "Ты заслуживаешь хорошего!",
            text: "Пусть впереди тебя ждут приятные события, интересные знакомства и исполнение маленьких мечтаний."
        },
        {
            icon: "💌",
            title: "Самый главный подарок",
            text: "Арина, пусть эти праздники принесут тебе много радости, спокойствия и счастливых моментов. Спасибо, что заглянула в этот маленький праздничный мир. С наступающим Рождеством! — Твой Кевин."
        }
    ];

    const scene = createScene("kevin-gift-boxes", `
        <div class="boxes-decoration">🎄 ✦ ❄️</div>

        <h3>Праздничные коробки</h3>

        <p>
            Кевин приготовил для тебя пять подарков.
            Выбирай любую коробку и узнай, что внутри!
        </p>

        <div class="boxes-counter">
            Открыто подарков: <strong id="boxes-count">0</strong> / 5
        </div>

        <div class="gift-boxes-grid" id="gift-boxes-grid"></div>

        <div class="gift-box-reveal" id="gift-box-reveal" hidden>
            <div class="gift-reveal-icon" id="gift-reveal-icon"></div>
            <h3 id="gift-reveal-title"></h3>
            <p id="gift-reveal-text"></p>
            <button id="gift-reveal-close">Вернуться к коробкам</button>
        </div>

        <div class="gift-boxes-finale" id="gift-boxes-finale" hidden>
            <div class="gift-finale-icon">🎅</div>
            <h3>Все подарки открыты!</h3>
            <p>Ты нашла все пять сюрпризов!</p>
            <p>Кевин желает тебе чудесных праздников и побольше счастливых моментов!</p>
            <div class="gift-finale-stars">✨ ⭐ ✨</div>
        </div>
    `);

    const grid = scene.querySelector("#gift-boxes-grid");
    const count = scene.querySelector("#boxes-count");
    const reveal = scene.querySelector("#gift-box-reveal");
    const finale = scene.querySelector("#gift-boxes-finale");

    const revealIcon = scene.querySelector("#gift-reveal-icon");
    const revealTitle = scene.querySelector("#gift-reveal-title");
    const revealText = scene.querySelector("#gift-reveal-text");
    const closeButton = scene.querySelector("#gift-reveal-close");

    const opened = new Set();

    gifts.forEach((gift, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "gift-box-button";
        button.innerHTML = `
            <span class="gift-box-emoji">🎁</span>
            <span>Коробка №${index + 1}</span>
        `;

        button.addEventListener("click", () => {
            if (opened.has(index)) return;

            opened.add(index);
            count.textContent = opened.size;

            button.classList.add("gift-box-opened");
            button.innerHTML = `
                <span class="gift-box-emoji">${gift.icon}</span>
                <span>Открыто ✓</span>
            `;

            button.disabled = true;

            revealIcon.textContent = gift.icon;
            revealTitle.textContent = gift.title;
            revealText.textContent = gift.text;

            grid.hidden = true;
            reveal.hidden = false;
        });

        grid.appendChild(button);
    });

    closeButton.addEventListener("click", () => {
        reveal.hidden = true;

        if (opened.size === gifts.length) {
            finale.hidden = false;
        } else {
            grid.hidden = false;
        }
    });
}


/* =========================================
   22. ГЛАВА 25 — РОЖДЕСТВО
========================================= */

function chapter25() {
    const scene = createScene("kevin-christmas-day", `
        <div class="christmas-snow">❄️ ✦ ❄️ ✦ ❄️</div>

        <div class="christmas-window">
            <div class="christmas-moon">🌙</div>
            <div class="christmas-snow-ground">❄️ ❄️ ❄️</div>
        </div>

        <div class="christmas-tree">🎄</div>

        <h2 class="christmas-main-title">С Рождеством, Арина!</h2>

        <p class="christmas-intro">
            Сегодня особенный день. Кевин приготовил для тебя кое-что праздничное.
        </p>

        <div class="christmas-kevin">🎅</div>

        <div class="christmas-gift" id="christmas-gift">
            <div class="christmas-gift-icon">🎁</div>
            <p>Твой рождественский подарок</p>
            <button id="christmas-open">Открыть подарок</button>
        </div>

        <div class="christmas-letter" id="christmas-letter" hidden>
            <div class="christmas-letter-icon">⭐</div>
            <h3>С Рождеством!</h3>

            <p>
                Пусть этот светлый праздник принесёт тебе
                много радости, спокойствия и приятных моментов.
            </p>

            <p>
                Желаю, чтобы в твоей жизни всегда было место
                для маленьких чудес, искреннего смеха,
                уютных вечеров и исполнения желаний.
            </p>

            <p>
                Пусть рядом будут люди, с которыми тепло
                и спокойно, а впереди ждёт много хорошего.
            </p>

            <div class="christmas-signature">
                С самыми тёплыми пожеланиями,<br>
                твой Кевин Спенсер.
            </div>

            <div class="christmas-final-decoration">🎄 ✨ 🎄</div>
        </div>
    `);

    const gift = scene.querySelector("#christmas-gift");
    const letter = scene.querySelector("#christmas-letter");
    const button = scene.querySelector("#christmas-open");

    button.addEventListener("click", () => {
        gift.hidden = true;
        letter.hidden = false;
    });
}


/* =========================================
   23. ГЛАВА 26 — КТО ТЫ ИЗ KEVIN SPENCER?
========================================= */

function chapter26() {
    const characters = [
        "Kevin Spencer",
        "Percy Spencer",
        "Anastasia Spencer",
        "Allen the Magic Goose",
        "Bradley DePalma",
        "Lester Spencer",
        "Grandma Spencer",
        "Grandpa Spencer",
        "Frank Spencer",
        "Louis Spencer",
        "Phillipe Spencer",
        "Lomax",
        "Tyrone",
        "Shawna",
        "Dr. Franklin",
        "Timmy McNaughton",
        "Charlie Plunt",
        "The Widow Coulson",
        "B. C. Bud",
        "Afroman",
        "Pornman",
        "Barfy the Boozehound",
        "Jimmy Jugs",
        "Chet Ruhbarb",
        "Donny McNaughton",
        "Blind Hermit",
        "Bradley's Mom",
        "Gabby",
        "General Destruction",
        "Greg Lawrence",
        "Jane Benson",
        "Jimmy Thompson",
        "Johnny Felson",
        "Karen",
        "Kristy Campbell",
        "Lisa",
        "Lucy May",
        "M. Tuna",
        "Magic Roy",
        "Man No. 2",
        "Marty McMurphy",
        "Marvin McNaughton",
        "Michael Jackson",
        "Mr. Franklin",
        "Mr. Franklin's Brother",
        "Mrs. DePalma",
        "Neil Wilkinson",
        "Ollie",
        "Pete Wilcox",
        "Shawna's Mom",
        "Slappy Bigelow",
        "Todd",
        "Vernon Charlebois",
        "Vivica Roy",
        "Rick",
        "Hacky",
        "Zoltron",
        "The Narrator"
    ];

    const questions = [
        {
            question: "Как ты обычно ведёшь себя в неожиданной ситуации?",
            answers: [
                ["Сохраняю спокойствие и наблюдаю.", 0],
                ["Действую сразу, не думая.", 3],
                ["Пытаюсь всё контролировать.", 1],
                ["Придумываю совершенно безумный план.", 2]
            ]
        },
        {
            question: "Что для тебя важнее всего?",
            answers: [
                ["Свобода и независимость.", 3],
                ["Комфорт и спокойствие.", 1],
                ["Внимание и признание.", 2],
                ["Чтобы всё было по справедливости.", 0]
            ]
        },
        {
            question: "Твой знакомый попал в нелепую историю. Что ты сделаешь?",
            answers: [
                ["Помогу выбраться.", 0],
                ["Буду смотреть со стороны.", 1],
                ["Присоединюсь к веселью.", 3],
                ["Сначала узнаю все подробности.", 2]
            ]
        },
        {
            question: "Какой отдых тебе ближе?",
            answers: [
                ["Тихий вечер дома.", 0],
                ["Шумная компания.", 3],
                ["Что-нибудь необычное и странное.", 2],
                ["Отдыхать и ни о чём не думать.", 1]
            ]
        },
        {
            question: "Как ты реагируешь на критику?",
            answers: [
                ["Спокойно выслушиваю.", 0],
                ["Могу резко ответить.", 3],
                ["Делаю вид, что мне всё равно.", 1],
                ["Запоминаю и потом обдумываю.", 2]
            ]
        },
        {
            question: "Какую роль ты обычно занимаешь в компании?",
            answers: [
                ["Тот, кто придумывает идеи.", 2],
                ["Тот, кто всех смешит.", 3],
                ["Тот, кто наблюдает за происходящим.", 0],
                ["Тот, кто руководит.", 1]
            ]
        },
        {
            question: "Если бы у тебя был необычный помощник, кто бы это был?",
            answers: [
                ["Волшебное животное.", 3],
                ["Умный робот.", 2],
                ["Молчаливый напарник.", 0],
                ["Кто-нибудь, кто всё сделает за меня.", 1]
            ]
        },
        {
            question: "Какое слово лучше всего тебя описывает?",
            answers: [
                ["Непредсказуемость.", 3],
                ["Хитрость.", 2],
                ["Спокойствие.", 0],
                ["Упрямство.", 1]
            ]
        },
        {
            question: "Что ты выберешь, если планы внезапно сорвались?",
            answers: [
                ["Придумаю новый план.", 2],
                ["Расстроюсь, но переживу.", 0],
                ["Буду импровизировать.", 3],
                ["Найду виноватого.", 1]
            ]
        },
        {
            question: "И последний вопрос. Какой у тебя жизненный принцип?",
            answers: [
                ["Жизнь слишком коротка, чтобы скучать.", 3],
                ["Главное — оставаться собой.", 0],
                ["Всё должно идти по-моему.", 1],
                ["В любой ситуации можно найти выгоду.", 2]
            ]
        }
    ];

    const scene = createScene("kevin-who-test", `
        <div class="who-decoration">★ ✦ ★ ✦ ★</div>

        <div class="who-intro">
            <div class="who-kevin">🤨</div>
            <h2>КТО ТЫ ИЗ KEVIN SPENCER?</h2>

            <p>
                Кевин решил провести небольшой психологический эксперимент.
                Ответь на 10 вопросов и узнай, на кого из персонажей сериала ты похожа!
            </p>

            <button class="who-start">Начать тест</button>
        </div>

        <div class="who-quiz" hidden>
            <div class="who-progress">
                <span class="who-counter">Вопрос 1 из 10</span>
                <div class="who-progress-track">
                    <div class="who-progress-fill"></div>
                </div>
            </div>

            <h3 class="who-question"></h3>
            <div class="who-answers"></div>
        </div>

        <div class="who-result" hidden></div>
    `);

    const intro = scene.querySelector(".who-intro");
    const quiz = scene.querySelector(".who-quiz");
    const result = scene.querySelector(".who-result");
    const startButton = scene.querySelector(".who-start");
    const counter = scene.querySelector(".who-counter");
    const progress = scene.querySelector(".who-progress-fill");
    const questionTitle = scene.querySelector(".who-question");
    const answerBox = scene.querySelector(".who-answers");

    let currentQuestion = 0;
    let answers = [];

    function showQuestion() {
        const item = questions[currentQuestion];

        counter.textContent =
            `Вопрос ${currentQuestion + 1} из ${questions.length}`;

        progress.style.width =
            `${(currentQuestion / questions.length) * 100}%`;

        questionTitle.textContent = item.question;
        answerBox.innerHTML = "";

        item.answers.forEach(([answer, points]) => {
            answerBox.appendChild(
                createButton(answer, "who-answer", () => {
                    answers.push(points);
                    currentQuestion++;

                    if (currentQuestion < questions.length) {
                        showQuestion();
                    } else {
                        showResult();
                    }
                })
            );
        });
    }

    function showResult() {
        quiz.hidden = true;
        result.hidden = false;

        const total = answers.reduce((sum, value) => sum + value, 0);

        const index = Math.min(
            characters.length - 1,
            Math.floor((total / 30) * characters.length)
        );

        const character = characters[index];

        const descriptions = [
            "Ты умеешь наблюдать за происходящим и замечать то, что другие пропускают. У тебя собственный взгляд на мир.",
            "Ты не любишь, когда всё идёт не по-твоему. У тебя есть характер, и окружающим это точно заметно.",
            "Ты умеешь удивлять. Иногда твои решения сложно предугадать, но скучно рядом с тобой не бывает.",
            "Ты человек с необычным подходом к жизни. Даже обычный день способен превратиться в историю."
        ];

        result.innerHTML = `
            <div class="who-result-star">★</div>
            <p class="who-result-label">РЕЗУЛЬТАТ ЭКСПЕРИМЕНТА</p>
            <h2>Ты — ${character}!</h2>
            <p class="who-result-description">
                ${descriptions[index % descriptions.length]}
            </p>

            <div class="who-result-comment">
                <strong>Кевин:</strong>
                «Ну вот. Я так и думал. Хотя, если честно, я вообще ничего не думал».
            </div>

            <p class="who-result-small">
                В тесте участвовали ${characters.length} персонажей.
            </p>

            <button class="who-restart">Пройти ещё раз</button>
        `;

        progress.style.width = "100%";

        result.querySelector(".who-restart").addEventListener("click", () => {
            currentQuestion = 0;
            answers = [];

            result.hidden = true;
            intro.hidden = false;
            quiz.hidden = true;
        });
    }

    startButton.addEventListener("click", () => {
        intro.hidden = true;
        quiz.hidden = false;
        showQuestion();
    });
}


/* =========================================
   24. ГЛАВА 27 — ЖЕЛАНИЕ
========================================= */

function chapter27() {
    const scene = createScene("kevin-wish-day", `
        <div class="wish-decoration">✦ ✧ ★ ✧ ✦</div>

        <div class="wish-star" aria-hidden="true">⭐</div>

        <h2>Загадай желание!</h2>

        <p class="wish-intro">
            Сегодня особенный вечер. Даже самые маленькие желания
            заслуживают того, чтобы однажды исполниться.
        </p>

        <div class="wish-instruction">
            <span>🌙</span>
            <p>
                Закрой глаза на мгновение, подумай о том, чего тебе хочется,
                а затем запиши своё желание ниже.
            </p>
        </div>

        <div class="wish-form" id="wish-form">
            <label for="wish-input">Твоё желание</label>

            <textarea
                id="wish-input"
                maxlength="300"
                placeholder="Я хочу, чтобы..."
                rows="4"
            ></textarea>

            <div class="wish-counter">
                <span id="wish-count">0</span>/300
            </div>

            <button id="wish-send" type="button">
                Отправить желание ⭐
            </button>
        </div>

        <div class="wish-success" id="wish-success" hidden>
            <div class="wish-success-star">🌟</div>
            <h3>Желание отправлено!</h3>

            <p>
                Твоё желание теперь путешествует среди звёзд.
                Пусть всё сложится самым лучшим образом!
            </p>

            <div class="wish-kevin">🎅</div>

            <div class="wish-kevin-message">
                <strong>Кевин:</strong>
                «Я бы на твоём месте загадал ещё и выходной.
                Но это уже твоё дело».
            </div>

            <div class="wish-final-stars">✨ ⭐ ✨</div>
        </div>
    `);

    const input = scene.querySelector("#wish-input");
    const count = scene.querySelector("#wish-count");
    const button = scene.querySelector("#wish-send");
    const form = scene.querySelector("#wish-form");
    const success = scene.querySelector("#wish-success");

    input.addEventListener("input", () => {
        count.textContent = input.value.length;
    });

    button.addEventListener("click", () => {
        if (!input.value.trim()) {
            input.focus();
            input.placeholder = "Сначала загадай желание...";
            return;
        }

        form.hidden = true;
        success.hidden = false;
        scene.classList.add("wish-completed");
    });
}


/* =========================================
   25. ГЛАВА 28 — ШИФР
========================================= */

function chapter28() {
    const alphabet = "АБВГДЕЁЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ";

    const originalMessage =
        "АРИНА, ТЫ НАСТОЯЩИЙ ДЕТЕКТИВ! КЕВИН ОСТАВИЛ ТЕБЕ ПОДСКАЗКУ: ИЩИ ЧУДЕСА В МЕЛОЧАХ.";

    function encrypt(text) {
        return text.split("").map(char => {
            const index = alphabet.indexOf(char);

            if (index === -1) return char;

            return alphabet[(index + 3) % alphabet.length];
        }).join("");
    }

    const encryptedMessage = encrypt(originalMessage);

    const scene = createScene("kevin-secret-letter", `
        <div class="secret-decoration">✉ ✦ 🔐 ✦ ✉</div>

        <div class="secret-envelope">📜</div>

        <h2>Зашифрованное письмо</h2>

        <p class="secret-intro">
            Арина, Кевин обнаружил странное письмо.
            Кто-то зашифровал его содержимое.
            Кажется, оно предназначено именно тебе...
        </p>

        <div class="secret-letter-paper">
            <div class="secret-stamp">TOP SECRET</div>
            <h3>НЕ ДЛЯ ЧУЖИХ ГЛАЗ</h3>

            <p class="secret-code-label">Зашифрованное сообщение:</p>

            <div class="secret-code" id="secret-code"></div>

            <p class="secret-signature">— Неизвестный отправитель</p>
        </div>

        <div class="secret-hint-box">
            <button type="button" id="secret-hint-button">
                🔎 Получить подсказку
            </button>

            <p id="secret-hint" hidden>
                Каждую букву сдвинули на три позиции ВПЕРЁД по русскому алфавиту.
                Чтобы прочитать письмо, сдвигай буквы на три позиции НАЗАД.
            </p>
        </div>

        <div class="secret-answer-box">
            <label for="secret-answer">
                Какое секретное слово спрятано в письме?
            </label>

            <input
                type="text"
                id="secret-answer"
                placeholder="Введи секретное слово..."
                maxlength="30"
                autocomplete="off"
            >

            <button type="button" id="secret-check">
                Проверить ответ
            </button>

            <p class="secret-feedback" id="secret-feedback" aria-live="polite"></p>
        </div>

        <div class="secret-revealed" id="secret-revealed" hidden>
            <div class="secret-unlocked">🔓</div>
            <h3>Письмо расшифровано!</h3>

            <div class="secret-original-letter">
                <p>${originalMessage}</p>
            </div>

            <div class="secret-kevin-message">
                <strong>Кевин:</strong>
                «Неплохо! Я уже начал думать, что придётся самому разбираться с этим шифром».
            </div>

            <div class="secret-final">✨ Дело раскрыто! ✨</div>
        </div>
    `);

    const code = scene.querySelector("#secret-code");
    const hintButton = scene.querySelector("#secret-hint-button");
    const hint = scene.querySelector("#secret-hint");
    const answer = scene.querySelector("#secret-answer");
    const checkButton = scene.querySelector("#secret-check");
    const feedback = scene.querySelector("#secret-feedback");
    const revealed = scene.querySelector("#secret-revealed");

    code.textContent = encryptedMessage;

    hintButton.addEventListener("click", () => {
        hint.hidden = false;
        hintButton.disabled = true;
        hintButton.textContent = "Подсказка открыта";
    });

    checkButton.addEventListener("click", () => {
        const userAnswer = answer.value
            .trim()
            .toUpperCase()
            .replaceAll("Ё", "Е");

        if (!userAnswer) {
            feedback.textContent = "Сначала введи свой ответ!";
            feedback.className = "secret-feedback error";
            answer.focus();
            return;
        }

        if (userAnswer === "ЧУДЕСА") {
            feedback.textContent = "Правильно! Ты раскрыла секрет!";
            feedback.className = "secret-feedback success";

            revealed.hidden = false;
            checkButton.disabled = true;
            answer.disabled = true;
        } else {
            feedback.textContent = "Пока не получилось. Проверь шифр ещё раз!";
            feedback.className = "secret-feedback error";
        }
    });

    answer.addEventListener("keydown", event => {
        if (event.key === "Enter") {
            checkButton.click();
        }
    });
}


/* =========================================
   26. ГЛАВА 29 — ВОСПОМИНАНИЯ
========================================= */

function chapter29() {
    const memories = [
        {
            icon: "😂",
            title: "Самый смешной момент",
            question: "Какой момент до сих пор заставляет тебя улыбаться?"
        },
        {
            icon: "🌟",
            title: "Особенный день",
            question: "Какой день тебе особенно запомнился?"
        },
        {
            icon: "💬",
            title: "Тёплые слова",
            question: "Какое сообщение или разговор тебе хотелось бы перечитать?"
        },
        {
            icon: "🔁",
            title: "Хочется повторить",
            question: "Какой момент ты хотела бы пережить ещё раз?"
        }
    ];

    const scene = createScene("kevin-memories", `
        <div class="memory-decoration">✦ 📸 ✦ 📖 ✦</div>

        <div class="memory-main-icon">📷</div>

        <h2>Наши воспоминания</h2>

        <p class="memory-intro">
            Иногда самые обычные моменты становятся самыми дорогими.
            Сегодня Кевин предлагает тебе немного оглянуться назад
            и вспомнить что-нибудь хорошее.
        </p>

        <div class="memory-kevin">
            <span>🧑‍🎄</span>
            <p>
                <strong>Кевин:</strong>
                «Я тут нашёл старый альбом. Кажется, пора его открыть!»
            </p>
        </div>

        <div class="memory-counter">
            Воспоминания: <span id="memory-count">0</span> из 4
        </div>

        <div class="memory-grid">
            ${memories.map((memory, index) => `
                <button class="memory-card" type="button" data-memory="${index}">
                    <span class="memory-card-icon">${memory.icon}</span>
                    <strong>${memory.title}</strong>
                    <span class="memory-card-status">Открыть альбом</span>
                </button>
            `).join("")}
        </div>

        <div class="memory-editor" id="memory-editor" hidden>
            <div class="memory-editor-icon" id="memory-editor-icon"></div>
            <h3 id="memory-editor-title"></h3>
            <p id="memory-editor-question"></p>

            <textarea
                id="memory-editor-input"
                rows="4"
                maxlength="500"
                placeholder="Запиши своё воспоминание..."
            ></textarea>

            <div class="memory-editor-bottom">
                <span><span id="memory-char-count">0</span>/500</span>
                <button id="memory-save" type="button">Сохранить</button>
            </div>
        </div>

        <div class="memory-finale" id="memory-finale" hidden>
            <div class="memory-finale-icon">📖✨</div>
            <h3>Этот альбом — твоя маленькая история</h3>

            <p>
                Пусть впереди будет ещё много моментов,
                которые однажды захочется с улыбкой вспомнить.
            </p>

            <div class="memory-final-message">
                <strong>Кевин:</strong>
                «Главное — не забывай хорошие моменты.
                Их всегда приятно доставать из памяти».
            </div>

            <div class="memory-final-stars">⭐ ✦ ⭐</div>
        </div>
    `);

    const cards = scene.querySelectorAll(".memory-card");
    const editor = scene.querySelector("#memory-editor");
    const editorIcon = scene.querySelector("#memory-editor-icon");
    const editorTitle = scene.querySelector("#memory-editor-title");
    const editorQuestion = scene.querySelector("#memory-editor-question");
    const editorInput = scene.querySelector("#memory-editor-input");
    const charCount = scene.querySelector("#memory-char-count");
    const saveButton = scene.querySelector("#memory-save");
    const count = scene.querySelector("#memory-count");
    const finale = scene.querySelector("#memory-finale");

    const savedMemories = {};
    let activeMemory = null;

    function updateMemoryCount() {
        count.textContent = Object.keys(savedMemories).length;
    }

    cards.forEach(card => {
        card.addEventListener("click", () => {
            const index = Number(card.dataset.memory);
            const memory = memories[index];

            activeMemory = index;

            editorIcon.textContent = memory.icon;
            editorTitle.textContent = memory.title;
            editorQuestion.textContent = memory.question;
            editorInput.value = savedMemories[index] || "";
            charCount.textContent = editorInput.value.length;

            editor.hidden = false;
            finale.hidden = true;

            editor.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });
        });
    });

    editorInput.addEventListener("input", () => {
        charCount.textContent = editorInput.value.length;
    });

    saveButton.addEventListener("click", () => {
        const value = editorInput.value.trim();

        if (activeMemory === null || !value) {
            editorInput.focus();
            editorInput.placeholder = "Напиши хотя бы пару слов...";
            return;
        }

        savedMemories[activeMemory] = value;

        const card = cards[activeMemory];

        card.classList.add("memory-card-done");
        card.querySelector(".memory-card-status").textContent =
            "✓ Воспоминание сохранено";

        updateMemoryCount();
        editor.hidden = true;

        if (Object.keys(savedMemories).length === memories.length) {
            finale.hidden = false;

            finale.scrollIntoView({
                behavior: "smooth",
                block: "nearest"
            });
        }
    });
}


/* =========================================
   27. ГЛАВА 30 — ФИНАЛЬНОЕ ПИСЬМО
========================================= */

function chapter30() {
    const chapterTitles = days
        .filter(day => day.date >= 12 && day.date <= 29)
        .map(day => `
            <div class="finale-memory">
                <span class="finale-memory-date">${day.date} декабря</span>
                <span class="finale-memory-title">${day.title}</span>
            </div>
        `)
        .join("");

    const scene = createScene("kevin-finale", `
        <div class="finale-snow">❄️ ✦ ❄️ ✦ ❄️</div>

        <div class="finale-kevin">🎅</div>

        <h2 class="finale-title">
            Вот и подошло время прощаться...
        </h2>

        <p class="finale-intro">
            Привет, Арина! Кажется, мы добрались до последней страницы
            нашего праздничного календаря.
        </p>

        <p class="finale-intro">
            За эти дни мы успели поиграть, посмеяться, найти сюрпризы
            и создать несколько маленьких воспоминаний.
        </p>

        <div class="finale-memories">
            <h3>Наши праздничные дни</h3>
            <div class="finale-memory-list">
                ${chapterTitles}
            </div>
        </div>

        <div class="finale-gift" id="finale-gift">
            <div class="finale-gift-icon">🎁</div>
            <h3>Последний подарок</h3>
            <p>Кевин приготовил для тебя кое-что особенное.</p>

            <button id="finale-open">
                Открыть последний подарок
            </button>
        </div>

        <div class="finale-letter" id="finale-letter" hidden>
            <div class="finale-letter-decoration">⭐ ✨ ⭐</div>

            <h3>Небольшое письмо от меня</h3>

            <div class="finale-letter-text">
                <p>
                    Арина, вот и подошёл к концу наш небольшой новогодний календарь.
                </p>

                <p>
                    Я старался сделать каждый день немного особенным,
                    чтобы у тебя были не только обычные поздравления,
                    но и небольшие приключения, игры и приятные сюрпризы.
                </p>

                <p>
                    Надеюсь, тебе понравилось проходить эти главы
                    и открывать новые подарки.
                </p>

                <p>
                    Спасибо тебе за общение, поддержку и за то,
                    что ты остаёшься рядом.
                </p>

                <p>
                    Желаю тебе счастливого Нового года, побольше радостных
                    событий, исполнения желаний и людей, с которыми
                    можно быть самой собой.
                </p>

                <p>
                    И ещё кое-что! Я очень жду тебя на нашем праздничном
                    созвоне 30 или 31 декабря в Discord.
                    Надеюсь, мы сможем вместе провести этот вечер,
                    пообщаться, посмеяться и встретить праздники
                    в хорошей компании.
                </p>

                <p>Буду очень рад тебя там увидеть!</p>

                <div class="finale-signature">
                    С теплом,<br>
                    твой Кольтишка.
                </div>
            </div>

            <div class="finale-last-scene">
                <div class="finale-last-kevin">🎄</div>

                <h3>До новых встреч, Арина!</h3>

                <p>
                    Пусть впереди тебя ждёт много хорошего.
                    С наступающим Новым годом!
                </p>

                <div class="finale-stars">✨ ❄️ ✨</div>
            </div>
        </div>
    `);

    const gift = scene.querySelector("#finale-gift");
    const letter = scene.querySelector("#finale-letter");
    const button = scene.querySelector("#finale-open");

    button.addEventListener("click", () => {
        gift.hidden = true;
        letter.hidden = false;

        letter.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}


/* =========================================
   28. ЗАПУСК ГЛАВ
========================================= */

const chapterHandlers = {
    12: chapter12,
    13: chapter13,
    14: chapter14,
    15: chapter15,
    16: chapter16,
    17: chapter17,
    18: chapter18,
    19: chapter19,
    20: chapter20,
    21: chapter21,
    22: chapter22,
    23: chapter23,
    24: chapter24,
    25: chapter25,
    26: chapter26,
    27: chapter27,
    28: chapter28,
    29: chapter29,
    30: chapter30
};


/* =========================================
   29. ОТКРЫТИЕ ДНЯ
========================================= */

function openDay(day) {
    if (!day || isDayLocked(day)) {
        return;
    }

    modalIcon.textContent = day.icon;
    modalDate.textContent = `${day.date} DECEMBER 2026`;
    modalTitle.textContent = day.title;
    modalDescription.textContent = day.description;

    modalContent.innerHTML = "";

    markDayOpened(day.date);

    const handler = chapterHandlers[day.date];

    if (typeof handler === "function") {
        handler();
    } else {
        createScene("chapter-unavailable", `
            <h3>Эта глава пока недоступна.</h3>
            <p>Кевин ещё готовит для тебя сюрприз.</p>
        `);
    }

    showModal();
}


/* =========================================
   30. ЗАКРЫТИЕ ОКНА
========================================= */

modalClose.addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("active")) {
        closeModal();
    }
});


/* =========================================
   31. СЕКРЕТНЫЙ СБРОС ПРОГРЕССА
========================================= */

document.addEventListener("keydown", event => {
    if (
        event.ctrlKey &&
        event.shiftKey &&
        event.key.toLowerCase() === "r"
    ) {
        event.preventDefault();

        const confirmReset = confirm(
            "Сбросить весь прогресс календаря Арины?"
        );

        if (!confirmReset) return;

        openedDays = [];

        try {
            localStorage.removeItem(STORAGE_KEY);
        } catch (error) {
            console.warn("Не удалось очистить прогресс:", error);
        }

        closeModal();
        createCalendar();

        alert("Прогресс календаря сброшен!");
    }
});


/* =========================================
   32. ЗАПУСК КАЛЕНДАРЯ
========================================= */

createCalendar();

console.log("Kevin Spencer Calendar 2026 loaded!");