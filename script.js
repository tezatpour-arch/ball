// ============================================
// script.js - نسخه نهایی با رفع کامل مشکلات پخش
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

    window.createExplosion = function(x, y, count = 30) {
        if (!explosionWrap) return;
        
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
    };

    if (bigHeart) {
        bigHeart.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            window.createExplosion(x, y, 40);

            setTimeout(() => {
                for (let i = 0; i < 8; i++) {
                    const rx = Math.random() * window.innerWidth;
                    const ry = Math.random() * window.innerHeight;
                    setTimeout(() => window.createExplosion(rx, ry, 15), i * 150);
                }
            }, 300);
        });

        bigHeart.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            window.createExplosion(x, y, 10);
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
            window.createExplosion(x, y, 25);

            setTimeout(() => {
                for (let i = 0; i < 5; i++) {
                    const rx = Math.random() * window.innerWidth;
                    const ry = Math.random() * window.innerHeight;
                    setTimeout(() => window.createExplosion(rx, ry, 12), i * 200);
                }
            }, 400);
        });

        arrowLove.addEventListener('mouseenter', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            window.createExplosion(x, y, 8);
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
            window.createExplosion(x, y, 20);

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
    // 7. MUSIC PLAYER - نسخه کاملاً اصلاح‌شده
    // ==========================================
    let songs = [];
    let currentSong = 0;
    let isPlaying = false;
    let audio = null;
    let isLoading = false;

    const playBtn = document.getElementById('playBtn');
    const playIcon = document.getElementById('playIcon');
    const progressFill = document.getElementById('progressFill');
    const songTitle = document.getElementById('songTitle');
    const songArtist = document.getElementById('songArtist');
    const songList = document.getElementById('songList');

    // ===== آهنگ‌های پیش‌فرض با مسیرهای صحیح =====
    const defaultSongs = [
        { title: 'Strawberry Moon', artist: 'Fiko', duration: '3:45', src: 'assets/songs/song1.mp3' },
        { title: 'Midnight Thoughts', artist: 'Fiko', duration: '4:12', src: 'assets/songs/song2.mp3' },
        { title: 'Butterfly Effect', artist: 'Fiko', duration: '3:58', src: 'assets/songs/song3.mp3' },
        { title: 'Soft Dreams', artist: 'Fiko', duration: '4:30', src: 'assets/songs/song4.mp3' },
        { title: 'Eternal Sunshine', artist: 'Fiko', duration: '3:20', src: 'assets/songs/song5.mp3' }
    ];

    // ===== بررسی وجود فایل‌ها =====
    function checkAllSongs() {
        console.log('🔍 بررسی فایل‌های آهنگ...');
        defaultSongs.forEach((song, index) => {
            fetch(song.src, { method: 'HEAD' })
                .then(response => {
                    if (response.ok) {
                        console.log(`✅ فایل ${index+1}: ${song.title} - موجود است`);
                    } else {
                        console.error(`❌ فایل ${index+1}: ${song.title} - پیدا نشد! (${response.status})`);
                        console.error(`   مسیر: ${song.src}`);
                    }
                })
                .catch(error => {
                    console.error(`❌ فایل ${index+1}: ${song.title} - خطا در بررسی!`);
                    console.error(`   خطا: ${error.message}`);
                });
        });
    }

    // ===== بارگذاری آهنگ‌ها =====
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
        // بررسی فایل‌ها بعد از 1 ثانیه
        setTimeout(checkAllSongs, 1000);
    }

    // ===== ذخیره آهنگ‌ها =====
    function saveSongs() {
        try {
            localStorage.setItem('playlist_songs', JSON.stringify(songs));
        } catch (e) {}
    }

    // ===== رندر لیست آهنگ‌ها =====
    function renderSongList() {
        if (!songList) return;
        
        songList.innerHTML = '';
        
        if (songs.length === 0) {
            songList.innerHTML = `
                <div class="empty-state">
                    <span>🎵</span>
                    <p>هیچ آهنگی وجود ندارد</p>
                    <p class="empty-sub">برای افزودن آهنگ روی دکمه 📤 کلیک کنید</p>
                </div>
            `;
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
            `;
            
            div.addEventListener('click', function() {
                const idx = parseInt(this.dataset.idx);
                console.log(`🎵 انتخاب آهنگ ${idx+1}: ${songs[idx].title}`);
                if (isPlaying) pauseAudio();
                currentSong = idx;
                updateSong(idx);
                playAudio();
            });
            
            songList.appendChild(div);
        });
    }

    // ===== مقداردهی Audio با مدیریت کامل خطا =====
    function initAudio(index) {
        if (audio) {
            audio.pause();
            audio = null;
        }
        
        if (!songs[index]) {
            console.error('❌ آهنگ شماره', index, 'وجود ندارد');
            showToast('❌ آهنگ مورد نظر یافت نشد!');
            return;
        }
        
        const song = songs[index];
        console.log(`🎵 تلاش برای پخش: ${song.title}`);
        console.log(`📁 مسیر: ${song.src}`);
        
        isLoading = true;
        
        try {
            audio = new Audio(song.src);
            
            // رویدادهای کامل برای دیباگ
            audio.addEventListener('loadstart', function() {
                console.log(`⏳ شروع بارگذاری: ${song.title}`);
            });
            
            audio.addEventListener('loadedmetadata', function() {
                console.log(`📊 متادیتا: ${song.title} - مدت: ${audio.duration || 'نامشخص'} ثانیه`);
            });
            
            audio.addEventListener('canplaythrough', function() {
                console.log(`✅ آماده پخش: ${song.title}`);
                isLoading = false;
            });
            
            audio.addEventListener('timeupdate', function() {
                if (audio && audio.duration && !isNaN(audio.duration)) {
                    const pct = (audio.currentTime / audio.duration) * 100;
                    if (progressFill) {
                        progressFill.style.width = Math.min(pct, 100) + '%';
                    }
                }
            });
            
            audio.addEventListener('playing', function() {
                console.log(`▶️ در حال پخش: ${song.title}`);
                isPlaying = true;
                if (playIcon) playIcon.textContent = '⏸';
            });
            
            audio.addEventListener('pause', function() {
                console.log(`⏸️ مکث: ${song.title}`);
            });
            
            audio.addEventListener('ended', function() {
                console.log(`⏹️ پایان: ${song.title}`);
                nextSong();
            });
            
            audio.addEventListener('error', function(e) {
                console.error(`❌ خطا در پخش: ${song.title}`);
                isLoading = false;
                
                if (audio.error) {
                    console.error(`   کد خطا: ${audio.error.code}`);
                    console.error(`   پیام: ${audio.error.message || 'نامشخص'}`);
                    
                    let errorMessage = '❌ خطا در پخش! ';
                    switch(audio.error.code) {
                        case 1: 
                            errorMessage += 'بارگذاری لغو شد.';
                            break;
                        case 2: 
                            errorMessage += 'فایل پیدا نشد! مسیر را بررسی کنید.';
                            console.error(`   مسیر: ${song.src}`);
                            break;
                        case 3: 
                            errorMessage += 'فرمت پشتیبانی نمی‌شود.';
                            break;
                        case 4: 
                            errorMessage += 'خطای ناشناخته.';
                            break;
                        default: 
                            errorMessage += 'خطای ناشناخته.';
                    }
                    showToast(errorMessage);
                }
                
                // تلاش برای آهنگ بعدی بعد از 2 ثانیه
                if (songs.length > 1) {
                    setTimeout(() => {
                        console.log('⏩ تلاش برای آهنگ بعدی...');
                        nextSong();
                    }, 2000);
                }
            });
            
            // بارگذاری آهنگ
            audio.load();
            
        } catch (error) {
            console.error('❌ خطا در مقداردهی audio:', error);
            isLoading = false;
            showToast('❌ خطا در بارگذاری آهنگ!');
        }
    }

    // ===== پخش آهنگ با مدیریت بهتر =====
    function playAudio() {
        if (isLoading) {
            showToast('⏳ در حال بارگذاری آهنگ...');
            return;
        }
        
        if (!audio) {
            initAudio(currentSong);
            // منتظر بمان تا audio آماده شود
            setTimeout(() => {
                if (audio) {
                    audio.play().catch(error => {
                        console.error('❌ خطا در پخش:', error);
                        showToast('❌ خطا در پخش آهنگ!');
                    });
                }
            }, 500);
            return;
        }
        
        audio.play().then(() => {
            isPlaying = true;
            if (playIcon) playIcon.textContent = '⏸';
            document.querySelectorAll('.song-wave').forEach(el => {
                el.style.display = 'flex';
            });
        }).catch(error => {
            console.error('❌ خطا در شروع پخش:', error);
            isPlaying = false;
            if (playIcon) playIcon.textContent = '▶';
            showToast('❌ خطا در پخش آهنگ! لطفاً دوباره تلاش کنید.');
        });
    }

    // ===== توقف آهنگ =====
    function pauseAudio() {
        if (audio) {
            audio.pause();
            isPlaying = false;
            if (playIcon) playIcon.textContent = '▶';
            document.querySelectorAll('.song-wave').forEach(el => {
                el.style.display = 'none';
            });
        }
    }

    // ===== به‌روزرسانی آهنگ =====
    function updateSong(index) {
        if (!songs[index]) return;
        const s = songs[index];
        if (songTitle) songTitle.textContent = s.title;
        if (songArtist) songArtist.textContent = s.artist || 'ناشناس';
        
        document.querySelectorAll('.song').forEach((item, i) => {
            item.classList.toggle('active', i === index);
        });

        initAudio(index);
        if (progressFill) progressFill.style.width = '0%';
    }

    // ===== تغییر وضعیت پخش =====
    function togglePlay() {
        if (songs.length === 0) {
            showToast('🎵 هیچ آهنگی در لیست وجود ندارد!');
            return;
        }
        
        if (isLoading) {
            showToast('⏳ در حال بارگذاری آهنگ...');
            return;
        }
        
        if (!audio) {
            initAudio(currentSong);
            setTimeout(() => {
                if (audio) {
                    audio.play().catch(error => {
                        console.error('❌ خطا:', error);
                    });
                }
            }, 500);
            return;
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
        console.log(`⏩ آهنگ بعدی: ${currentSong+1}`);
        updateSong(currentSong);
        // پخش خودکار با تاخیر
        setTimeout(() => {
            playAudio();
        }, 300);
    }

    // ===== Toast Notification =====
    function showToast(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed; bottom: 100px; left: 50%; transform: translateX(-50%);
            background: rgba(0,0,0,0.85); color: white; padding: 14px 28px;
            border-radius: 14px; font-size: 15px; z-index: 9999;
            font-family: sans-serif; animation: fadeInUp 0.5s ease;
            backdrop-filter: blur(10px); direction: rtl;
            text-align: center; max-width: 90%;
            box-shadow: 0 8px 32px rgba(0,0,0,0.3);
            border: 1px solid rgba(255,255,255,0.1);
        `;
        toast.textContent = message;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transition = 'opacity 0.5s ease';
            setTimeout(() => toast.remove(), 500);
        }, 4000);
    }

    // ===== رویدادها =====
    if (playBtn) {
        playBtn.addEventListener('click', togglePlay);
    }

    // ===== کیبورد =====
    document.addEventListener('keydown', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
        
        if (e.code === 'Space') {
            e.preventDefault();
            togglePlay();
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
            console.log(`⏪ آهنگ قبلی: ${currentSong+1}`);
            updateSong(currentSong);
            setTimeout(() => {
                playAudio();
            }, 300);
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
    // 9. SMOOTH SCROLL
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
    // 10. HEADER SHADOW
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
    // 11. COUNTER ANIMATION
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
    // 12. MOON CLICK BUTTON
    // ==========================================
    const moonClickBtn = document.getElementById('moonClickBtn');
    if (moonClickBtn) {
        moonClickBtn.addEventListener('click', function(e) {
            const rect = this.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            
            if (typeof window.createExplosion === 'function') {
                window.createExplosion(x, y, 30);
            }
            
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            const text = this.querySelector('.btn-text');
            if (text) {
                const originalText = text.textContent;
                text.textContent = '💖 Love You!';
                setTimeout(() => {
                    text.textContent = originalText;
                }, 2000);
            }
        });
    }

    // ==========================================
    // 13. BACK TO TOP BUTTON
    // ==========================================
    const backToTop = document.getElementById('backToTop');
    if (backToTop) {
        backToTop.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            
            this.style.transform = 'scale(0.9)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
            
            const text = this.querySelector('span:last-child');
            if (text) {
                const originalText = text.textContent;
                text.textContent = '💖 برگشتم';
                setTimeout(() => {
                    text.textContent = originalText;
                }, 1500);
            }
        });
    }

    // ==========================================
    // 14. CONSOLE
    // ==========================================
    console.log('%c💙 Ball Better The Moon 💙', 'font-size: 24px; font-weight: bold; color: #3b82f6;');
    console.log('%c💖 Made with love by Fiko 💖', 'font-size: 18px; color: #60a5fa;');
    console.log('%c🎵 Music player loaded successfully!', 'font-size: 14px; color: #8b5cf6;');
    console.log('%c📁 Songs path: assets/songs/song1-5.mp3', 'font-size: 14px; color: #10b981;');
    console.log('%c🔍 Checking song files...', 'font-size: 14px; color: #f59e0b;');
    console.log('%c❤️ Click the BIG HEART for explosion!', 'font-size: 14px; color: #3b82f6;');

    console.log('✅ All features loaded successfully!');
});
