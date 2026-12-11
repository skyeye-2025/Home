(function () {
    // 直接在脚本执行时启动，不再等待 DOMContentLoaded。
    // 本脚本位于 body 末尾，此时首页元素已解析完成，
    // 因此后续外部脚本卡住也不会拖慢打字机的启动。
    const IDS = [
        'typewriter-line-1',
        'typewriter-line-2',
        'typewriter-line-3'
        // 可以继续添加更多元素
    ];

    function init() {
        // 过滤掉不存在的元素
        const validElements = IDS
            .map(id => document.getElementById(id))
            .filter(el => el !== null);

        if (validElements.length === 0) return false;

        // 存储每个元素的原始文本
        const texts = validElements.map(el => {
            const text = el.textContent;
            el.textContent = ''; // 清空内容准备打字
            return text;
        });

        // 配置参数
        const typingSpeed = 100; // 打字速度（毫秒）
        const lineDelay = 500;   // 换行延迟（毫秒）

        // 开始逐行打字
        typeLine(0);

        // 逐行打字函数
        function typeLine(lineIndex) {
            if (lineIndex >= validElements.length) return;

            const element = validElements[lineIndex];
            const text = texts[lineIndex];
            let charIndex = 0;

            // 单个元素的打字函数
            function typeChar() {
                if (charIndex < text.length) {
                    element.textContent += text.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeChar, typingSpeed);
                } else {
                    // 当前行完成，延迟后开始下一行
                    setTimeout(() => typeLine(lineIndex + 1), lineDelay);
                }
            }

            // 开始当前行的打字
            typeChar();
        }

        return true;
    }

    // 正常路径：脚本在 body 末尾执行，首页元素已存在
    if (!init()) {
        // 兜底：元素尚未渲染时再等 DOMContentLoaded
        document.addEventListener('DOMContentLoaded', init);
    }
})();
