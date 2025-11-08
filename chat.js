document.addEventListener('DOMContentLoaded', () => {
    const chatMessages = document.getElementById('chat-messages');
    const chatOptions = document.getElementById('chat-options');

    // --- Define Question Sets for Each Character ---

    // Character 1: 이빼로
    const initialQuestions_Pepero = [
        { text: '너 7시부터 8시 사이에 뭐했어?', response: '집에 혼자 있었어. 조용히 음악 듣고 있었다고.' },
        { text: 'CCTV 영상 보여줘.', response: '안돼! 그건 너무 사적인 거라 보여줄 수 없어.' },
        { text: '다른 증인은 없어?', response: '혼자 있었다니까... 증인은 없어.' },
        { text: '왜 그렇게 민감하게 반응해?', response: '...그냥! 나를 범인으로 모는 것 같아서 기분 나빠.' },
    ];
    const followUpQuestions_Pepero = [
        { text: '흠.. 의심스러운데?', action: (char) => { addMessage('character', '뭐가 궁금한데?', char.image, char.name); setTimeout(() => displayOptions(char.options), 700); } },
        { text: '아냐 괜찮아.', action: (char) => { addMessage('character', '알았어 범인 꼭 찾길 바래..', char.image, char.name); } }
    ];

    // Character 2: 김코스
    const initialQuestions_Cose = [
        { text: '왜 나를 의심하는 거야?', response: '그냥... 느낌이 안 좋았어.' },
        { text: '알리바이는 있어?', response: '말해줄 수 없어.' },
    ];
    const followUpQuestions_Cose = [
        { text: '계속 말해봐.', action: (char) => { addMessage('character', '더는 할 말 없어.', char.image, char.name); setTimeout(() => displayOptions(char.options), 700); } },
        { text: '알았어.', action: (char) => { addMessage('character', '그래.', char.image, char.name); } }
    ];

    // Character 3: 서밀크
    const initialQuestions_Milc = [
        { text: '무슨 할 말 없어?', response: '...' },
        { text: '왜 아무말도 안해?', response: '딱히 할 말이 없어서.' }
    ];
    const followUpQuestions_Milc = [
        { text: '수상한데.', action: (char) => { addMessage('character', '...', char.image, char.name); setTimeout(() => displayOptions(char.options), 700); } },
        { text: '알았어.', action: (char) => { addMessage('character', '...', char.image, char.name); } }
    ];

    // Character 4: 강피자
    const initialQuestions_Pizza = [
        { text: '왜 말하고 싶지 않은데?', response: '그냥.. 귀찮아.' },
        { text: '협조 안하면 용의자로 몰릴 수 있어.', response: '마음대로 생각해.' }
    ];
    const followUpQuestions_Pizza = [
        { text: '정말 이게 끝이야?', action: (char) => { addMessage('character', '그래. 더이상 말 안해.', char.image, char.name); setTimeout(() => displayOptions(char.options), 700); } },
        { text: '알았어, 그럼.', action: (char) => { addMessage('character', '가봐.', char.image, char.name); } }
    ];

    // --- Characters Data Object ---
    const characters = {
        character1: { name: '이빼로', image: '이빼로 (2).png', initialMessage: ['잠깐만...', '난 진짜 아니야!', '뭐든지 다 얘기 해줄게!'], options: initialQuestions_Pepero, followUps: followUpQuestions_Pepero },
        character2: { name: '김코스', image: '김코스 (2).png', initialMessage: ['나를 의심하는거야?'], options: initialQuestions_Cose, followUps: followUpQuestions_Cose },
        character3: { name: '서밀크', image: '서밀크 (2).png', initialMessage: ['...'], options: initialQuestions_Milc, followUps: followUpQuestions_Milc },
        character4: { name: '강피자', image: '강피자 (2).png', initialMessage: ['말하고 싶지 않아.'], options: initialQuestions_Pizza, followUps: followUpQuestions_Pizza },
    };

    const params = new URLSearchParams(window.location.search);
    const characterId = params.get('character') || 'character1';
    const character = characters[characterId];

    if (character) {
        character.initialMessage.forEach((msg, index) => setTimeout(() => addMessage('character', msg, character.image, character.name), index * 900));
        setTimeout(() => displayOptions(character.options), character.initialMessage.length * 900);
    }

    function displayOptions(options) {
        chatOptions.innerHTML = '';
        if (!options) return;

        options.forEach(option => {
            const button = document.createElement('button');
            button.textContent = option.text;
            button.onclick = () => {
                if (character.options.includes(option)) {
                    handleInitialQuestion(option);
                } else {
                    handleFollowUpQuestion(option);
                }
            };
            chatOptions.appendChild(button);
        });
    }

    function handleInitialQuestion(option) {
        chatMessages.innerHTML = '';
        addMessage('user', option.text);
        displayOptions(null);

        setTimeout(() => {
            addMessage('character', option.response, character.image, character.name);
            setTimeout(() => {
                addMessage('character', '더 궁금한 거 있어?', character.image, character.name);
                setTimeout(() => displayOptions(character.followUps), 700);
            }, 900);
        }, 800);
    }

    function handleFollowUpQuestion(option) {
        addMessage('user', option.text);
        displayOptions(null);
        setTimeout(() => option.action(character), 800);
    }

    function addMessage(sender, text, image, name) {
        const messageElement = document.createElement('div');
        messageElement.classList.add('message', sender);
        const bubbleContainer = document.createElement('div');
        bubbleContainer.classList.add('bubble-container');

        if (sender === 'character') {
            messageElement.innerHTML = `<img src="${image}" alt="" class="chat-profile-pic">`;
            if (name) {
                const nameElement = document.createElement('div');
                nameElement.classList.add('character-name');
                nameElement.textContent = name;
                bubbleContainer.appendChild(nameElement);
            }
        }

        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        bubble.textContent = text;
        bubbleContainer.appendChild(bubble);
        messageElement.appendChild(bubbleContainer);
        messageElement.style.animationDelay = `${chatMessages.children.length * 100}ms`;
        chatMessages.appendChild(messageElement);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
});
