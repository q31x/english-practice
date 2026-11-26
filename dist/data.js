const TOPICS=[['basics','☏','Понять друг друга'],['travel','✈','В дороге'],['hotel','⌂','В гостинице'],['food','☕','В кафе'],['work','▣','По работе'],['people','☺','Знакомство']];
// ru, accepted English answers, context, partner's line, explanation
const RAW={basics:[
['Повторите, пожалуйста.', ['Could you repeat that please','Can you repeat that please'], 'Ты не расслышал собеседника.', 'Your appointment is at half past three.', 'Could you…? — вежливая просьба. После could глагол используется без to.'],
['Говорите помедленнее, пожалуйста.', ['Could you speak more slowly please','Can you speak more slowly please','Please speak more slowly'], 'Собеседник говорит слишком быстро.', 'Take the second exit and then turn right.', 'More slowly — помедленнее. Speak — говорить.'],
['Я не понимаю.', ["I do not understand","I don't understand"], 'Ты хочешь честно сказать, что не понял.', 'You need to validate your ticket first.', 'После I в отрицании: do not + глагол.'],
['Что это значит?', ['What does that mean','What does it mean'], 'Ты услышал незнакомое выражение.', 'The service charge is included.', 'В вопросе с does используем mean, а не means.'],
['Не могли бы вы мне помочь?', ['Could you help me please','Could you help me','Can you help me please'], 'Нужно обратиться за помощью.', 'Hello! What can I do for you?', 'Help me — помочь мне. Could делает просьбу вежливее.'],
['Можно записать это?', ['Could you write that down','Can you write that down','Could you write it down'], 'Нужно сохранить сложный адрес.', 'The address is 38 Westbourne Grove.', 'Write down — записать. Местоимение ставим между write и down.'],
['Я немного говорю по-английски.', ['I speak a little English'], 'Предупреди о своём уровне.', 'Do you speak English?', 'A little — немного. Перед English артикль не нужен.'],
['Вы имеете в виду завтра?', ['Do you mean tomorrow'], 'Проверь, правильно ли понял дату.', 'We can arrange it for the following day.', 'Do you mean…? — Вы имеете в виду…?']
],travel:[
['Где железнодорожный вокзал?', ['Where is the train station',"Where's the train station"], 'Ты спрашиваешь дорогу.', 'Hello, can I help you?', 'Where is…? — Где находится…?'],
['Мне нужен билет до Лондона.', ['I need a ticket to London',"I'd like a ticket to London"], 'Ты у кассы.', 'Where would you like to go?', 'A ticket to + город.'],
['Сколько это стоит?', ['How much does it cost','How much is it'], 'Уточни цену билета.', 'There is a direct train at ten.', 'How much — вопрос о цене.'],
['Этот автобус идёт в аэропорт?', ['Does this bus go to the airport'], 'Проверь маршрут перед посадкой.', 'Good morning!', 'После does: go, а не goes.'],
['Во сколько отправляется поезд?', ['What time does the train leave'], 'Уточни время отправления.', 'Here is your ticket.', 'What time — во сколько; leave — отправляться.'],
['Можно заплатить картой?', ['Can I pay by card','Could I pay by card'], 'Ты покупаешь билет.', 'That is twelve pounds, please.', 'By card — картой.'],
['Я здесь по работе.', ['I am here on business',"I'm here on business"], 'Объясни цель поездки.', 'What is the purpose of your visit?', 'On business — по работе, в командировке.'],
['У меня только ручная кладь.', ['I only have hand luggage','I have only hand luggage'], 'На стойке регистрации.', 'Do you have any bags to check in?', 'Luggage — неисчисляемое: без a и без окончания s.']
],hotel:[
['У меня есть бронирование.', ['I have a reservation',"I've got a reservation","I have a booking"], 'Ты приехал в гостиницу.', 'Welcome! How can I help you?', 'A reservation — бронирование.'],
['Можно заселиться сейчас?', ['Can I check in now','Could I check in now'], 'Ты приехал раньше.', 'Good morning. Welcome to our hotel.', 'Check in — заселиться или зарегистрироваться.'],
['Во сколько завтрак?', ['What time is breakfast'], 'Уточни расписание.', 'Here is your room key.', 'С breakfast в таком вопросе артикль не нужен.'],
['Какой пароль от Wi-Fi?', ['What is the Wi-Fi password',"What's the Wi-Fi password"], 'Нужно подключиться к интернету.', 'Is there anything else you need?', 'The Wi-Fi password — пароль от конкретной сети.'],
['В моей комнате не работает душ.', ['The shower in my room is not working',"The shower in my room isn't working"], 'Сообщи о проблеме.', 'Reception, how can I help?', 'Is not working — сейчас не работает.'],
['Можно выехать позже?', ['Can I check out later','Could I check out later'], 'Твой рейс вечером.', 'Check-out is at eleven.', 'Check out — выехать из гостиницы.'],
['Можно оставить здесь сумку?', ['Can I leave my bag here','Could I leave my bag here'], 'После выезда хочешь погулять.', 'Are you checking out?', 'Leave — оставить; here — здесь.'],
['Мне нужен номер на две ночи.', ['I need a room for two nights',"I'd like a room for two nights"], 'Ты ищешь свободный номер.', 'How long would you like to stay?', 'For two nights — на две ночи.']
],food:[
['Я бы хотел кофе, пожалуйста.', ["I would like a coffee please","I'd like a coffee please"], 'Сделай заказ.', 'What can I get you?', 'I would like / I’d like — вежливое «я бы хотел».'],
['Можно меню, пожалуйста?', ['Could I have the menu please','Can I have the menu please'], 'Ты сел за столик.', 'Hello! Welcome.', 'Could I have…? — Можно мне…?'],
['Без молока, пожалуйста.', ['Without milk please','No milk please'], 'Уточни свой заказ.', 'Would you like milk in your coffee?', 'Without — без.'],
['Можно счёт, пожалуйста?', ['Could I have the bill please','Can I have the bill please','Can I have the check please'], 'Ты готов уходить.', 'Was everything all right?', 'The bill — счёт в британском английском; the check — в американском.'],
['У меня аллергия на орехи.', ['I am allergic to nuts',"I'm allergic to nuts"], 'Предупреди официанта.', 'Do you have any allergies?', 'Be allergic to — иметь аллергию на.'],
['Мне с собой, пожалуйста.', ['To take away please','To go please'], 'Ты берёшь кофе с собой.', 'For here or to go?', 'To go / to take away — с собой.'],
['Что вы порекомендуете?', ['What do you recommend','What would you recommend'], 'Хочешь попробовать местное блюдо.', 'Are you ready to order?', 'Вопрос с do: What do you recommend?'],
['Столик на двоих, пожалуйста.', ['A table for two please'], 'Ты пришёл в ресторан с коллегой.', 'Good evening!', 'A table for two — столик на двоих.']
],work:[
['Приятно познакомиться.', ['Nice to meet you','It is nice to meet you',"It's nice to meet you"], 'Ты впервые встретил коллегу.', 'Hi, I am Alex from the London office.', 'Nice to meet you — при первом знакомстве.'],
['Я хотел бы назначить встречу.', ['I would like to arrange a meeting',"I'd like to arrange a meeting","I'd like to schedule a meeting"], 'Обсуди рабочую встречу.', 'How can I help you today?', 'Arrange / schedule a meeting — назначить встречу.'],
['Вам удобно во вторник?', ['Does Tuesday work for you','Is Tuesday good for you'], 'Согласуй день встречи.', 'When would you like to meet?', 'Does … work for you? — Вам подходит…?'],
['Можно отправить это по почте?', ['Could you send that by email','Can you send that by email','Could you send it by email'], 'Хочешь получить детали письменно.', 'I have the full price list here.', 'By email — по электронной почте.'],
['У меня есть вопрос.', ['I have a question',"I've got a question"], 'Тебе нужно уточнение.', 'That is our plan for next week.', 'A question — один вопрос, нужен артикль a.'],
['Мне нужно немного времени.', ['I need some time','I need a little time'], 'Не готов ответить сразу.', 'Can you make a decision now?', 'Some time — некоторое время.'],
['Давайте обсудим детали.', ['Let us discuss the details',"Let's discuss the details"], 'Переходишь к конкретике.', 'We would like to work with your team.', 'После discuss не нужно about.'],
['Я свяжусь с вами завтра.', ['I will contact you tomorrow',"I'll contact you tomorrow","I'll get in touch tomorrow"], 'Заверши деловой разговор.', 'When can I expect to hear from you?', 'Will + глагол — для будущего действия.']
],people:[
['Я из России.', ['I am from Russia',"I'm from Russia"], 'Расскажи о себе.', 'Where are you from?', 'Be from — быть родом из.'],
['Я здесь впервые.', ['This is my first time here',"It's my first time here"], 'Общение с новым знакомым.', 'Have you been here before?', 'My first time here — мой первый раз здесь.'],
['Чем вы занимаетесь?', ['What do you do','What do you do for work'], 'Узнай о работе собеседника.', 'I live nearby. And you?', 'What do you do? — вопрос о профессии, а не действии прямо сейчас.'],
['Мне здесь нравится.', ['I like it here'], 'Поделись впечатлением.', 'How do you like the city?', 'В этой конструкции нужен it: I like it here.'],
['Я работаю в продажах.', ['I work in sales'], 'Расскажи о своей сфере.', 'What do you do for work?', 'Work in + сфера деятельности.'],
['Вы можете меня сфотографировать?', ['Could you take a photo of me','Can you take a photo of me','Could you take a picture of me'], 'Попроси прохожего.', 'Hello!', 'Take a photo — сделать фотографию; of me — меня.'],
['Было приятно с вами поговорить.', ['It was nice talking to you','It was nice to talk to you'], 'Заверши разговор.', 'I have to go now.', 'It was nice talking to you — естественное завершение беседы.'],
['Вы давно здесь живёте?', ['How long have you lived here','How long have you been living here'], 'Продолжи знакомство.', 'I live in this neighbourhood.', 'How long + Present Perfect — о действии, начавшемся в прошлом и продолжающемся сейчас.']
]};
const PHRASES=Object.entries(RAW).flatMap(([topic,rows])=>rows.map((r,i)=>({id:topic+'-'+i,topic,ru:r[0],answers:r[1],context:r[2],partner:r[3],explain:r[4]})));
if(typeof module!=='undefined')module.exports={TOPICS,PHRASES};
