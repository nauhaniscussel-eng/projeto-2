document.addEventListener('DOMContentLoaded', () => {
    // 1. Respiração Guiada
    const breathCircle = document.getElementById('breathCircle');
    const breathText = document.getElementById('breathText');
    const startBreathingBtn = document.getElementById('startBreathingBtn');
    let isBreathing = false;
  
    startBreathingBtn.addEventListener('click', () => {
      if (isBreathing) return;
      isBreathing = true;
      startBreathingBtn.disabled = true;
  
      const runCycle = () => {
        breathText.textContent = 'Inspire...';
        breathCircle.classList.remove('exhale');
        breathCircle.classList.add('inhale');
  
        setTimeout(() => {
          breathText.textContent = 'Expire...';
          breathCircle.classList.remove('inhale');
          breathCircle.classList.add('exhale');
        }, 4000);
  
        setTimeout(() => {
          if (isBreathing) runCycle();
        }, 8000);
      };
  
      runCycle();
    });
  
    // 2. Cronômetro Pomodoro
    let timerInterval = null;
    let timeLeft = 25 * 60;
    const timerDisplay = document.getElementById('timerDisplay');
  
    function updateTimerDisplay() {
      const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
      const seconds = (timeLeft % 60).toString().padStart(2, '0');
      timerDisplay.textContent = `${minutes}:${seconds}`;
    }
  
    document.getElementById('startTimerBtn').addEventListener('click', () => {
      if (timerInterval) return;
      timerInterval = setInterval(() => {
        if (timeLeft > 0) {
          timeLeft--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          alert('Tempo de foco concluído! Hora de uma pausa.');
        }
      }, 1000);
    });
  
    document.getElementById('pauseTimerBtn').addEventListener('click', () => {
      clearInterval(timerInterval);
      timerInterval = null;
    });
  
    document.getElementById('resetTimerBtn').addEventListener('click', () => {
      clearInterval(timerInterval);
      timerInterval = null;
      timeLeft = 25 * 60;
      updateTimerDisplay();
    });
  
    // 3. Web Audio API (Sintetizador de Ruído Marrom)
    let audioCtx = null;
    let noiseNode = null;
    let isBrownNoisePlaying = false;
    const toggleBrownNoiseBtn = document.getElementById('toggleBrownNoise');
  
    toggleBrownNoiseBtn.addEventListener('click', () => {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
  
      if (isBrownNoisePlaying) {
        if (noiseNode) noiseNode.stop();
        isBrownNoisePlaying = false;
        toggleBrownNoiseBtn.classList.remove('active');
      } else {
        const bufferSize = audioCtx.sampleRate * 2;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const output = buffer.getChannelData(0);
        let lastOut = 0.0;
  
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 3.5;
        }
  
        noiseNode = audioCtx.createBufferSource();
        noiseNode.buffer = buffer;
        noiseNode.loop = true;
        noiseNode.connect(audioCtx.destination);
        noiseNode.start();
  
        isBrownNoisePlaying = true;
        toggleBrownNoiseBtn.classList.add('active');
      }
    });
  
    // 4. Lista de Tarefas com localStorage
    const todoForm = document.getElementById('todoForm');
    const todoInput = document.getElementById('todoInput');
    const todoList = document.getElementById('todoList');
    let tasks = JSON.parse(localStorage.getItem('calm_tasks') || '[]');
  
    function saveAndRenderTasks() {
      localStorage.setItem('calm_tasks', JSON.stringify(tasks));
      todoList.innerHTML = '';
      tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;
        
        const span = document.createElement('span');
        span.textContent = task.text;
        span.addEventListener('click', () => {
          tasks[index].completed = !tasks[index].completed;
          saveAndRenderTasks();
        });
  
        const delBtn = document.createElement('button');
        delBtn.textContent = '✕';
        delBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          tasks.splice(index, 1);
          saveAndRenderTasks();
        });
  
        li.appendChild(span);
        li.appendChild(delBtn);
        todoList.appendChild(li);
      });
    }
  
    todoForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (todoInput.value.trim()) {
        tasks.push({ text: todoInput.value.trim(), completed: false });
        todoInput.value = '';
        saveAndRenderTasks();
      }
    });
  
    saveAndRenderTasks();
  
    // 5. Pop-it Digital com Vibração Háptica
    const popitGrid = document.getElementById('popitGrid');
    const resetPopitBtn = document.getElementById('resetPopitBtn');
  
    function buildPopit() {
      popitGrid.innerHTML = '';
      for (let i = 0; i < 12; i++) {
        const bubble = document.createElement('button');
        bubble.className = 'popit-bubble';
        bubble.addEventListener('click', () => {
          bubble.classList.toggle('popped');
          if (navigator.vibrate) navigator.vibrate(30);
        });
        popitGrid.appendChild(bubble);
      }
    }
  
    resetPopitBtn.addEventListener('click', buildPopit);
    buildPopit();
  
    // 6. Pausa Ativa Aleatória
    const breakIdeas = [
      'Beba um copo d\'água devagar.',
      'Estique os braços acima da cabeça por 15 segundos.',
      'Olhe para um ponto distante pela janela por 20 segundos.',
      'Gire os ombros para trás 5 vezes.',
      'Feche os olhos e faça 3 respirações profundas.'
    ];
  
    document.getElementById('randomBreakBtn').addEventListener('click', () => {
      const random = breakIdeas[Math.floor(Math.random() * breakIdeas.length)];
      document.getElementById('breakIdea').textContent = random;
    });
  });