// 全局状态
let isDarkTheme = true;
let currentRotation = 0;
let currentZoom = 1;
let isBgEffects = true;
let galleryIndex = 0;

// DOM加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取元素
    const themeToggle = document.getElementById('themeToggle');
    const animateTitle = document.getElementById('animateTitle');
    const jettTitle = document.getElementById('jettTitle');
    const jettImg = document.getElementById('jettImg');
    const rotateBtn = document.getElementById('rotateBtn');
    const zoomBtn = document.getElementById('zoomBtn');
    const demoBtns = document.querySelectorAll('.demo-btn');
    const resetDemo = document.getElementById('resetDemo');
    const demoArea = document.getElementById('demoArea');
    const tabs = document.querySelectorAll('.tab');
    const notesTextarea = document.getElementById('notesTextarea');
    const charCount = document.getElementById('charCount');
    const saveNotes = document.getElementById('saveNotes');
    const clearNotes = document.getElementById('clearNotes');
    const prevImg = document.getElementById('prevImg');
    const nextImg = document.getElementById('nextImg');
    const shuffleGallery = document.getElementById('shuffleGallery');
    const gallery = document.getElementById('gallery');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const submitComment = document.getElementById('submitComment');
    const commentsList = document.getElementById('commentsList');
    const backToTop = document.getElementById('backToTop');
    const toggleBgEffects = document.getElementById('toggleBgEffects');
    const bgEffects = document.querySelector('.bg-effects');
    const clickSound = document.getElementById('clickSound');
    const hoverSound = document.getElementById('hoverSound');

    // 初始化
    loadNotes();
    loadComments();
    updateGalleryCounter();

    // 播放音效
    function playSound(sound) {
        sound.currentTime = 0;
        sound.play().catch(() => {});
    }

    // 按钮悬停音效
    document.querySelectorAll('.btn').forEach(btn => {
        btn.addEventListener('mouseenter', () => playSound(hoverSound));
        btn.addEventListener('click', () => playSound(clickSound));
    });

    // 主题切换
    themeToggle.addEventListener('click', function() {
        isDarkTheme = !isDarkTheme;
        document.body.classList.toggle('light-theme', !isDarkTheme);
        this.innerHTML = isDarkTheme ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
    });

    // 标题动画
    animateTitle.addEventListener('click', function() {
        jettTitle.classList.add('animate-title');
        setTimeout(() => jettTitle.classList.remove('animate-title'), 1000);
    });

    // 图片旋转
    rotateBtn.addEventListener('click', function() {
        currentRotation += 45;
        jettImg.style.transform = `rotate(${currentRotation}deg) scale(${currentZoom})`;
    });

    // 图片缩放
    zoomBtn.addEventListener('click', function() {
        currentZoom = currentZoom === 1 ? 1.2 : 1;
        jettImg.style.transform = `rotate(${currentRotation}deg) scale(${currentZoom})`;
    });

    // 技能演示
    demoBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const ability = this.parentElement.dataset.ability;
            runAbilityDemo(ability);
        });
    });

    resetDemo.addEventListener('click', function() {
        demoArea.querySelector('.demo-stage').innerHTML = `
            <div class="demo-jett">J</div>
            <div class="demo-target">目标</div>
        `;
    });

    function runAbilityDemo(ability) {
        const stage = demoArea.querySelector('.demo-stage');
        const jett = stage.querySelector('.demo-jett');
        const target = stage.querySelector('.demo-target');
        
        stage.innerHTML = `
            <div class="demo-jett">J</div>
            <div class="demo-target">目标</div>
        `;

        switch(ability) {
            case 'q': // 凌空
                jett.style.transition = 'all 0.5s ease';
                jett.style.transform = 'translateY(-50px) translateY(-50%)';
                setTimeout(() => jett.style.transform = 'translateY(-50%)', 1000);
                break;
            case 'e': // 逐风
                jett.style.transition = 'all 0.3s ease';
                jett.style.transform = 'translateX(200px) translateY(-50%)';
                setTimeout(() => jett.style.transform = 'translateY(-50%)', 1000);
                break;
            case 'c': // 乘风
                const smoke = document.createElement('div');
                smoke.className = 'demo-smoke';
                stage.appendChild(smoke);
                setTimeout(() => smoke.style.opacity = '1', 100);
                setTimeout(() => smoke.style.opacity = '0', 2000);
                setTimeout(() => smoke.remove(), 2500);
                break;
            case 'x': // 匕首风暴
                for(let i=0; i<3; i++) {
                    setTimeout(() => {
                        const knife = document.createElement('div');
                        knife.className = 'demo-knife';
                        knife.style.left = `${jett.offsetLeft + 20}px`;
                        knife.style.top = `${jett.offsetTop + 15}px`;
                        stage.appendChild(knife);
                        setTimeout(() => {
                            knife.style.transition = 'all 0.2s linear';
                            knife.style.left = `${target.offsetLeft}px`;
                            knife.style.top = `${target.offsetTop + 15}px`;
                        }, 100);
                        setTimeout(() => knife.remove(), 500);
                    }, i * 300);
                }
                break;
        }
    }

    // 标签页切换
    tabs.forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            // 移除所有激活状态
            tabs.forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            // 激活当前标签
            this.classList.add('active');
            document.getElementById(`${tabId}-content`).classList.add('active');
        });
    });

    // 玩家笔记
    function loadNotes() {
        const saved = localStorage.getItem('jettNotes');
        if(saved) {
            notesTextarea.value = saved;
            charCount.textContent = `${saved.length}/500`;
        }
    }

    notesTextarea.addEventListener('input', function() {
        const len = this.value.length;
        if(len > 500) this.value = this.value.substring(0, 500);
        charCount.textContent = `${Math.min(len, 500)}/500`;
    });

    saveNotes.addEventListener('click', function() {
        localStorage.setItem('jettNotes', notesTextarea.value);
        alert('笔记保存成功！');
    });

    clearNotes.addEventListener('click', function() {
        notesTextarea.value = '';
        charCount.textContent = '0/500';
        localStorage.removeItem('jettNotes');
    });

    // 画廊功能
    function updateGalleryCounter() {
        galleryIndex = Math.max(0, Math.min(galleryIndex, galleryItems.length - 1));
        galleryItems.forEach((item, index) => {
            item.style.display = index === galleryIndex ? 'block' : 'none';
        });
    }

    prevImg.addEventListener('click', function() {
        galleryIndex--;
        updateGalleryCounter();
    });

    nextImg.addEventListener('click', function() {
        galleryIndex++;
        updateGalleryCounter();
    });

    shuffleGallery.addEventListener('click', function() {
        const items = Array.from(galleryItems);
        items.sort(() => Math.random() - 0.5);
        gallery.innerHTML = '';
        items.forEach(item => gallery.appendChild(item));
    });

    // 评论功能
    function loadComments() {
        const comments = JSON.parse(localStorage.getItem('jettComments')) || [];
        commentsList.innerHTML = comments.map(comment => `
            <div class="comment-item">
                <p class="comment-author">${comment.name}</p >
                <p class="comment-text">${comment.content}</p >
            </div>
        `).join('');
    }

    submitComment.addEventListener('click', function() {
        const name = document.getElementById('commentName').value;
        const content = document.getElementById('commentContent').value;
        if(!name || !content) {
            alert('请填写昵称和评论内容！');
            return;
        }
        const comments = JSON.parse(localStorage.getItem('jettComments')) || [];
        comments.unshift({ name, content });
        localStorage.setItem('jettComments', JSON.stringify(comments));
        loadComments();
        document.getElementById('commentName').value = '';
        document.getElementById('commentContent').value = '';
    });

    // 返回顶部
    backToTop.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // 切换背景特效
    toggleBgEffects.addEventListener('click', function() {
        isBgEffects = !isBgEffects;
        bgEffects.classList.toggle('hidden', !isBgEffects);
    });

    // 平滑滚动
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({ behavior: 'smooth' });
        });
    });
});