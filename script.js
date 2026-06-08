// 照片描述列表
const photoDescriptions = [
    { title: '校园野外', desc: '还记得那个夏天，我们第一次见面' },
    { title: '深夜卧谈', desc: '那些聊不完的话题，数不清的笑声' },
    { title: '一起奋斗', desc: '图书馆的日日夜夜，我们共同成长' },
    { title: '集体出游', desc: '每一次旅行，都是珍贵的回忆' },
    { title: '毕业留念', desc: '把最美的瞬间，定格在这个夏天' },
    { title: '毕业典礼', desc: '这一刻，我们毕业了！' },
    { title: '未来可期', desc: '愿我们前程似锦，友谊长存' },
    { title: '青春不散', desc: '402的故事，永远在我们心中' },
    { title: '校园时光', desc: '那些年，我们一起走过的校园角落' },
    { title: '室友情深', desc: '感谢有你们，让这段时光如此美好' },
    { title: '毕业留念', desc: '把最美的瞬间，定格在这个夏天' },
    { title: '友谊长存', desc: '无论走到哪里，我们永远是朋友' },
    { title: '最后一课', desc: '在母校的最后一堂课，依依不舍' },
    { title: '毕业照', desc: '穿上学士服，我们都是最棒的' },
    { title: '告别校园', desc: '带着梦想，踏上新的征程' },
    { title: '青春记忆', desc: '这些照片，是我们最美的回忆' },
    { title: '同窗岁月', desc: '一起上课，一起吃饭，一起成长' },
    { title: '毕业快乐', desc: '祝我们毕业快乐，前程似锦！' },
    { title: '不说再见', desc: '今天的分别，是为了明天更好的相聚' },
    { title: '永远的402', desc: '402寝室，我们永远的家' }
];

// 装饰元素列表
const decorations = [
    { type: 'balloon', emoji: '🎈' }, { type: 'balloon', emoji: '🎈' },
    { type: 'balloon', emoji: '🎈' }, { type: 'balloon', emoji: '🎈' },
    { type: 'star', emoji: '⭐' }, { type: 'star', emoji: '✨' },
    { type: 'star', emoji: '🌟' }, { type: 'star', emoji: '💫' },
    { type: 'tower', emoji: '🗼' }, { type: 'tower', emoji: '🗼' },
    { type: 'plane', emoji: '✈️' }, { type: 'plane', emoji: '🚀' },
    { type: 'rainbow', emoji: '🌈' }, { type: 'rainbow', emoji: '🌈' },
    { type: 'confetti', emoji: '🎉' }, { type: 'confetti', emoji: '🎊' },
    { type: 'heart', emoji: '💖' }, { type: 'heart', emoji: '💕' },
    { type: 'music', emoji: '🎵' }, { type: 'music', emoji: '🎶' }
];

// 创建装饰元素
function createDecorations() {
    const container = document.getElementById('decorations');
    container.innerHTML = '';
    
    decorations.forEach((dec) => {
        const elem = document.createElement('div');
        elem.className = `decoration ${dec.type}`;
        elem.textContent = dec.emoji;
        elem.style.left = `${Math.random() * 95}%`;
        elem.style.top = `${Math.random() * 95}%`;
        elem.style.animationDelay = `${Math.random() * 4}s`;
        const size = 22 + Math.random() * 35;
        elem.style.fontSize = `${size}px`;
        container.appendChild(elem);
    });
}

// 创建照片卡片
function createPhotoCard(index, src, description) {
    const card = document.createElement('div');
    card.className = 'photo-card';
    
    // 随机旋转角度（更柔和）
    const rotation = (Math.random() - 0.5) * 25;
    card.dataset.rotation = rotation;
    
    // 随机动画类型
    const animIndex = Math.floor(Math.random() * 5) + 1;
    card.classList.add(`anim-${animIndex}`);
    
    // 随机z-index
    card.style.zIndex = Math.floor(Math.random() * 10);
    
    // 入场动画延迟
    card.style.animationDelay = `${index * 0.06}s`;
    
    card.innerHTML = `
        <div class="photo-inner">
            <img src="${src}" alt="${description.title}" loading="lazy">
            <div class="photo-info">
                <h3>${description.title}</h3>
                <p>${description.desc}</p>
            </div>
            <div class="tape"></div>
        </div>
    `;
    
    // 点击查看大图
    card.addEventListener('click', (e) => {
        createRipple(e, card);
        setTimeout(() => openLightbox(src, description.title), 150);
    });
    
    // 鼠标移动效果
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.08) translateY(-8px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = `rotate(${card.dataset.rotation}deg)`;
    });
    
    return card;
}

// 创建点击涟漪效果
function createRipple(event, element) {
    const ripple = document.createElement('span');
    ripple.style.cssText = `
        position: absolute;
        background: rgba(102, 126, 234, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: rippleEffect 0.6s ease-out;
        pointer-events: none;
        z-index: 1000;
    `;
    
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size/2}px`;
    ripple.style.top = `${event.clientY - rect.top - size/2}px`;
    
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// 添加涟漪动画样式
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes rippleEffect {
        to { transform: scale(2); opacity: 0; }
    }
`;
document.head.appendChild(rippleStyle);

// 初始化照片墙
function initGallery() {
    const gallery = document.getElementById('photoGallery');
    gallery.innerHTML = '';
    
    for (let i = 1; i <= 20; i++) {
        const imgSrc = `images/${i}.jpg`;
        const desc = photoDescriptions[(i - 1) % photoDescriptions.length];
        gallery.appendChild(createPhotoCard(i, imgSrc, desc));
    }
}

// 打开大图
function openLightbox(src, title) {
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    
    lightboxImg.src = src;
    lightboxTitle.textContent = title;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 关闭大图
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// 初始化
function init() {
    createDecorations();
    initGallery();
    
    // 灯箱事件
    document.getElementById('lightbox').addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') closeLightbox();
    });
    document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });
}

document.addEventListener('DOMContentLoaded', init);