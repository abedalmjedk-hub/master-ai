// Canvas Particles (Only if canvas exists)
const canvas = document.getElementById('bg-canvas');
if (canvas) {
    const ctx = canvas.getContext('2d');
    let particlesArray;

    const resizeCanvas = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resizeCanvas();

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2;
            this.speedX = (Math.random() * 1.5) - 0.75;
            this.speedY = (Math.random() * 1.5) - 0.75;
            this.color = '#00f2ff';
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > canvas.width) this.speedX = -this.speedX;
            if (this.y < 0 || this.y > canvas.height) this.speedY = -this.speedY;
        }
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    function initParticles() {
        particlesArray = [];
        let numberOfParticles = (canvas.height * canvas.width) / 9000;
        for (let i = 0; i < numberOfParticles; i++) {
            particlesArray.push(new Particle());
        }
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();

            for (let j = i; j < particlesArray.length; j++) {
                let dx = particlesArray[i].x - particlesArray[j].x;
                let dy = particlesArray[i].y - particlesArray[j].y;
                let distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(0, 242, 255, ${1 - distance / 100})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
                    ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }

    initParticles();
    animateParticles();
    window.addEventListener('resize', () => {
        resizeCanvas();
        initParticles();
    });
}

// === APP LOGIC (For app.html) ===
const appInput = document.getElementById('app-input');
const appSendBtn = document.getElementById('app-send-btn');
const chatContainer = document.getElementById('chat-container');

if (appInput && appSendBtn && chatContainer) {

    // Auto resize textarea
    appInput.addEventListener('input', function () {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
        if (this.value === '') this.style.height = '55px';
    });

    const sendAppMessage = () => {
        const text = appInput.value.trim();
        if (text === '') return;

        // User Message
        const userMsgHTML = `
            <div class="chat-message user">
                <div class="message-avatar">M</div>
                <div class="message-content">${escapeHtml(text)}</div>
            </div>
        `;
        chatContainer.insertAdjacentHTML('beforeend', userMsgHTML);
        appInput.value = '';
        appInput.style.height = '55px';
        chatContainer.scrollTop = chatContainer.scrollHeight;

        // Simulate AI Thinking
        const loadingId = 'loading-' + Date.now();
        const loadingHTML = `
            <div class="chat-message ai" id="${loadingId}">
                <div class="message-avatar"><ion-icon name="planet"></ion-icon></div>
                <div class="message-content">
                    <span class="typing-dots">يفكر...</span>
                </div>
            </div>
        `;
        chatContainer.insertAdjacentHTML('beforeend', loadingHTML);
        chatContainer.scrollTop = chatContainer.scrollHeight;

        // Artificial Delay
        setTimeout(() => {
            const loadingEl = document.getElementById(loadingId);
            if (loadingEl) loadingEl.remove();

            const aiResponse = getAIResponse(text);
            const aiMsgHTML = `
                <div class="chat-message ai">
                    <div class="message-avatar"><ion-icon name="planet"></ion-icon></div>
                    <div class="message-content">${aiResponse}</div>
                </div>
            `;
            chatContainer.insertAdjacentHTML('beforeend', aiMsgHTML);
            chatContainer.scrollTop = chatContainer.scrollHeight;

        }, 1500);
    };

    appSendBtn.addEventListener('click', sendAppMessage);
    appInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendAppMessage();
        }
    });
}

// Sophisticated Response Logic
function getAIResponse(text) {
    text = text.toLowerCase();

    // Greetings
    if (text.includes('مرحبا') || text.includes('هلا') || text.includes('سلام')) {
        return 'مرحباً بك! أنا Master AI، مساعدك الذكي المتقدم. كيف يمكنني خدمتك اليوم بإنجاز مهامك أو الإجابة على استفساراتك؟';
    }

    // Capability Checks
    if (text.includes('من انت') || text.includes('عرف نفسك')) {
        return 'أنا Master AI، نموذج ذكاء اصطناعي متطور تم تطويري لمساعدتك في تحليل البيانات، توليد المحتوى، كتابة الأكواد، وإنشاء الصور. هدفي هو تعزيز إنتاجيتك بأقصى كفاءة.';
    }

    // Business & Marketing
    if (text.includes('خطة') || text.includes('تسويق') || text.includes('بيزنس')) {
        return `
            <strong>إليك هيكل احترافي لخطة تسويقية ناجحة:</strong><br><br>
            1. <strong>ملخص تنفيذي:</strong> رؤية العلامة التجارية وأهدافها.<br>
            2. <strong>تحليل السوق (SWOT):</strong> تحديد نقاط القوة، الضعف، الفرص، والتهديدات.<br>
            3. <strong>الجمهور المستهدف:</strong> تحديد الفئة العمرية والاهتمامات بدقة.<br>
            4. <strong>الاستراتيجية:</strong> التركيز على التسويق بالمحتوى والإعلانات الموجهة.<br>
            5. <strong>الميزانية والقياس:</strong> تخصيص الموارد ومراقبة مؤشرات الأداء (KPIs).<br><br>
            هل تود أن أكتب لك مسودة تفصيلية لأحد هذه البنود؟
        `;
    }

    // Coding & Technical
    if (text.includes('كود') || text.includes('برمجة') || text.includes('python') || text.includes('html')) {
        return `
            <strong>بالتأكيد، أنا مستعد للمساعدة البرمجية.</strong><br>
            يمكنني كتابة أكواد بـ Python, JavaScript, C++, HTML/CSS والمزيد.<br><br>
            يرجى تزويدي بتفاصيل الوظيفة التي تريد برمجتها، وسأقوم بتوليد الكود النظيف والمحسن لك فوراً.
        `;
    }

    // Image Generation
    if (text.includes('صورة') || text.includes('رسم') || text.includes('تخيل')) {
        return 'جاري معالجة طلبك الفني... 🎨<br>بصفتي ذكاءً اصطناعياً، يمكنني تحويل وصفك النصي إلى لوحات مذهلة. الرجاء تقديم وصف دقيق للمشهد، الإضاءة، والنمط الفني المطلوب للحصول على أفضل نتيجة.';
    }

    // Content Creation
    if (text.includes('مقال') || text.includes('بوست') || text.includes('نص')) {
        return 'سأقوم بصياغة محتوى إبداعي واحترافي لك. هل تفضل أسلوباً رسمياً للأعمال أم أسلوباً ودياً للتواصل الاجتماعي؟ زودني بالموضوع وسأبدأ فوراً.';
    }

    // Advice / General Knowledge
    if (text.includes('نصيحة') || text.includes('كيف')) {
        return 'لتقديم أفضل إجابة دقيقة، أقوم الآن بالبحث في قاعدة بياناتي الضخمة...<br>يرجى تحديد المجال (تقنية، صحة، إدارة أعمال) لأعطيك خلاصة الخبرات الموثقة.';
    }

    // Default Professional Fallback
    return 'شكراً لاستفسارك. أنا أقوم بتحليل سياق سؤالك لتقديم إجابة دقيقة وشاملة. هل يمكنك توضيح المزيد من التفاصيل لضمان حصولك على الحل الأمثل؟ أنا هنا لخدمتك.';
}

function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;")
        .replace(/\n/g, "<br>");
}
