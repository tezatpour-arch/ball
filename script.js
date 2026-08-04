// ============================================
// script.js - نسخه کامل با آپلود آهنگ و گالری اسلایدر
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // ==========================================
    // 1. MOBILE MENU
    // ==========================================
    const menuBtn = document.getElementById('menuBtn');
    const mobileNav = document.getElementById('mobileNav');

    if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            mobileNav.classList.toggle('active');
        });

        mobileNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', function() {
                menuBtn.classList.remove('active');
                mobileNav.classList.remove('active');
            });
        });

        document.addEventListener('click', function(e) {
            if (!mobileNav.contains(e.target) && !menuBtn.contains(e.target)) {
                menuBtn.classList.remove('active');
                mobileNav.classList.remove('active');
            }
        });
    }

    // ==========================================
    // 2. IMAGE ROTATION (Hero Collage)
    // ==========================================
    const cards = document.querySelectorAll('.card');
    const imageList = [
        'assets/volleyball.jpg',
        'assets/gym.jpg',
        'assets/padel.jpg',
        'assets/swimming.jpg'
    ];

    function rotateImages() {
        const shuffled = [...imageList].sort(() => Math.random() - 0.5);
        cards.forEach((card, index) => {
            const img = card.querySelector('img');
            if (img && shuffled[index]) {
                img.src = shuffled[index];
            }
        });
    }

    let rotationTimer = setInterval(rotateImages, 5000);

    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            clearInterval(rotationTimer);
        });
        card.addEventListener('mouseleave', function() {
            rotationTimer = setInterval(rotateImages, 5000);
        });
        card.addEventListener('click', function() {
            rotateImages();
        });
    });

    // ==========================================
    // 3. BIG HEART EXPLOSION
    // ==========================================
    const bigHeart = document.getElementById('bigHeart');
    const explosionWrap = document.getElementById('explosionWrap');

    function createExplosion(x, y, count = 30) {
        const hearts = ['💙', '💖', '💗', '💕', '💓', '♥️', '🩵', '💜'];
        const colors = ['#3b82f6', '#60a5fa', '#93c5fd', '#1d4ed8', '#2563eb'];

        for (let i = 0; i < count; i++) {
            const el = document.createElement('div');
            el.className = 'heart-particle';
            el.textContent = hearts[Math.floor(Math.random() * hearts.length)];

            const angle = Math.random() * 2 * Math.PI;
            const dist = 100 + Math.random() * 300;
            const tx = Math.cos(angle) * dist;
            const ty = Math.sin(angle) * dist - 80;

            el.style.left = x + 'px';
            el.style.top = y + 'px';
            el.style.setProperty('--tx', tx + 'px');
            el.style.setProperty('--ty', ty + 'px');
            el.style.fontSize = (20 + Math.random() * 40) + 'px';
            el.style.animationDuration = (1 + Math.random() * 1.5) + 's';
            el.style.color = colors[Math.floor(Math.random() * colors.length)];

            explosionWrap.appendChild(el);
            setTimeout(() => el.remove(), 3000);
        }
    }

    if (bigHeart) {
        bigHeart.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            createExplosion(x, y, 40);

            setTimeout(() => {
                for (let i = 0; i < 8; i++) {
                    const rx = Math.random() * window.innerWidth;
                    const ry = Math.random() * window.innerHeight;
                    setTimeout(() => createExplosion(rx, ry, 15), i * 150);
                }
            }, 300);
        });

        bigHeart.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            createExplosion(x, y, 10);
        });
    }

    // ==========================================
    // 4. ARROW LOVE EXPLOSION
    // ==========================================
    const arrowLove = document.getElementById('arrowLove');

    if (arrowLove) {
        arrowLove.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            createExplosion(x, y, 25);

            setTimeout(() => {
                for (let i = 0; i < 5; i++) {
                    const rx = Math.random() * window.innerWidth;
                    const ry = Math.random() * window.innerHeight;
                    setTimeout(() => createExplosion(rx, ry, 12), i * 200);
                }
            }, 400);
        });

        arrowLove.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            createExplosion(x, y, 8);
        });
    }

    // ==========================================
    // 5. EXPLORE BUTTON
    // ==========================================
    const exploreBtn = document.getElementById('exploreBtn');

    if (exploreBtn) {
        exploreBtn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            createExplosion(x, y, 20);

            const about = document.getElementById('about');
            if (about) {
                setTimeout(() => about.scrollIntoView({ behavior: 'smooth' }), 500);
            }
        });
    }

    // ==========================================
    // 6. REVEAL ON SCROLL
    // ==========================================
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    reveals.forEach(el => revealObserver.observe(el));

    // ==========================================
    // 7. MUSIC PLAYER - با قابلیت آپلود آهنگ
    // ==========================================
    let songs = [];
    let currentSong = 0;
    let isPlaying = false;
    let audio = null;
    let progressTimer = null;

    const playBtn = document.getElementById('playBtn');
    const playIcon = document.getElementById('playIcon');
    const progressFill = document.getElementById('progressFill');
    const songTitle = document.getElementById('songTitle');
    const songArtist = document.getElementById('songArtist');
    const currentTimeEl = document.getElementById('currentTime');
    const songList = document.getElementById('songList');
    const emptyState = document.getElementById('emptyState');
    const songCount = document.getElementById('songCount');
    const uploadBtn = document.getElementById('uploadBtn');
    const fileInput = document.getElementById('fileInput');

    // ===== آهنگ‌های پیش‌فرض =====
   const defaultSongs = [
    { title: 'Strawberry Moon', artist: 'Fiko', duration: '3:45', src: 'assets/songs/song1.mp3' },
    { title: 'Midnight Thoughts', artist: 'Fiko', duration: '4:12', src: 'assets/songs/song2.mp3' },
    { title: 'Butterfly Effect', artist: 'Fiko', duration: '3:58', src: 'assets/songs/song3.mp3' },
    { title: 'Soft Dreams', artist: 'Fiko', duration: '4:30', src: 'assets/songs/song4.mp3' },
    { title: 'Eternal Sunshine', artist: 'Fiko', duration: '3:20', src: 'assets/songs/song5.mp3' }
];

    // ===== بارگذاری آهنگ‌های ذخیره شده =====
    function loadSongs() {
        const saved = localStorage.getItem('playlist_songs');
        if (saved) {
            try {
                songs = JSON.parse(saved);
            } catch {
                songs = [...defaultSongs];
            }
        } else {
            songs = [...defaultSongs];
        }
        renderSongList();
        if (songs.length > 0) {
            updateSong(0);
        }
    }

    // ===== ذخیره آهنگ‌ها =====
    function saveSongs() {
        try {
            localStorage.setItem('playlist_songs', JSON.stringify(songs));
        } catch (e) {}
    }

    // ===== رندر لیست آهنگ‌ها =====
    function renderSongList() {
        songList.innerHTML = '';
        
        if (songs.length === 0) {
            songList.innerHTML = `
                <div class="empty-state" id="emptyState">
                    <span>🎵</span>
                    <p>هیچ آهنگی وجود ندارد</p>
                    <p class="empty-sub">برای افزودن آهنگ روی دکمه 📤 کلیک کنید</p>
                </div>
            `;
            songCount.textContent = '🎧 0 songs';
            return;
        }

        songs.forEach((song, index) => {
            const div = document.createElement('div');
            div.className = `song${index === currentSong ? ' active' : ''}`;
            div.dataset.idx = index;
            
            div.innerHTML = `
                <div class="play-icon">▶</div>
                <div class="details">
                    <span class="name">${song.title}</span>
                    <span class="artist">${song.artist || 'ناشناس'}</span>
                </div>
                <span class="duration">${song.duration || '0:00'}</span>
                <div class="song-wave">
                    <span></span><span></span><span></span><span></span>
                </div>
                <button class="remove-btn" data-idx="${index}" title="حذف آهنگ">✕</button>
            `;
            
            // کلیک روی آهنگ
            div.addEventListener('click', function(e) {
                if (e.target.classList.contains('remove-btn')) return;
                const idx = parseInt(this.dataset.idx);
                if (isPlaying) pauseAudio();
                currentSong = idx;
                updateSong(idx);
                if (isPlaying) playAudio();
            });
            
            // دکمه حذف
            const removeBtn = div.querySelector('.remove-btn');
            removeBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const idx = parseInt(this.dataset.idx);
                removeSong(idx);
            });
            
            songList.appendChild(div);
        });
        
        songCount.textContent = `🎧 ${songs.length} songs`;
    }

    // ===== حذف آهنگ =====
    function removeSong(index) {
        if (songs.length <= 1) {
            if (audio) {
                audio.pause();
                audio = null;
            }
            isPlaying = false;
            playIcon.textContent = '▶';
            songTitle.textContent = 'هیچ آهنگی انتخاب نشده';
            songArtist.textContent = '...';
            progressFill.style.width = '0%';
            currentTimeEl.textContent = '0:00';
        }
        
        songs.splice(index, 1);
        saveSongs();
        
        if (index <= currentSong && currentSong > 0) {
            currentSong--;
        }
        if (currentSong >= songs.length) {
            currentSong = 0;
        }
        
        renderSongList();
        if (songs.length > 0) {
            updateSong(currentSong);
        }
    }

    // ===== مقداردهی Audio =====
    function initAudio(index) {
        if (audio) {
            audio.pause();
            audio = null;
        }
        
        if (!songs[index]) return;
        
        try {
            audio = new Audio(songs[index].src);
            
            audio.addEventListener('timeupdate', function() {
                if (audio && audio.duration) {
                    const pct = (audio.currentTime / audio.duration) * 100;
                    progressFill.style.width = pct + '%';
                    const mins = Math.floor(audio.currentTime / 60);
                    const secs = Math.floor(audio.currentTime % 60);
                    currentTimeEl.textContent = `${mins}:${secs.toString().padStart(2, '0')}`;
                }
            });
            
            audio.addEventListener('ended', function() {
                nextSong();
            });
            
            audio.addEventListener('error', function(e) {
                console.error('❌ خطا در پخش آهنگ:', songs[index].title, e);
            });
            
            audio.load();
        } catch (error) {
            console.error('❌ خطا در مقداردهی audio:', error);
        }
    }

    // ===== پخش آهنگ =====
    function playAudio() {
        if (!audio) {
            initAudio(currentSong);
        }
        if (audio) {
            audio.play().then(() => {
                isPlaying = true;
                playIcon.textContent = '⏸';
                document.querySelectorAll('.song-wave').forEach(el => {
                    el.style.display = 'flex';
                });
            }).catch(error => {
                console.error('❌ خطا در پخش:', error);
                isPlaying = false;
                playIcon.textContent = '▶';
            });
        }
    }

    // ===== توقف آهنگ =====
    function pauseAudio() {
        if (audio) {
            audio.pause();
            isPlaying = false;
            playIcon.textContent = '▶';
            document.querySelectorAll('.song-wave').forEach(el => {
                el.style.display = 'none';
            });
        }
    }

    // ===== به‌روزرسانی آهنگ =====
    function updateSong(index) {
        if (!songs[index]) return;
        const s = songs[index];
        songTitle.textContent = s.title;
        songArtist.textContent = s.artist || 'ناشناس';
        
        document.querySelectorAll('.song').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        initAudio(index);
        progressFill.style.width = '0%';
        currentTimeEl.textContent = '0:00';
        
        if (isPlaying) {
            playAudio();
        }
    }

    // ===== تغییر وضعیت پخش =====
    function togglePlay() {
        if (songs.length === 0) return;
        if (!audio) {
            initAudio(currentSong);
        }
        
        if (isPlaying) {
            pauseAudio();
        } else {
            playAudio();
        }
    }

    // ===== آهنگ بعدی =====
    function nextSong() {
        if (songs.length === 0) return;
        if (isPlaying) pauseAudio();
        currentSong = (currentSong + 1) % songs.length;
        updateSong(currentSong);
        if (isPlaying) playAudio();
    }

    // ===== آپلود آهنگ =====
    function handleFileUpload(files) {
        const newSongs = [];
        files.forEach(file => {
            if (file.type.startsWith('audio/')) {
                const url = URL.createObjectURL(file);
                const name = file.name.replace(/\.[^/.]+$/, '');
                newSongs.push({
                    title: name,
                    artist: 'آپلود شده',
                    duration: '0:00',
                    src: url,
                    isUploaded: true
                });
            }
        });
        
        if (newSongs.length > 0) {
            songs = [...songs, ...newSongs];
            saveSongs();
            renderSongList();
            if (songs.length === newSongs.length) {
                currentSong = 0;
                updateSong(0);
            }
            
            // نمایش پیام موفقیت
            showToast(`${newSongs.length} آهنگ با موفقیت اضافه شد! 🎵`);
        }
    }

    // ===== Toast Notification =====
    function showToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%);
            background: rgba(0,0,0,0.8); color: white; padding: 12px 24px;
            border-radius: 12px; font-size: 14px; z-index: 999;
            font-family: sans-serif; animation: fadeInUp 0.5s ease;
            backdrop-filter: blur(10px);
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.5s ease';
            setTimeout(() => toast.remove(), 500);
        }, 3000);
    }

    // ===== رویدادها =====
    if (playBtn) {
        playBtn.addEventListener('click', togglePlay);
    }

    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', function() {
            fileInput.click();
        });
        
        fileInput.addEventListener('change', function(e) {
            if (this.files.length > 0) {
                handleFileUpload(this.files);
                this.value = '';
            }
        });
    }

    // ===== کیبورد =====
    document.addEventListener('keydown', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        if (e.code === 'Space') {
            e.preventDefault();
            if (playBtn) togglePlay();
        }
        if (e.code === 'ArrowRight') {
            e.preventDefault();
            nextSong();
        }
        if (e.code === 'ArrowLeft') {
            e.preventDefault();
            if (songs.length === 0) return;
            if (isPlaying) pauseAudio();
            currentSong = (currentSong - 1 + songs.length) % songs.length;
            updateSong(currentSong);
            if (isPlaying) playAudio();
        }
    });

    // ===== بارگذاری اولیه =====
    loadSongs();

    // ==========================================
    // 8. STARS & FIREFLIES
    // ==========================================
    const starsContainer = document.getElementById('starsContainer');
    if (starsContainer) {
        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.className = 'star-dot';
            const size = Math.random() * 2.5 + 1;
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            star.style.opacity = 0.2 + Math.random() * 0.6;
            starsContainer.appendChild(star);
        }
    }

    const firefliesContainer = document.getElementById('firefliesContainer');
    if (firefliesContainer) {
        for (let i = 0; i < 15; i++) {
            const firefly = document.createElement('div');
            firefly.className = 'firefly';
            firefly.style.left = Math.random() * 100 + '%';
            firefly.style.top = Math.random() * 100 + '%';
            firefly.style.animationDelay = Math.random() * 5 + 's';
            firefly.style.animationDuration = 4 + Math.random() * 4 + 's';
            firefliesContainer.appendChild(firefly);
        }
    }

    // ==========================================
    // 9. GALLERY SLIDER - با چرخش خودکار
    // ==========================================
    let currentSlide = 0;
    let autoPlay = true;
    let autoPlayTimer = null;
    const slides = document.querySelectorAll('.gallery-slide');
    const dots = document.querySelectorAll('.dot');
    const prevBtn = document.getElementById('galleryPrev');
    const nextBtn = document.getElementById('galleryNext');
    const autoBtn = document.getElementById('galleryAuto');

    function goToSlide(index) {
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === index);
        });
        dots.forEach((dot, i) => {
            dot.classList.toggle('active', i === index);
        });
        currentSlide = index;
    }

    function nextSlide() {
        const next = (currentSlide + 1) % slides.length;
        goToSlide(next);
    }

    function prevSlide() {
        const prev = (currentSlide - 1 + slides.length) % slides.length;
        goToSlide(prev);
    }

    function startAutoPlay() {
        if (autoPlayTimer) clearInterval(autoPlayTimer);
        autoPlayTimer = setInterval(nextSlide, 4000);
        autoPlay = true;
        if (autoBtn) autoBtn.textContent = '⏸';
    }

    function stopAutoPlay() {
        if (autoPlayTimer) {
            clearInterval(autoPlayTimer);
            autoPlayTimer = null;
        }
        autoPlay = false;
        if (autoBtn) autoBtn.textContent = '▶';
    }

    function toggleAutoPlay() {
        if (autoPlay) {
            stopAutoPlay();
        } else {
            startAutoPlay();
        }
    }

    // رویدادهای گالری
    if (nextBtn) nextBtn.addEventListener('click', function() {
        nextSlide();
        if (autoPlay) {
            stopAutoPlay();
            setTimeout(startAutoPlay, 5000);
        }
    });

    if (prevBtn) prevBtn.addEventListener('click', function() {
        prevSlide();
        if (autoPlay) {
            stopAutoPlay();
            setTimeout(startAutoPlay, 5000);
        }
    });

    if (autoBtn) autoBtn.addEventListener('click', toggleAutoPlay);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            goToSlide(index);
            if (autoPlay) {
                stopAutoPlay();
                setTimeout(startAutoPlay, 5000);
            }
        });
    });

    // صفحه‌کلید برای گالری
    document.addEventListener('keydown', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            nextSlide();
            if (autoPlay) {
                stopAutoPlay();
                setTimeout(startAutoPlay, 5000);
            }
        }
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
            if (autoPlay) {
                stopAutoPlay();
                setTimeout(startAutoPlay, 5000);
            }
        }
    });

    // شروع اتوماتیک
    if (slides.length > 0) {
        startAutoPlay();
    }

    // ==========================================
    // 10. SMOOTH SCROLL
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = this.getAttribute('href');
            if (target === '#') return;
            const el = document.querySelector(target);
            if (el) {
                e.preventDefault();
                const offset = 70;
                const pos = el.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top: pos, behavior: 'smooth' });
            }
        });
    });

    // ==========================================
    // 11. HEADER SHADOW
    // ==========================================
    const header = document.getElementById('header');

    window.addEventListener('scroll', function() {
        const scroll = window.pageYOffset;
        if (header) {
            if (scroll > 30) {
                header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.06)';
                header.style.background = 'rgba(255, 255, 255, 0.9)';
            } else {
                header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.02)';
                header.style.background = 'rgba(255, 255, 255, 0.8)';
            }
        }
    });

    // ==========================================
    // 12. COUNTER ANIMATION
    // ==========================================
    const nums = document.querySelectorAll('.stat .num');

    const numObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.textContent);
                if (!isNaN(target) && target < 100) {
                    let current = 0;
                    const step = target / 25;
                    const timer = setInterval(() => {
                        current += step;
                        if (current >= target) {
                            current = target;
                            clearInterval(timer);
                        }
                        el.textContent = Math.floor(current);
                    }, 40);
                }
                numObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    nums.forEach(el => numObserver.observe(el));

    // ==========================================
    // 13. CONSOLE
    // ==========================================
    console.log('%c💙 Ball Better The Moon 💙', 'font-size: 24px; font-weight: bold; color: #3b82f6;');
    console.log('%c💖 Made with love by Fiko 💖', 'font-size: 18px; color: #60a5fa;');
    console.log('%c🎵 Upload your own music with 📤 button!', 'font-size: 14px; color: #8b5cf6;');
    console.log('%c🖼️ Gallery auto-slides every 4 seconds!', 'font-size: 14px; color: #64748b;');
    console.log('%c❤️ Click the BIG HEART for explosion!', 'font-size: 14px; color: #3b82f6;');

    console.log('✅ All features loaded successfully!');
});
// ==========================================
// MOON SECTION - انیمیشن‌های اضافی
// ==========================================

// ===== ذرات شناور =====
const particlesContainer = document.getElementById('floatingParticles');
if (particlesContainer) {
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle-dot';
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 6) + 's';
        particle.style.opacity = 0.1 + Math.random() * 0.4;
        particlesContainer.appendChild(particle);
    }
}

// ===== دکمه Click Me در بخش ماه =====
const moonClickBtn = document.getElementById('moonClickBtn');
if (moonClickBtn) {
    moonClickBtn.addEventListener('click', function(e) {
        // انفجار قلب از دکمه
        const rect = this.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        // اگر تابع createExplosion وجود دارد از آن استفاده کن
        if (typeof createExplosion === 'function') {
            createExplosion(x, y, 30);
        }
        
        // انیمیشن دکمه
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
        
        // تغییر متن موقت
        const text = this.querySelector('.btn-text');
        const heart = this.querySelector('.btn-heart');
        if (text) {
            const originalText = text.textContent;
            text.textContent = '💖 Love You!';
            setTimeout(() => {
                text.textContent = originalText;
            }, 2000);
        }
    });
}

// ===== Moon Parallax =====
const moonBig = document.getElementById('moonBig');
const moonCard = document.querySelector('.moon-card');

window.addEventListener('scroll', function() {
    const scrollY = window.scrollY;
    const moonSection = document.getElementById('moon');
    if (!moonSection) return;
    
    const rect = moonSection.getBoundingClientRect();
    const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
    
    if (isVisible && moonBig) {
        const speed = 0.05;
        const translateY = (rect.top - window.innerHeight / 2) * speed;
        moonBig.style.transform = `translate(-50%, calc(-50% + ${translateY}px)) scale(${1 + Math.abs(translateY) * 0.0005})`;
    }
    
    // اثر پارالاکس روی کارت
    if (moonCard && isVisible) {
        const speed = 0.02;
        const translateY = (rect.top - window.innerHeight / 2) * speed;
        moonCard.style.transform = `translateY(${translateY}px)`;
    }
});

// ===== کلیک روی ستاره‌های تزئینی =====
document.querySelectorAll('.moon-stars-deco span').forEach((star, index) => {
    star.addEventListener('click', function() {
        // انیمیشن بزرگ شدن
        this.style.transform = 'scale(2) rotate(180deg)';
        this.style.transition = 'all 0.5s ease';
        this.style.color = '#fcd34d';
        
        // ساخت ذرات کوچک
        for (let i = 0; i < 8; i++) {
            const sparkle = document.createElement('span');
            sparkle.textContent = '✨';
            sparkle.style.cssText = `
                position: fixed;
                font-size: ${10 + Math.random() * 20}px;
                pointer-events: none;
                z-index: 100;
                animation: sparkleFly 1s ease-out forwards;
                left: ${event.clientX + (Math.random() - 0.5) * 100}px;
                top: ${event.clientY + (Math.random() - 0.5) * 100}px;
            `;
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 1000);
        }
        
        setTimeout(() => {
            this.style.transform = 'scale(1) rotate(0deg)';
        }, 500);
    });
});

// ===== اضافه کردن انیمیشن sparkleFly =====
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    @keyframes sparkleFly {
        0% { opacity: 1; transform: translate(0, 0) scale(1) rotate(0deg); }
        100% { opacity: 0; transform: translate(var(--tx), var(--ty)) scale(0) rotate(180deg); }
    }
`;
document.head.appendChild(styleSheet);
// ==========================================
// FOOTER - انیمیشن‌ها و قابلیت‌ها
// ==========================================

// ===== دکمه بازگشت به بالا =====
const backToTop = document.getElementById('backToTop');

if (backToTop) {
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
        
        // انیمیشن دکمه
        this.style.transform = 'scale(0.9)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
        
        // تغییر متن موقت
        const text = this.querySelector('span:last-child');
        const originalText = text.textContent;
        text.textContent = '💖 برگشتم';
        setTimeout(() => {
            text.textContent = originalText;
        }, 1500);
    });
}

// ===== ذرات فوتر =====
const footerParticles = document.getElementById('footerParticles');
if (footerParticles) {
    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'footer-particle';
        const size = Math.random() * 4 + 1;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 10 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 15) + 's';
        footerParticles.appendChild(particle);
    }
}

// ===== نمایش فوتر هنگام اسکرول =====
const footer = document.querySelector('.footer');
let footerVisible = false;

const footerObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !footerVisible) {
            footerVisible = true;
            // انیمیشن ورود قلب‌های شناور
            const hearts = document.querySelectorAll('.footer-hearts-float span');
            hearts.forEach((heart, index) => {
                heart.style.animation = 'none';
                heart.offsetHeight;
                heart.style.animation = `heartFloatUp 15s linear ${index * 0.5}s infinite`;
            });
        }
    });
}, { threshold: 0.1 });

if (footer) {
    footerObserver.observe(footer);
}

// ===== کلیک روی قلب‌های فوتر =====
document.querySelectorAll('.footer-hearts-float span').forEach(heart => {
    heart.addEventListener('click', function() {
        // بزرگ شدن و تغییر رنگ
        this.style.transition = 'all 0.5s ease';
        this.style.transform = 'scale(3)';
        this.style.opacity = '0.5';
        this.style.color = '#ef4444';
        
        setTimeout(() => {
            this.style.transform = 'scale(1)';
            this.style.opacity = '0.05';
            this.style.color = '';
        }, 500);
    });
});

// ===== کلیک روی آیکون‌های شبکه‌های اجتماعی =====
document.querySelectorAll('.social-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        // انیمیشن
        this.style.transform = 'scale(1.5) rotate(360deg)';
        this.style.transition = 'all 0.5s ease';
        this.style.background = 'rgba(59, 130, 246, 0.2)';
        
        setTimeout(() => {
            this.style.transform = 'scale(1) rotate(0deg)';
            this.style.background = '';
        }, 500);
    });
});

// ===== سال پویا در فوتر =====
const yearElement = document.querySelector('.footer-year');
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

console.log('💙 Footer loaded with love! 💙');
