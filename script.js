// 1. 初始化动态背景 (飘落心形)
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart-particle');
    heart.innerHTML = '❤️';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 2 + 's';
    heart.style.opacity = Math.random();
    document.getElementById('particles-js').appendChild(heart);

    setTimeout(() => { heart.remove(); }, 5000);
}
setInterval(createHeart, 300);

// 2. 点击角色触发叙事
const character = document.querySelector('.character');
const scene1 = document.getElementById('scene-1');
const scene2 = document.getElementById('scene-2');
const bgm = document.getElementById('bgm');

character.addEventListener('click', () => {
    // 播放音乐
    bgm.play().catch(() => console.log("等待用户交互后播放音乐"));
    
    // 角色点头递信动画
    character.classList.add('bow');
    
    setTimeout(() => {
        scene1.classList.remove('active');
        scene2.classList.add('active');
        // 背景变暗一点点
        document.body.style.backgroundColor = "rgba(0,0,0,0.05)";
        // 延迟展示信件放大效果
        setTimeout(() => {
            document.querySelector('.letter-wrapper').classList.add('show');
        }, 100);
    }, 600);
});

// 3. “不原谅”按钮逃跑逻辑
const btnNo = document.getElementById('btn-no');
btnNo.addEventListener('mouseover', moveButton);
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});

function moveButton() {
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight);
    btnNo.style.position = 'fixed';
    btnNo.style.left = x + 'px';
    btnNo.style.top = y + 'px';
}

// 4. “原谅”按钮点击
document.getElementById('btn-yes').addEventListener('click', () => {
    scene2.classList.remove('active');
    document.getElementById('scene-3').classList.add('active');
    // 可以在这里加一个烟花/礼花函数
    alert("🎉 谢谢你原谅我！我会一直记着的！");
});
