// Yoga Poses Database
const sessions = {
    morgen: {
        title: 'Morgen-Routine',
        duration: 15,
        poses: [
            { name: 'Bergpose (Tadasana)', desc: 'Stehe aufrecht, Fuesse zusammen, Arme seitlich.', figure: '\u{1F9CD}', hold: 30 },
            { name: 'Sonnengruss A', desc: 'Arme nach oben strecken, tief einatmen.', figure: '\u{1F64C}', hold: 45 },
            { name: 'Vorbeuge (Uttanasana)', desc: 'Beuge dich nach vorne, Haende zum Boden.', figure: '\u{1F647}', hold: 30 },
            { name: 'Herabschauender Hund', desc: 'Haende und Fuesse am Boden, Hueften nach oben.', figure: '\u{1F43E}', hold: 45 },
            { name: 'Kobra (Bhujangasana)', desc: 'Auf dem Bauch liegend, Oberkoerper anheben.', figure: '\u{1F40D}', hold: 30 },
            { name: 'Kind-Pose (Balasana)', desc: 'Knie am Boden, Stirn auf der Matte.', figure: '\u{1F9D8}', hold: 40 },
            { name: 'Krieger I (Virabhadrasana)', desc: 'Ausfallschritt, Arme nach oben gestreckt.', figure: '\u{1F9CD}', hold: 40 },
            { name: 'Baum (Vrksasana)', desc: 'Auf einem Bein stehen, Fuss am Oberschenkel.', figure: '\u{1F333}', hold: 45 },
            { name: 'Savasana', desc: 'Auf dem Ruecken liegend, entspannen.', figure: '\u{1F9D8}', hold: 60 },
        ]
    },
    kraft: {
        title: 'Kraft & Balance',
        duration: 25,
        poses: [
            { name: 'Stuhl-Pose (Utkatasana)', desc: 'Knie beugen, Arme nach oben.', figure: '\u{1F4AA}', hold: 40 },
            { name: 'Krieger II', desc: 'Breiter Stand, Arme seitlich ausgestreckt.', figure: '\u{1F9CD}', hold: 45 },
            { name: 'Krieger III', desc: 'Auf einem Bein balancieren, Koerper parallel zum Boden.', figure: '\u{2708}\uFE0F', hold: 35 },
            { name: 'Brett (Phalakasana)', desc: 'Liegestuetz-Position halten.', figure: '\u{1F4AA}', hold: 45 },
            { name: 'Seitenplanke', desc: 'Auf einer Hand und einem Fuss balancieren.', figure: '\u{1F4AA}', hold: 30 },
            { name: 'Boot (Navasana)', desc: 'Auf dem Gesaess balancieren, Beine angehoben.', figure: '\u{26F5}', hold: 35 },
            { name: 'Kraehe (Bakasana)', desc: 'Haende am Boden, Knie auf den Oberarmen.', figure: '\u{1F426}', hold: 25 },
            { name: 'Bruecke (Setu Bandhasana)', desc: 'Auf dem Ruecken, Hueften anheben.', figure: '\u{1F309}', hold: 40 },
            { name: 'Herabschauender Hund', desc: 'Aktive Erholung, durchatmen.', figure: '\u{1F43E}', hold: 40 },
            { name: 'Krieger I', desc: 'Ausfallschritt, Kraft in den Beinen.', figure: '\u{1F9CD}', hold: 40 },
            { name: 'Dreieck (Trikonasana)', desc: 'Seitliche Dehnung, Hand zum Boden.', figure: '\u{1F53A}', hold: 35 },
            { name: 'Savasana', desc: 'Endentspannung.', figure: '\u{1F9D8}', hold: 90 },
        ]
    },
    flex: {
        title: 'Flexibilitaet',
        duration: 20,
        poses: [
            { name: 'Schmetterling (Baddha Konasana)', desc: 'Fusssohlen zusammen, Knie nach aussen.', figure: '\u{1F98B}', hold: 45 },
            { name: 'Sitzende Vorbeuge', desc: 'Beine gestreckt, nach vorne beugen.', figure: '\u{1F647}', hold: 45 },
            { name: 'Taube (Kapotasana)', desc: 'Tiefe Hueftoeffnung.', figure: '\u{1F54A}\uFE0F', hold: 50 },
            { name: 'Drehsitz', desc: 'Sitzend den Oberkoerper drehen.', figure: '\u{1F504}', hold: 40 },
            { name: 'Kobra', desc: 'Sanfte Rueckbeuge.', figure: '\u{1F40D}', hold: 35 },
            { name: 'Katze-Kuh', desc: 'Wechsel zwischen Rund- und Hohlruecken.', figure: '\u{1F431}', hold: 40 },
            { name: 'Herabschauender Hund', desc: 'Waden und Ruecken dehnen.', figure: '\u{1F43E}', hold: 40 },
            { name: 'Vorbeuge im Stehen', desc: 'Schwerkraft nutzen fuer tiefe Dehnung.', figure: '\u{1F647}', hold: 40 },
            { name: 'Halber Spagat', desc: 'Bein gestreckt, Hueften zurueck.', figure: '\u{1F9D8}', hold: 45 },
            { name: 'Savasana', desc: 'Koerper loslassen und entspannen.', figure: '\u{1F9D8}', hold: 60 },
        ]
    },
    abend: {
        title: 'Abend-Entspannung',
        duration: 10,
        poses: [
            { name: 'Kind-Pose', desc: 'Zur Ruhe kommen, tief atmen.', figure: '\u{1F9D8}', hold: 45 },
            { name: 'Katze-Kuh', desc: 'Sanfte Bewegung fuer die Wirbelsaeule.', figure: '\u{1F431}', hold: 40 },
            { name: 'Liegender Schmetterling', desc: 'Auf dem Ruecken, Knie fallen lassen.', figure: '\u{1F98B}', hold: 50 },
            { name: 'Knie zur Brust', desc: 'Ruecken sanft dehnen.', figure: '\u{1F9D8}', hold: 40 },
            { name: 'Liegender Drehsitz', desc: 'Knie zur Seite fallen lassen.', figure: '\u{1F504}', hold: 45 },
            { name: 'Beine an der Wand', desc: 'Beine hochlegen, entspannen.', figure: '\u{1F9D8}', hold: 60 },
            { name: 'Savasana', desc: 'Totale Entspannung. Gute Nacht.', figure: '\u{1F319}', hold: 90 },
        ]
    }
};

// State
let currentSession = null;
let currentPoseIndex = 0;
let timerInterval = null;
let timeRemaining = 0;
let isPlaying = false;
let stats = JSON.parse(localStorage.getItem('yogaStats') || '{"sessions":0,"minutes":0,"lastDate":null,"streak":0}');

// Init
updateStats();

function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function showHome() {
    showScreen('home');
    updateStats();
}

function updateStats() {
    document.getElementById('totalSessions').textContent = stats.sessions;
    document.getElementById('totalMinutes').textContent = stats.minutes;
    document.getElementById('streak').textContent = stats.streak;
}

function startSession(type) {
    currentSession = sessions[type];
    currentPoseIndex = 0;
    isPlaying = false;
    clearInterval(timerInterval);

    document.getElementById('sessionTitle').textContent = currentSession.title;
    showScreen('session');
    loadPose();
}

function loadPose() {
    const pose = currentSession.poses[currentPoseIndex];
    document.getElementById('poseFigure').textContent = pose.figure;
    document.getElementById('poseName').textContent = pose.name;
    document.getElementById('poseDescription').textContent = pose.desc;

    timeRemaining = pose.hold;
    updateTimerDisplay();
    updateProgress();

    // Reset timer ring
    const circle = document.getElementById('timerProgress');
    circle.style.strokeDashoffset = '0';
}

function updateTimerDisplay() {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    document.getElementById('timerText').textContent =
        String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
}

function updateProgress() {
    const total = currentSession.poses.length;
    const pct = ((currentPoseIndex + 1) / total) * 100;
    document.getElementById('progressFill').style.width = pct + '%';
    document.getElementById('progressText').textContent =
        `Pose ${currentPoseIndex + 1} / ${total}`;
}

function toggleTimer() {
    if (isPlaying) {
        pauseTimer();
    } else {
        playTimer();
    }
}

function playTimer() {
    isPlaying = true;
    document.getElementById('btnPlay').innerHTML = '&#x23F8;';

    const pose = currentSession.poses[currentPoseIndex];
    const totalTime = pose.hold;
    const circle = document.getElementById('timerProgress');
    const circumference = 339.292;

    timerInterval = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();

        const progress = 1 - (timeRemaining / totalTime);
        circle.style.strokeDashoffset = (circumference * progress).toString();

        if (timeRemaining <= 0) {
            clearInterval(timerInterval);
            nextPose();
        }
    }, 1000);
}

function pauseTimer() {
    isPlaying = false;
    clearInterval(timerInterval);
    document.getElementById('btnPlay').innerHTML = '&#x25B6;';
}

function nextPose() {
    pauseTimer();
    if (currentPoseIndex < currentSession.poses.length - 1) {
        currentPoseIndex++;
        loadPose();
        playTimer();
    } else {
        completeSession();
    }
}

function prevPose() {
    if (currentPoseIndex > 0) {
        pauseTimer();
        currentPoseIndex--;
        loadPose();
    }
}

function completeSession() {
    pauseTimer();

    // Update stats
    stats.sessions++;
    stats.minutes += currentSession.duration;

    const today = new Date().toDateString();
    if (stats.lastDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toDateString();
        stats.streak = (stats.lastDate === yesterday) ? stats.streak + 1 : 1;
        stats.lastDate = today;
    }

    localStorage.setItem('yogaStats', JSON.stringify(stats));

    document.getElementById('completeDuration').textContent = currentSession.duration;
    showScreen('complete');
}

function endSession() {
    pauseTimer();
    showHome();
}
