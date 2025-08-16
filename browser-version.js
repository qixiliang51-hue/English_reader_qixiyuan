class EnglishReader {
    constructor() {
        this.currentFile = null;
        this.currentContent = '';
        this.currentPosition = 0;
        this.selectedWord = null;
        this.readingStartTime = Date.now();
        this.wordCount = 0;
        this.savedWords = JSON.parse(localStorage.getItem('savedWords') || '[]');
        
        this.initElements();
        this.bindEvents();
        this.loadSettings();
        this.updateStats();
    }

    initElements() {
        // 主要元素
        this.openFileBtn = document.getElementById('openFileBtn');
        this.saveProgressBtn = document.getElementById('saveProgressBtn');
        this.vocabularyBtn = document.getElementById('vocabularyBtn');
        this.settingsBtn = document.getElementById('settingsBtn');
        this.fileInput = document.getElementById('fileInput');
        
        this.readingContent = document.getElementById('readingContent');
        this.fileName = document.getElementById('fileName');
        this.fileProgress = document.getElementById('fileProgress');
        this.progressFill = document.getElementById('progressFill');
        
        this.wordDetails = document.getElementById('wordDetails');
        this.selectedWordEl = document.getElementById('selectedWord');
        this.wordPhonetic = document.getElementById('wordPhonetic');
        this.wordDefinition = document.getElementById('wordDefinition');
        this.wordExample = document.getElementById('wordExample');
        this.playAudioBtn = document.getElementById('playAudioBtn');
        this.addToVocabBtn = document.getElementById('addToVocabBtn');
        
        this.vocabularyPanel = document.getElementById('vocabularyPanel');
        this.vocabularyList = document.getElementById('vocabularyList');
        this.closeVocabBtn = document.getElementById('closeVocabBtn');
        
        this.wordsRead = document.getElementById('wordsRead');
        this.vocabCount = document.getElementById('vocabCount');
        this.readingTime = document.getElementById('readingTime');
        this.currentPositionEl = document.getElementById('currentPosition');
        this.totalWords = document.getElementById('totalWords');
        
        // 设置模态框
        this.settingsModal = document.getElementById('settingsModal');
        this.closeSettingsBtn = document.getElementById('closeSettingsBtn');
        this.fontSizeSlider = document.getElementById('fontSizeSlider');
        this.fontSizeValue = document.getElementById('fontSizeValue');
        this.lineHeightSlider = document.getElementById('lineHeightSlider');
        this.lineHeightValue = document.getElementById('lineHeightValue');
        this.themeSelect = document.getElementById('themeSelect');
    }

    bindEvents() {
        // 文件操作
        this.openFileBtn.addEventListener('click', () => this.openFile());
        this.saveProgressBtn.addEventListener('click', () => this.saveProgress());
        this.fileInput.addEventListener('change', (e) => this.handleFileSelect(e));
        
        // 生词本
        this.vocabularyBtn.addEventListener('click', () => this.toggleVocabulary());
        this.closeVocabBtn.addEventListener('click', () => this.toggleVocabulary());
        this.addToVocabBtn.addEventListener('click', () => this.addToVocabulary());
        
        // 设置
        this.settingsBtn.addEventListener('click', () => this.openSettings());
        this.closeSettingsBtn.addEventListener('click', () => this.closeSettings());
        
        // 设置控件
        this.fontSizeSlider.addEventListener('input', (e) => this.updateFontSize(e.target.value));
        this.lineHeightSlider.addEventListener('input', (e) => this.updateLineHeight(e.target.value));
        this.themeSelect.addEventListener('change', (e) => this.updateTheme(e.target.value));
        
        // 音频播放
        this.playAudioBtn.addEventListener('click', () => this.playAudio());
        
        // 滚动事件
        this.readingContent.addEventListener('scroll', () => this.updateReadingProgress());
        
        // 点击外部关闭面板
        document.addEventListener('click', (e) => this.handleOutsideClick(e));
        
        // 示例单词点击事件
        document.querySelectorAll('.demo-words .word-highlight').forEach(word => {
            word.addEventListener('click', (e) => this.handleWordClick(e));
        });
    }

    openFile() {
        this.fileInput.click();
    }

    handleFileSelect(event) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                this.currentFile = file.name;
                this.currentContent = e.target.result;
                this.currentPosition = 0;
                
                // 加载之前的进度
                const progress = this.loadProgress();
                if (progress && progress.fileName === this.currentFile) {
                    this.currentPosition = progress.currentPosition;
                }
                
                this.displayContent();
                this.updateFileInfo();
                this.readingStartTime = Date.now();
            };
            reader.readAsText(file, 'UTF-8');
        }
    }

    displayContent() {
        if (!this.currentContent) return;
        
        // 分割文本为单词
        const words = this.currentContent.split(/\s+/);
        this.wordCount = words.length;
        
        // 创建可点击的单词元素
        const wordElements = words.map((word, index) => {
            const cleanWord = word.replace(/[^\w]/g, '');
            if (cleanWord.length > 0) {
                return `<span class="word-highlight" data-word="${cleanWord}" data-index="${index}">${word}</span>`;
            }
            return word;
        });
        
        this.readingContent.innerHTML = wordElements.join(' ');
        
        // 添加单词点击事件
        const wordHighlights = this.readingContent.querySelectorAll('.word-highlight');
        wordHighlights.forEach(word => {
            word.addEventListener('click', (e) => this.handleWordClick(e));
        });
        
        // 滚动到上次阅读位置
        this.scrollToPosition();
        this.updateStats();
    }

    async handleWordClick(event) {
        const word = event.target.dataset.word;
        const context = this.getWordContext(event.target.dataset.index);
        
        // 移除之前的选择
        document.querySelectorAll('.word-highlight.selected').forEach(el => {
            el.classList.remove('selected');
        });
        
        // 高亮当前单词
        event.target.classList.add('selected');
        this.selectedWord = word;
        
        try {
            const wordData = await this.fetchWordDefinition(word);
            this.displayWordDetails(wordData, context);
        } catch (error) {
            console.error('获取单词释义失败:', error);
            this.showMessage('获取单词释义失败', 'error');
        }
    }

    async fetchWordDefinition(word) {
        // 使用免费的词典API
        try {
            const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`);
            if (!response.ok) {
                throw new Error('Word not found');
            }
            
            const data = await response.json();
            const entry = data[0];
            
            return {
                word: word,
                phonetic: entry.phonetic || '',
                definition: entry.meanings?.[0]?.definitions?.[0]?.definition || '暂无释义',
                example: entry.meanings?.[0]?.definitions?.[0]?.example || '暂无例句',
                audio: entry.phonetics?.[0]?.audio || null
            };
        } catch (error) {
            // 如果API失败，返回基本信息
            return {
                word: word,
                phonetic: '',
                definition: '暂无释义',
                example: '暂无例句',
                audio: null
            };
        }
    }

    displayWordDetails(wordData, context) {
        this.selectedWordEl.textContent = wordData.word;
        this.wordPhonetic.textContent = wordData.phonetic || '暂无音标';
        this.wordDefinition.textContent = wordData.definition;
        this.wordExample.textContent = wordData.example;
        
        // 存储当前单词数据
        this.currentWordData = { ...wordData, context };
        
        // 显示单词详情面板
        this.wordDetails.style.display = 'block';
        this.vocabularyPanel.style.display = 'none';
        
        // 更新音频按钮状态
        this.playAudioBtn.style.display = wordData.audio ? 'block' : 'none';
    }

    getWordContext(index) {
        if (!this.currentContent) return '';
        const words = this.currentContent.split(/\s+/);
        const start = Math.max(0, parseInt(index) - 5);
        const end = Math.min(words.length, parseInt(index) + 6);
        return words.slice(start, end).join(' ');
    }

    addToVocabulary() {
        if (!this.currentWordData) return;
        
        // 检查是否已经存在
        const exists = this.savedWords.find(w => w.word === this.currentWordData.word);
        if (exists) {
            this.showMessage('该单词已在生词本中', 'warning');
            return;
        }
        
        this.savedWords.push(this.currentWordData);
        localStorage.setItem('savedWords', JSON.stringify(this.savedWords));
        this.showMessage('已添加到生词本', 'success');
        this.updateVocabularyDisplay();
        this.updateStats();
    }

    updateVocabularyDisplay() {
        this.vocabularyList.innerHTML = '';
        
        if (this.savedWords.length === 0) {
            this.vocabularyList.innerHTML = '<div style="padding: 1rem; text-align: center; color: #6c757d;">暂无生词</div>';
            return;
        }
        
        this.savedWords.forEach(word => {
            const wordElement = document.createElement('div');
            wordElement.className = 'vocab-item';
            wordElement.innerHTML = `
                <div>
                    <div class="vocab-word">${word.word}</div>
                    <div style="font-size: 0.8rem; color: #6c757d;">${word.definition}</div>
                </div>
                <i class="fas fa-trash vocab-remove" data-word="${word.word}"></i>
            `;
            
            // 添加删除事件
            const removeBtn = wordElement.querySelector('.vocab-remove');
            removeBtn.addEventListener('click', () => this.removeFromVocabulary(word.word));
            
            this.vocabularyList.appendChild(wordElement);
        });
    }

    removeFromVocabulary(word) {
        this.savedWords = this.savedWords.filter(w => w.word !== word);
        localStorage.setItem('savedWords', JSON.stringify(this.savedWords));
        this.showMessage('已从生词本移除', 'success');
        this.updateVocabularyDisplay();
        this.updateStats();
    }

    toggleVocabulary() {
        const isVisible = this.vocabularyPanel.style.display !== 'none';
        this.vocabularyPanel.style.display = isVisible ? 'none' : 'block';
        this.wordDetails.style.display = isVisible ? 'block' : 'none';
        
        if (!isVisible) {
            this.updateVocabularyDisplay();
        }
    }

    saveProgress() {
        if (!this.currentFile) {
            this.showMessage('请先打开文件', 'warning');
            return;
        }
        
        const progress = {
            fileName: this.currentFile,
            currentPosition: this.currentPosition,
            totalLength: this.currentContent.length,
            timestamp: Date.now()
        };
        
        localStorage.setItem('readingProgress', JSON.stringify(progress));
        this.showMessage('进度已保存', 'success');
    }

    loadProgress() {
        const progress = localStorage.getItem('readingProgress');
        return progress ? JSON.parse(progress) : null;
    }

    updateReadingProgress() {
        const scrollTop = this.readingContent.scrollTop;
        const scrollHeight = this.readingContent.scrollHeight;
        const clientHeight = this.readingContent.clientHeight;
        
        if (scrollHeight > clientHeight) {
            const progress = (scrollTop / (scrollHeight - clientHeight)) * 100;
            this.currentPosition = Math.floor((progress / 100) * this.currentContent.length);
            this.updateFileInfo();
        }
    }

    scrollToPosition() {
        if (this.currentPosition > 0 && this.currentContent.length > 0) {
            const progress = this.currentPosition / this.currentContent.length;
            const scrollHeight = this.readingContent.scrollHeight;
            const clientHeight = this.readingContent.clientHeight;
            const targetScroll = progress * (scrollHeight - clientHeight);
            this.readingContent.scrollTop = targetScroll;
        }
    }

    updateFileInfo() {
        if (this.currentFile) {
            this.fileName.textContent = this.currentFile;
            
            const progress = this.currentContent.length > 0 ? 
                Math.round((this.currentPosition / this.currentContent.length) * 100) : 0;
            this.fileProgress.textContent = `${progress}%`;
            this.progressFill.style.width = `${progress}%`;
            
            this.currentPositionEl.textContent = `位置: ${this.currentPosition}`;
            this.totalWords.textContent = `总字数: ${this.wordCount}`;
        }
    }

    updateStats() {
        const readingTime = Math.floor((Date.now() - this.readingStartTime) / 60000);
        this.readingTime.textContent = `${readingTime}分钟`;
        this.wordsRead.textContent = this.wordCount;
        this.vocabCount.textContent = this.savedWords.length;
    }

    openSettings() {
        this.settingsModal.classList.add('show');
    }

    closeSettings() {
        this.settingsModal.classList.remove('show');
    }

    updateFontSize(size) {
        this.readingContent.style.fontSize = `${size}px`;
        this.fontSizeValue.textContent = `${size}px`;
        this.saveSettings();
    }

    updateLineHeight(height) {
        this.readingContent.style.lineHeight = height;
        this.lineHeightValue.textContent = height;
        this.saveSettings();
    }

    updateTheme(theme) {
        document.body.className = `theme-${theme}`;
        this.saveSettings();
    }

    loadSettings() {
        const settings = JSON.parse(localStorage.getItem('settings') || '{}');
        
        if (settings.fontSize) {
            this.fontSizeSlider.value = settings.fontSize;
            this.updateFontSize(settings.fontSize);
        }
        
        if (settings.lineHeight) {
            this.lineHeightSlider.value = settings.lineHeight;
            this.updateLineHeight(settings.lineHeight);
        }
        
        if (settings.theme) {
            this.themeSelect.value = settings.theme;
            this.updateTheme(settings.theme);
        }
    }

    saveSettings() {
        const settings = {
            fontSize: this.fontSizeSlider.value,
            lineHeight: this.lineHeightSlider.value,
            theme: this.themeSelect.value
        };
        localStorage.setItem('settings', JSON.stringify(settings));
    }

    async playAudio() {
        if (!this.currentWordData?.audio) return;
        
        try {
            const audio = new Audio(this.currentWordData.audio);
            await audio.play();
        } catch (error) {
            console.error('播放音频失败:', error);
            this.showMessage('播放音频失败', 'error');
        }
    }

    handleOutsideClick(event) {
        // 点击外部关闭单词详情
        if (!this.wordDetails.contains(event.target) && 
            !event.target.classList.contains('word-highlight')) {
            document.querySelectorAll('.word-highlight.selected').forEach(el => {
                el.classList.remove('selected');
            });
            this.wordDetails.style.display = 'none';
        }
    }

    showMessage(message, type = 'info') {
        // 创建消息提示
        const messageEl = document.createElement('div');
        messageEl.className = `message message-${type}`;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 6px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        
        // 根据类型设置背景色
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#ffc107',
            info: '#17a2b8'
        };
        messageEl.style.backgroundColor = colors[type] || colors.info;
        
        document.body.appendChild(messageEl);
        
        // 3秒后自动移除
        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        }, 3000);
    }
}

// 添加动画样式
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .demo-text {
        margin-top: 2rem;
        padding: 1rem;
        background: #f8f9fa;
        border-radius: 8px;
        border: 1px solid #e9ecef;
    }
    
    .demo-text h3 {
        color: #495057;
        margin-bottom: 0.5rem;
    }
    
    .demo-words {
        margin-top: 1rem;
    }
    
    .demo-words .word-highlight {
        margin-right: 0.5rem;
        margin-bottom: 0.5rem;
        display: inline-block;
    }
`;
document.head.appendChild(style);

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    new EnglishReader();
});
