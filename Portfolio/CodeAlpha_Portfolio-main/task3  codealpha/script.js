
    // Modal Handling with Background Scroll Lock
    function openModal(imgSrc, desc) {
      const modal = document.getElementById('projectModal');
      document.getElementById('modalImg').src = imgSrc;
      document.getElementById('modalDesc').innerText = desc;
      modal.style.display = 'flex';
      document.body.classList.add('modal-open');
    }

    function closeModal() {
      const modal = document.getElementById('projectModal');
      modal.style.display = 'none';
      document.body.classList.remove('modal-open');
    }

    // Trigger Skills Animation Every Time Section Enters View
    const skillsSection = document.getElementById('skills');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillsSection.classList.add('animate-skills');
        } else {
          skillsSection.classList.remove('animate-skills'); // Reset so it re-animates
        }
      });
    }, { threshold: 0.3 });

    observer.observe(skillsSection);
