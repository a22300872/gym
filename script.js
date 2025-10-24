document.addEventListener('DOMContentLoaded', () => {
  const groups = {
    chest: {
      title: "Pecho",
      exercises:[
        {name:"Press de Banca", img:"https://imgs.search.brave.com/Ohz0vyP8xmifUzjM0F6FOsxWcpxmsA0ggEyZBpOkd3E/rs:fit:500:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9i/L2JmL0JlbmNoX3By/ZXNzLnBuZw", desc:"Movimiento compuesto clásico para fuerza y volumen general de pecho.", setsReps:"4x6-8", video:"https://www.youtube.com/embed/dQw4w9WgXcQ"},
        {name:"Press Inclinado con Mancuernas", img:"https://imgs.search.brave.com/8pROijOBvJ74TeaxomzPEubUiQOQ_16upPQ4PUBgwCQ/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9lcmVz/Zml0bmVzcy5jb20v/d3AtY29udGVudC91/cGxvYWRzL1ByZXNz/LW1hcnRpbGxvLWVu/LWJhbmNvLWluY2xp/bmFkby1jb24tbWFu/Y3Vlcm5hcy0zNzB4/MjEwLndlYnA", desc:"Focaliza la parte superior del pecho y deltoides anterior.", setsReps:"3x8-12", video:"https://media.giphy.com/media/26AHONQ79FdWZhAI0/giphy.gif"},
        {name:"Aperturas en Cable", img:"https://imgs.search.brave.com/Uu6R7goiJJnBWJR7FQ-K3jO3NnHj4UIhtlaWDRYT8Vc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9maXR3/aWxsLmFwcC9fbmV4/dC9pbWFnZT91cmw9/aHR0cHM6Ly9maXR3/aWxsLmFwcC9hcGkv/aW1hZ2UvMDE4OD93/PTEwMjQmaD01NzYm/dz0zODQwJnE9NzU", desc:"Aislamiento de pecho, gran contracción en pico.", setsReps:"3x12-15"}
      ]
    },
    back:{
      title:"Espalda",
      exercises:[
        {name:"Peso Muerto", img:"https://imgs.search.brave.com/iXxUWyH2S_G-JgKBYmHp1oi5QJdYjUwMbMk5L0rNKGk/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4w/LnVuY29tby5jb20v/ZXMvcG9zdHMvMi82/LzcvY29tb19oYWNl/cl9wZXNvX211ZXJ0/b181MTc2Ml82MDAu/anBn", desc:"Cadena posterior completa.", setsReps:"4x4-6", video:"https://www.youtube.com/embed/ytDeadlift"},
        {name:"Dominadas", img:"https://imgs.search.brave.com/Yz8ClCZh-BiB5gS_hZTJGH1H2Mg6tbOFE_KsHGWsiMc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zMy5h/YmNzdGF0aWNzLmNv/bS9tZWRpYS9iaWVu/ZXN0YXIvMjAxOS8w/OC8xOS9kb21pbmFk/YXMtZWplcmNpY2lv/LTIta240Qy0tMTI0/OHg2OThAYWJjLmpw/Zw", desc:"Clásico de peso corporal.", setsReps:"4x6-10", video:"https://media.giphy.com/media/l0Exk8EUzSLsrErEQ/giphy.gif"},
        {name:"Remo con Barra", img:"https://imgs.search.brave.com/NGS1zGec8nzdQJuzMzouMXrK6AFtNutES2nLAbJnLcE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4w/LnVuY29tby5jb20v/ZXMvcG9zdHMvMi84/LzYvY29tb19oYWNl/cl9yZW1vX2Nvbl9i/YXJyYV81MTY4Ml82/MDAuanBn", desc:"Engrosa la espalda media.", setsReps:"3x6-10", video:"https://www.youtube.com/embed/ytRow"}
      ]
    },
    legs:{
      title:"Piernas",
      exercises:[
        {name:"Sentadilla con Barra", img:"https://imgs.search.brave.com/6l7NZ2iiwDNTiqOBWmCCCskfOA8U3HontJv-a-Bb4nY/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9lcmVz/Zml0bmVzcy5jb20v/d3AtY29udGVudC91/cGxvYWRzL1NlbnRh/ZGlsbGEtY29tcGxl/dGEtY29uLWJhcnJh/LndlYnA", desc:"El rey de las piernas: cuádriceps, glúteos y core.", setsReps:"4x6-8", video:"https://www.youtube.com/embed/ytSquat"},
        {name:"Peso Muerto Rumano", img:"https://imgs.search.brave.com/Vsk2oARpg6NFvoX0XZndece30S2bC6Lquy5gobO_nYM/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/aG9sYS5jb20vaG9y/aXpvbi9sYW5kc2Nh/cGUvYjZmZTVhNGJh/NGNhLWFkb2Jlc3Rv/Y2szMjg3NDI4ODEu/anBn", desc:"Enfocado en isquios y glúteos.", setsReps:"3x8-10", video:"https://media.giphy.com/media/3o6Zt481isNVuQI1l6/giphy.gif"},
        {name:"Prensa de Pierna", img:"https://imgs.search.brave.com/SKmhv2aGMby7d3QFH2bJXXxAjInwrcfPWUq1qY6N-y8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9odHRw/Mi5tbHN0YXRpYy5j/b20vRF9RX05QXzJY/XzgwNDQyMS1NTE03/OTk0NTI1MjM4M18x/MDIwMjQtVi1ib2R5/LXNvbGlkLXByZW5z/YS1kZS1waWVybmFz/LXktc2VudGFkaWxs/YXMud2VicA", desc:"Accesorio para volumen y profundidad de cuádriceps.", setsReps:"3x10-12"}
      ]
    },
    shoulders:{
      title:"Hombros",
      exercises:[
        {name:"Press Militar", img:"https://imgs.search.brave.com/ejb31Sb6Li8vG4tU0p5En0xVmuvIqhcYsanS3eVBUCI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/aHNuc3RvcmUuY29t/L2Jsb2cvd3AtY29u/dGVudC91cGxvYWRz/LzIwMTgvMDEvcHJl/c3MtbWlsaXRhci5q/cGc", desc:"Press principal para tamaño y fuerza del hombro.", setsReps:"4x6-8", video:"https://www.youtube.com/embed/ytOHP"},
        {name:"Elevaciones Laterales", img:"https://imgs.search.brave.com/8etrFSF89KHIo-9NjCyYYMAYEgJmJSUW3neJwLisMPw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c295cG93ZXJsaWZ0/ZXIuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy8yMDIxLzA2L2Vs/ZXZhY2lvbmVzLWxh/dGVyYWxlcy1ob21i/cm8uanBn", desc:"Aísla deltoides lateral para ancho.", setsReps:"3x12-15", video:"https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif"},
        {name:"Face Pulls", img:"https://imgs.search.brave.com/fCplKnssRU8THmjXG3m6GVwFUcQWKacB_Dn2QwjVl5o/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sZWFy/bi5hdGhsZWFueC5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MTkvMDkvZmFjZS1w/dWxscy1leGVyY2lz/ZS5wbmc", desc:"Salud de deltoides posteriores y espalda superior.", setsReps:"3x12-15"}
      ]
    },
    biceps:{
      title:"Bíceps",
      exercises:[
        {name:"Curl con Barra", img:"https://via.placeholder.com/300x200?text=Barbell+Curl", desc:"Construye masa con movimiento de curl compuesto.", setsReps:"3x6-10", video:"https://www.youtube.com/embed/ytCurl"},
        {name:"Curl Inclinado con Mancuernas", img:"https://via.placeholder.com/300x200?text=Incline+Curl", desc:"Estira la cabeza larga y mejora el pico.", setsReps:"3x8-12"},
        {name:"Hammer Curl", img:"https://via.placeholder.com/300x200?text=Hammer+Curl", desc:"Brachialis y antebrazos para grosor.", setsReps:"3x10-12", video:"https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif"}
      ]
    },
    triceps:{
      title:"Tríceps",
      exercises:[
        {name:"Press de Banca Cerrado", img:"https://imgs.search.brave.com/keGH6bQZ5CoF8uF8agVGvpRzFz4NJIT-A4kqImGtcrE/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzL2YxLzAx/L2YyL2YxMDFmMjc0/ZWMwNTE3ZGY3M2Ix/ZThlZjM4YTk0Y2Yz/LmpwZw", desc:"Press compuesto enfocado en tríceps.", setsReps:"4x6-8"},
        {name:"Extensión de Tríceps en Polea", img:"https://imgs.search.brave.com/_u3cSpVXJq3SFrLbbVHPbQHMISTDU88zHe7gTkJNm6g/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9lcmVz/Zml0bmVzcy5jb20v/d3AtY29udGVudC91/cGxvYWRzL0V4dGVu/c2lvbi1kZS10cmlj/ZXBzLWEtdW5hLW1h/bm8tZW4tcG9sZWEt/YWdhcnJlLWN1ZXJk/YS0zNzB4MjEwLndl/YnA", desc:"Aislamiento lateral.", setsReps:"3x10-12", video:"https://media.giphy.com/media/l0Exk8EUzSLsrErEQ/giphy.gif"},
        {name:"Extensión por Encima de la Cabeza", img:"https://imgs.search.brave.com/5CPqLhTOV5cmtRQh0O916-2pVR2Nkg-TB7VHOGM_6r4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/bHlmdGEuYXBwL19u/ZXh0L2ltYWdlP3Vy/bD0vdGh1bWJuYWls/cy8zOTM5MTIwMS5q/cGcmdz0zODQwJnE9/NzU", desc:"Estira y desarrolla cabeza larga.", setsReps:"3x10-12"}
      ]
    },
    abs:{
      title:"Abdominales",
      exercises:[
        {name:"Elevación de Piernas Colgado", img:"https://imgs.search.brave.com/HwY3_-pfGRA3yMJ9FyYMmSk3XrY30rrf-uSyjt7Q9KU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/Y2FtYmlhdHVmaXNp/Y28uY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy9FbGV2YWNpb24t/bGF0ZXJhbC1kZS1w/aWVybmFzLWNvbGdh/ZG8uanBn", desc:"Abdomen inferior y flexores de cadera.", setsReps:"3x10-15", video:"https://media.giphy.com/media/l0Exk8EUzSLsrErEQ/giphy.gif"},
        {name:"Plancha", img:"https://imgs.search.brave.com/IdUtfEpXzNPEPRj7jMOgH1mM6onHsINQS1ETxih-eqo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzZiL2Fh/LzlmLzZiYWE5ZjAy/NTM1YjBhZGQ5NjZh/OGE3ODc2YTFjNjVm/LmpwZw", desc:"Estabilización de core.", setsReps:"3x30-90s"},
        {name:"Crunch en Cable", img:"https://imgs.search.brave.com/Xz_6dD5Qax0sqAcSmeIcDZq1G5Cjv0sN_9VJbQmadS0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzA1LzYzLzY5LzY0/LzM2MF9GXzU2MzY5/NjQ2Nl9Fc0dueVJx/bnpzUUROMzYxbjZM/aHlxYU9LRTg3UkFu/OC5qcGc", desc:"Crunch con peso para hipertrofia.", setsReps:"3x12-15", video:"https://www.youtube.com/embed/ytCableCrunch"}
      ]
    },
    glutes:{
      title:"Glúteos",
      exercises:[
        {name:"Hip Thrust", img:"https://imgs.search.brave.com/qNL7PU0zdmovzJNkci-ikrmCzFO7wtzDAbHveIdHiik/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/c2hvcGlmeS5jb20v/cy9maWxlcy8xLzA1/NjgvNjI4MC8yMTA3/L2ZpbGVzL2hpcF90/aHJ1c3RfZWxhc3Rp/cXVlXzYwMHg2MDAu/anBnP3Y9MTcxNzQ5/NTAwNA", desc:"Máxima activación y fuerza de glúteos.", setsReps:"4x8-12", video:"https://youtu.be/pUdIL5x0fWg"},
        {name:"Sentadilla Búlgara", img:"https://imgs.search.brave.com/1c6QBh7A-SESSfJxOg1KkHAdg3cs4V_z9vhlbufkx4U/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjIx/MDgwMDQwNS9lcy9m/b3RvL2RlcG9ydGlz/dGEtZGVjaWRpZGEt/YS1yZWFsaXphci1z/ZW50YWRpbGxhcy1k/aXZpZGlkYXMtYiVD/MyVCQWxnYXJhcy1j/b24tbWFuY3Vlcm5h/cy1lbi11bi1naW1u/YXNpby5qcGc_cz02/MTJ4NjEyJnc9MCZr/PTIwJmM9ekV4ckFq/RmRLQlBUNzlPeGxX/YkxRSjZubzVPcEMt/UGRsLVlLOFNYUXA1/QT0", desc:"Unilateral, equilibrio y fuerza.", setsReps:"3x8-10 por pierna", video:"https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif"},
        {name:"Kettlebell Swing", img:"https://imgs.search.brave.com/nOoQvQu2CW3gB9bNvKVjyQnPTQbeHfLMPQ_KaCeDNfo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9ob21l/cGh5c2lvdGhlcmFw/eWV4ZXJjaXNlcy5j/b20vd3AtY29udGVu/dC91cGxvYWRzLzIw/MjUvMDcvS2V0dGxl/YmVsbC1zd2luZy53/ZWJw", desc:"Movimiento dinámico de cadena posterior.", setsReps:"3x12-15"}
      ]
    }
  };

  const modal = document.getElementById('exercise-modal');
  const modalTitle = document.getElementById('modal-title');
  const exercisesGrid = document.getElementById('exercises-grid');
  const viewBtns = document.querySelectorAll('.view-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuToggle = document.querySelector('.menu-toggle');

  // Función de audio + crack
  const playCrack = (volume = 0.4) => {
    const audio = new Audio('imagenes/crack.mp3');
    audio.volume = volume;
    audio.play().catch(() => {});
    const crack = document.createElement('div');
    crack.className = 'ground-crack';
    document.body.appendChild(crack);
    setTimeout(() => crack.remove(), 1200);
  };

  // Crear card de ejercicio
  function createExerciseCard(ex) {
    const card = document.createElement('div');
    card.className = 'exercise-card';
    card.tabIndex = 0;
    card.dataset.exercise = JSON.stringify(ex);
    card.innerHTML = `
      <div class="exercise-media">
        <img src="${ex.img}" alt="${ex.name}">
      </div>
      <div class="exercise-info">
        <h4>${ex.name}</h4>
        <p>${ex.desc}</p>
        <p style="margin-top:6px;color:var(--accent);font-weight:600">${ex.setsReps}</p>
      </div>
    `;

    // Abrir detalle al click
    card.addEventListener('click', () => openDetail(ex));
    card.addEventListener('keydown', (ev) => { if(ev.key==='Enter') openDetail(ex); });

    return card;
  }

  // Abrir detalle de ejercicio (sin shake ni audio)
  function openDetail(ex) {
    const detail = document.createElement('div');
    detail.className = 'exercise-detail';
    detail.style.cssText = 'position:fixed; inset:0; display:flex; align-items:center; justify-content:center; z-index:1400;';

    const panel = document.createElement('div');
    panel.className = 'exercise-panel';
    panel.style.cssText = `
      background: linear-gradient(180deg,#111,#0b0b0b);
      padding:18px;
      border-radius:12px;
      max-width:720px;
      width:92%;
      box-shadow: var(--shadow);
      border:1px solid rgba(255,255,255,0.03);
    `;

    const mediaHTML = ex.video
      ? `<iframe width="100%" height="300" src="${ex.video}" title="${ex.name}" frameborder="0" allowfullscreen style="border-radius:10px;"></iframe>`
      : `<img src="${ex.img}" alt="${ex.name}" style="width:100%; max-height:300px; object-fit:cover; border-radius:10px;">`;

    panel.innerHTML = `
      <div style="display:flex; flex-direction:column; gap:14px; align-items:center; flex-wrap:wrap">
        ${mediaHTML}
        <div style="flex:1; color:#ddd; width:100%">
          <h3 style="margin:10px 0 6px">${ex.name}</h3>
          <p style="margin:0 0 8px; color:var(--muted)">${ex.desc}</p>
          <p style="color:var(--accent); font-weight:700; margin:0">${ex.setsReps}</p>
        </div>
      </div>
      <div style="text-align:right; margin-top:10px">
        <button class="btn btn-primary close-detail">Cerrar</button>
      </div>
    `;
    detail.appendChild(panel);
    document.body.appendChild(detail);

    detail.querySelector('.close-detail').addEventListener('click', () => detail.remove());
    detail.addEventListener('click', (e) => { if(e.target===detail) detail.remove(); });
  }

  // Abrir modal de grupo
  function openModal(groupKey) {
    const group = groups[groupKey];
    if(!group) return;

    playCrack(0.5); // 🔹 Aquí suena audio + crack
    const modalPanel = modal.querySelector('.modal-panel');
    if(modalPanel) {
      modalPanel.classList.add('shake'); // 🔹 Aquí shake solo en panel del modal
      setTimeout(() => modalPanel.classList.remove('shake'), 600);
    }

    modalTitle.textContent = group.title;
    exercisesGrid.innerHTML = '';
    group.exercises.forEach(ex => exercisesGrid.appendChild(createExerciseCard(ex)));
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
  }

  function closeModal() {
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
  }

  // Botones para abrir modal
  viewBtns.forEach(btn => btn.addEventListener('click', () => {
    openModal(btn.dataset.group);
    closeMobileMenu();
  }));

  document.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeModal));
  document.addEventListener('keydown', (e) => { if(e.key==='Escape') closeModal(); });

  // Menú móvil
  const openMobileMenu = () => { mobileMenu.classList.add('open'); menuToggle.setAttribute('aria-expanded','true'); mobileMenu.setAttribute('aria-hidden','false'); };
  const closeMobileMenu = () => { mobileMenu.classList.remove('open'); menuToggle.setAttribute('aria-expanded','false'); mobileMenu.setAttribute('aria-hidden','true'); };
  menuToggle.addEventListener('click', () => mobileMenu.classList.contains('open') ? closeMobileMenu() : openMobileMenu());
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobileMenu));

  document.getElementById('year').textContent = new Date().getFullYear();
});