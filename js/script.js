let currentStokData = [];

document.addEventListener('DOMContentLoaded', function() {
    if (typeof dataBahanAjar !== 'undefined') {
        currentStokData = dataBahanAjar.slice();
    }
    
    if (document.getElementById('loginForm')) {
        initLogin();
    }
    if (document.getElementById('greetingText')) {
        initDashboard();
    }
    if (document.getElementById('trackingForm')) {
        initTracking();
    }
    if (document.getElementById('stokTableBody')) {
        initStok();
    }
});

function initLogin() {
    var passwordInput = document.getElementById('password');
    var passwordWarning = document.getElementById('passwordWarning');
    
    if (passwordInput && passwordWarning) {
        // Tampilkan warning saat password kosong atau saat focus
        passwordInput.addEventListener('focus', function() {
            if (this.value === '') {
                passwordWarning.classList.remove('hidden');
            }
        });
        
        passwordInput.addEventListener('input', function() {
            if (this.value !== '') {
                passwordWarning.classList.add('hidden');
            } else {
                passwordWarning.classList.remove('hidden');
            }
        });
        
        passwordInput.addEventListener('blur', function() {
            if (this.value !== '') {
                passwordWarning.classList.add('hidden');
            } else {
                passwordWarning.classList.remove('hidden');
            }
        });
        
        // Tampilkan warning awal jika password kosong (default: visible)
        if (passwordInput.value === '') {
            passwordWarning.classList.remove('hidden');
        }
    }
    
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var email = document.getElementById('email').value;
        var password = document.getElementById('password').value;
        
        var userFound = false;
        if (typeof dataPengguna !== 'undefined') {
            for (var i = 0; i < dataPengguna.length; i++) {
                if (dataPengguna[i].email === email && dataPengguna[i].password === password) {
                    userFound = true;
                    window.location.href = 'dashboard.html';
                    break;
                }
            }
        }
        
        // Fallback untuk compatibility
        if (!userFound && email === 'admin@nitta.com' && password === 'admin123') {
            window.location.href = 'dashboard.html';
        } else if (!userFound) {
            alert('Email atau password salah!');
        }
    });

    document.getElementById('forgotForm').addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Link reset password telah dikirim ke email Anda!');
        closeModal('forgotModal');
    });

    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var password = document.getElementById('regPassword').value;
        var confirmPassword = document.getElementById('regConfirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Password dan konfirmasi password tidak sama!');
            return;
        }
        
        alert('Akun berhasil didaftarkan!');
        closeModal('registerModal');
    });
}

function openModal(modalId) {
    document.getElementById(modalId).style.display = 'flex';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

window.onclick = function(event) {
    if (event.target.className === 'modal') {
        event.target.style.display = 'none';
    }
}

function initDashboard() {
    updateGreeting();
}

function updateGreeting() {
    var now = new Date().getHours();
    const hour = (now.getUTCHours() + 7) % 24; 
    var greeting = '';
    
    if (hour < 12) {
        greeting = 'Selamat Pagi!';
    } else if (hour < 18) {
        greeting = 'Selamat Siang!';
    } else if (hour < 21) {
        greeting = 'Selamat Sore!';
    } else {
        greeting = 'Selamat Malam!';
    }
    document.addEventListener("DOMContentLoaded", function() {
  const greetingElement = document.getElementById("greeting");
  greetingElement.textContent = getGreeting();
});
}

function showLaporan(type) {
    var content = document.getElementById('laporanContent');
    var title = document.getElementById('laporanTitle');
    var data = document.getElementById('laporanData');
    
    if (type === 'progress') {
        title.textContent = 'Monitoring Progress DO Bahan Ajar';
        data.innerHTML = '<p>Progress pengiriman bahan ajar:</p><div class="progress-bar"><div class="progress-fill" style="width: 75%"></div></div><p>75% dari total pengiriman telah selesai</p>';
    } else if (type === 'rekap') {
        title.textContent = 'Rekap Bahan Ajar';
        data.innerHTML = '<p>Total bahan ajar: ' + dataBahanAjar.length + ' item</p><p>Total stok: ' + getTotalStok() + ' unit</p>';
    }
    
    content.style.display = 'block';
    document.getElementById('historiContent').style.display = 'none';
}

function getTotalStok() {
    var total = 0;
    for (var i = 0; i < dataBahanAjar.length; i++) {
        total += dataBahanAjar[i].stok;
    }
    return total;
}

function showHistori() {
    var content = document.getElementById('historiContent');
    var data = document.getElementById('historiData');
    
    data.innerHTML = '<table><thead><tr><th>Tanggal</th><th>No. DO</th><th>Nama Mahasiswa</th><th>Jumlah Item</th><th>Total Harga</th></tr></thead><tbody><tr><td>2024-01-15</td><td>DO001</td><td>Ahmad Rizki</td><td>3</td><td>Rp 75.000</td></tr><tr><td>2024-01-14</td><td>DO002</td><td>Siti Nurhaliza</td><td>2</td><td>Rp 50.000</td></tr><tr><td>2024-01-13</td><td>DO003</td><td>Budi Santoso</td><td>4</td><td>Rp 100.000</td></tr></tbody></table>';
    
    content.style.display = 'block';
    document.getElementById('laporanContent').style.display = 'none';
}

function initTracking() {
    document.getElementById('trackingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        var noDO = document.getElementById('noDO').value;
        var tracking = findTracking(noDO);
        
        var resultDiv = document.getElementById('trackingResult');
        var noResultDiv = document.getElementById('noResult');
        
        if (tracking) {
            displayTrackingResult(tracking);
            resultDiv.style.display = 'block';
            noResultDiv.style.display = 'none';
        } else {
            resultDiv.style.display = 'none';
            noResultDiv.style.display = 'block';
        }
    });
}

function findTracking(noDO) {
    if (dataTracking && dataTracking[noDO]) {
        return dataTracking[noDO];
    }
    return null;
}

function displayTrackingResult(tracking) {
    var data = document.getElementById('trackingData');
    
    // Hitung progress berdasarkan status
    var progress = 0;
    var statusText = tracking.status;
    var statusClass = 'status-dalam-pengiriman';
    
    if (tracking.status === 'Dikirim') {
        progress = 100;
        statusClass = 'status-terkirim';
        statusText = 'Dikirim';
    } else if (tracking.status === 'Dalam Perjalanan') {
        progress = 75;
        statusClass = 'status-dalam-pengiriman';
        statusText = 'Dalam Pengiriman';
    }
    
    var html = '<div class="tracking-section">';
    html += '<h4 class="tracking-section-title">Informasi Mahasiswa</h4>';
    html += '<div class="tracking-info-item">';
    html += '<strong class="tracking-label">Nama:</strong>';
    html += '<span class="tracking-value">' + tracking.nama + '</span>';
    html += '</div>';
    html += '<div class="tracking-info-item tracking-spacing">';
    html += '<strong class="tracking-label">No. DO:</strong>';
    html += '<span class="tracking-value">' + tracking.nomorDO + '</span>';
    html += '</div>';
    html += '</div>';
    
    html += '<div class="tracking-section">';
    html += '<h4 class="tracking-section-title">Status Pengiriman</h4>';
    html += '<div class="tracking-info-item">';
    html += '<strong class="tracking-label">Status:</strong>';
    html += '<span class="status-badge ' + statusClass + '">' + statusText + '</span>';
    html += '</div>';
    html += '<div class="progress-container">';
    html += '<div class="progress-bar"><div class="progress-fill" style="width: ' + progress + '%"></div></div>';
    html += '<p class="progress-text">' + progress + '% selesai</p>';
    html += '</div>';
    html += '</div>';
    
    html += '<div class="tracking-section">';
    html += '<h4 class="tracking-section-title">Detail Ekspedisi</h4>';
    html += '<div class="tracking-info-item">';
    html += '<strong class="tracking-label">Kurir:</strong>';
    html += '<span class="tracking-value">' + tracking.ekspedisi + '</span>';
    html += '</div>';
    html += '<div class="tracking-info-item">';
    html += '<strong class="tracking-label">Jenis Paket:</strong>';
    var jenisPaket = tracking.jenisPaket || tracking.paket || 'Reguler';
    html += '<span class="tracking-value">' + jenisPaket + '</span>';
    html += '</div>';
    html += '<div class="tracking-info-item">';
    html += '<strong class="tracking-label">Tanggal Kirim:</strong>';
    html += '<span class="tracking-value">' + tracking.tanggalKirim + '</span>';
    html += '</div>';
    html += '</div>';
    
    html += '<div class="tracking-section">';
    html += '<h4 class="tracking-section-title">Pembayaran</h4>';
    html += '<div class="tracking-info-item">';
    html += '<strong class="tracking-label">Total:</strong>';
    html += '<span class="tracking-value">' + tracking.total + '</span>';
    html += '</div>';
    html += '</div>';
    
    data.innerHTML = html;
}

function initStok() {
    renderStokTable();
    
    document.getElementById('addItemForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addNewItem();
    });
}

function renderStokTable() {
    var tbody = document.getElementById('stokTableBody');
    tbody.innerHTML = '';
    
    for (var i = 0; i < currentStokData.length; i++) {
        var item = currentStokData[i];
        var row = document.createElement('tr');
        var stokClass = getStokClass(item.stok);
        
        var sampulHtml = '';
        if (item.cover && item.cover.trim() !== '') {
            sampulHtml = '<img src="' + item.cover + '" alt="Sampul ' + item.namaBarang + '" class="book-cover">';
        } else if (item.sampul && item.sampul.trim() !== '') {
            sampulHtml = '<img src="' + item.sampul + '" alt="Sampul ' + item.namaBarang + '" class="book-cover">';
        } else {
            sampulHtml = '<div class="book-cover-placeholder">No Image</div>';
        }
        
        row.innerHTML = '<td>' + sampulHtml + '</td><td>' + item.namaBarang + '</td><td>' + item.kodeLokasi + '</td><td>' + item.jenisBarang + '</td><td>' + item.edisi + '</td><td class="' + stokClass + '">' + item.stok + '</td><td><button onclick="showDetail(' + i + ')" class="btn">Detail</button></td>';
        
        tbody.appendChild(row);
    }
}

function getStokClass(stok) {
    if (stok > 300) return 'stok-tinggi';
    if (stok >= 100) return 'stok-sedang';
    return 'stok-rendah';
}

function filterStok() {
    var filter = document.getElementById('filterStok').value;
    
    if (filter === 'semua') {
        currentStokData = dataBahanAjar.slice();
    } else if (filter === 'tinggi') {
        currentStokData = [];
        for (var i = 0; i < dataBahanAjar.length; i++) {
            if (dataBahanAjar[i].stok > 300) {
                currentStokData.push(dataBahanAjar[i]);
            }
        }
    } else if (filter === 'sedang') {
        currentStokData = [];
        for (var i = 0; i < dataBahanAjar.length; i++) {
            if (dataBahanAjar[i].stok >= 100 && dataBahanAjar[i].stok <= 300) {
                currentStokData.push(dataBahanAjar[i]);
            }
        }
    } else if (filter === 'rendah') {
        currentStokData = [];
        for (var i = 0; i < dataBahanAjar.length; i++) {
            if (dataBahanAjar[i].stok < 100) {
                currentStokData.push(dataBahanAjar[i]);
            }
        }
    }
    
    renderStokTable();
}

function toggleAddForm() {
    var form = document.getElementById('addForm');
    if (form.style.display === 'none') {
        form.style.display = 'block';
    } else {
        form.style.display = 'none';
    }
}

function addNewItem() {
    var newItem = {
        kodeLokasi: document.getElementById('newKodeLokasi').value,
        kodeBarang: document.getElementById('newKodeBarang').value,
        namaBarang: document.getElementById('newNamaBarang').value,
        jenisBarang: document.getElementById('newJenisBarang').value,
        edisi: document.getElementById('newEdisi').value,
        stok: parseInt(document.getElementById('newStok').value),
        sampul: document.getElementById('newSampul').value || 'assets/default-book.jpeg'
    };
    
    currentStokData.push(newItem);
    dataBahanAjar.push(newItem);
    
    document.getElementById('addItemForm').reset();
    toggleAddForm();
    renderStokTable();
    
    alert('Barang berhasil ditambahkan!');
}

function showDetail(index) {
    var item = currentStokData[index];
    alert('Detail Barang:\n\nNama: ' + item.namaBarang + '\nKode Lokasi: ' + item.kodeLokasi + '\nKode Barang: ' + item.kodeBarang + '\nJenis: ' + item.jenisBarang + '\nEdisi: ' + item.edisi + '\nStok: ' + item.stok);
}