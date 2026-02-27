// --- LOGIKA SIMULASI VISION AI ---

const terminalLog = document.getElementById('terminalLog');
const laser = document.getElementById('laser');
const scanOverlay = document.getElementById('scanOverlay');
const btnScan = document.getElementById('scanBtn');
const cpuLoad = document.getElementById('cpu-load');
const gpuLoad = document.getElementById('gpu-load');
const defects = [document.getElementById('defect-1'), document.getElementById('defect-2')];

// Fungsi untuk mengetik teks di terminal secara realistis
function typeToTerminal(message, typeClass) {
    return new Promise((resolve) => {
        const p = document.createElement('p');
        p.className = typeClass;
        terminalLog.appendChild(p);
        
        terminalLog.scrollTop = terminalLog.scrollHeight;

        let i = 0;
        // Kecepatan ketik bervariasi biar lebih realistis
        const speed = Math.random() * (30 - 10) + 10; 

        const typing = setInterval(() => {
            p.innerHTML += message.charAt(i);
            i++;
            if (i > message.length - 1) {
                clearInterval(typing);
                resolve();
            }
        }, speed); 
    });
}

// Efek angka CPU/GPU yang berubah-ubah saat scanning
let loadInterval;
function simulateHardwareLoad(isScanning) {
    if(isScanning) {
        loadInterval = setInterval(() => {
            cpuLoad.innerText = Math.floor(Math.random() * (85 - 60 + 1) + 60) + '%';
            gpuLoad.innerText = Math.floor(Math.random() * (99 - 88 + 1) + 88) + '%';
            gpuLoad.style.color = '#EA4335'; // Merah karena load tinggi
        }, 500);
    } else {
        clearInterval(loadInterval);
        cpuLoad.innerText = '12%';
        gpuLoad.innerText = '45%';
        gpuLoad.style.color = '#34A853'; // Hijau kembali normal
    }
}

// Fungsi Utama: Menjalankan Simulasi Deteksi
btnScan.addEventListener('click', async () => {
    // 1. Reset State
    btnScan.innerHTML = '<i class="fas fa-spinner fa-spin"></i> SCANNING IN PROGRESS...';
    btnScan.classList.add('active');
    btnScan.disabled = true;
    scanOverlay.style.opacity = '1';
    defects.forEach(d => d.style.display = 'none');
    
    // Tambahkan garis pembatas di log
    const divider = document.createElement('p');
    divider.innerText = "----------------------------------------";
    divider.className = "log-info";
    terminalLog.appendChild(divider);

    // 2. Mulai Laser Scan & Hardware Load
    simulateHardwareLoad(true);
    laser.style.display = 'block';
    laser.style.animation = 'scanLine 2.5s linear infinite';
    
    // 3. Tampilkan Log Personal Radya
    await typeToTerminal("> SECURE UPLINK ESTABLISHED.", "log-success");
    await new Promise(r => setTimeout(r, 400));
    await typeToTerminal("> CONNECTING TO WINTEQ MAINFRAME...", "log-info");
    await new Promise(r => setTimeout(r, 600));
    
    await typeToTerminal("> LOADING MODEL: VisionGuard_V2.pth", "log-process");
    await new Promise(r => setTimeout(r, 800));
    
    await typeToTerminal("> Analyzing frame stream from TOYOTA SMART-VISOR network...", "log-process");
    await new Promise(r => setTimeout(r, 1200));

    // 4. Munculkan Cacat Pertama (Scratch)
    await typeToTerminal("> WARNING: Anomaly structure detected at matrix [x:142, y:310]", "log-warning");
    defects[0].style.display = 'block'; 
    await typeToTerminal("> [DEFECT FOUND] Surface Scratch - Confidence: 98.4%", "log-danger");
    await new Promise(r => setTimeout(r, 1500));

    // 5. Munculkan Cacat Kedua (Dent)
    await typeToTerminal("> WARNING: Geometry deviation detected at matrix [x:412, y:520]", "log-warning");
    defects[1].style.display = 'block'; 
    await typeToTerminal("> [DEFECT FOUND] Minor Dent - Confidence: 85.2%", "log-danger");
    
    await new Promise(r => setTimeout(r, 1000));

    // 6. Selesai
    await typeToTerminal("> SCAN CYCLE COMPLETE. 2 Defects Identified.", "log-success");
    await typeToTerminal("> Sending telemetry data to OmniVerse ERP...", "log-info");
    
    // Matikan Laser & Kembalikan Tombol
    simulateHardwareLoad(false);
    laser.style.display = 'none';
    scanOverlay.style.opacity = '0';
    btnScan.innerHTML = '<i class="fas fa-crosshairs"></i> INITIALIZE AI SCAN';
    btnScan.classList.remove('active');
    btnScan.disabled = false;
});